"use client";
import { Header } from "../component/header";
import { Sidebar } from "../component/sidebar";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// ユーザー情報を表示するユーザートップページ
export default function Page() {
  // リダイレクト用
  const router = useRouter();

  // ユーザーネームを格納する変数
  const [name, setName] = useState("");

  // ユーザーネーム取得
  const getUsername = async (token: string) => {
    const res = await fetch("http://localhost:8080/user/name", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      }
    });
    // responseがOKならユーザーネームをセット
    if (res.ok) {
      const user = await res.json();
      setName(user.name);
    } else {
      setName("ゲスト");
    }
  };

  // ページ読み込み時のみ実行
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      getUsername(token);
    } else {
      router.push("/login");
    }
  }, [router]); 

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        {/* メイン */}
        <main className="flex-1 bg-cyan-100 flex items-start justify-center pt-16">
          <div className="text-3xl font-bold">
            ようこそ {name ? name : "ゲスト"} さん
          </div>
        </main>
      </div>
    </div>
  );
}
