// components/Pagination.tsx
'use client';
import React from 'react';

// ページネーション用の props 型定義
// currentPage: 現在選択中のページ番号
// totalPages: 全ページ数
// onPageChange: ページ番号が変更されたときに呼ばれるコールバック
type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

// ページネーションコンポーネント
export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  // 1 から totalPages までのページ番号配列を作成
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex gap-2 mt-6">
      {/* 「前へ」ボタン */}
      <button
        disabled={currentPage === 1} // 1ページ目なら無効化
        onClick={() => onPageChange(currentPage - 1)} // 前のページへ移動
        className="px-2 py-1 bg-gray-200 rounded disabled:opacity-50 enabled:hover:cursor-pointer"
      >
        前へ
      </button>

      {/* ページ番号ボタン一覧 */}
      {pages.map((page) => {
        const isActive = page === currentPage; // 現在のページかどうか
        const baseClasses = 'px-2 py-1 rounded enabled:hover:cursor-pointer'; // 共通クラス
        const activeClasses = 'bg-blue-500 text-white'; // 選択中のページのクラス
        const inactiveClasses = 'bg-gray-200'; // 選択されていないページのクラス

        return (
          <button
            key={page}
            onClick={() => onPageChange(page)} // 指定のページへ移動
            className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`} // 条件でクラスを切り替え
          >
            {page}
          </button>
        );
      })}

      {/* 「次へ」ボタン */}
      <button
        disabled={currentPage === totalPages} // 最終ページなら無効化
        onClick={() => onPageChange(currentPage + 1)} // 次のページへ移動
        className="px-2 py-1 bg-gray-200 rounded disabled:opacity-50 enabled:hover:cursor-pointer"
      >
        次へ
      </button>
    </div>
  );
};
