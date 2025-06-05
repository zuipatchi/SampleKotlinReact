// サイドバーコンポーネント
export function Sidebar() {
  return (
    <aside className="bg-gray-300 w-40 min-h-screen flex flex-col py-8 px-4 space-y-6 text-lg">
      <div>機能一覧</div>
      {/* TODO: タスク一覧画面へのリンクにする */}
      <div>タスク</div>
    </aside>
  );
}