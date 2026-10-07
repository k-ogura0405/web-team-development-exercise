document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    const dots = document.querySelectorAll('.dot');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    const prevBtn = document.querySelector('.carousel-arrow-prev');
    const nextBtn = document.querySelector('.carousel-arrow-next');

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

    function getCarouselParams() {
        const width = window.innerWidth;
        if (width > 992) {
            return { slideWidthRatio: 78, initialOffset: 11 };
        } else if (width > 480) {
            return { slideWidthRatio: 88, initialOffset: 6 };
        } else {
            return { slideWidthRatio: 92, initialOffset: 4 };
        }
    }

    function updateDots() {
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentIndex);
        });
    }

    function getOffsetPercent(displayIndex) {
        const params = getCarouselParams();
        return params.initialOffset - (displayIndex * params.slideWidthRatio);
    }

    function updateCarousel(displayIndex, animate = true) {
        const offset = getOffsetPercent(displayIndex);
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

    // 前のスライドへ戻る処理(✅ 矢印ボタン・スワイプ両方で使用)
    function goToPrev() {
        if (isTransitioning) return;

        isTransitioning = true;
        const prevIndex = (currentIndex - 1 + realSlidesCount) % realSlidesCount;
        currentIndex = prevIndex;

        if (prevIndex === realSlidesCount - 1 && currentDisplayIndex === 1) {
            currentDisplayIndex = 0;
            shouldResetAfterTransition = true;
        } else {
            currentDisplayIndex = prevIndex + 1;
            shouldResetAfterTransition = false;
        }

        updateCarousel(currentDisplayIndex, true);
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            goToNext();
        }, 5000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    function resetAutoPlay() {
        stopAutoPlay();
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

    // ✅ 追加: PC/タブレット用の矢印ボタン操作
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goToPrev();
            resetAutoPlay();
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            goToNext();
            resetAutoPlay();
        });
    }

    // 画面リサイズ時に位置を再計算して再調整
    window.addEventListener('resize', () => {
        updateCarousel(currentDisplayIndex, false);
    });

    // ==========================================
    // ✅ タッチ操作(スマホ・タブレット)のみ残す。
    //    マウスのドラッグ操作はPCで誤作動しやすいため廃止し、
    //    PCは上の矢印ボタンで操作する。
    // ==========================================
    let isDragging = false;
    let dragStartX = 0;
    let dragCurrentX = 0;
    let dragStartOffsetPercent = 0;

    function onDragStart(clientX) {
        if (isTransitioning) return;
        isDragging = true;
        dragStartX = clientX;
        dragCurrentX = clientX;
        dragStartOffsetPercent = getOffsetPercent(currentDisplayIndex);
        stopAutoPlay();
        track.style.transition = 'none';
    }

    function onDragMove(clientX) {
        if (!isDragging) return;
        dragCurrentX = clientX;
        const deltaPx = dragCurrentX - dragStartX;
        const trackWidthPx = track.getBoundingClientRect().width;
        const deltaPercent = (deltaPx / trackWidthPx) * 100;
        track.style.transform = `translateX(${dragStartOffsetPercent + deltaPercent}%)`;
    }

    function onDragEnd() {
        if (!isDragging) return;
        isDragging = false;

        const deltaPx = dragCurrentX - dragStartX;
        const threshold = 50;

        if (deltaPx <= -threshold) {
            goToNext();
        } else if (deltaPx >= threshold) {
            goToPrev();
        } else {
            updateCarousel(currentDisplayIndex, true);
        }

        resetAutoPlay();
        dragStartX = dragCurrentX;
    }

    track.addEventListener('touchstart', (e) => {
        onDragStart(e.touches[0].clientX);
    }, { passive: true });
    track.addEventListener('touchmove', (e) => {
        onDragMove(e.touches[0].clientX);
    }, { passive: true });
    track.addEventListener('touchend', () => {
        onDragEnd();
    });

    // 初期化
    updateCarousel(1, false);
    startAutoPlay();
});