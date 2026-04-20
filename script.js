/* script.js - Interactive behaviors, Typewriter, and Marquee duplicator */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar Glass Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    // 2. Modals Logic
    const overlay = document.getElementById('modalOverlay');
    const modals = {
        auth: document.getElementById('authModal'),
        payment: document.getElementById('paymentModal')
    };
    window.openModal = (id) => {
        overlay.classList.add('active');
        Object.values(modals).forEach(m => m.classList.remove('active'));
        modals[id].classList.add('active');
        document.body.style.overflow = 'hidden'; 
    };
    window.closeModal = () => {
        overlay.classList.remove('active');
        Object.values(modals).forEach(m => m.classList.remove('active'));
        document.body.style.overflow = '';
    };
    document.querySelectorAll('[data-target]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(btn.getAttribute('data-target'));
        });
    });
    overlay.addEventListener('click', (e) => { if(e.target === overlay) closeModal(); });
    document.querySelectorAll('.close-modal').forEach(btn => btn.addEventListener('click', closeModal));
    // 3. Elegant Scroll Reveal (Slide Up)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -50px 0px', threshold: 0.05 });
    document.querySelectorAll('.slide-up').forEach(el => observer.observe(el));
    // 4. Duplicate Marquee Content for Infinite Scrolling Loop
    const marqueeContent = document.getElementById('marquee');
    if (marqueeContent) {
        const children = Array.from(marqueeContent.children);
        children.forEach(child => {
            const clone = child.cloneNode(true);
            marqueeContent.appendChild(clone);
        });
    }
    // 5. Dynamic Typing & SEO Score Animation
    const typeElement = document.getElementById('typingEffect');
    const scoreElement = document.getElementById('dynamicScore');
    const progressElement = document.getElementById('dynamicProgress');
    const statusElement = document.getElementById('dynamicStatus');
    let hasAnimatedPreview = false;
    const sampleText = "The transition from traditional bounds to AI-driven SEO requires a foundational shift in how we approach content outlines. By analyzing search intent organically, teams can dominate the SERP results without compromising human creativity.";
    
    // Typewriter core
    const typeWriter = (text, i, cb) => {
        if (i < text.length) {
            typeElement.innerHTML = text.substring(0, i+1);
            setTimeout(() => typeWriter(text, i + 1, cb), 20); // typing speed
        } else if (cb) {
            cb();
        }
    };
    // Score incrementer core
    const animateScore = (start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentScore = Math.floor(progress * (end - start) + start);
            
            scoreElement.innerHTML = currentScore;
            progressElement.style.width = currentScore + "%";
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                statusElement.innerHTML = 'Rank ready! <i class="fa-solid fa-check-circle text-primary"></i>';
                progressElement.style.background = 'var(--primary)';
            }
        };
        window.requestAnimationFrame(step);
    };
    // Trigger animations when the preview section scrolls into view
    const previewObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !hasAnimatedPreview) {
            hasAnimatedPreview = true;
            
            setTimeout(() => {
                // start typing
                typeWriter(sampleText, 0, () => {
                    // after typing finishes, animate score from 52 to 98
                    animateScore(52, 98, 1500);
                });
            }, 800); // Wait briefly after scroll-in to start typing
        }
    }, { threshold: 0.5 });
    
    if(document.getElementById('live-preview')) {
        previewObserver.observe(document.getElementById('live-preview'));
    }
});
