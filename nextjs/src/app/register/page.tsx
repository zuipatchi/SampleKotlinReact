"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

// ユーザー情報を表示するフォーム
export default function Page(){
    const router = useRouter();
    // ユーザーが入力した名前を格納する変数
    const [name, setName] = useState("");
    // ユーザーが入力したメールアドレスを格納する変数
    const [email, setEmail] = useState("");
    // ユーザーが入力したパスワードを格納する変数
    const [password, setPassword] = useState("");
    // エラー内容を格納する変数
    const [error, setError] = useState<{name?: string; email?: string; password?: string; serverError?: string;}>({});
    
    // ログイン処理で行うバリデーション
    const validateRegister = (name: string, email: string, password: string) => {
        const errors: {name?: string; email?: string; password?: string} = {}
        // ユーザー名のバリデーション
        if (!name) {
            errors.name = "ユーザー名を入力してください";
        } else if (name.length > 20) {
            errors.name = "ユーザー名は20文字以下を入力してください"
        }

        // メールアドレスのバリデーション
        if (!email) {
            errors.email = "メールアドレスを入力してください";
        } else if (!/^[\w\-._]+@[\w\-._]+\.[A-Za-z]{2,}$/.test(email)) {
            errors.email = "メールアドレス形式で入力してください";
        } else if (email.length > 70) {
            errors.email = "メールアドレスは70文字以下を入力してください";
        }

        // パスワードのバリデーション
        if (!password) {
            errors.password = "パスワードを入力してください";
        } else if (password.length < 8) {
            errors.password = "パスワードは8桁以上を入力してください";
        }else if (password.length > 20) {
            errors.password =  "パスワードは20桁以下を入力してください";
        }

        return errors;
    }; 

    // Spring BootのAPIを呼んでユーザー登録を行う処理
    const createUser = async() => {
      // APIを叩く
      const res = await fetch('http://localhost:8080/user/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({name, password, email}),
      })

      // レスポンスの結果がokならログイン画面に遷移する
      // okでなければエラーメッセージをセットする
      if (res.ok) {
        alert('ユーザー登録が完了しました');
        router.push("/login");
      } else {
        let errText = await res.text();
        let errObj: any = {};
        // このエラーハンドリングはJSONが返ってこなかったときのことも考慮している
        try {
          errObj = JSON.parse(errText);
        } catch {
          errObj = { message: errText || "不明なエラー" };
        }
        setError(prev => ({
          ...prev,
          serverError: 'サーバーエラー: ' + (errObj.message || errText || "エラーが発生しました")
        }));
      }
    }

    // ログインボタンを押下すると発火するイベント
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // バリデーション処理
        const errors = validateRegister(name, email, password);

        setError(errors);

        // エラーメッセージがセットされていた場合は登録処理を行わない
        if (Object.keys(errors).length !== 0) return

        createUser();
  };

    return (
        <div className="min-h-screen flex items-center justify-center bg-cyan-100">
        <form 
            className="flex flex-col items-center space-y-6 w-full max-w-md"
            onSubmit={handleSubmit}
        >
        {/* ユーザー名入力 */}
        {error.name && (
            <div className="mb-0">
                <span className="text-sm text-red-600 mt-1 ml-4">{error.name}</span>
            </div>
        )}
        <div className="flex w-full bg-gray-200 px-6 py-3 items-center justify-between">
          <label htmlFor="name" className="text-lg font-medium">
            ユーザー名
          </label>
          <input
            id="name"
            type="name"
            className="ml-4 p-2 w-48 bg-white border-none outline-none"
            autoComplete="name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>
        {/* メールアドレス名入力 */}  
        {error.email && (
            <div  className="mb-0">
                <span className="text-sm text-red-600 mt-1 ml-4">{error.email}</span>
            </div>
        )}
        <div className="flex w-full bg-gray-200 px-6 py-3 items-center justify-between">
          <label htmlFor="email" className="text-lg font-medium">
            メールアドレス
          </label>
          <input
            id="email"
            type="email"
            className="ml-4 p-2 w-48 bg-white border-none outline-none"
            autoComplete="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        {/* パスワード入力 */}
        {error.password && (
            <div  className="mb-0">
                <span className="text-sm text-red-600 mt-1 ml-4">{error.password}</span>
            </div>
        )}
        <div className="flex w-full bg-gray-200 px-6 py-3 items-center justify-between">
          <label htmlFor="password" className="text-lg font-medium">
            パスワード
          </label>
          <input
            id="password"
            type="password"
            className="ml-4 p-2 w-48 bg-white border-none outline-none"
            autoComplete="current-password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        {error.serverError && (
            <div  className="mb-0">
                <span className="text-sm text-red-600 mt-1 ml-4">{error.serverError}</span>
            </div>
        )}
        {/* 登録ボタン */}
        <button
          type="submit"
          className="bg-gray-200 text-gray-800 font-semibold py-2 px-8 text-lg shadow-sm hover:bg-gray-300 transition cursor-pointer"
        >
          登録
        </button>
      </form>
    </div>
    )
}