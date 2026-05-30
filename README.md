# 旅行の思い出アプリ - Travel Memories

React学習用のサンプルアプリケーションです。  
**FSD（Feature-Sliced Design）** アーキテクチャを採用し、MUIとjson-serverを使っています。

---

## 技術スタック

| 技術 | 用途 |
|------|------|
| React 18 | UIライブラリ |
| Vite | ビルドツール・開発サーバー |
| MUI (Material UI) v5 | UIコンポーネントライブラリ |
| axios | HTTPクライアント |
| json-server | モックAPIサーバー |
| concurrently | 複数プロセスの並行起動 |

---

## 起動方法

```bash
# 依存パッケージのインストール（初回のみ）
npm install

# アプリとAPIサーバーを同時起動（推奨）
npm start

# 個別起動する場合
npm run dev      # Vite開発サーバー（http://localhost:5173）
npm run server   # json-server（http://localhost:3001）
```

---

## アーキテクチャ：FSD（Feature-Sliced Design）

このアプリはFSDというアーキテクチャパターンを採用しています。  

```
上位レイヤーは下位レイヤーに依存できるが、逆は禁止

app → pages → widgets → features → entities → shared
```

### レイヤー構成

```
src/
├── app/            # アプリ全体の初期化
│   ├── App.jsx                  ルートコンポーネント
│   └── providers/
│       └── AppThemeProvider.jsx  MUIテーマの適用
│
├── pages/          # ページ単位のレイアウト
│   └── MainPage/
│       └── index.jsx            レイアウト全体 + useStateでビュー管理
│
├── widgets/        # 表示に特化した独立したUIブロック
│   ├── AppHeader/               上部固定AppBar
│   ├── NavigationSidebar/       左サイドバーメニュー
│   ├── DashboardView/           ダッシュボード画面
│   ├── TripListView/            旅行一覧画面
│   └── TripDetailView/          旅行詳細画面
│
├── features/       # ユーザーアクションを伴う機能単位
│   ├── addTrip/
│   │   ├── model/useAddTrip.js  旅行追加ロジック
│   │   └── ui/AddTripForm.jsx   旅行追加フォーム
│   ├── deleteTrip/
│   │   └── model/useDeleteTrip.js
│   ├── addMemory/
│   │   ├── model/useAddMemory.js
│   │   └── ui/AddMemoryForm.jsx  思い出追加ダイアログ
│   └── deleteMemory/
│       └── model/useDeleteMemory.js
│
├── entities/       # ビジネスオブジェクトの定義
│   ├── trip/
│   │   ├── api/tripApi.js       旅行API（CRUD）
│   │   ├── model/useTrips.js    旅行データ管理
│   │   └── ui/TripCard.jsx      旅行カードコンポーネント
│   └── memory/
│       ├── api/memoryApi.js     思い出API（CRUD）
│       ├── model/useMemories.js 思い出データ管理
│       └── ui/MemoryCard.jsx    思い出カードコンポーネント
│
└── shared/         # 純粋な共有モジュール（どこからでも使える）
    ├── api/apiClient.js         axiosインスタンス
    ├── lib/formatDate.js        日付フォーマット関数
    └── ui/
        ├── LoadingSpinner.jsx   ローディング表示
        ├── ErrorMessage.jsx     エラー表示
        └── EmptyState.jsx       空状態表示
```

---

## データ設計

**db.json**がjson-serverのデータストアです。  
アプリを通じた操作（追加・削除）がこのファイルに直接書き込まれます。

### trips（旅行）

| フィールド | 型 | 説明 |
|-----------|-----|------|
| id | number | 一意ID（json-serverが自動付与） |
| title | string | 旅行タイトル |
| destination | string | 旅行先 |
| startDate | string | 開始日（ISO形式: YYYY-MM-DD） |
| endDate | string | 終了日（ISO形式: YYYY-MM-DD） |
| description | string | 旅行の説明 |
| coverImage | string | カバー画像URL |
| tags | string[] | タグの配列 |

### memories（思い出）

| フィールド | 型 | 説明 |
|-----------|-----|------|
| id | number | 一意ID |
| tripId | number | 紐づく旅行のID（外部キー相当） |
| title | string | 思い出タイトル |
| description | string | 説明 |
| date | string | 日付（ISO形式） |
| imageUrl | string | 画像URL |
| tags | string[] | タグの配列 |

### APIエンドポイント（json-server ポート3001）

```
GET    /trips              全旅行を取得
POST   /trips              旅行を追加
DELETE /trips/:id          旅行を削除

GET    /memories?tripId=1  特定旅行の思い出を取得
GET    /memories           全思い出を取得
POST   /memories           思い出を追加
DELETE /memories/:id       思い出を削除
```

---

## 画面構成とビュー切り替えの仕組み

このアプリはReact Routerなどのルーティングを使用しません。  
代わりに`MainPage`コンポーネントの`useState`でビュー名を管理し、`switch`文で表示コンポーネントを切り替えます。

```jsx
// MainPage/index.jsx（概念コード）
const [currentView, setCurrentView] = useState('dashboard')

const renderContent = () => {
  switch (currentView) {
    case 'dashboard':  return <DashboardView />
    case 'trips':      return <TripListView />
    case 'addTrip':    return <AddTripForm />
    case 'tripDetail': return <TripDetailView trip={selectedTrip} />
  }
}
```

### 画面一覧

| ビュー名 | 説明 | 遷移元 |
|---------|------|--------|
| dashboard | 統計サマリーと最近の旅行一覧 | サイドバー |
| trips | 全旅行のカードグリッド表示 | サイドバー |
| addTrip | 旅行追加フォーム | サイドバー |
| tripDetail | 旅行詳細と思い出一覧 | 旅行カードクリック |

---

## Reactの学習ポイント

このアプリで学べる主なReactのパターン：

1. **useStateによる状態管理** - ビュー切り替え、フォーム入力値、ダイアログ表示
2. **useEffectによる副作用** - コンポーネントマウント時のAPIデータ取得
3. **useCallbackによる参照安定化** - fetchTrips関数の安定化でuseEffect無限ループを防ぐ
4. **カスタムフック** - ロジックとUIの分離（`useTrips`, `useAddTrip`など）
5. **コンポーネントの合成** - FSDの各レイヤーを積み重ねた設計
6. **Props / コールバック** - 親から子へのデータ渡しとイベント通知
7. **条件付きレンダリング** - loading/error/emptyの状態に応じた表示
8. **非同期処理** - async/await + try/catch/finally

---
