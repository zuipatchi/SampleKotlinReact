"use client";
import { Header } from "../component/header";
import { Sidebar } from "../component/sidebar";

// ユーザー情報を表示するユーザートップページ
export default function Page() {

  // TODO: DBからユーザー名をとってくる
  // TODO: ログインチェック
  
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