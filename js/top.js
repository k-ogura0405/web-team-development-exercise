document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    const dots = document.querySelectorAll('.dot');
    const slides = document.querySelectorAll('.carousel-slide');
    
    if (!track || dots.length === 0) return;

    let currentIndex = 0;
    let autoPlayInterval;
    
    // スライド移動量の計算用定数
    // 画面サイズに応じた移動量と初期オフセットを設定
    function getCarouselParams() {
        const width = window.innerWidth;
        if (width > 992) {
            return { slideWidthRatio: 78, initialOffset: 11 }; // 75% + 1.5%*2, offset 11%
        } else if (width > 480) {
            return { slideWidthRatio: 88, initialOffset: 6 };  // 85% + 1.5%*2, offset 6%
        } else {
            return { slideWidthRatio: 92, initialOffset: 4 };  // 90% + 1%*2, offset 4%
        }
    }

    function updateCarousel(index) {
        currentIndex = index;
        const params = getCarouselParams();
        const offset = params.initialOffset - (currentIndex * params.slideWidthRatio);
        
        track.style.transform = `translateX(${offset}%)`;
        
        dots.forEach((dot, idx) => {
            if (idx === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            let nextIndex = (currentIndex + 1) % slides.length;
            updateCarousel(nextIndex);
        }, 5000);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    dots.forEach((dot) => {
        dot.addEventListener('click', (e) => {
            const targetIndex = parseInt(e.target.dataset.slide, 10);
            updateCarousel(targetIndex);
            resetAutoPlay();
        });
    });

    // 画面リサイズ時に位置を再計算して再調整
    window.addEventListener('resize', () => {
        updateCarousel(currentIndex);
    });

    // 初期化
    updateCarousel(0);
    startAutoPlay();
});
