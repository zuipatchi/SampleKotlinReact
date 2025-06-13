"use client";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";

// タスク詳細型
type TaskDetail = {
  id: number;
  taskId: number;
  name: string;
  categoryId: number;
  categoryName: string;
  procedure: string;
  comment: string;
};

// カテゴリー型
type Category = {
  id: number;
  name: string;
};

export default function TaskDetailPage() {
  const router = useRouter();
  const params = useParams();
  const taskId = params?.taskId;

  //タスク詳細state
  const [detail, setDetail] = useState<TaskDetail | null>(null);

  // 編集フォームstate
  const [name, setName] = useState("");
  const [procedure, setProcedure] = useState("");
  const [comment, setComment] = useState("");
  const [categoryId, setCategoryId] = useState(0);

  // カテゴリー一覧state
  const [categories, setCategories] = useState<Category[]>([]);

  // カテゴリー一覧取得（ページ読み込み時に最初に実行される）
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetch("http://localhost:8080/category/get", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch(() => setCategories([]));
  }, [router]);

  
  // タスク詳細取得（カテゴリー一覧を取得後に実行される）
  useEffect(() => {
    if (!categories.length || !taskId) return;
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetch(`http://localhost:8080/task/detail/${taskId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("取得失敗");
        return res.json();
      })
      .then((data: TaskDetail) => {
        setDetail(data);
        setName(data.name);
        setProcedure(data.procedure);
        setComment(data.comment);
        setCategoryId(data.categoryId);
      })
      .catch((e) => alert(e));
  }, [categories.length, taskId, router]);

  // ローディング画面
  if (categories.length === 0 || detail === null) return <div>Loading...</div>;

  //更新
  const handleUpdate = async () => {
    const token = localStorage.getItem("token");
    await fetch(`http://localhost:8080/task/update/${taskId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name,
        categoryId,
        procedure,
        comment,
      }),
    });
    alert("更新しました！");
  };

  //削除
  const handleDelete = async () => {
    if (!confirm("本当に削除しますか？")) return;
    const token = localStorage.getItem("token");
    await fetch(`http://localhost:8080/task/delete/${taskId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    alert("削除しました！");
    router.push("/tasks");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-cyan-100">
      <div className="bg-gray-300 p-8 rounded-md min-w-[340px]">
        <h2 className="text-center text-lg font-semibold mb-4">タスク詳細</h2>
        {/* タスク名 */}
        <div className="mb-4 flex items-center">
          <label className="w-24 font-bold">タスク名</label>
          <input
            className="flex-1 p-2 rounded bg-white"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        {/* カテゴリー（セレクトボックス） */}
        <div className="mb-4 flex items-center">
          <label className="w-24 font-bold">カテゴリー</label>
          <select
            className="flex-1 p-2 rounded bg-white"
            value={categoryId}
            onChange={(e) => setCategoryId(Number(e.target.value))}
          >
            <option value="">選択してください</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        {/* 手順 */}
        <div className="mb-4 flex items-center">
          <label className="w-24 font-bold">手順</label>
          <input
            className="flex-1 p-2 rounded bg-white"
            value={procedure}
            onChange={(e) => setProcedure(e.target.value)}
          />
        </div>
        {/* 備考 */}
        <div className="mb-6 flex items-center">
          <label className="w-24 font-bold">備考</label>
          <input
            className="flex-1 p-2 rounded bg-white"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>
        <div className="flex justify-between">
          <button
            className="bg-gray-400 px-6 py-2 rounded font-bold"
            onClick={handleDelete}
          >
            削除
          </button>
          <button
            className="bg-gray-400 px-6 py-2 rounded font-bold"
            onClick={handleUpdate}
          >
            更新
          </button>
        </div>
      </div>
    </div>
  );
}
