
"use client";
import Link from 'next/link';

// トップページを表示するためのコンポーネント
const Top: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-cyan-100">
      {/* タイトル */}
      <div className="text-center space-y-10">
        <h1 className="text-3xl font-medium tracking-wide mb-8">
          <span className='bg-gradient-to-r from-pink-500 via-yellow-400 via-green-400 to-blue-500 bg-clip-text text-transparent'>Next.js Spring Boot Kotlin</span>
          <span className="mx-4" />
          <span>サンプル</span>
        </h1>
        <div className="flex justify-center gap-8">
          {/* ログインボタン */}
            <Link href="/login" passHref>
              <button className="bg-gray-200 text-gray-800 font-semibold py-2 px-8 text-lg shadow-sm hover:bg-gray-300 transition w-full cursor-pointer">
                ログイン
              </button>
            </Link>
          {/* ユーザー登録ボタン */}
            <Link href="/register" passHref>
              <button className="bg-gray-200 text-gray-800 font-semibold py-2 px-8 text-lg shadow-sm hover:bg-gray-300 transition w-full cursor-pointer">
                登録
              </button>
            </Link>
        </div>
        {/* NEXT.JSのロゴ */}
        <div className='flex items-center justify-center'>
          <img src="/next.svg" alt="Logo" className='w-32 h-8' />
        </div>
      </div>
    </div>
  )
};

export default Top;
