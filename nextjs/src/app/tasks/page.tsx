"use client";
import { Header } from "../component/header";
import { Sidebar } from "../component/sidebar";
import { useEffect, useState , useCallback} from 'react';
import Link from 'next/link';
import { useAuthGuard } from "../util/jwtUtil";

// タスク型。一覧に表示するのは名前のみなのでカテゴリーは保持しない
type Task = { id: number; name: string; statusName: string };

export default function Page() {
  // ログインチェック
  useAuthGuard();
  // APIから取得したタスクを管理するstate
  const [tasks, setTasks] = useState<Task[]>([]);
  // 現在のページを管理するstate
  const [currentPage, setCurrentPage] = useState(1);
  // 1ページに表示するタスクの数を指定する変数
  const tasksPerPage = 10;
  // ステータス変更用にチェックされたかどうかを管理するstate
  const [selectedTasks, setSelectedTasks] = useState<number[]>([]);

  // すべてのタスクを取得する
  const getTasks = async(token: string) => {
    const res = await fetch("http://localhost:8080/task/get", {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) {
      const data = await res.json();
      setTasks(data);
    }
  };

  // ページ読み込み時に全てのタスクを取得する
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) getTasks(token);
  }, []);

  // ページング用スライス
  const indexOfLast  = currentPage * tasksPerPage;
  const indexOfFirst = indexOfLast - tasksPerPage;
  const currentTasks = tasks.slice(indexOfFirst, indexOfLast);

  // idが偶数の場合に左カラム、奇数の場合に右にカラムに表示する
  const leftColumn  = currentTasks.filter((_, i) => i % 2 === 0);
  const rightColumn = currentTasks.filter((_, i) => i % 2 === 1);

  // 総ページ数を計算
  const totalPages = Math.ceil(tasks.length / tasksPerPage);

  // チェックされたタスクのステータスを一括変更する処理
  const handleStatusChange = useCallback(async (statusId: number) => {
    const token = localStorage.getItem('token');
    if (!token || selectedTasks.length === 0) return;
    
    const res = await fetch('http://localhost:8080/task/update/status', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        ids: selectedTasks,
        statusId: statusId
      })
    });

    if (res.ok) {
      // タスクを再取得して画面を更新
      await getTasks(token);
      // 全てのタスクのチェックを解除
      setSelectedTasks([]);
    } else {
      console.error('ステータス更新失敗', await res.text());
      alert('タスクのステータス更新に失敗しました。');
    }
  }, [selectedTasks, getTasks]);


  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-cyan-100 flex flex-col items-center pt-16">
          {/* タイトル */}
          <div className="flex w-4/5 mb-4">
            <div className="flex-1 text-center text-xl font-semibold">
              タスク一覧
            </div>
            <div className="text-xl font-semibold hover:underline">
              <Link href="/task-create" passHref>
                タスク作成
              </Link>
            </div>
          </div>
          {/* 2カラムのタスクリスト */}
          <div className="flex w-4/5 gap-8">
            {/* 左カラム */}
            <div className="flex flex-col gap-6 w-1/2">
              {leftColumn.map((task) => (
                <Link
                  key={task.id}
                  href={`/tasks/${task.id}`}
                  className="
                    bg-gray-300 p-8 rounded w-full
                    flex flex-col gap-4
                    no-underline hover:shadow-md
                    cursor-pointer
                  "
                >
                  {/* タスク名 */}
                  <div className="font-semibold">{task.name}</div>

                  {/* チェック＋ステータス */}
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={selectedTasks.includes(task.id)}
                      // onClickではなくonChangeで処理する
                      onClick={(e) => e.stopPropagation()}
                      onChange={() => {
                        const id = task.id;
                        setSelectedTasks((prev) =>
                          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                        );
                      }}
                      className="h-5 w-5 text-blue-600 bg-white rounded"
                    />
                    <span>ステータス：{task.statusName}</span>
                  </div>
                </Link>
              ))}
            </div>

            {/* 右カラム */}
            <div className="flex flex-col gap-6 w-1/2">
              {rightColumn.map((task) => (
                <Link
                  key={task.id}
                  href={`/tasks/${task.id}`}
                  className="
                    bg-gray-300 p-8 rounded w-full
                    flex flex-col gap-4
                    no-underline hover:shadow-md
                    cursor-pointer
                  "
                >
                  <div className="font-semibold">{task.name}</div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={selectedTasks.includes(task.id)}
                      // onClickではなくonChangeで処理する
                      onClick={(e) => e.stopPropagation()}
                      onChange={() => {
                        const id = task.id;
                        setSelectedTasks((prev) =>
                          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                        );
                      }}
                      className="h-5 w-5 text-blue-600 bg-white rounded"
                    />
                    <span>ステータス：{task.statusName}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* ステータス一括変更ボタン */}
          <div className="flex gap-2 mb-6 mt-6">
            <button
              onClick={() => handleStatusChange(1)}
              disabled={selectedTasks.length === 0}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              未着手にする
            </button>
            <button
              onClick={() => handleStatusChange(2)}
              disabled={selectedTasks.length === 0}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              着手にする
            </button>
            <button
              onClick={() => handleStatusChange(3)}
              disabled={selectedTasks.length === 0}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              完了にする
            </button>
          </div>
          {/* ページネーション */}
          <div className="flex gap-2 mt-6">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="px-2 py-1 bg-gray-200 rounded disabled:opacity-50 enabled:hover:cursor-pointer"
            >
              前へ
            </button>
            {/* 各ページへのリンク */}
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-2 py-1 rounded ${
                  currentPage === i + 1
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200'
                } enabled:hover:cursor-pointer`}
              >
                {i + 1}
              </button>
            ))}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-2 py-1 bg-gray-200 rounded disabled:opacity-50 enabled:hover:cursor-pointer"
            >
              次へ
            </button>
          </div>
        </main>
      </div>
    </div>
  );

}