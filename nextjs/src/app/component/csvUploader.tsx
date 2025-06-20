import React, { useState } from 'react';
import Papa from 'papaparse';
import { submitValidate } from '../util/taskValidators';

// CSVの1行を定義する型
export type CsvRow = {
  name: string;
  categoryId: number;
  statusId: number;
  procedure: string;
  comment: string;
};

interface CsvUploadProps {
  /** バルク作成APIのエンドポイントURL */
  endpoint: string;
  /** インポート完了後に呼び出されるコールバック */
  onUploaded?: () => void;
}

// CSVを読み込んでアップロードするボタンコンポーネント
export const CsvUpload: React.FC<CsvUploadProps> = ({ endpoint, onUploaded }) => {
  // ファイルを保持するstate
	const [file, setFile] = useState<File | null>(null);

	// エラーの内容を格納するstate
  const [error, setError] = useState<string>('');

	// CSVファイルのロード状況を管理するstate
  const [loading, setLoading] = useState(false);

	// ファイルを取得する
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    setFile(e.target.files?.[0] ?? null);
  };

	// アップロードボタンが押されたときのイベント
  const parseAndUpload = () => {
    if (!file) {
      setError('CSVファイルを選択してください');
      return;
    }
		// CSVファイルをアップロード中
    setLoading(true);

    Papa.parse<{ name: string; categoryId: string; statusId: string; procedure: string; comment: string }>(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          // ヘッダーの重複行と空行があれば除去
          const filtered = results.data.filter(
            (r) => !(r.name === 'name' && r.categoryId === 'categoryId')
          );

          // 文字列のままバリデーションを行う
          filtered.forEach((r, idx) => {
            const errors = submitValidate({
              name: r.name,
              categoryId: r.categoryId,
              statusId: r.statusId,
              procedure: r.procedure,
              comment: r.comment,
            });
            if (Object.keys(errors).length > 0) {
              throw new Error(
                `CSV行 ${idx + 2} エラー: ${Object.values(errors).join(', ')}`
              );
            }
          });

          // CsvRow 型に変換
          const rows: CsvRow[] = filtered.map((r) => ({
            name: r.name.trim(),
            categoryId: Number(r.categoryId),
            statusId: Number(r.statusId),
            procedure: r.procedure.trim(),
            comment: r.comment.trim(),
          }));

          // APIを叩く
          const token = localStorage.getItem('token');
          if (!token) throw new Error('トークンが見つかりません');
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ tasks: rows }),
          });
          if (!res.ok) {
            const text = await res.text();
            throw new Error(text || 'アップロード失敗');
          }

          // 成功時
          setFile(null);
          onUploaded && onUploaded();
        } catch (e: any) {
          setError(e.message);
        } finally {
					// ファイルのアップロード終了
          setLoading(false);
        }
      },
      error: (err) => {
        setError(`CSV解析エラー: ${err.message}`);
				// ファイルのアップロード終了
        setLoading(false);
      },
    });
  };

  return (
    <div className="flex flex-col items-start gap-2">
      {/* エラーをファイル入力上部に表示 */}
      {error && <div className="text-sm text-red-600">{error}</div>}

      {/* 非表示 input + カスタムラベル */}
      <input
        id="csv-file"
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleFileChange}
      />
      <div className="flex items-center gap-2 w-full">
        <label
          htmlFor="csv-file"
          className="px-2 py-1 border rounded cursor-pointer bg-white text-gray-700"
        >
          {file ? file.name : 'ファイルを選択してください'}
        </label>
        <button
          onClick={parseAndUpload}
          disabled={!file || loading}
          className="px-4 py-1 bg-blue-500 text-white rounded disabled:opacity-50 hover:bg-blue-600"
        >
          {loading ? 'アップロード中…' : 'CSVアップロード'}
        </button>
      </div>
    </div>
  );
};
