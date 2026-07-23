# 車両詳細 (VehicleDetails) および 会社概要 (AboutUs) 実装計画

**Goal:** 不要となった `VehicleList.html` を削除し、画像デザイン通りに「車両詳細（`VehicleDetails.html`）」および「会社概要（`AboutUs.html`）」を新規構築する。また、トップページの車種カード全体のリンク化と、サイト内のナビゲーションリンクを更新する。

**Architecture:** ピュアHTMLとCSSによるレイアウト。車両詳細（スペック、料金、オプション、注意事項）および会社概要（店舗外観画像、会社情報テーブル、Google Map）をそれぞれの専用CSS（`VehicleDetails.css` / `AboutUs.css`）で綺麗にスタイリングし、レスポンシブ対応を行う。

**Tech Stack:** Vanilla HTML5, CSS3

## Global Constraints
- `html/VehicleList.html` は完全に削除する。
- サイト内すべての「車両・料金（または車両一覧）」のリンク先を `html/VehicleDetails.html` に変更する。
- トップページの車種カード全体をクリック可能なリンク (`<a>`) に変更する。
- 会社概要（`AboutUs.html`）に、生成された店舗外観画像 [about_us_shop.png](file:///c:/Users/Kouta/Desktop/モリジョビ/WEBサイトチーム開発演習/web-team-development-exercise/images/about_us_shop.png) を配置し、右カラムに「〒020-0402 岩手県盛岡市黒川９地割１－１」を示す Google Map 埋め込み iframe を実装する。

---

### Task 1: 既存ファイルの削除、ナビゲーションおよびトップ画面の更新

**Files:**
- Delete: `html/VehicleList.html`
- Modify: `js/common.js`
- Modify: `html/top.html`
- Modify: `css/top.css`

**Interfaces:**
- Consumes: None
- Produces: 既存の不要ページの削除、ナビゲーションの切り替え、トップ画面の車種カード全体のリンク化。

- [ ] **Step 1: `html/VehicleList.html` を削除する**
  PowerShell コマンドで `html/VehicleList.html` を強制削除する。

- [ ] **Step 2: `js/common.js` のナビゲーションリンクを変更する**
  ヘッダーの「車両・料金」のリンク先を `VehicleList.html` から `VehicleDetails.html` に変更する。
  ```javascript
  // js/common.js
  <li class="nav-item"><a href="/html/VehicleDetails.html">車両・料金</a></li>
  ```

- [ ] **Step 3: `html/top.html` の車種カード全体を `<a>` リンクに変更する**
  トップページの「車種・料金」グリッド内の4つの `.vehicle-card` を `div` から `a` タグに変更し、`href="VehicleDetails.html"` を指定する。中の `detail-link` は `a` から `span` に変更する。

- [ ] **Step 4: `css/top.css` の車両カードスタイルにテキストリンク解除を追加する**
  `css/top.css` 内の `.vehicle-card` に `text-decoration: none; color: inherit;` を追加して、リンク時の装飾（下線や色変化）を防止する。

- [ ] **Step 5: コミットする**
  ```bash
  git rm html/VehicleList.html
  git add js/common.js html/top.html css/top.css
  git commit -m "refactor: remove VehicleList.html, make top vehicle cards fully clickable, and update navigation link"
  ```

---

### Task 2: 車両詳細画面 (VehicleDetails) の HTML/CSS 実装

**Files:**
- Modify: `html/VehicleDetails.html`
- Create: `css/VehicleDetails.css`

**Interfaces:**
- Consumes: 画像アセット、Task 1 の更新
- Produces: 画像デザインに基づく「車両詳細（スペック、料金、オプション、注意事項）」のHTMLおよびスタイリング。

- [ ] **Step 1: `html/VehicleDetails.html` のマークアップを実装する**
  `<head>` に `../css/VehicleDetails.css` のリンクを追加し、`<body>` 内に車両詳細（ミニクーパースペック）、料金体系テーブル、オプション保証テーブル、2つのアクションボタン（車両一覧、お問い合わせ）、注意事項リストを配置する。

- [ ] **Step 2: `css/VehicleDetails.css` を新規作成・実装する**
  車両詳細ページのスタイリングを行う（2カラムレイアウト、スペック表、料金・オプションテーブル、丸みのないオレンジアクションボタン、注意事項の箇条書きスタイル、メディアクエリによるレスポンシブ対応）。

- [ ] **Step 3: コミットする**
  ```bash
  git add html/VehicleDetails.html css/VehicleDetails.css
  git commit -m "feat: implement HTML structure and CSS styling for VehicleDetails page"
  ```

---

### Task 3: 会社概要画面 (AboutUs) の HTML/CSS 実装

**Files:**
- Modify: `html/AboutUs.html`
- Create: `css/AboutUs.css`

**Interfaces:**
- Consumes: `images/about_us_shop.png`、Google Map iframe 埋め込みコード
- Produces: 店舗写真、会社情報テーブル、および Google Map 埋め込みがある「会社概要」画面のHTMLおよびスタイリング。

- [ ] **Step 1: `html/AboutUs.html` のマークアップを実装する**
  `<head>` に `../css/AboutUs.css` のリンクを追加し、`<body>` 内にメイン画像として `../images/about_us_shop.png` を配置する。
  その下部を左右2カラムに分け、左側には会社情報テーブル（会社名、所在地、創立年月、TEL、FAX、会社情報、代表者名、営業時間・定休日）、右側には「マップ」タイトルと Google Map 埋め込み iframe を配置する。

  **Google Map iframeコード:**
  ```html
  <iframe src="https://maps.google.com/maps?q=%E2%80%92020-0402%20%E5%B2%A9%E6%89%8B%E7%9C%8C%E7%9B%9B%E5%B2%A1%E5%B8%82%E9%BB%92%E5%B7%9D%EF%BC%99%E5%9C%B0%E5%89%B2%EF%BC%91%EF%BC%8D%EF%BC%91&t=&z=15&ie=UTF8&iwloc=&output=embed" width="100%" height="360" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  ```

- [ ] **Step 2: `css/AboutUs.css` を新規作成・実装する**
  （上記のCSSコードを記述する）

- [ ] **Step 3: コミットする**
  ```bash
  git add html/AboutUs.html css/AboutUs.css
  git commit -m "feat: implement HTML structure and CSS styling for AboutUs page including Google Map"
  ```

---

### Task 4: 動作検証

**Files:**
- Verify: `html/VehicleDetails.html`
- Verify: `html/AboutUs.html`

- [ ] **Step 1: ブラウザで表示を確認する**
- [ ] **Step 2: レスポンシブ表示を確認する**
