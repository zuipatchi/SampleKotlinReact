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
docker compose build --no-cache backend
docker compose up -d
```
