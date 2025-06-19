'use client';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  inputValidate,
  submitValidate,
  TaskInputErrors,
} from '../../util/taskValidators';
import Link from 'next/link';
import { useAuthGuard } from '@/app/util/jwtUtil';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

// タスク詳細の型
type TaskDetail = {
  id: number;
  taskId: number;
  name: string;
  categoryId: number;
  categoryName: string;
  statusId: number;
  statusName: string;
  procedure: string;
  comment: string;
  taskVersion: number;
  taskDetailVersion: number;
};

// カテゴリーの型
type Category = {
  id: number;
  name: string;
};

// ステータスの型
type Status = {
  id: number;
  name: string;
};

// タスク編集用の型
type TaskEdit = {
  name: string;
  categoryId: string;
  statusId: string;
  procedure: string;
  comment: string;
  taskVersion: number;
  taskDetailVersion: number;
};

export default function TaskDetailPage() {
  useAuthGuard();
  const router = useRouter();
  const params = useParams();
  const taskId = params?.taskId;

  // 編集フォームstate
  const [task, setTask] = useState<TaskEdit>({
    name: '',
    categoryId: '',
    statusId: '',
    procedure: '',
    comment: '',
    taskVersion: 0,
    taskDetailVersion: 0,
  });
  const [errors, setErrors] = useState<TaskInputErrors>({});

  // セレクトボックスで選択できるカテゴリーのstate
  const [categories, setCategories] = useState<Category[]>([]);

  // セレクトボックスで選択できるステータスのstate
  const [statuses, setStatuses] = useState<Status[]>([]);

  const [updateMessage, setUpdateMessage] = useState('');

  // カテゴリー一覧取得
  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('http://localhost:8080/category/get', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch(() => setCategories([]));
  }, [router]);

  // ステータス一覧取得
  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('http://localhost:8080/status/get', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setStatuses(data))
      .catch(() => setStatuses([]));
  }, [router]);

  // タスク詳細取得
  useEffect(() => {
    if (!categories.length || !statuses.length || !taskId) return;
    const token = localStorage.getItem('token');
    fetch(`http://localhost:8080/task/detail/${taskId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('取得失敗');
        return res.json();
      })
      .then((data: TaskDetail) => {
        setTask({
          name: data.name,
          categoryId: String(data.categoryId),
          statusId: String(data.statusId),
          procedure: data.procedure,
          comment: data.comment,
          taskVersion: Number(data.taskVersion),
          taskDetailVersion: Number(data.taskDetailVersion),
        });
      })
      .catch((e) => alert(e));
  }, [categories.length, statuses.length, taskId, router]);

  // ローディング表示
  if (categories.length === 0 || statuses.length === 0)
    return <div>Loading...</div>;

  // 入力時に行うバリデーション
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setTask((prev) => ({
      ...prev,
      [name]: value,
    }));
    const error = inputValidate(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  // 更新処理
  const handleUpdate = async () => {
    const validation = submitValidate(task);
    setErrors(validation);
    if (Object.values(validation).some((e) => e)) {
      setUpdateMessage('入力内容に誤りがあります。修正してください。');
      return;
    }

    const token = localStorage.getItem('token');
    const res = await fetch(`http://localhost:8080/task/update/${taskId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: task.name,
        categoryId: Number(task.categoryId),
        statusId: Number(task.statusId),
        procedure: task.procedure,
        comment: task.comment,
        taskVersion: task.taskVersion,
        taskDetailVersion: task.taskDetailVersion,
      }),
    });

    if (res.ok) {
      setUpdateMessage('更新が完了しました');
    } else if (res.status === 409) {
      setUpdateMessage(
        '他のユーザーが先に更新しています。再読み込みしてください。'
      );
    } else {
      setUpdateMessage('サーバーエラー：更新に失敗しました。');
    }
  };

  // 削除
  const handleDelete = async () => {
    if (!confirm('本当に削除しますか？')) return;
    const token = localStorage.getItem('token');
    await fetch(`http://localhost:8080/task/delete/${taskId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    router.push('/tasks');
  };

  // CSV ダウンロード機能
  const handleDownloadCSV = () => {
    if (!taskId) return;
    // ヘッダー行
    const headers = [
      'id',
      'name',
      'categoryId',
      'statusId',
      'procedure',
      'comment',
      'taskVersion',
      'taskDetailVersion',
    ];
    // データ行
    const row = [
      taskId,
      task.name,
      task.categoryId,
      task.statusId,
      task.procedure,
      task.comment,
      task.taskVersion,
      task.taskDetailVersion,
    ];
    const csv = [headers.join(','), row.join(',')].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `task_${taskId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // PDFダウンロード機能
  const handleDownloadPDF = async () => {
    if (!taskId) return;
    const node = document.getElementById('task-detail-container');
    if (!node) return;

    try {
      // 2倍解像度でイメージ化
      const dataUrl = await toPng(node, { pixelRatio: 2 });
      const pdf = new jsPDF({ orientation: 'portrait' });
      // 画像プロパティ取得
      const { width: imgW, height: imgH } = pdf.getImageProperties(dataUrl);
      // PDF 用サイズ計算
      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = (imgH * pdfW) / imgW;
      pdf.addImage(dataUrl, 'PNG', 0, 0, pdfW, pdfH);
      pdf.save(`task_${taskId}.pdf`);
    } catch (e) {
      console.error('PDF生成エラー:', e);
      alert(
        'PDFの生成に失敗しました。ブラウザのコンソールを確認してください。'
      );
    }
  };

  return (
    <div
      id="task-detail-container"
      className="flex flex-col items-center min-h-[100vh] bg-cyan-100 pt-12"
    >
      <div className="bg-gray-300 p-8 rounded-md min-w-[px] mb-2">
        <div className="mb-4 text-sm">{updateMessage}</div>
        <h2 className="text-center text-lg font-semibold mb-4">タスク詳細</h2>
        {/* エラー表示 */}
        {Object.values(errors).some((e) => e) && (
          <div className="mb-4 text-red-600 text-sm text-center">
            入力内容に誤りがあります。修正してください。
          </div>
        )}
        {/* タスク名 */}
        <div className="mb-4 flex items-center">
          <label className="w-24 font-bold">タスク名</label>
          <input
            className="flex-1 p-2 rounded bg-white"
            name="name"
            value={task.name}
            onChange={handleChange}
          />
          {errors.name && (
            <span className="text-red-600 text-xs ml-2">{errors.name}</span>
          )}
        </div>
        {/* カテゴリー（セレクトボックス） */}
        <div className="mb-4 flex items-center">
          <label className="w-24 font-bold">カテゴリー</label>
          <select
            className="flex-1 p-2 rounded bg-white"
            name="categoryId"
            value={task.categoryId}
            onChange={handleChange}
          >
            <option value="">選択してください</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.categoryId && (
            <span className="text-red-600 text-xs ml-2">
              {errors.categoryId}
            </span>
          )}
        </div>
        {/* ステータス（セレクトボックス） */}
        <div className="mb-4 flex items-center">
          <label className="w-24 font-bold">ステータス</label>
          <select
            className="flex-1 p-2 rounded bg-white"
            name="statusId"
            value={task.statusId}
            onChange={handleChange}
          >
            <option value="">選択してください</option>
            {statuses.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          {errors.statusId && (
            <span className="text-red-600 text-xs ml-2">{errors.statusId}</span>
          )}
        </div>
        {/* 手順 */}
        <div className="mb-4 flex items-center">
          <label className="w-24 font-bold">手順</label>
          <input
            className="flex-1 p-2 rounded bg-white"
            name="procedure"
            value={task.procedure}
            onChange={handleChange}
          />
          {errors.procedure && (
            <span className="text-red-600 text-xs ml-2">
              {errors.procedure}
            </span>
          )}
        </div>
        {/* 備考 */}
        <div className="mb-6 flex items-center">
          <label className="w-24 font-bold">備考</label>
          <input
            className="flex-1 p-2 rounded bg-white"
            name="comment"
            value={task.comment}
            onChange={handleChange}
          />
          {errors.comment && (
            <span className="text-red-600 text-xs ml-2">{errors.comment}</span>
          )}
        </div>
        <div className="flex justify-between">
          {/* 削除ボタン */}
          <button
            className="bg-gray-400 px-6 py-2 rounded font-bold cursor-pointer hover:bg-gray-500"
            onClick={handleDelete}
          >
            削除
          </button>
          {/* CSVダウンロードボタン */}
          <button
            className="bg-gray-400 px-6 py-2 rounded font-bold ml-2 mr-1 cursor-pointer hover:bg-gray-500"
            onClick={handleDownloadCSV}
          >
            CSV ダウンロード
          </button>
          {/* PDFダウンロードボタン */}
          <button
            className="bg-gray-400 px-6 py-2 rounded font-bold ml-1 mr-2 cursor-pointer hover:bg-gray-500"
            onClick={handleDownloadPDF}
          >
            PDF ダウンロード
          </button>
          {/* 更新ボタン */}
          <button
            className="bg-gray-400 px-6 py-2 rounded font-bold cursor-pointer"
            onClick={handleUpdate}
          >
            更新
          </button>
        </div>
        <div className="w-[340px] flex justify-end">
          <Link
            href="/tasks"
            passHref
            className="mt-10 text-sm hover:underline"
          >
            タスク一覧に戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
