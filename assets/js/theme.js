export function initTheme() {
    const toggle = document.getElementById('darkmode-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark ? "1" : "0");
    });

    if (localStorage.getItem('darkMode') === "1") {
        document.body.classList.add('dark-mode');
    }
}
