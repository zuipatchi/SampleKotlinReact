"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

//カテゴリーの型
type Category = {
  id: number;
  name: string;
};

//タスクの型
type Task = {
  name: string;
  categoryId: string;
  procedure: string;
  comment: string;
};

// エラーの型
type Errors = {
  name?: string;
  category?: string;
  procedure?: string;
  comment?: string;
};

// タスクを作成するフォーム
export default function TaskCreatePage() {
  // リダイレクト用  
  const router = useRouter();

  // タスクのstate
  const [task, setTask] = useState<Task>({
    name: "",
    categoryId: "0",
    procedure: "",
    comment: "",
  });

  // カテゴリー一覧のstate
  const [categories, setCategories] = useState<Category[]>([]);
  // バリデーションエラーのstate
  const [errors, setErrors] = useState<Errors>({});

  // 入力のたびにバリデーション
  const inputValidate = (field: string, value: string) => {
    let error = undefined;
    if (field === "name" && !value.trim()) {
      error = "タスク名は必須です";
    } else if (field === "name" && value.length > 255){
      error = "タスク名は255文字以内で入力してください";
    }
    if (field === "categoryId" && !value) {
      error = "カテゴリーは必須です";
    }
    if (field === "procedure" && value.length > 255) {
      error = "手順は255文字以内で入力してください";
    }
    if (field === "comment" && value.length > 255) {
      error = "備考は255文字以内で入力してください";
    }
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  // 送信前のバリデーション
  const submitValidate = () :boolean => {
    let valid = true;
    const newErrors: Errors = {};
    if (!task.name.trim()) {
      newErrors.name = "タスク名は必須です";
      valid = false;
    }else if (task.name.length > 255){
      newErrors.name = "タスク名は255文字以内で入力してください"
      valid = false;
    }
    if (!task.categoryId || task.categoryId === "0") {
      newErrors.category = "カテゴリーは必須です";
      valid = false;
    }
    if (task.procedure.length > 255) {
      newErrors.procedure = "手順は255文字以内で入力してください";
      valid = false;
    }
    if (task.comment.length > 255) {
      newErrors.comment = "備考は255文字以内で入力してください";
      valid = false;
    }
    setErrors(newErrors);
    return valid;
  }

  // ユーザーが入力すると実行される
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTask({
      ...task,
      [name]: value,
    });
    inputValidate(name, value);
  };

  // バリデーションチェックしてからAPIを叩く
  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault();
    const valid = submitValidate();
    if (!valid) return;
    const token = localStorage.getItem('token');
    try {
    const res = await fetch("http://localhost:8080/task/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: task.name,
        categoryId: Number(task.categoryId),
        procedure: task.procedure,
        comment: task.comment
      }),
    });
    if (!res.ok) throw new Error(await res.text());
    // 登録成功時は遷移など
    router.push("/tasks");
  } catch (err) {
    alert("登録失敗: " + err);
  }
  };

  // ページ読み込み時のみ実行
  useEffect(() => {
    const token = localStorage.getItem('token')
    // トークを所持していなければログイン画面に遷移
    if (!token) {
      router.push("/login");
      return;
    }
    // カテゴリー取得
    fetch("http://localhost:8080/category/get", {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        // 配列だったらそのまま
        if (Array.isArray(data)) {
          setCategories(data);
        }
        // オブジェクトならプロパティから取り出す
        else if (Array.isArray(data.categories)) {
          setCategories(data.categories);
        }
        // どちらでもなければ空配列
        else {
          setCategories([]);
        }
      })
      .catch(err => {
        console.error(err);
      });

  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-cyan-100 pt-10">
      <h2 className="text-2xl font-medium mb-6">タスク作成</h2>
      <form
        className="bg-gray-300 p-8 rounded-md shadow-md flex flex-col w-96"
        onSubmit={handleSubmit}
      >
        {/* エラー表示 */}
        {Object.values(errors).some((e) => e) && (
          <div className="mb-4 text-red-600 text-sm">
            入力内容に誤りがあります。修正してください。
          </div>
        )}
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
            required //null不可
          />
          {errors.name && <span className="text-red-600 text-xs mt-1 ml-2">{errors.name}</span>}
        </div>
        {/* カテゴリー */}
        <div className="flex items-center mb-4 bg-gray-200 p-2 rounded">
          <label className="w-1/3 text-lg" htmlFor="category">
            カテゴリー
          </label>
          <select
            className="flex-1 p-2 border rounded bg-white border-none"
            id="category"
            name="categoryId"
            value={task.categoryId}
            onChange={handleChange}
            required
          >
            <option value="0">選択してください</option>
            {categories.map((cat, i) => (
              <option key={i} value={String(cat.id)}>{cat.name}</option>   // ←ここ
            ))}
          </select>
          {errors.category && <span className="text-red-600 text-xs mt-1 ml-2">{errors.category}</span>}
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
          {errors.procedure && <span className="text-red-600 text-xs mt-1 ml-2">{errors.procedure}</span>}
        </div>
        {/* 備考 */}
        <div className="flex items-center mb-6 bg-gray-200 p-2 rounded">
          <label className="w-1/3 text-lg" htmlFor="comment">
            備考
          </label>
          <input
            className="flex-1 p-2 border rounded bg-white border-none"
            type="text"
            id="comment"
            name="comment"
            value={task.comment}
            onChange={handleChange}
          />
          {errors.comment && <span className="text-red-600 text-xs mt-1 ml-2">{errors.comment}</span>}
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
