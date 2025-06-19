// タスクを格納する型
export type Task = {
  name: string;
  categoryId: string;
  statusId: string;
  procedure: string;
  comment: string;
};

// エラーを格納する型
export type TaskInputErrors = {
  name?: string;
  categoryId?: string;
  statusId?: string;
  procedure?: string;
  comment?: string;
};

// 入力するたびに行うバリデーション
export function inputValidate(
  field: string,
  value: string
): string | undefined {
  if (field === 'name' && !value.trim()) {
    return 'タスク名は必須です';
  } else if (field === 'name' && value.length > 255) {
    return 'タスク名は255文字以内で入力してください';
  }
  if (field === 'categoryId' && value === '0') {
    return 'カテゴリーは必須です';
  }
  if (field === 'statusId' && value === '0') {
    return 'ステータスは必須です';
  }
  if (field === 'procedure' && value.length > 255) {
    return '手順は255文字以内で入力してください';
  }
  if (field === 'comment' && value.length > 255) {
    return '備考は255文字以内で入力してください';
  }
  return undefined;
}

// 送信前に行うバリデーション
export function submitValidate(input: Task): TaskInputErrors {
  const errors: TaskInputErrors = {};
  if (!input.name.trim()) {
    errors.name = 'タスク名は必須です';
  } else if (input.name.length > 255) {
    errors.name = 'タスク名は255文字以内で入力してください';
  }
  if (!input.categoryId || input.categoryId === '0') {
    errors.categoryId = 'カテゴリーは必須です';
  }
  if (!input.statusId || input.statusId === '0') {
    errors.statusId = 'ステータスは必須です';
  }
  if (input.procedure.length > 255) {
    errors.procedure = '手順は255文字以内で入力してください';
  }
  if (input.comment.length > 255) {
    errors.comment = '備考は255文字以内で入力してください';
  }
  return errors;
}

// タスク名一括変更で使うバリデーション
export function nameValidate(name: string): string {
  let error = '';
  if (!name.trim()) {
    error = 'タスク名は必須です';
  } else if (name.length > 255) {
    error = 'タスク名は255文字以内で入力してください';
  }
  return error;
}
