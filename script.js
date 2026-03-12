document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.heritage-section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.25
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const initObserver = () => {
        const activeSection = document.querySelector('.heritage-section.active');
        if (activeSection) {
            const reveals = activeSection.querySelectorAll('.scroll-reveal');
            reveals.forEach(el => observer.observe(el));
        }
    };

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');

            window.history.pushState(null, null, `#${targetId}`);

            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            sections.forEach(section => {
                section.classList.remove('active');
                const reveals = section.querySelectorAll('.scroll-reveal');
                reveals.forEach(el => {
                    el.classList.remove('visible');
                    observer.unobserve(el);
                });
            });

            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                const videos = document.querySelectorAll('iframe');
                videos.forEach(video => {
                    const src = video.src;
                    video.src = src;
                });

                setTimeout(() => {
                    const newReveals = targetSection.querySelectorAll('.scroll-reveal');
                    newReveals.forEach(el => observer.observe(el));
                }, 100);
            }
        });
    });

    const currentHash = window.location.hash.substring(1);
    if (currentHash === 'trang-an' || currentHash === 'cong-chieng') {
        const activeBtn = document.querySelector(`.nav-btn[data-target="${currentHash}"]`);
        if (activeBtn) {
            activeBtn.click();
        }
    } else {
        initObserver();
    }
});