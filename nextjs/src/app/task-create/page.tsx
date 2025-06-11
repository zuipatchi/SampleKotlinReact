"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// タスクを作成するフォーム
export default function TaskCreatePage() {
  // リダイレクト用  
  const router = useRouter();

  const [task, setTask] = useState({
    name: "",
    category: "",
    procedure: "",
    memo: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: ここでAPI等へ送信
    alert("タスク作成: " + JSON.stringify(task, null, 2));
    router.push("/tasks");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-cyan-100 pt-10">
      <h2 className="text-2xl font-medium mb-6">タスク作成</h2>
      <form
        className="bg-gray-300 p-8 rounded-md shadow-md flex flex-col w-96"
        onSubmit={handleSubmit}
      >
        {/* タスク名 */}
        <div className="flex items-center mb-4 bg-gray-200 p-2 rounded">
          <label className="w-1/3 text-lg" htmlFor="name">
            タスク名
          </label>
          <input
            className="flex-1 p-2 border rounded bg-white border-none"
            type="text"
            id="name"
            name="name"
            value={task.name}
            onChange={handleChange}
            required
          />
        </div>
        {/* カテゴリー */}
        <div className="flex items-center mb-4 bg-gray-200 p-2 rounded">
          <label className="w-1/3 text-lg" htmlFor="category">
            カテゴリー
          </label>
          {/* TODO: セレクトボックスにする　値はDBから取得する */}
          <input
            className="flex-1 p-2 border rounded bg-white border-none"
            type="text"
            id="category"
            name="category"
            value={task.category}
            onChange={handleChange}
          />
        </div>
        {/* 手順 */}
        <div className="flex items-center mb-4 bg-gray-200 p-2 rounded">
          <label className="w-1/3 text-lg" htmlFor="procedure">
            手順
          </label>
          <input
            className="flex-1 p-2 border rounded bg-white border-none"
            type="text"
            id="procedure"
            name="procedure"
            value={task.procedure}
            onChange={handleChange}
          />
        </div>
        {/* 備考 */}
        <div className="flex items-center mb-6 bg-gray-200 p-2 rounded">
          <label className="w-1/3 text-lg" htmlFor="memo">
            備考
          </label>
          <input
            className="flex-1 p-2 border rounded bg-white border-none"
            type="text"
            id="memo"
            name="memo"
            value={task.memo}
            onChange={handleChange}
          />
        </div>
        {/* 作成ボタン */}
        <button
          type="submit"
          className="mx-auto px-8 py-2 bg-gray-200 rounded text-lg font-medium hover:bg-gray-400 transition"
        >
          作成
        </button>
      </form>
    </div>
  );
}
