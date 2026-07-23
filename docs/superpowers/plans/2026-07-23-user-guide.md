# 初めての方へ (UserGuide) 画面実装計画

**Goal:** ご提示いただいた画像デザイン（ステップ案内、ご用意いただくもの、アコーディオン形式のよくある質問）に沿って「初めての方へ」ページ (`UserGuide.html`) を構築する。

**Architecture:** ピュアHTMLとCSSによるレイアウト。
- **5つのステップ**: CSS Flexbox/Gridによるカードレイアウト。ステップ間の矢印もCSSで再現。
- **当日ご用意いただくもの**: 免許証やクレジットカード等のイラスト部分を、画像アセットに依存せずHTML/CSSのスタイリングのみでフラットデザインのダミーカードとして超軽量かつ美しく再現。
- **よくある質問**: `<details>` と `<summary>` タグを用いた、JavaScript不要で動作するアクセシブルなアコーディオン。

**Tech Stack:** Vanilla HTML5, CSS3

## Global Constraints
- `html/UserGuide.html` のマークアップを変更する。
- `css/UserGuide.css` を新規作成する。
- 各種遷移先（車両一覧はこちらなど）は先ほど実装したアンカーリンク `top.html#vehicles-price-section` やお問い合わせ電話番号に正しく接続する。

---

### Task 1: HTMLマークアップの実装

**Files:**
- Modify: `html/UserGuide.html`

**Interfaces:**
- Consumes: 共通コンポーネント (Header, Footer)
- Produces: 「初めての方へ」画面の基本HTML構造。

- [ ] **Step 1: `html/UserGuide.html` の `<head>` に専用CSSの読み込みを追加する**
  ```html
  <link rel="stylesheet" href="../css/UserGuide.css">
  ```

