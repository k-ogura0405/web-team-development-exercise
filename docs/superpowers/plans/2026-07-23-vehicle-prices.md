# TOP画面 「車種・料金」セクション追加 実装計画

**Goal:** TOP画面のバナー下部に「車種・料金」セクションを追加し、4台の車両カードを2列2行のグリッドで配置する。スマホ表示時には1列縦並びにするレスポンシブ対応を行う。

**Architecture:** ピュアHTMLとCSSによるレイアウト実装。グリッドレイアウト（CSS Grid）を使用してカードを並べ、薄いドロップシャドウやホバー時のアニメーション、オレンジの境界線アクセント、料金テキストのカラーリングを既存のデザインに合わせてスタイリングする。

**Tech Stack:** Vanilla HTML5, CSS3

## Global Constraints
- カルーセルおよびバナーセクション（`.main-visual-section`）のすぐ下、ウェルカムメッセージブロックの上に「車種・料金」セクションを挿入する。
- 車両詳細への各リンクは `html/VehicleDetails.html` に遷移するように設定する（現在は `VehicleDetails.html` へのパスを指定するが、将来的に個別リンク対応可能なようにマークアップを考慮する）。
- 画像は仮置きとして、すでにTask 1で生成したミニクーパーの画像 [slide1.png](file:///c:/Users/Kouta/Desktop/モリジョビ/WEBサイトチーム開発演習/web-team-development-exercise/images/top/slide1.png) を4つのカードで共通して使用する。

---

### Task 1: HTMLマークアップの追加

**Files:**
- Modify: `html/top.html`

**Interfaces:**
- Consumes: `images/top/slide1.png`
- Produces: 「車種・料金」セクションのHTML構造。

- [ ] **Step 1: `html/top.html` に「車種・料金」セクションを追加する**
  `html/top.html` のメインコンテンツのバナーを含む `<section class="main-visual-section">` の終了タグの直後（既存の「Eterno623 むつみ商会へようこそ」のウェルカムメッセージが入っている `div` 要素 of 直前）に、以下のマークアップを挿入する。

  ```html
  <!-- 車種・料金セクション -->
  <section class="vehicles-price-section">
      <div class="section-container">
          <h2 class="section-title">車種・料金</h2>
          
          <div class="vehicles-grid">
              <!-- カード 1 -->
              <div class="vehicle-card">
                  <div class="card-image" style="background-image: url('../images/top/slide1.png');"></div>
                  <div class="card-line"></div>
                  <div class="card-content">
                      <h3 class="vehicle-name">MINI COOPER SE</h3>
                      <p class="vehicle-price">11,000<span class="currency">円〜</span></p>
                      <a href="VehicleDetails.html" class="detail-link">詳細を見る &gt;</a>
                  </div>
              </div>
              
              <!-- カード 2 -->
              <div class="vehicle-card">
                  <div class="card-image" style="background-image: url('../images/top/slide1.png');"></div>
                  <div class="card-line"></div>
                  <div class="card-content">
                      <h3 class="vehicle-name">MINI COUNTRYMAN SE ALL4</h3>
                      <p class="vehicle-price">16,200<span class="currency">円〜</span></p>
                      <a href="VehicleDetails.html" class="detail-link">詳細を見る &gt;</a>
                  </div>
              </div>
              
              <!-- カード 3 -->
              <div class="vehicle-card">
                  <div class="card-image" style="background-image: url('../images/top/slide1.png');"></div>
                  <div class="card-line"></div>
                  <div class="card-content">
                      <h3 class="vehicle-name">MINI COUNTRYMAN S ALL4</h3>
                      <p class="vehicle-price">19,500<span class="currency">円〜</span></p>
                      <a href="VehicleDetails.html" class="detail-link">詳細を見る &gt;</a>
                  </div>
              </div>
              
              <!-- カード 4 -->
              <div class="vehicle-card">
                  <div class="card-image" style="background-image: url('../images/top/slide1.png');"></div>
                  <div class="card-line"></div>
                  <div class="card-content">
                      <h3 class="vehicle-name">MINI ACEMAN SE</h3>
                      <p class="vehicle-price">12,300<span class="currency">円〜</span></p>
                      <a href="VehicleDetails.html" class="detail-link">詳細を見る &gt;</a>
                  </div>
              </div>
          </div>
      </div>
  </section>
  ```

- [ ] **Step 2: コミットする**
  ```bash
  git add html/top.html
  git commit -m "feat: add vehicles and prices section markup to top.html"
  ```

---

### Task 2: CSSスタイリングの実装

**Files:**
- Modify: `css/top.css`

**Interfaces:**
- Consumes: Task 1 のHTML構造
- Produces: グリッドレイアウト、車両カード、ホバーアニメーション、およびモバイル/タブレット向けのレスポンシブスタイル。

- [ ] **Step 1: `css/top.css` の末尾に車種・料金セクションのスタイルを追加する**
  以下のCSSコードを `css/top.css` に追加する。

  ```css
  /* --- 車種・料金セクション --- */
  .vehicles-price-section {
      width: 100%;
      background-color: #fcfcfc;
      padding: 60px 0;
  }

  .vehicles-price-section .section-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 30px;
  }

  .vehicles-price-section .section-title {
      font-size: 28px;
      font-weight: bold;
      color: #222222;
      margin: 0 0 35px 0;
      padding-bottom: 10px;
      border-bottom: 3px solid #222222;
      letter-spacing: 1px;
  }

  .vehicles-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 40px;
      width: 100%;
  }

  .vehicle-card {
      background-color: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
      transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.3s ease;
      display: flex;
      flex-direction: column;
  }

  .vehicle-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }

  .vehicle-card .card-image {
      width: 100%;
      height: 280px;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
  }

  .vehicle-card .card-line {
      width: 100%;
      height: 4px;
      background-color: #e87a1e; /* オレンジ */
  }

  .vehicle-card .card-content {
      padding: 24px;
      display: flex;
      flex-direction: column;
      position: relative;
      flex-grow: 1;
  }

  .vehicle-card .vehicle-name {
      font-size: 20px;
      font-weight: bold;
      color: #222222;
      margin: 0 0 15px 0;
      line-height: 1.3;
  }

  .vehicle-card .vehicle-price {
      font-size: 28px;
      font-weight: 800;
      color: #e87a1e; /* オレンジ */
      margin: 0 0 10px 0;
      line-height: 1;
  }

  .vehicle-card .vehicle-price .currency {
      font-size: 16px;
      font-weight: bold;
      color: #e87a1e;
      margin-left: 2px;
  }

  .vehicle-card .detail-link {
      align-self: flex-end;
      font-size: 14px;
      font-weight: bold;
      color: #001a57; /* 紺色（ブランドカラー） */
      text-decoration: none;
      transition: opacity 0.2s ease;
      margin-top: auto; /* 下端に配置 */
  }

  .vehicle-card .detail-link:hover {
      opacity: 0.8;
  }

  /* --- 車種・料金 レスポンシブ対応 --- */
  @media (max-width: 992px) {
      .vehicles-grid {
          gap: 30px;
      }
      .vehicle-card .card-image {
          height: 240px;
      }
      .vehicle-card .vehicle-name {
          font-size: 18px;
      }
      .vehicle-card .vehicle-price {
          font-size: 24px;
      }
  }

  @media (max-width: 768px) {
      .vehicles-grid {
          grid-template-columns: 1fr; /* 1列に */
          gap: 30px;
      }
      .vehicle-card .card-image {
          height: 260px;
      }
  }

  @media (max-width: 480px) {
      .vehicles-price-section {
          padding: 40px 0;
      }
      .vehicles-price-section .section-title {
          font-size: 22px;
          margin-bottom: 20px;
      }
      .vehicle-card .card-image {
          height: 200px;
      }
      .vehicle-card .card-content {
          padding: 16px;
      }
      .vehicle-card .vehicle-name {
          font-size: 16px;
      }
      .vehicle-card .vehicle-price {
          font-size: 22px;
      }
  }
  ```

- [ ] **Step 2: コミットする**
  ```bash
  git add css/top.css
  git commit -m "style: implement vehicles grid style and responsive layout in top.css"
  ```

---

### Task 3: 動作検証

**Files:**
- Verify: `html/top.html`

- [ ] **Step 1: ブラウザで表示を確認する**
  - カルーセル、バナーのすぐ下に「車種・料金」セクションが正しく表示されているか。
  - 2列2行のグリッドでカードが美しく並んでいるか。
  - ホバー時にカードがわずかに浮き上がるエフェクトがあるか。
  - 「詳細を見る >」をクリックすると、`VehicleDetails.html` に正常遷移するか。

- [ ] **Step 2: レスポンシブ表示を確認する**
  - 画面幅を 768px 以下に縮小し、カードが 1列 縦並びに崩れなく変更されるか確認する。
