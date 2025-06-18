"use client";
import { Header } from "../component/header";
import { Sidebar } from "../component/sidebar";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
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

  // 一括編集モード & 各タスク名の編集文字列を保持するstate
  const [isEditingAll, setIsEditingAll] = useState(false);
  const [editingNames, setEditingNames] = useState<Record<number, string>>({});

  // 全てのタスクを取得
  const getTasks = useCallback(
    async (token: string) => {
      const res = await fetch("http://localhost:8080/task/get", {
        method: "GET",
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
    const token = localStorage.getItem("token");
    if (token) getTasks(token);
  }, [getTasks]);

  // ページング計算
  const indexOfLast = currentPage * tasksPerPage;
  const indexOfFirst = indexOfLast - tasksPerPage;
  const currentTasks = tasks.slice(indexOfFirst, indexOfLast);

  // idが偶数の場合に左カラム、奇数の場合に右にカラムに表示する
  const leftColumn  = currentTasks.filter((_, i) => i % 2 === 0);
  const rightColumn = currentTasks.filter((_, i) => i % 2 === 1);
  const totalPages = Math.ceil(tasks.length / tasksPerPage);

  // チェックされたタスクのステータスを一括変更
  const handleStatusChange = useCallback(
    async (statusId: number) => {
      const token = localStorage.getItem("token");
      if (!token || selectedTasks.length === 0) return;

      const res = await fetch("http://localhost:8080/task/update/status", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ids: selectedTasks, statusId }),
      });
      if (res.ok) {
      // タスクを再取得して画面を更新
        await getTasks(token);
      // 全てのタスクのチェックを解除
        setSelectedTasks([]);
      } else {
        alert("ステータス更新に失敗しました");
      }
    },
    [selectedTasks, getTasks]
  );

  // 一括編集開始
  const startBulkEdit = () => {
    const copy: Record<number, string> = {};
    tasks.forEach((t) => {
      copy[t.id] = t.name;
    });
    setEditingNames(copy);
    setIsEditingAll(true);
  };

  // 一括編集キャンセル
  const cancelBulkEdit = () => {
    setIsEditingAll(false);
    setEditingNames({});
  };

  // 一括編集保存
  const saveBulkEdit = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    await Promise.all(
      Object.entries(editingNames).map(async ([id, name]) => {
        await fetch("http://localhost:8080/task/update/name", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ id: Number(id), name }),
        });
      })
    );
    await getTasks(token);
    cancelBulkEdit();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-cyan-100 flex flex-col items-center pt-16">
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
                  className="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 hover:cursor-pointer"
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

          {/* 2カラムのタスクリスト */}
          <div className="flex w-4/5 gap-8">
            {/* 左カラム */}
            <div className="flex flex-col gap-6 w-1/2">
              {leftColumn.map((task) => {
                if (isEditingAll) {
                  // 一括編集モード：リンクなし
                  return (
                    <div
                      key={task.id}
                      className="
                        bg-gray-300 p-8 rounded w-full
                        flex flex-col gap-4
                      "
                    >
                      {/* タスク名編集input フィールド*/}
                      <input
                        type="text"
                        value={editingNames[task.id] ?? ""}
                        onChange={(e) =>
                          setEditingNames((prev) => ({
                            ...prev,
                            [task.id]: e.target.value,
                          }))
                        }
                        className="w-full border rounded px-2 py-1 font-semibold"
                      />

                      {/* チェック＋ステータス */}
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <input
                          type="checkbox"
                          checked={selectedTasks.includes(task.id)}
                          onClick={(e) => e.stopPropagation()}
                          onChange={() => {
                            setSelectedTasks((prev) =>
                              prev.includes(task.id)
                                ? prev.filter((x) => x !== task.id)
                                : [...prev, task.id]
                            );
                          }}
                          className="h-5 w-5 bg-white rounded"
                        />
                        <span>ステータス：{task.statusName}</span>
                      </div>
                    </div>
                  );
                } else {
                  // 通常モード：カード全体をリンク
                  return (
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
                            setSelectedTasks((prev) =>
                              prev.includes(task.id)
                                ? prev.filter((x) => x !== task.id)
                                : [...prev, task.id]
                            );
                          }}
                          className="h-5 w-5 bg-white rounded"
                        />
                        <span>ステータス：{task.statusName}</span>
                      </div>
                    </Link>
                  );
                }
              })}
            </div>

            {/* 右カラム */}
            <div className="flex flex-col gap-6 w-1/2">
              {rightColumn.map((task) => {
                if (isEditingAll) {
                  // 一括編集モード：リンクなし
                  return (
                    <div
                      key={task.id}
                      className="
                        bg-gray-300 p-8 rounded w-full
                        flex flex-col gap-4
                      "
                    >
                      {/* タスク名編集時は input フィールド */}
                      <input
                        type="text"
                        value={editingNames[task.id] ?? ""}
                        onChange={(e) =>
                          setEditingNames((prev) => ({
                            ...prev,
                            [task.id]: e.target.value,
                          }))
                        }
                        className="w-full border rounded px-2 py-1 font-semibold"
                      />

                      {/* チェック＋ステータス */}
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <input
                          type="checkbox"
                          checked={selectedTasks.includes(task.id)}
                          onClick={(e) => e.stopPropagation()}
                          onChange={() => {
                            setSelectedTasks((prev) =>
                              prev.includes(task.id)
                                ? prev.filter((x) => x !== task.id)
                                : [...prev, task.id]
                            );
                          }}
                          className="h-5 w-5 bg-white rounded"
                        />
                        <span>ステータス：{task.statusName}</span>
                      </div>
                    </div>
                  );
                } else {
                  // 通常モード：カード全体をリンクに
                  return (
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
                            setSelectedTasks((prev) =>
                              prev.includes(task.id)
                                ? prev.filter((x) => x !== task.id)
                                : [...prev, task.id]
                            );
                          }}
                          className="h-5 w-5 bg-white rounded"
                        />
                        <span>ステータス：{task.statusName}</span>
                      </div>
                    </Link>
                  );
                }
              })}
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
                  currentPage === i + 1 ? "bg-blue-500 text-white" : "bg-gray-200"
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
