"use client";
import { Header } from "../component/header";
import { Sidebar } from "../component/sidebar";
import { useEffect, useState } from 'react';
import { useRouter } from "next/navigation";
import Link from 'next/link';

// タスク型
type Task = {
  id: number;
  name: string;
};

// タスクの一覧を表示するページ
export default function Page() {
  // リダイレクトに使用
  const router = useRouter();
  // タスクのState
  const [tasks, setTasks] = useState<Task[]>([]);

  const getTasks = async(token: string) => {
    const res = await fetch("http://localhost:8080/task/get", {
      method:"GET",
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    if (res.ok) {
      const data = await res.json();
      setTasks(data);
    }
  }
  
  // ページ読み込み時のみ実行
  useEffect(() => {
    const token = localStorage.getItem('token')
    // トークを所持していればタスクを取得する、なければログイン画面に遷移
    if (token) {
      getTasks(token);
    } else {
      router.push("/login");
    } 
  }, []);


  // idが偶数と奇数で左右にタスクを分ける
  const leftColumn = tasks.filter((_, i) => i % 2 === 0);
  const rightColumn = tasks.filter((_, i) => i % 2 === 1);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-cyan-100 flex flex-col items-center pt-16">
          {/* タイトル */}
          <div className="flex w-4/5 mb-4">
            <div className="w-7/8 text-center text-xl font-semibold">タスク一覧</div>
            <div className="w-1/8 text-center text-xl font-semibold hover:underline">
              <Link href="/task-create" passHref>
                タスク作成
              </Link>
            </div>
          </div>
          {/* 2カラムのタスクリスト */}
          <div className="flex w-4/5 gap-8">
            {/* 左カラム */}
            <div className="flex flex-col gap-6 w-1/2">
              {leftColumn.map(task => (
                <Link href={`/tasks/${task.id}`} key={task.id}>
                  <div key={task.id} className="bg-gray-300 p-8 rounded">{task.name}</div>
                </Link>
              ))}
            </div>
            {/* 右カラム */}
            <div className="flex flex-col gap-6 w-1/2">
              {rightColumn.map(task => (
                <Link href={`/tasks/${task.id}`} key={task.id}>
                  <div key={task.id} className="bg-gray-300 p-8 rounded">{task.name}</div>
                </Link>  
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}