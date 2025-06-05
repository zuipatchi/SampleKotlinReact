"use client";
import React, { useState } from "react";

// ログインフォーム
export default function Pgae(){
    // ユーザーが入力したメールアドレスを格納する変数
    const [email, setEmail] = useState("");
    // ユーザーが入力したパスワードを格納する変数
    const [password, setPassword] = useState("");
    // エラー内容を格納する変数
    const [error, setError] = useState<{ email?: string; password?: string }>({});
    
    // ログインボタンを押下すると発火するイベント
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("ログイン処理へ（ここを書き換えて本物の処理）");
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
            onChange={e => setEmail(e.target.value)}
          />
            {error.email && (
            <span className="text-sm text-red-600 mt-1 ml-4">{error.email}</span>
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
            onChange={e => setPassword(e.target.value)}
          />
          {error.password && (
            <span className="text-sm text-red-600 mt-1 ml-4">{error.password}</span>
          )}
        </div>
        {/* ログインボタン */}
        <button
          type="submit"
          className="bg-gray-200 text-gray-800 font-semibold py-2 px-8 text-lg shadow-sm hover:bg-gray-300 transition cursor-pointer"
        >
          ログイン
        </button>
      </form>
    </div>
    )
}