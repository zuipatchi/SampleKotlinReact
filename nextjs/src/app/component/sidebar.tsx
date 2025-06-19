import Link from 'next/link';

// サイドバーコンポーネント
export function Sidebar() {
  return (
    <aside className="bg-gray-300 w-40 min-h-screen flex flex-col py-8 px-4 space-y-6 text-xl">
      <div>機能一覧</div>
      <Link
        href="/tasks"
        passHref
        className="text-lg cursor-pointer hover:underline focus:outline-none"
      >
        ・タスク一覧
      </Link>
    </aside>
  );
}
