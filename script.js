// Animasi fade-in saat scroll
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.animate-fade');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
});

// Inisialisasi opacity untuk animasi
document.querySelectorAll('.animate-fade').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 1s, transform 1s';
});