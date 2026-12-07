(() => {
    const themeToggle = document.getElementById('themeToggle');
    const themeToggleLabel = document.getElementById('themeToggleLabel');
    const themeToggleIcon = themeToggle?.querySelector('i');

    if (themeToggle && themeToggleLabel && themeToggleIcon) {
        const setTheme = (isDark) => {
            document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
            themeToggle.setAttribute('aria-pressed', String(isDark));
            themeToggle.setAttribute('aria-label', isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
            themeToggle.title = isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap';
            themeToggleLabel.textContent = isDark ? 'Tema terang' : 'Tema gelap';
            themeToggleIcon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';

            try {
                localStorage.setItem('school-theme', isDark ? 'dark' : 'light');
            } catch {
                // Tema tetap dapat digunakan meski penyimpanan lokal tidak tersedia.
            }
        };

        setTheme(document.documentElement.dataset.theme === 'dark');
        themeToggle.addEventListener('click', () => {
            setTheme(document.documentElement.dataset.theme !== 'dark');
        });
    }

    const schoolNav = document.getElementById('schoolNav');
    if (schoolNav && window.bootstrap?.Collapse) {
        schoolNav.querySelectorAll('.nav-link').forEach((link) => {
            link.addEventListener('click', () => {
                if (window.matchMedia('(max-width: 991.98px)').matches) {
                    window.bootstrap.Collapse.getOrCreateInstance(schoolNav).hide();
                }
            });
        });
    }

    const ppdbForm = document.getElementById('ppdbForm');
    if (ppdbForm) {
        ppdbForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const statusElement = document.getElementById('ppdbStatus');
            const data = Object.fromEntries(new FormData(ppdbForm).entries());

            try {
                const registrations = JSON.parse(localStorage.getItem('static-ppdb') || '[]');
                registrations.push({ ...data, createdAt: new Date().toISOString() });
                localStorage.setItem('static-ppdb', JSON.stringify(registrations));
                if (statusElement) {
                    statusElement.textContent = 'Pendaftaran demo berhasil disimpan di browser ini.';
                    statusElement.dataset.status = 'success';
                }
                ppdbForm.reset();
            } catch {
                if (statusElement) {
                    statusElement.textContent = 'Pendaftaran demo tidak dapat disimpan. Periksa pengaturan browser.';
                    statusElement.dataset.status = 'error';
                }
            }
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const statusElement = document.getElementById('contactStatus');

            if (statusElement) {
                statusElement.textContent = 'Pesan demo berhasil disimpan di browser ini.';
                statusElement.dataset.status = 'success';
            }

            try {
                const messages = JSON.parse(localStorage.getItem('static-contact') || '[]');
                messages.push({
                    nama: contactForm.elements.nama.value,
                    email: contactForm.elements.email.value,
                    pesan: contactForm.elements.pesan.value,
                    createdAt: new Date().toISOString()
                });
                localStorage.setItem('static-contact', JSON.stringify(messages));
                contactForm.reset();
            } catch {
                if (statusElement) {
                    statusElement.textContent = 'Pesan demo tidak dapat disimpan. Periksa pengaturan browser.';
                    statusElement.dataset.status = 'error';
                }
            }
        });
    }

    const submissionMessages = {
        ppdb: {
            success: 'Pendaftaran berhasil disimpan.',
            duplicate: 'NISN tersebut sudah terdaftar.',
            invalid: 'Data pendaftaran tidak valid. Periksa kembali isian Anda.',
            error: 'Pendaftaran belum dapat disimpan. Silakan coba lagi nanti.'
        },
        contact: {
            success: 'Pesan berhasil dikirim. Terima kasih telah menghubungi kami.',
            invalid: 'Data pesan tidak valid. Periksa kembali isian Anda.',
            error: 'Pesan belum dapat dikirim. Silakan coba lagi nanti.'
        }
    };

    const query = new URLSearchParams(window.location.search);
    let hasSubmissionStatus = false;

    Object.entries(submissionMessages).forEach(([formName, messages]) => {
        const status = query.get(formName);
        const statusElement = document.getElementById(`${formName}Status`);
        if (status && statusElement && Object.prototype.hasOwnProperty.call(messages, status)) {
            statusElement.textContent = messages[status];
            statusElement.dataset.status = status;
            hasSubmissionStatus = true;
        }
    });

    if (hasSubmissionStatus) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.hash}`);
    }
})();
