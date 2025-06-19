'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

// ログインフォーム
export default function Pgae() {
  // リダイレクト用
  const router = useRouter();
  // ユーザーが入力したメールアドレスを格納する変数
  const [email, setEmail] = useState('');
  // ユーザーが入力したパスワードを格納する変数
  const [password, setPassword] = useState('');
  // エラー内容を格納する変数
  const [error, setError] = useState<{
    email?: string;
    password?: string;
    other?: string;
  }>({});

  // ログイン処理で行うバリデーション
  const validateLogin = (email: string, password: string) => {
    const errors: { email?: string; password?: string } = {};
    // メールアドレスのバリデーション
    if (!email) {
      errors.email = 'メールアドレスを入力してください';
    }

    // パスワードのバリデーション
    if (!password) {
      errors.password = 'パスワードを入力してください';
    }

    return errors;
  };

  // Spring BootのAPIを呼んでログインを行う処理
  const loginUser = async () => {
    // APIを叩く
    const res = await fetch('http://localhost:8080/user/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    //  レスポンスの結果がokならJWTトークンを取得した後にユーザートップに遷移する
    //  okでなければエラーメッセージをセットする
    if (res.ok) {
      const data = await res.json();
      if (data.token) localStorage.setItem('token', data.token);
      router.push('/user-top');
    } else {
      let msg = 'ログイン失敗';
      // このエラーハンドリングはJSONが返ってこなかったときのことも考慮している
      try {
        const err = await res.json();
        msg = err.message ? err.message : msg;
      } catch {
        // JSON以外が返ってきた場合
        msg = await res.text();
      }
      setError({ other: msg });
    }
  };

  // ログインボタンを押下すると発火するイベント
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // バリデーション
    const errors = validateLogin(email, password);
    setError(errors);

    if (Object.keys(errors).length !== 0) {
      return; // バリデーションエラーがあればログイン処理を呼び出さない
    }

    loginUser();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cyan-100">
      <form
        className="flex flex-col items-center space-y-6 w-full max-w-md"
        onSubmit={handleSubmit}
      >
        {/* メールアドレス */}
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
            onChange={(e) => setEmail(e.target.value)}
          />
          {error.email && (
            <span className="text-sm text-red-600 mt-1 ml-4">
              {error.email}
            </span>
          )}
        </div>
        {/* パスワード */}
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
            onChange={(e) => setPassword(e.target.value)}
          />
          {error.password && (
            <span className="text-sm text-red-600 mt-1 ml-4">
              {error.password}
            </span>
          )}
        </div>
        {/* その他のエラー */}
        {error.other && (
          <div className="text-sm text-red-600 mb-2">{error.other}</div>
        )}
        {/* ログインボタン */}
        <button
          type="submit"
          className="bg-gray-200 text-gray-800 font-semibold py-2 px-8 text-lg shadow-sm hover:bg-gray-300 transition cursor-pointer"
        >
          ログイン
        </button>
      </form>
    </div>
  );
}
