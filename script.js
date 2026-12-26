const drawers = document.querySelectorAll('.drawer');

drawers.forEach(drawer => {
    let isDragging = false;
    let currentPos = 0;
    let startClient = 0;

    const axis = drawer.dataset.axis;
    const min = parseFloat(drawer.dataset.min);
    const max = parseFloat(drawer.dataset.max);

    const startDrag = (e) => {
        if (e.target.tagName.toLowerCase() === 'a') return;
        isDragging = true;
        drawer.classList.add('dragging');
        
        const clientVal = e.type.includes('touch') ? e.touches[0] : e;
        startClient = axis === 'x' ? clientVal.clientX : clientVal.clientY;
    };

    const doDrag = (e) => {
        if (!isDragging) return;
        e.preventDefault();

        const clientVal = e.type.includes('touch') ? e.touches[0] : e;
        const currentClient = axis === 'x' ? clientVal.clientX : clientVal.clientY;
        const delta = currentClient - startClient;

        let newPos = currentPos + delta;

        // Clamp the drag limits
        if (newPos < min) newPos = min;
        if (newPos > max) newPos = max;

        if (axis === 'x') {
            drawer.style.transform = `translateX(${newPos}px)`;
        } else {
            drawer.style.transform = `translateY(${newPos}px)`;
        }
        
        drawer.dataset.tempPos = newPos; 
    };

    const endDrag = () => {
        if (isDragging) {
            isDragging = false;
            drawer.classList.remove('dragging');
            if (drawer.dataset.tempPos !== undefined) {
                currentPos = parseFloat(drawer.dataset.tempPos);
            }
        }
    };

    // Desktop
    drawer.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', doDrag);
    document.addEventListener('mouseup', endDrag);

    // Mobile
    drawer.addEventListener('touchstart', startDrag, { passive: false });
    document.addEventListener('touchmove', doDrag, { passive: false });
    document.addEventListener('touchend', endDrag); 
});