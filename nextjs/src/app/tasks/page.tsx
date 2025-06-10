"use client";
import { Header } from "../component/header";
import { Sidebar } from "../component/sidebar";

// タスクの一覧を表示するページ
export default function Page() {
  // TODO: DBからタスクをとってくる
  // TODO: ログインチェック

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        {/* メイン */}
        <main className="flex-1 bg-cyan-100 flex flex-col items-center pt-16">
          {/* タイトル行 */}
          <div className="flex w-4/5 mb-4">
            <div className="w-7/8 text-center text-xl font-semibold">タスク一覧</div>
            <div className="w-1/8 text-center text-xl font-semibold">タスク作成</div>
          </div>
					{/*  TODO: タスクはべた書きしない */}
          {/* 2カラムのタスクリスト */}
          <div className="flex w-4/5 gap-8">
            {/* 左カラム */}
            <div className="flex flex-col gap-6 w-1/2">
              <div className="bg-gray-300 p-8 rounded">タスク名</div>
              <div className="bg-gray-300 p-8 rounded">タスク名</div>
              <div className="bg-gray-300 p-8 rounded">タスク名</div>
            </div>
            {/* 右カラム */}
            <div className="flex flex-col gap-6 w-1/2">
              <div className="bg-gray-300 p-8 rounded">タスク名</div>
              <div className="bg-gray-300 p-8 rounded">タスク名</div>
              <div className="bg-gray-300 p-8 rounded">タスク名</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
