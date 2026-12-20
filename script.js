// 滚动淡入
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(el => {
    observer.observe(el);
});

/* ---------- 返回顶部 ---------- */
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', function () {
    toTop.classList.toggle('show', window.scrollY > 400);
});

toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

