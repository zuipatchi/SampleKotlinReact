'use client';
import { useState, FC } from 'react';

// TaskFilterProps: 親コンポーネントから渡される検索キーワードを受け取るコールバック関数を定義
type TaskFilterProps = {
  onSearch: (keyword: string) => void;
};

// TaskFilter コンポーネント
// タスク一覧をキーワードで絞り込むための入力欄と検索・リセットボタンを提供する
export const TaskFilter: FC<TaskFilterProps> = ({ onSearch }) => {
  // キーワード入力値を保持する state
  const [keyword, setKeyword] = useState('');

  // 検索ボタン押下時のハンドラ
  // トリムしたキーワードを onSearch に渡す
  const handleSearch = () => {
    onSearch(keyword.trim());
  };

  // リセットボタン押下時のハンドラ
  // キーワードをクリアし、フィルターを解除するために空文字を onSearch に渡す
  const handleReset = () => {
    setKeyword('');
    onSearch('');
  };

  return (
    <div className="w-2/5 mb-4 flex items-center gap-2">
      {/* 入力欄：キーワードを入力 */}
      <input
        type="text"
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
        placeholder="キーワードで絞り込み"
        className="flex-1 border px-3 py-2 rounded"
      />
      {/* 検索実行ボタン */}
      <button
        onClick={handleSearch}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        検索
      </button>
      {/* キーワードクリア＆フィルター解除ボタン */}
      <button
        onClick={handleReset}
        className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
      >
        リセット
      </button>
    </div>
  );
};
