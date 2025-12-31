export function initScrollAnimations() {
    const faders = document.querySelectorAll('.fade-in:not(.visible)');
    if (!faders.length) return;

    const options = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
        });
    }, options);

    faders.forEach(el => observer.observe(el));
}
