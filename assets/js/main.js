import { initMenu } from './menu.js';
import { initScrollAnimations } from './scroll.js';
import { initModals } from './modal.js';
import { initTheme } from './theme.js';

document.addEventListener('DOMContentLoaded', () => {
    initMenu();
    initScrollAnimations();
    initModals();
    initTheme();
});