- [ ] **Step 2: `<main>` タグを追加し、マークアップを実装する**
  以下のHTML構造を `html/UserGuide.html` の `<body>` 内に挿入する。

  ```html
  <main class="guide-main">
      <div class="guide-container">
          
          <!-- セクション1: 初めてご利用の方へ (ステップ) -->
          <section class="guide-steps-section">
              <h1 class="guide-section-title">
                  <span class="title-icon">🔰</span>初めてご利用の方へ
              </h1>
              
              <h2 class="guide-subtitle">わかりやすい <span class="highlight-green">5つ</span> のステップでらくらくレンタル！</h2>
              
              <!-- ステップグリッド (上段3枚、下段2枚) -->
              <div class="steps-flow-container">
                  <div class="steps-row steps-row-top">
                      <!-- STEP 1 -->
                      <div class="step-card">
                          <div class="step-badge">STEP <span class="num">1</span></div>
                          <h3 class="step-card-title text-blue">お電話</h3>
                          <p class="step-card-desc">ご利用日時やご希望をお伺いし、最適なプランをご案内します。</p>
                      </div>
                      
                      <div class="flow-arrow">➔</div>
                      
                      <!-- STEP 2 -->
                      <div class="step-card">
                          <div class="step-badge">STEP <span class="num">2</span></div>
                          <h3 class="step-card-title text-blue">ご来店・ご確認</h3>
                          <p class="step-card-desc">予約内容を確認し、必要な手続きをご案内します。</p>
                      </div>
                      
                      <div class="flow-arrow">➔</div>
                      
                      <!-- STEP 3 -->
                      <div class="step-card">
                          <div class="step-badge">STEP <span class="num">3</span></div>
                          <h3 class="step-card-title text-blue">車両選択</h3>
                          <p class="step-card-desc">ご希望に合った車両をご用意します。車両の状態もご確認いただけます。</p>
                      </div>
                  </div>
                  
                  <div class="steps-row steps-row-bottom">
                      <!-- STEP 4 -->
                      <div class="step-card">
                          <div class="step-badge">STEP <span class="num">4</span></div>
                          <h3 class="step-card-title text-blue">ご出発</h3>
                          <p class="step-card-desc">注意事項などの説明をさせていただき、安全に快適なカーライフをお楽しみください！</p>
                      </div>
                      
                      <div class="flow-arrow">➔</div>
                      
                      <!-- STEP 5 -->
                      <div class="step-card">
                          <div class="step-badge">STEP <span class="num">5</span></div>
                          <h3 class="step-card-title text-blue">ご返却</h3>
                          <p class="step-card-desc">ご利用後は店舗までお車をご返却ください。延長があった場合はお支払いが発生いたします。</p>
                      </div>
                  </div>
              </div>
              
              <h3 class="guide-flow-summary">このような流れで <span class="highlight-green-bg">気軽</span> にレンタル可能！</h3>
              
              <!-- ボタンエリア -->
              <div class="guide-actions">
                  <a href="top.html#vehicles-price-section" class="guide-orange-btn">
                      <span class="arrow">▶</span>車両一覧はこちら
                  </a>
                  <a href="tel:019-681-4623" class="guide-orange-btn">
                      <span class="arrow">▶</span>お問い合わせはこちら
                  </a>
              </div>
          </section>
          
          <!-- セクション2: 当日ご用意いただくもの -->
          <section class="guide-prepare-section">
              <h2 class="guide-section-title">
                  <span class="title-icon icon-blue-card">💳</span>当日ご用意いただくもの
              </h2>
              
              <div class="prepare-grid">
                  <!-- 左: クレジットカードでお支払いの方 -->
                  <div class="prepare-card">
                      <div class="prepare-header">
                          <span class="check-icon">✓</span>
                          <h3 class="prepare-card-title">クレジットカードでお支払いの方</h3>
                      </div>
                      <ul class="prepare-list">
                          <li>免許書</li>
                          <li>クレジットカード</li>
                      </ul>
                      
                      <!-- ダミーカードイラスト (CSS描画) -->
                      <div class="cards-visual-container">
                          <!-- ダミー免許証 -->
                          <div class="dummy-license-card">
                              <div class="license-top-line">運転免許証</div>
                              <div class="license-photo-placeholder">顔写真</div>
                              <div class="license-text-lines">
                                  <div class="line"></div>
                                  <div class="line"></div>
                                  <div class="line"></div>
                              </div>
                          </div>
                          <!-- ダミークレジットカード -->
                          <div class="dummy-credit-card">
                              <div class="card-logo">CREDIT CARD</div>
                              <div class="card-chip"></div>
                              <div class="card-number">•••• •••• •••• 1234</div>
                          </div>
                      </div>
                  </div>
                  
                  <!-- 右: 現金でお支払いの方 -->
                  <div class="prepare-card">
                      <div class="prepare-header">
                          <span class="check-icon">✓</span>
                          <h3 class="prepare-card-title">現金でお支払いの方</h3>
                      </div>
                      <ul class="prepare-list">
                          <li>免許書</li>
                          <li>クレジットカード</li>
                          <li class="small-text">現住所もしくは本人を確認できる書類<br>(健康保険証/マイナンバーカード/住民票/パスポート等)</li>
                      </ul>
                      
                      <!-- ダミーカードイラスト (CSS描画) -->
                      <div class="cards-visual-container">
                          <!-- ダミー免許証 -->
                          <div class="dummy-license-card">
                              <div class="license-top-line">運転免許証</div>
                              <div class="license-photo-placeholder">顔写真</div>
                              <div class="license-text-lines">
                                  <div class="line"></div>
                                  <div class="line"></div>
                              </div>
                          </div>
                          <!-- ダミーマイナンバーカード -->
                          <div class="dummy-mynumber-card">
                              <div class="mynumber-photo-placeholder">写真</div>
                              <div class="mynumber-text-lines">
                                  <div class="line"></div>
                                  <div class="line"></div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
          
          <!-- セクション3: よくある質問 -->
          <section class="guide-faq-section">
              <h2 class="guide-section-title">
                  <span class="title-icon text-blue-q">?</span>よくある質問
              </h2>
              
              <h3 class="faq-subtitle">ご利用条件</h3>
              
              <div class="faq-accordion-container">
                  <!-- FAQ 1 -->
                  <details class="faq-item">
                      <summary class="faq-question">
                          Q.一度に複数の車をレンタルするのは可能ですか？
                          <span class="accordion-arrow">▼</span>
                      </summary>
                      <div class="faq-answer">
                          A.複数予約も可能ですが、〇〇〇〇〇〇〇〇〇〇〇〇〇な場合は予約できない可能性もあります。
                      </div>
                  </details>
                  
                  <!-- FAQ 2 -->
                  <details class="faq-item">
                      <summary class="faq-question">
                          Q.何日前から予約が可能ですか？
                          <span class="accordion-arrow">▼</span>
                      </summary>
                      <div class="faq-answer">
                          A.1ヶ月前から予約が可能です。
                      </div>
                  </details>
                  
                  <!-- FAQ 3 -->
                  <details class="faq-item">
                      <summary class="faq-question">
                          Q.何日前から予約が可能ですか？
                          <span class="accordion-arrow">▼</span>
                      </summary>
                      <div class="faq-answer">
                          A.1ヶ月前から予約が可能です。
                      </div>
                  </details>
                  
                  <!-- FAQ 4 -->
                  <details class="faq-item">
                      <summary class="faq-question">
                          Q.何日前から予約が可能ですか？
                          <span class="accordion-arrow">▼</span>
                      </summary>
                      <div class="faq-answer">
                          A.1ヶ月前から予約が可能です。
                      </div>
                  </details>
              </div>
          </section>
          
      </div>
  </main>
  ```

---

### Task 2: CSSスタイリングの実装

**Files:**
- Create: `css/UserGuide.css`

**Interfaces:**
- Consumes: Task 1 の HTML 構造
- Produces: 画像デザインに基づくステップカード、ダミーカードイラスト、FAQアコーディオンのデザイン、およびレスポンシブスタイル。

- [ ] **Step 1: `css/UserGuide.css` を新規作成し、スタイルを記述する**
  （CSSの実装）

- [ ] **Step 2: コミットする**
  ```bash
  git add css/UserGuide.css
  git commit -m "style: implement layouts, step flows, dummy cards illustration, accordion FAQ and responsive design for UserGuide page"
  ```

---

### Task 3: 動作検証

**Files:**
- Verify: `html/UserGuide.html`

- [ ] **Step 1: ブラウザで表示を確認する**
- [ ] **Step 2: レスポンシブ表示を確認する**
