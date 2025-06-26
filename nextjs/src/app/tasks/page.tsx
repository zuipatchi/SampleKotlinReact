'use client';
import { Header } from '../component/header';
import { Sidebar } from '../component/sidebar';
import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { useAuthGuard } from '../util/jwtUtil';
import { Pagination } from '../component/pagination';
import { TaskCard } from '../component/TaskCard';
import { nameValidate } from '../util/taskValidators';
import { CsvUpload } from '../component/csvUploader';
import { TaskFilter } from '../component/taskFilter';

// タスク型。一覧に表示するのは名前とステータスなのでカテゴリーは保持しない
type Task = { id: number; name: string; statusName: string; version: number };

export default function Page() {
  // ログインチェック
  useAuthGuard();
  // APIから取得したタスクを管理するstate
  const [tasks, setTasks] = useState<Task[]>([]);
  // 絞り込みキーワード
  const [filterKeyword, setFilterKeyword] = useState<string>('');
  // 現在のページを管理するstate
  const [currentPage, setCurrentPage] = useState(1);
  // 1ページに表示するタスクの数を指定する変数
  const tasksPerPage = 10;
  // ステータス変更用にチェックされたかどうかを管理するstate
  const [selectedTasks, setSelectedTasks] = useState<number[]>([]);

  // 一括編集モード & 各タスク名の編集文字列を保持するstate
  const [isEditingAll, setIsEditingAll] = useState(false);
  const [editingNames, setEditingNames] = useState<Record<number, string>>({});

  // エラーメッセージ表示用のstate
  const [errorMessage, setErrorMessage] = useState<string>('');

  // 全てのタスクを取得
  const getTasks = useCallback(
    async (token: string) => {
      const res = await fetch('http://localhost:8080/task/get', {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data: Task[] = await res.json();
        setTasks(data);
      }
    },
    [setTasks]
  );

  // 初回ロードで全てのタスクを取得
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) getTasks(token);
  }, [getTasks]);

  // 現在のページにおける最後のアイテムの配列のインデックス
  const indexOfLast = currentPage * tasksPerPage;
  // 現在のページにおける最初のアイテムの配列のインデックス
  const indexOfFirst = indexOfLast - tasksPerPage;
  
  // 検索キーワードにヒットするタスクのみフィルタリングする
  const filteredTasks = tasks.filter( t => 
    t.name.includes(filterKeyword)
  );

  // 現在のページに表示するタスクを取り出す
  const currentTasks = filteredTasks.slice(indexOfFirst, indexOfLast);

  // idが偶数の場合に左カラム、奇数の場合に右にカラムに表示する
  const leftColumn = currentTasks.filter((_, i) => i % 2 === 0);
  const rightColumn = currentTasks.filter((_, i) => i % 2 === 1);
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  // チェックされたタスクのステータスを一括変更
  const handleStatusChange = useCallback(
    async (statusId: number) => {
      const token = localStorage.getItem('token');
      if (!token || selectedTasks.length === 0) return;

      // 選択中タスクごとに { id, statusId, version } の配列を作成
      const updates = selectedTasks.map((id) => {
        const task = tasks.find((t) => t.id === id);
        return {
          id,
          version: task?.version ?? 0, // version が取れない場合は 0（あるいは適切なデフォルト）を入れる
        };
      });
      const res = await fetch('http://localhost:8080/task/update/status', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ updates, statusId }),
      });
      if (res.ok) {
        // タスクを再取得して画面を更新
        await getTasks(token);
        // 全てのタスクのチェックを解除
        setSelectedTasks([]);
      } else if (res.status === 409) {
        // 楽観ロックエラー時
        setErrorMessage(
          '他のユーザーが先に更新しています。再読み込みしてください。'
        );
      } else {
        const text = await res.text();
        setErrorMessage(`ステータス更新に失敗しました：${text}`);
      }
    },
    [selectedTasks, tasks, getTasks]
  );

  // タスク名の一括編集開始
  const startBulkEdit = () => {
    const copy: Record<number, string> = {};
    tasks.forEach((t) => {
      copy[t.id] = t.name;
    });
    setEditingNames(copy);
    setIsEditingAll(true);
    setErrorMessage('');
  };

  // タスク名の一括編集キャンセル
  const cancelBulkEdit = () => {
    setIsEditingAll(false);
    setEditingNames({});
    setErrorMessage('');
  };

  // 一括編集保存
  const saveBulkEdit = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    // 1) 編集しているか、してないかに関わらず編集後の名前と id と version をまとめる
    const allUpdates = Object.entries(editingNames).map(([id, name]) => {
      const t = tasks.find((t) => t.id === Number(id))!;
      return {
        id: Number(id),
        name,
        version: t.version,
      };
    });

    // 2) 実際に変更があったものだけフィルターする
    const updates = allUpdates.filter((u) => {
      const original = tasks.find((t) => t.id === u.id)?.name;
      return original !== u.name;
    });

    // バリデーションエラーなら保存しない
    let error = '';
    updates.map((u) => {
      error = nameValidate(u.name);
    });
    if (error !== '') {
      setErrorMessage(error);
      return;
    }

    // 変更なしなら終了
    if (updates.length === 0) {
      setIsEditingAll(false);
      setErrorMessage('タスク名の変更はありませんでした。');
      return;
    }
    //APIを叩いて変更をDBに保存する
    const res = await fetch('http://localhost:8080/task/update/name', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ updates }),
    });

    if (res.ok) {
      // タスクを再取得して画面を更新
      await getTasks(token);
      // 編集モードを終える
      cancelBulkEdit();
    } else if (res.status === 409) {
      // 楽観ロックエラー時
      setErrorMessage(
        '他のユーザーが先に更新しています。再読み込みしてください。'
      );
    } else {
      const text = await res.text();
      setErrorMessage(`タスク名更新に失敗しました：${text}`);
    }
  };

  // チェックボックスにチェックが入っているかを管理するハンドラ
  const toggleSelect = (id: number) => {
    setSelectedTasks((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // 各タスクの編集中のタスク名情報を保持するハンドラ
  const changeName = (id: number, name: string) => {
    setEditingNames((prev) => ({ ...prev, [id]: name }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-cyan-100 flex flex-col items-center pt-16">
          {/* エラーメッセージ表示用 */}
          {errorMessage && (
            <div className="w-4/5 mb-4 text-center text-sm text-red-600">
              {errorMessage}
            </div>
          )}
          {/* CSV アップロード */}
          <div className="w-4/5 mb-4 flex justify-end">
            <CsvUpload
              endpoint="http://localhost:8080/task/create/bulk"
              // アップロードが成功したらタスクを再取得
              onUploaded={() => {
                const token = localStorage.getItem('token')!;
                getTasks(token);
              }}
            />
          </div>
          {/* 検索フィルター */}
          <div className='w-4/5 mb-4 flex justify-end'>
            <TaskFilter onSearch={setFilterKeyword} />
          </div>
          {/* タイトル＆一括編集・作成 */}
          <div className="flex w-4/5 mb-4 items-center">
            <div className="flex-1 text-center text-xl font-semibold">
              タスク一覧
            </div>
            <div className="flex gap-2">
              {isEditingAll ? (
                <>
                  <button
                    onClick={saveBulkEdit}
                    className="px-4 py-1 bg-blue-500 text-white rounded"
                  >
                    保存
                  </button>
                  <button
                    onClick={cancelBulkEdit}
                    className="px-4 py-1 bg-gray-400 text-white rounded"
                  >
                    キャンセル
                  </button>
                </>
              ) : (
                <button
                  onClick={startBulkEdit}
                  className="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer"
                >
                  タスク名編集
                </button>
              )}
              <Link
                href="/task-create"
                className="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                タスク作成
              </Link>
            </div>
          </div>

          {/* タスクリスト：左右２カラム */}
          <div className="flex w-4/5 gap-8">
            <div className="flex flex-col gap-6 w-1/2">
              {/* 左カラム */}
              {leftColumn.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  isEditingAll={isEditingAll}
                  editingName={editingNames[task.id] ?? task.name}
                  onNameChange={changeName}
                  selected={selectedTasks.includes(task.id)}
                  onSelectToggle={toggleSelect}
                />
              ))}
            </div>
            <div className="flex flex-col gap-6 w-1/2">
              {/* 右カラム */}
              {rightColumn.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  isEditingAll={isEditingAll}
                  editingName={editingNames[task.id] ?? task.name}
                  onNameChange={changeName}
                  selected={selectedTasks.includes(task.id)}
                  onSelectToggle={toggleSelect}
                />
              ))}
            </div>
          </div>

          {/* ステータス一括変更ボタン */}
          <div className="flex gap-2 mb-6 mt-6">
            <button
              onClick={() => handleStatusChange(1)}
              disabled={selectedTasks.length === 0}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300 cursor-pointer"
            >
              未着手にする
            </button>
            <button
              onClick={() => handleStatusChange(2)}
              disabled={selectedTasks.length === 0}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300 cursor-pointer"
            >
              着手にする
            </button>
            <button
              onClick={() => handleStatusChange(3)}
              disabled={selectedTasks.length === 0}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300 cursor-pointer"
            >
              完了にする
            </button>
          </div>
          {/* ページネーション */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </main>
      </div>
    </div>
  );
}
