"use client";
import { Header } from "../component/header";
import { Sidebar } from "../component/sidebar";
import { useEffect } from "react";
import { useRouter } from "next/navigation";


// ユーザー情報を表示するユーザートップページ
export default function Page() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    // JWTトークンを所持していればユーザー名を取得、していなければログイン画面にリダイレクト
    if (token) {
      // TODO: ユーザー名を取得
    } else {
      router.push("/login");
    } 
  })
  // TODO: DBからユーザー名をとってくる
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        {/* メイン */}
        <main className="flex-1 bg-cyan-100 flex items-start justify-center pt-16">
          <div className="text-3xl font-bold">
            ようこそ
          </div>
        </main>
      </div>
    </div>
  );
}