# 車両詳細画面 (VehicleDetails) 新規作成・VehicleList 削除・カードリンク化 実装計画

**Goal:** 不要となった `VehicleList.html` を削除し、ご提示いただいた画像のデザインに沿って「車両詳細」ページ (`VehicleDetails.html`) を新規構築する。また、トップページの車種・料金カード全体をリンク化し、ナビゲーション全体を更新する。

**Architecture:** ピュアHTMLとCSSによるレイアウト。トップページの各車種カード `div.vehicle-card` を `a.vehicle-card` リンクに変更し、詳細ページへ遷移可能とする。車両詳細スペック、料金表、オプション保証テーブルをテーブル要素またはCSS Gridで正確に再現し、レスポンシブ対応も実装する。

**Tech Stack:** Vanilla HTML5, CSS3

## Global Constraints
- `html/VehicleList.html` は完全に削除する。
- ナビゲーションヘッダーおよびトップ画面内の各種「車両・料金（車両一覧）」へのリンク先を `html/VehicleDetails.html` に変更する。
- トップページの車種カード自体（枠全体）をクリック可能なリンク (`<a>`) に変更し、`VehicleDetails.html` に遷移するようにする。
- 車両詳細のメイン画像やサムネイル画像には、既存のミニクーパーの画像 [slide1.png](file:///c:/Users/Kouta/Desktop/モリジョビ/WEBサイトチーム開発演習/web-team-development-exercise/images/top/slide1.png) を再利用する。「車内写真」のサムネイルはCSSでグレーのプレースホルダーボックスとして再現する。

---

### Task 1: 既存ファイルの削除とナビゲーション・カードリンク化の更新

**Files:**
- Delete: `html/VehicleList.html`
- Modify: `js/common.js`
- Modify: `html/top.html`
- Modify: `css/top.css`

**Interfaces:**
- Consumes: None
- Produces: `VehicleList.html` の削除と、各ナビゲーション・トップページの車両カード全体のリンク化 (`html/VehicleDetails.html` への差し替え)。

- [ ] **Step 1: `html/VehicleList.html` を削除する**
  PowerShell で `Remove-Item` を使用してファイルを削除する。
  コマンド: `Remove-Item c:\Users\Kouta\Desktop\モリジョビ\WEBサイトチーム開発演習\web-team-development-exercise\html\VehicleList.html -Force`

- [ ] **Step 2: `js/common.js` のナビゲーションリンクを変更する**
  ヘッダーの「車両・料金」のリンク先を `VehicleList.html` から `VehicleDetails.html` に変更する。
  ```javascript
  // js/common.js (25行目)
  <li class="nav-item"><a href="/html/VehicleDetails.html">車両・料金</a></li>
  ```

- [ ] **Step 3: `html/top.html` の車両カード全体をリンクタグ `<a>` に変更する**
  トップページの「車種・料金」グリッド内の4つの `.vehicle-card` を `div` から `a` タグに変更し、`href="VehicleDetails.html"` を指定する。また、中の `detail-link` は `a` から `span` に変更して入れ子構造を避ける。

  対象マークアップ:
  ```html
  <div class="vehicles-grid">
      <!-- カード 1 -->
      <a href="VehicleDetails.html" class="vehicle-card">
          <div class="card-image" style="background-image: url('../images/top/slide1.png');"></div>
          <div class="card-line"></div>
          <div class="card-content">
              <h3 class="vehicle-name">MINI COOPER SE</h3>
              <p class="vehicle-price">11,000<span class="currency">円〜</span></p>
              <span class="detail-link">詳細を見る &gt;</span>
          </div>
      </a>
      <!-- (カード2〜4も同様に a タグに変更する) -->
  </div>
  ```

- [ ] **Step 4: `css/top.css` の車両カードスタイルにテキストリンク解除を追加する**
  `css/top.css` 内の `.vehicle-card` に `text-decoration: none; color: inherit;` を追加する。
  ```css
  .vehicle-card {
      ...
      text-decoration: none;
      color: inherit;
  }
  ```

- [ ] **Step 5: コミットする**
  ```bash
  git rm html/VehicleList.html
  git add js/common.js html/top.html css/top.css
  git commit -m "refactor: remove VehicleList.html, make top vehicle cards fully clickable, and update navigation to VehicleDetails.html"
  ```

---

### Task 2: HTMLマークアップの実装

**Files:**
- Modify: `html/VehicleDetails.html`

**Interfaces:**
- Consumes: Task 1 の削除・更新処理、画像アセット
- Produces: 画像デザインに基づく「車両詳細」「料金体系」「オプション保証」「注意事項」のHTML構造。

- [ ] **Step 1: `html/VehicleDetails.html` の `<head>` に専用CSSの読み込みを追加する**
  ```html
  <link rel="stylesheet" href="../css/VehicleDetails.css">
  ```

- [ ] **Step 2: `<main>` タグを追加し、全体のHTMLマークアップを実装する**
  以下のHTML構造を `html/VehicleDetails.html` の `<body>` 内（ヘッダーとフッターの間）に挿入する。

  ```html
  <main class="details-main">
      <div class="details-container">
          
          <!-- セクション1: 車両詳細 -->
          <section class="details-section">
              <h2 class="details-section-title">車両詳細</h2>
              
              <div class="details-grid-wrapper">
                  <!-- 左側: 画像エリア -->
                  <div class="details-images-area">
                      <div class="main-image-box" style="background-image: url('../images/top/slide1.png');"></div>
                      <div class="thumbnail-list">
                          <div class="thumb-item" style="background-image: url('../images/top/slide1.png');"></div>
                          <div class="thumb-item interior-thumb">
                              <span>車内写真</span>
                          </div>
                          <div class="thumb-item" style="background-image: url('../images/top/slide1.png');"></div>
                      </div>
                  </div>
                  
                  <!-- 右側: スペックテーブル -->
                  <div class="details-spec-area">
                      <h1 class="spec-car-name">MINI COOPER S<br><span class="sub-name">PAUL SMITH EDITION</span></h1>
                      <div class="orange-divider"></div>
                      
                      <table class="spec-table">
                          <tr>
                              <th>車名</th>
                              <td>MINI COOPER S PAUL SMITH EDITION</td>
                          </tr>
                          <tr>
                              <th>カラー</th>
                              <td>グリーン</td>
                          </tr>
                          <tr>
                              <th>人数</th>
                              <td>4人</td>
                          </tr>
                          <tr>
                              <th>クラス</th>
                              <td>コンパクトサイズ</td>
                          </tr>
                      </table>
                  </div>
              </div>
          </section>
          
          <!-- セクション2: 料金体系 -->
          <section class="price-system-section">
              <h2 class="details-section-title">料金体系</h2>
              
              <table class="price-table">
                  <thead>
                      <tr>
                          <th>6 <span class="unit">時間以下</span></th>
                          <th>12 <span class="unit">時間以下</span></th>
                          <th>24 <span class="unit">時間以下</span></th>
                          <th>24 <span class="unit">時間以降</span><span class="sub-unit">(1日ごと)</span></th>
                          <th>24 <span class="unit">時間以降</span><span class="sub-unit">(1時間ごと)</span></th>
                      </tr>
                  </thead>
                  <tbody>
                      <tr>
                          <td>11,000円</td>
                          <td>13,200円</td>
                          <td>16,500円</td>
                          <td>12,100円</td>
                          <td>2,530円</td>
                      </tr>
                  </tbody>
              </table>
          </section>
          
          <!-- セクション3: オプション保証 -->
          <section class="option-insurance-section">
              <h2 class="details-section-title">オプション保証</h2>
              
              <table class="option-table">
                  <thead>
                      <tr>
                          <th class="col-half">免責保証料</th>
                          <th class="col-half">フルカバー補償</th>
                      </tr>
                  </thead>
                  <tbody>
                      <tr class="price-row">
                          <td>2,200円 / 24h</td>
                          <td>免責保証料+2,200円 / 24h</td>
                      </tr>
                      <tr class="desc-row">
                          <td>保険が適用される事故の場合、自己負担額のお支払いが免除されることがあります。<br>詳しくはページ下の注意事項をご覧ください。</td>
                          <td>自己負担額の免除に加え、ノンオペレーションチャージ(NOC)のお支払いが免除されます。<br>詳しくはページ下の注意事項をご覧ください。</td>
                      </tr>
                  </tbody>
              </table>
          </section>
          
          <!-- セクション4: ボタンエリア -->
          <div class="actions-area">
              <a href="top.html" class="orange-action-btn btn-list">
                  <span class="arrow-icon">▶</span>車両一覧はこちら
              </a>
              <a href="tel:019-681-4623" class="orange-action-btn btn-contact">
                  <span class="arrow-icon">▶</span>お問い合わせはこちら
              </a>
          </div>
          
          <!-- セクション5: 注意事項 -->
          <section class="notes-section">
              <h2 class="details-section-title">注意事項</h2>
              <ul class="notes-list">
                  <li>受付時は〇〇〇〇と〇〇〇〇の用意が必要になります、お持ちではない場合は事前に〇〇〇〇の用意が必要です。</li>
                  <li>事前に〇〇〇〇の用意が必要です。</li>
                  <li>〇〇〇〇の用意が必要になりますがお持ちではない場合は事前に〇〇〇〇の用意が必要です。</li>
                  <li>受付時は〇〇〇〇と〇〇〇〇の用意が必要になります。</li>
                  <li>お持ちではない場合は事前に〇〇〇〇の用意が必要です。</li>
                  <li>〇〇〇〇の用意が必要です。</li>
                  <li>用意が必要に〇〇〇〇の用意が必要です。</li>
              </ul>
          </section>
          
      </div>
  </main>
  ```

- [ ] **Step 3: コミットする**
  ```bash
  git add html/VehicleDetails.html
  git commit -m "feat: implement HTML structure for VehicleDetails.html"
  ```

---

### Task 3: CSSスタイリングの実装

**Files:**
- Create: `css/VehicleDetails.css`

**Interfaces:**
- Consumes: Task 2 の HTML 構造
- Produces: 画像デザインに基づくスペックテーブル、料金表、アクションボタン、レスポンシブデザイン。

- [ ] **Step 1: `css/VehicleDetails.css` を新規作成し、基本スタイルを実装する**
  計画書に記述されたCSSコードを `css/VehicleDetails.css` に記述する。

- [ ] **Step 2: コミットする**
  ```bash
  git add css/VehicleDetails.css
  git commit -m "style: implement layouts, spec tables, pricing lists and responsive design for VehicleDetails.css"
  ```

---

### Task 4: 動作検証

**Files:**
- Verify: `html/VehicleDetails.html`

- [ ] **Step 1: ブラウザで表示を確認する**
- [ ] **Step 2: レスポンシブ表示を確認する**
