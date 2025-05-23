# sample_kotlin_react
React + Kotlin Spring bootによるWebアプリケーション（CRUD）のサンプル

## Docker環境
### gradlewをビルド
```
cd backend
./gradlew build
```
### node_modulesをビルド
```
cd frontend
npm install
```

### 開発環境を立ち上げる
```
docker compose up -d
```
Dockerの起動が確認出来たらhttp://localhost:3000にアクセスできるようになります。

## 開発時のTips
### ソースコードの反映方法
- Reactはホットリロード可能
- Spring bootは再ビルドを行う
```
docker compose down
docker compose build --no-cache backend
docker compose up -d
```