# ベースイメージ
FROM node:18-alpine

# 作業ディレクトリ
WORKDIR /app

# 依存関係だけ先にコピーしてインストール（キャッシュ活用）
COPY package.json ./
RUN yarn install --frozen-lockfile

# ソースをコピー
COPY . .

# コンテナ内ファイルウォッチ用（※Linux 以外の場合）
ENV CHOKIDAR_USEPOLLING=true

# ホットリロード付きスタート
CMD ["yarn", "start"]
