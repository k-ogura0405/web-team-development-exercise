class CustomHeader extends HTMLElement {
  connectedCallback() {
    const isHtmlDir = window.location.pathname.includes('/html/');
    const rootPath = isHtmlDir ? '../' : './';
    const htmlPath = isHtmlDir ? './' : 'html/';

    this.innerHTML = `
      <header class="site-header">
        <div class="header-container">
          <div class="header-left">
            <a href="${rootPath}index.html" class="logo-link">
              <span class="logo-en">Eterno623</span>
              <span class="logo-ja">むつみ商会</span>
            </a>
          </div>
          <div class="header-right">
            <div class="header-contact">
              <span class="contact-label">お問い合わせはこちらから</span>
              <span class="contact-phone">
                <svg class="phone-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <a href="tel:019-681-4623">019-681-4623</a>
              </span>
            </div>
            <nav class="header-nav">
              <ul class="nav-list">
                <li class="nav-item"><a href="${rootPath}index.html">トップ</a></li>
                <li class="nav-item"><a href="${rootPath}index.html#vehicles-price-section">車種・料金</a></li>
                <li class="nav-item"><a href="${htmlPath}UserGuide.html">初めての方へ</a></li>
                <li class="nav-item"><a href="${htmlPath}AboutUs.html">会社概要</a></li>
                <li class="nav-item"><a href="${htmlPath}Contact.html">お問い合わせ</a></li>
                <li class="nav-item nav-item-reserve"><a href="${htmlPath}Reservation.html" class="nav-reserve-btn">ご予約</a></li>
              </ul>
            </nav>
          </div>

          <!-- ハンバーガーメニュー トグルボタン (スマホ表示時のみ表示) -->
          <button class="hamburger-toggle" type="button" aria-label="メニューを開く" aria-expanded="false">
            <span class="hamburger-icon"><span></span><span></span><span></span></span>
            <span class="hamburger-close">&times;</span>
          </button>
        </div>

        <!-- モバイル用ドロップダウンナビゲーション -->
        <div class="mobile-nav-panel">
          <ul class="mobile-nav-list">
            <li><a href="${rootPath}index.html">TOPページ</a></li>
            <li><a href="${rootPath}index.html#vehicles-price-section">車種・料金</a></li>
            <li><a href="${htmlPath}UserGuide.html">初めての方へ</a></li>
            <li><a href="${htmlPath}AboutUs.html">会社概要</a></li>
            <li><a href="${htmlPath}Contact.html">お問い合わせ</a></li>
          </ul>
          <div class="mobile-nav-reserve">
            <a href="${htmlPath}Reservation.html" class="mobile-reserve-btn">ご予約はこちら</a>
          </div>
          <div class="mobile-nav-contact">
            <span class="mobile-contact-label">お問い合わせはこちらから</span>
            <a href="tel:019-681-4623" class="mobile-contact-phone">
              <svg class="phone-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              019-681-4623
            </a>
          </div>
        </div>
      </header>
    `;

    const headerEl = this.querySelector('.site-header');
    const toggleBtn = this.querySelector('.hamburger-toggle');
    const mobileLinks = this.querySelectorAll('.mobile-nav-panel a');

    const closeMenu = () => {
      headerEl.classList.remove('menu-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    };

    toggleBtn.addEventListener('click', () => {
      const isOpen = headerEl.classList.toggle('menu-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }
}
customElements.define('custom-header', CustomHeader);

class CustomFooter extends HTMLElement {
  connectedCallback() {
    const isHtmlDir = window.location.pathname.includes('/html/');
    const htmlPath = isHtmlDir ? './' : 'html/';

    this.innerHTML = `
      <footer class="site-footer">
        <div class="footer-container">
          <p class="footer-contact-label">お問い合わせはこちらから</p>
          <p class="footer-contact-phone">
            <svg class="phone-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
            <a href="tel:019-681-4623">019-681-4623</a>
          </p>
          <p class="footer-copyright">&copy;2026 morijyobi All right reserved.</p>

          <!-- 今すぐお問い合わせボタン (丸型オレンジ) → お問い合わせページへ -->
          <a href="${htmlPath}Contact.html" class="footer-btn-contact-circle">
            <span class="btn-text-line">今すぐ</span>
            <span class="btn-text-line">お問い合わせ</span>
            <span class="btn-arrow">&rarr;</span>
          </a>
        </div>
      </footer>
    `;
  }
}
customElements.define('custom-footer', CustomFooter);

// 予約ページへの導線バナー (各ページのフッター直前に <custom-reserve-cta> を置いて使用)
class CustomReserveCta extends HTMLElement {
  connectedCallback() {
    const isHtmlDir = window.location.pathname.includes('/html/');
    const htmlPath = isHtmlDir ? './' : 'html/';

    this.innerHTML = `
      <section class="reserve-cta">
        <div class="reserve-cta-container">
          <div class="reserve-cta-card">
            <div class="reserve-cta-text">
              <p class="reserve-cta-label">RESERVATION</p>
              <h2 class="reserve-cta-title">レンタカーのご予約はこちらから</h2>
              <p class="reserve-cta-desc">ご希望の日時・車種をフォームに入力するだけで、かんたんにご予約いただけます。</p>
            </div>
            <a href="${htmlPath}Reservation.html" class="reserve-cta-btn">
              <span class="arrow">▶</span>ご予約はこちら
            </a>
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('custom-reserve-cta', CustomReserveCta);