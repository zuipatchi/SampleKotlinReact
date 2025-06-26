# sample_kotlin_react
React + Kotlin Spring bootによるWebアプリケーション（CRUD）のサンプル

## Docker環境構築方法
1. gradlewをビルド
```
cd backend
./gradlew build -x test
```
2. node_modulesをビルド
```
cd nextjs
npm install
```

3. 開発環境を立ち上げる
```
docker compose up -d
```
Dockerの起動が確認出来たらhttp://localhost:3000にアクセスできるようになります。

## 開発時のTips
### ソースコードの反映方法
- Nextjsはホットリロード可能
- Spring bootは再ビルドを行う
```
docker compose down 
docker compose build backend
docker compose up
```

## 機能概要
### 基本機能(設計書に記載あり)
- ユーザー登録
- ログイン
- タスクの一覧表示
- タスクの詳細表示
- タスクの変更
- タスクの削除

基本機能は設計書に記載があります。
https://drive.google.com/drive/folders/1yV0OgWrv8y4uPLx7C61kKnF2G5PwICfE

### レベルアップ機能（設計書に記載なし）
- 楽観ロック
- ページネーション　
- ステータス保持:　タスクが「未着手」、「着手」、「完了」の3つのステータスを保持するカラムを追加
- ステータス一括変更：　タスク一覧画面で選択したステータスを変更する機能 該当リンク /tasks
- タスク名一括変更：　タスク一覧画面でタスク名を変更する機能 該当リンク /tasks
- タスクの詳細情報をPDFファイルでダウンロードする機能： 該当リンク /tasks/{id}
- CSVファイルを読み込んでタスクを作成する機能 該当リンク /tasks
  - CSVファイルの例
  ```
  name,categoryId,statusId,procedure,comment
  タスク1,1,1,手順1,備考1
  ```
  カテゴリーIDの規則
  - 1 : カテゴリA
  - 2 : カテゴリB
  - 3 : カテゴリC

  ステータスIDの規則
  - 1 : 未着手
  - 2 : 着手
  - 3 : 完了
- タスクの検索機能：キーワードが含まれるタスクのみを表示する機能 該当リンク /tasks

### 未実装の機能
- タスク一覧でタスクの検索、絞り込み機能
- ページネーションで使う最初のページと最後のページへのリンク
- 全てのタスクをCSV形式でダウンロードする機能
- すでに削除されたタスクに対する処理を行おうとしたときのエラーハンドリング