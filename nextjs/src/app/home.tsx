
"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Kotlin Spring bootと疎通確認するための仮のホームコンポーネント
const Home: React.FC = () => {
  const [msg, setMsg] = useState<string>('Loading...');

  useEffect(() => {
    fetch('http://localhost:8080/hello')
      .then(res => {
        if (!res.ok) throw new Error('HTTP status ' + res.status);
        return res.text();
      })
      .then(text => setMsg(text))
      .catch(err => setMsg('Error: ' + err.message));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>バックエンド疎通チェック</h1>
      <p>レスポンス: <strong>{msg}</strong></p>
      <Link href="login">ログイン</Link>
    </div>
  );
};

export default Home;
