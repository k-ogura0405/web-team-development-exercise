# TOP画面カルーセル・バナー追加 実装計画

**Goal:** TOP画面のヘッダー直下に、3枚の写真が切り替わる左右プレビュー付きのカルーセルと、「初めての方へ」リンクバナーを追加し、レスポンシブ表示と自動再生を実装する。

**Architecture:** ピュアHTML, CSS, JSによる実装。カルーセルはCSS Flexboxと `transform: translateX` のCSSアニメーションでスライドし、JSで5秒ごとのタイマー制御とインジケータードットのクリックイベントをハンドリングする。バナーはCSSの背景画像の上に吹き出しを重ねるレイアウト。

**Tech Stack:** Vanilla HTML5, CSS3, JavaScript (ES6)

## Global Constraints
- カルーセル内の各スライドは `<a>` タグで構成し、個別にリンクを配置できるように空欄リンク (`href="#"`) を設定する。
- バナーは `html/UserGuide.html` に遷移するように設定する。
- 外部ライブラリは使用せず、すべてオリジナルの CSS/JS で実装する。

---

### Task 1: 画像アセットの生成

**Files:**
- Create: `images/top/slide1.jpg` (ミニクーパーの画像)
- Create: `images/top/slide2.jpg` (岩手の豊かな自然または道路の画像)
- Create: `images/top/slide3.jpg` (別モデル of レンタカー車両画像)
- Create: `images/top/banner_bg.jpg` (バナー用背景画像：青空と草原と道路、車)

**Interfaces:**
- Consumes: None
- Produces: カルーセルおよびバナーで使用する4枚の画像アセット。

- [ ] **Step 1: スライド1用画像を生成する**
  `generate_image` を使用して `images/top/slide1.jpg` を作成する。
  プロンプト: "A stylish dark green modern Mini Cooper parked in front of a textured concrete wall, bright daylight, high quality photograph"
  
- [ ] **Step 2: スライド2用画像を生成する**
  `generate_image` を使用して `images/top/slide2.jpg` を作成する。
  プロンプト: "Scenic landscape of Iwate prefecture, Japan, green mountains under a blue sky, high quality photograph"
  
- [ ] **Step 3: スライド3用画像を生成する**
  `generate_image` を使用して `images/top/slide3.jpg` を作成する。
  プロンプト: "A clean silver compact car parked in a beautiful outdoor parking lot in Iwate, sunny day, high quality photograph"
  
- [ ] **Step 4: バナー背景用画像を生成する**
  `generate_image` を使用して `images/top/banner_bg.jpg` を作成する。
  プロンプト: "Wide landscape of a countryside road surrounded by green grass fields under a bright blue sky with light clouds, scenic drive, high quality photograph"

- [ ] **Step 5: 生成された画像の配置を確認する**
  各画像が `c:\Users\Kouta\Desktop\モリジョビ\WEBサイトチーム開発演習\web-team-development-exercise\images\top` フォルダ内に保存されていることを確認する。

- [ ] **Step 6: コミットする**
  ```bash
  git add images/top/*
  git commit -m "assets: generate top page carousel and banner images"
  ```

---

### Task 2: HTMLマークアップの修正

**Files:**
- Modify: `html/top.html`

**Interfaces:**
- Consumes: Task 1 で生成した画像アセット
- Produces: カルーセルとバナーのHTML要素、および新規作成する CSS/JS ファイルの読み込み。

