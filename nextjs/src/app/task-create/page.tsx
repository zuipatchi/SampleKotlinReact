"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

//カテゴリーの型
type Category = {
  name: string;
};

//タスクの型
type Task = {
  name: string;
  category: string;
  procedure: string;
  memo: string;
};

// エラーの型
type Errors = {
  name?: string;
  category?: string;
  procedure?: string;
  memo?: string;
};

// タスクを作成するフォーム
export default function TaskCreatePage() {
  // リダイレクト用  
  const router = useRouter();

  // タスクのstate
  const [task, setTask] = useState<Task>({
    name: "",
    category: "",
    procedure: "",
    memo: "",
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
    if (field === "category" && !value) {
      error = "カテゴリーは必須です";
    }
    if (field === "procedure" && value.length > 255) {
      error = "手順は255文字以内で入力してください";
    }
    if (field === "memo" && value.length > 255) {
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
    if (!task.category) {
      newErrors.category = "カテゴリーは必須です";
      valid = false;
    }
    if (task.procedure.length > 255) {
      newErrors.procedure = "手順は255文字以内で入力してください";
      valid = false;
    }
    if (task.memo.length > 255) {
      newErrors.memo = "備考は255文字以内で入力してください";
      valid = false;
    }
    setErrors(newErrors);
    return valid;
  }

  // ユーザーが入力すると実行される
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTask({ ...task, [name]: value });
    inputValidate(name, value);
  };

  // バリデーションチェックしてからAPIを叩く
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = submitValidate();
    if (!valid) return;
    // TODO: ここでAPIへタスクを送信
    alert("タスク作成: " + JSON.stringify(task, null, 2));
    router.push("/tasks");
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
            name="category"
            value={task.category}
            onChange={handleChange}
            required //null不可
          >
            <option value="">選択してください</option>
            {categories.map((cat, i) => (
              <option key={i} value={cat.name}>{cat.name}</option>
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
          {errors.memo && <span className="text-red-600 text-xs mt-1 ml-2">{errors.memo}</span>}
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
