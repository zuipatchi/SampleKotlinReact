"use client";
import React from "react";
import Link from "next/link";

// タスクの基本情報を表す型定義
// id: 一意のタスク識別子
// name: タスク名
// statusName: 進捗状況を表す文字列
type Task = { id: number; name: string; statusName: string };

// TaskCard コンポーネントに渡す props の型定義
export type TaskCardProps = {
  // 表示対象のタスク情報
  task: Task;
  // 一括編集モードかどうか
  isEditingAll: boolean;
  // 編集中のタスク名
  editingName: string;
  // タスク名変更時に呼ばれるコールバック
  onNameChange: (id: number, name: string) => void;
  // このタスクが選択されているかどうか
  selected: boolean;
  // チェックボックスの toggle 時に呼ばれるコールバック
  onSelectToggle: (id: number) => void;
};

// TaskCard コンポーネント本体
export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  isEditingAll,
  editingName,
  onNameChange,
  selected,
  onSelectToggle,
}) => {
  // ■ 一括編集モード時の表示
  if (isEditingAll) {
    return (
      <div className="bg-gray-300 p-8 rounded w-full flex flex-col gap-4">
        {/* タスク名を編集できる入力フィールド */}
        <input
          type="text"
          value={editingName}
          onChange={(e) => onNameChange(task.id, e.target.value)}
          className="w-full border rounded px-2 py-1 font-semibold"
        />

        {/* ステータス変更用のチェックボックス */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={selected}
            onClick={(e) => e.stopPropagation()} // カード全体の click を阻止
            onChange={() => onSelectToggle(task.id)}
            className="h-5 w-5 bg-white rounded"
          />
          <span>ステータス：{task.statusName}</span>
        </div>
      </div>
    );
  }

  // ■ 通常モード時の表示
  return (
    <Link
      href={`/tasks/${task.id}`}  // タスク詳細ページへのリンク
      className="bg-gray-300 p-8 rounded w-full flex flex-col gap-4 no-underline hover:shadow-md cursor-pointer"
    >
      {/* タスク名を太字で表示 */}
      <div className="font-semibold">{task.name}</div>

      {/* ステータス変更に使用するチェックボックス */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <input
          type="checkbox"
          checked={selected}
          onClick={(e) => e.stopPropagation()} // リンク遷移を阻止
          onChange={() => onSelectToggle(task.id)}
          className="h-5 w-5 bg-white rounded"
        />
        <span>ステータス：{task.statusName}</span>
      </div>
    </Link>
  );
};