- [ ] **Step 1: `html/top.html` に CSS/JS 読み込みとマークアップを追加する**
  `html/top.html` の `<head>` 内に `css/top.css` と `js/top.js` をインクルードし、`<main>` の直後にカルーセルとバナーのHTML構造を挿入する。

  ```html
  <!-- Headへのリンク追加 -->
  <link rel="stylesheet" href="../css/top.css">
  <script src="../js/top.js" defer></script>
  ```

  追加するHTML構造:
  ```html
  <!-- メインビジュアル＆カルーセルセクション -->
  <section class="main-visual-section">
      <!-- カルーセル -->
      <div class="carousel-container">
          <div class="carousel-viewport">
              <div class="carousel-track">
                  <!-- スライド 1 (テキスト＋画像) -->
                  <a href="#" class="carousel-slide slide-1">
                      <div class="slide-text-content">
                          <h2 class="slide-title">
                              <span class="highlight">岩手の街を、</span><br>
                              <span class="orange-text">もっと便利に。</span><br>
                              むつみ商会のレンタカー
                          </h2>
                          <p class="slide-description">観光に、ビジネスに、日常の足に。<br>あなたの"行きたい"を全力でサポート</p>
                      </div>
                      <div class="slide-image" style="background-image: url('../images/top/slide1.jpg');"></div>
                  </a>
                  
                  <!-- スライド 2 (テキストスペース確保) -->
                  <a href="#" class="carousel-slide slide-2">
                      <div class="slide-text-content placeholder-text">
                          <!-- 後からテキストを追加するためのスペース -->
                      </div>
                      <div class="slide-image" style="background-image: url('../images/top/slide2.jpg');"></div>
                  </a>
                  
                  <!-- スライド 3 (テキストスペース確保) -->
                  <a href="#" class="carousel-slide slide-3">
                      <div class="slide-text-content placeholder-text">
                          <!-- 後からテキストを追加するためのスペース -->
                      </div>
                      <div class="slide-image" style="background-image: url('../images/top/slide3.jpg');"></div>
                  </a>
              </div>
          </div>
          
          <!-- インジケータードット -->
          <div class="carousel-dots">
              <span class="dot active" data-slide="0"></span>
              <span class="dot" data-slide="1"></span>
              <span class="dot" data-slide="2"></span>
          </div>
      </div>

      <!-- 初めての方へバナー -->
      <div class="banner-container">
          <a href="UserGuide.html" class="guide-banner">
              <div class="banner-content-wrapper">
                  <div class="banner-balloon">
                      <div class="shoshinsha-mark">
                          <svg viewBox="0 0 24 24" class="wakaba-icon">
                              <path d="M12,2L4.5,9.5V14.5C4.5,18.5 12,22 12,22C12,22 19.5,18.5 19.5,14.5V9.5L12,2M12,4.83L17.5,10.33V14.17C17.5,16.5 13.88,19.22 12,20.1C10.12,19.22 6.5,16.5 6.5,14.17V10.33L12,4.83M12,6.24L7.91,10.33V13.88C7.91,15.18 9.87,17.27 12,18.5C14.13,17.27 16.09,15.18 16.09,13.88V10.33L12,6.24Z" fill="#39A935"/>
                              <path d="M12,6.24V18.5C14.13,17.27 16.09,15.18 16.09,13.88V10.33L12,6.24Z" fill="#FFEB3B"/>
                          </svg>
                      </div>
                      <div class="banner-text">
                          <span class="banner-badge">はじめて</span>の方へ！<br>
                          <span class="banner-main-text">安心・安全なレンタカー</span>
                      </div>
                  </div>
              </div>
          </a>
      </div>
  </section>
  ```

- [ ] **Step 2: コミットする**
  ```bash
  git add html/top.html
  git commit -m "feat: add carousel and banner markup to top.html"
  ```

---

### Task 3: CSSスタイリングの実装

**Files:**
- Modify: `css/top.css`

**Interfaces:**
- Consumes: Task 2 のHTML構造
- Produces: カルーセルのレイアウト（左右スライドのプレビュー表示）、バナー、レスポンシブレイアウト。

- [ ] **Step 1: `css/top.css` にスタイルを追加する**
  （上記のCSSコードを記述する）

- [ ] **Step 2: コミットする**
  ```bash
  git add css/top.css
  git commit -m "style: implement carousel and banner layout in top.css"
  ```

---

### Task 4: JavaScriptカルーセル制御の実装

**Files:**
- Modify: `js/top.js`

**Interfaces:**
- Consumes: Task 2 および Task 3 の DOM 構造
- Produces: カルーセルの自動再生、ドットクリックによるスライド移動ロジック。

- [ ] **Step 1: `js/top.js` にスクリプトを記述する**
  （上記のJavaScriptコードを記述する）

- [ ] **Step 2: コミットする**
  ```bash
  git add js/top.js
  git commit -m "feat: implement carousel slider logic in top.js"
  ```

---

### Task 5: 動作検証

**Files:**
- Verify: `html/top.html`

**Interfaces:**
- Consumes: すべての実装
- Produces: ローカル環境での表示および動作確認結果。

- [ ] **Step 1: ブラウザで表示を確認する**
- [ ] **Step 2: レスポンシブ表示を確認する**
