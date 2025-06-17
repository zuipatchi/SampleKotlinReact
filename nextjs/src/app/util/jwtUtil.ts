import { useEffect } from "react";
import { useRouter } from "next/navigation";

// トークンをチェックして期限切れならtrueを返す
function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const now = Math.floor(Date.now() / 1000); // 現在時刻（秒）
    return payload.exp < now;
  } catch (e) {
    return true;
  }
}

// トークンが見つからないまたは期限ぎ手の場合はログイン画面に遷移する
export function useAuthGuard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token || isTokenExpired(token)) {
      localStorage.removeItem('token');
      router.push("/login");
    }
  }, [router]);
}
