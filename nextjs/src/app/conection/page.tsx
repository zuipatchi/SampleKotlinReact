'use client';
import React, { useState, useEffect } from 'react';

// Kotlin Spring bootと疎通確認するためのページ
export default function Page() {
  // Kotlinから送られてくるメッセージを格納する変数
  const [msg, setMsg] = useState<string>('Loading...');

  // APIを叩いてtextを取得し、msgに代入する
  useEffect(() => {
    fetch('http://localhost:8080/health')
      .then((res) => {
        if (!res.ok) throw new Error('HTTP status ' + res.status);
        return res.text();
      })
      .then((text) => setMsg(text))
      .catch((err) => setMsg('Error: ' + err.message));
  }, []);

  return (
    <div className="text-center m-8">
      <h1>バックエンド疎通チェック</h1>
      <p>
        レスポンス: <strong>{msg}</strong>
      </p>
    </div>
  );
}
