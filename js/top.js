document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    const dots = document.querySelectorAll('.dot');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));

    if (!track || slides.length === 0) return;

    const realSlidesCount = slides.length;
    const firstClone = slides[0].cloneNode(true);
    const lastClone = slides.at(-1).cloneNode(true);

    firstClone.classList.add('is-clone');
    lastClone.classList.add('is-clone');

    track.prepend(lastClone);
    track.append(firstClone);

    let currentIndex = 0;
    let currentDisplayIndex = 1;
    let autoPlayInterval;
    let isTransitioning = false;
    let shouldResetAfterTransition = false;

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

    function updateDots() {
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentIndex);
        });
    }

    function updateCarousel(displayIndex, animate = true) {
        const params = getCarouselParams();
        const offset = params.initialOffset - (displayIndex * params.slideWidthRatio);

        track.style.transition = animate ? 'transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)' : 'none';
        track.style.transform = `translateX(${offset}%)`;
        updateDots();
    }

    function goToSlide(index, animate = true) {
        if (isTransitioning) return;

        currentIndex = index;
        currentDisplayIndex = index + 1;
        updateCarousel(currentDisplayIndex, animate);
    }

    function goToNext() {
        if (isTransitioning) return;

        isTransitioning = true;
        const nextIndex = (currentIndex + 1) % realSlidesCount;
        currentIndex = nextIndex;

        if (nextIndex === 0) {
            currentDisplayIndex = realSlidesCount + 1;
            shouldResetAfterTransition = true;
        } else {
            currentDisplayIndex = nextIndex + 1;
            shouldResetAfterTransition = false;
        }

        updateCarousel(currentDisplayIndex, true);
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            goToNext();
        }, 5000);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    track.addEventListener('transitionend', () => {
        if (!isTransitioning) return;

        if (shouldResetAfterTransition) {
            if (currentDisplayIndex === realSlidesCount + 1) {
                currentDisplayIndex = 1;
                updateCarousel(currentDisplayIndex, false);
            } else if (currentDisplayIndex === 0) {
                currentDisplayIndex = realSlidesCount;
                updateCarousel(currentDisplayIndex, false);
            }
        }

        isTransitioning = false;
        shouldResetAfterTransition = false;
    });

    dots.forEach((dot) => {
        dot.addEventListener('click', (e) => {
            const targetIndex = Number.parseInt(e.target.dataset.slide, 10);
            goToSlide(targetIndex);
            resetAutoPlay();
        });
    });

    // 画面リサイズ時に位置を再計算して再調整
    window.addEventListener('resize', () => {
        updateCarousel(currentDisplayIndex);
    });

    // 初期化
    updateCarousel(1, false);
    startAutoPlay();
});
