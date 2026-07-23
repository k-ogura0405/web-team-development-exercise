class CustomHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header class="site-header">
        <div class="header-container">
          <div class="header-left">
            <a href="/html/top.html" class="logo-link">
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
                <li class="nav-item"><a href="/html/top.html">トップ</a></li>
                <li class="nav-item"><a href="/html/top.html#vehicles-price-section">車両・料金</a></li>
                <li class="nav-item"><a href="/html/UserGuide.html">初めての方へ</a></li>
                <li class="nav-item"><a href="/html/AboutUs.html">会社概要</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
    `;
  }
}
customElements.define('custom-header', CustomHeader);

class CustomFooter extends HTMLElement {
  connectedCallback() {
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
          
          <!-- 今すぐお問い合わせボタン (丸型オレンジ) -->
          <a href="tel:019-681-4623" class="footer-btn-contact-circle">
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
