// Deteksi apakah dimuat dalam iframe
        (function() {
            try {
                if (window.self !== window.top) {
                    document.body.classList.add('iframe-mode');
                }
            } catch(e) {
                document.body.classList.add('iframe-mode');
            }
        })();

        // Update status buka/tutup berdasarkan jam
        (function() {
            const now = new Date();
            const hour = now.getHours();
            const isOpen = hour >= 8 && hour < 24;
            const statusEls = document.querySelectorAll('.lokasi-status');
            statusEls.forEach(el => {
                if (!isOpen) {
                    el.style.background = '#fef2f2';
                    el.style.color = '#991b1b';
                    el.querySelector('.lokasi-status-dot').style.background = '#ef4444';
                    el.querySelector('.lokasi-status-dot').style.animation = 'none';
                    el.childNodes[1] && (el.childNodes[1].textContent = ' Tutup — Buka jam 08.00');
                }
            });
        })();
