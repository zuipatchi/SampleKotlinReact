import Link from 'next/link';

// ヘッダーコンポーネント
export function Header() {
    // ログアウト処理を行うイベント
    const handleLogout = () => {
        // TODO: ログアウト処理を実装
        alert("ログアウトしました");
    }
  return (
    <header className="bg-gray-300 flex justify-between items-center px-8 py-4">
      <div className="text-2xl font-semibold">
        <Link href="/user-top">
          Next.JS Spring Boot Kotlin Sample
        </Link>
      </div>
      {/* ログアウトボタン */}
      <button
        className="text-xl cursor-pointer hover:underline focus:outline-none"
        onClick={handleLogout}
      >
        <div className="text-xl">ログアウト</div>
      </button>
    </header>
  );
}
