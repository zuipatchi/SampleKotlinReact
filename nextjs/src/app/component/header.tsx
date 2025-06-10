import Link from 'next/link';
import { useRouter } from "next/navigation";

// ヘッダーコンポーネント
export function Header() {
  const router = useRouter();

  // ログアウト処理を行うイベント
  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push("/");
  }
  return (
    <header className="bg-gray-300 flex justify-between items-center px-8 py-4">
      <div className="text-2xl font-semibold">
        {/* ユーザートップに遷移するロゴ */}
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
