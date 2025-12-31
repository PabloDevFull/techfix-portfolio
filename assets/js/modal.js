let lastFocusedElement = null;

export function initModals() {
    const modalButtons = document.querySelectorAll('[data-modal]');
    const modalOverlays = document.querySelectorAll('.modal-overlay');

    modalButtons.forEach(button => {
        button.addEventListener('click', () => {
            abrirModal(button.getAttribute('data-modal'), button);
        });
    });

    modalOverlays.forEach(overlay => {
        const closeButton = overlay.querySelector('.modal-close');

        if (closeButton) {
            closeButton.addEventListener('click', () => fecharModal(overlay));

            closeButton.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fecharModal(overlay);
                }
            });

        }

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) fecharModal(overlay);
        });

        overlay.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') fecharModal(overlay);
        });
    });
}

function abrirModal(id, trigger) {
    const modal = document.getElementById(id);
    if (!modal) return;

    lastFocusedElement = trigger;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');

    const focusable = modal.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    if (focusable) focusable.focus();
    trapFocus(modal);
}

function fecharModal(modal) {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');

    if (lastFocusedElement) {
        lastFocusedElement.focus();
        lastFocusedElement = null;
    }
}

function trapFocus(modal) {
    const els = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!els.length) return;

    const first = els[0];
    const last = els[els.length - 1];

    modal.addEventListener('keydown'), (e) => {

        if (e.key !== 'Tab') return;

        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    };
}
