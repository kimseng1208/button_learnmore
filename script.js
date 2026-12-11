const btn = document.getElementById('magneticBtn');

// --- 1. Magnetic Hover Effect (Medium speed) ---
btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Keep the movement subtle
    const moveX = x * 0.2;
    const moveY = y * 0.2;

    // No transition here so movement follows cursor directly (feels smooth)
    btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// Smooth medium-speed return
btn.addEventListener('mouseleave', () => {
    btn.style.transform = `translate(0px, 0px)`;
    // SLOWER RESET: 0.5s → 0.8s
    btn.style.transition = 'transform 0.8s ease, background-color 0.5s ease, box-shadow 0.5s ease';
});

// Restore default transition on enter
btn.addEventListener('mouseenter', () => {
    btn.style.transition = 'background-color 0.5s ease, box-shadow 0.5s ease';
});

// --- 2. Click Ripple & Pop Effect ---
btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    this.appendChild(ripple);

    // MATCH NEW RIPPLE DURATION (1000ms)
    setTimeout(() => {
        ripple.remove();
    }, 1000);

    this.classList.add('pop-animation');

    // MATCH NEW POP DURATION (550ms)
    setTimeout(() => {
        this.classList.remove('pop-animation');
    }, 550);
});