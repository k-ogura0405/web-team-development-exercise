document.addEventListener('DOMContentLoaded', () => {
    const mainImageBox = document.getElementById('mainImageBox');
    const thumbnailList = document.getElementById('thumbnailList');
    if (!mainImageBox || !thumbnailList) return;

    const thumbs = Array.from(thumbnailList.querySelectorAll('.thumb-item'));
    if (thumbs.length === 0) return;

    let currentIndex = 0;

    function showImage(index) {
        const thumb = thumbs[index];
        if (!thumb) return;

        thumbs.forEach((t) => t.classList.remove('active'));
        thumb.classList.add('active');

        if (thumb.dataset.type === 'interior') {
            // 車内写真(画像未設定)の場合はプレースホルダー表示に切り替える
            mainImageBox.style.backgroundImage = 'none';
            mainImageBox.classList.add('is-placeholder');
            mainImageBox.textContent = '車内写真';
        } else {
            mainImageBox.classList.remove('is-placeholder');
            mainImageBox.textContent = '';
            mainImageBox.style.backgroundImage = `url('${thumb.dataset.img}')`;
        }

        currentIndex = index;
    }

    // サムネイルクリックで画像切り替え
    thumbs.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            showImage(index);
        });
    });

    // ==========================================
    // ✅ メイン画像をスワイプ/ドラッグでも切り替えられるようにする
    // ==========================================
    let isDragging = false;
    let dragStartX = 0;

    function onDragStart(clientX) {
        isDragging = true;
        dragStartX = clientX;
    }

    function onDragEnd(clientX) {
        if (!isDragging) return;
        isDragging = false;

        const deltaPx = clientX - dragStartX;
        const threshold = 40;

        if (deltaPx <= -threshold) {
            const nextIndex = (currentIndex + 1) % thumbs.length;
            showImage(nextIndex);
        } else if (deltaPx >= threshold) {
            const prevIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
            showImage(prevIndex);
        }
    }

    mainImageBox.addEventListener('mousedown', (e) => onDragStart(e.clientX));
    window.addEventListener('mouseup', (e) => onDragEnd(e.clientX));

    mainImageBox.addEventListener('touchstart', (e) => onDragStart(e.touches[0].clientX), { passive: true });
    mainImageBox.addEventListener('touchend', (e) => onDragEnd(e.changedTouches[0].clientX));

    // 初期表示
    showImage(0);
});