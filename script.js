document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.heritage-section');
    const soundBtn = document.getElementById('sound-control');
    const audioEl = document.getElementById('bg-audio');
    const iconOn = document.getElementById('sound-icon-on');
    const iconOff = document.getElementById('sound-icon-off');
    
    let isPlaying = true;

    const audioSources = {
        'trang-an': 'Am_thanh_tieng_chim_keu_trong_rung_nui-www_tiengdong_com.mp3',
        'cong-chieng': 'tieng-cong-chieng-tay-nguyen.mp3'
    };

    const toggleSound = () => {
        if (isPlaying) {
            audioEl.pause();
            iconOn.style.display = 'none';
            iconOff.style.display = 'block';
        } else {
            if(audioEl.src && !audioEl.src.endsWith(window.location.host + '/') && !audioEl.src.endsWith('.html')) {
                audioEl.play().catch(e => console.log(e));
                iconOn.style.display = 'block';
                iconOff.style.display = 'none';
            }
        }
        isPlaying = !isPlaying;
    };

    if(soundBtn) {
        soundBtn.addEventListener('click', toggleSound);
    }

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
                
                if(audioEl && audioSources[targetId]) {
                    audioEl.src = audioSources[targetId];
                    if (isPlaying) {
                        audioEl.play().then(() => {
                            iconOn.style.display = 'block';
                            iconOff.style.display = 'none';
                        }).catch(e => {
                            console.log(e);
                            isPlaying = false;
                            iconOn.style.display = 'none';
                            iconOff.style.display = 'block';
                        });
                    }
                }

                setTimeout(() => {
                    const newReveals = targetSection.querySelectorAll('.scroll-reveal');
                    newReveals.forEach(el => observer.observe(el));
                }, 100);
            }
        });
    });

    if (isPlaying) {
        iconOn.style.display = 'block';
        iconOff.style.display = 'none';
    }

    const currentHash = window.location.hash.substring(1);
    if (currentHash === 'trang-an' || currentHash === 'cong-chieng') {
        const activeBtn = document.querySelector(`.nav-btn[data-target="${currentHash}"]`);
        if (activeBtn) {
            activeBtn.click();
        }
    } else {
        initObserver();
        if(audioEl && audioSources['trang-an']) {
            audioEl.src = audioSources['trang-an'];
            if (isPlaying) {
                audioEl.play().catch(e => {
                    console.log(e);
                    isPlaying = false;
                    iconOn.style.display = 'none';
                    iconOff.style.display = 'block';
                });
            }
        }
    }
});