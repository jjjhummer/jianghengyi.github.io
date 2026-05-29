/**
 * 个人简历网站 - JavaScript v2
 * Author: 江恒毅
 */

document.addEventListener('DOMContentLoaded', function() {

    // --- DOM Elements ---
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('section[id]');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');

    // --- Lightbox State ---
    let currentGalleryId = null;
    let currentIndex = 0;
    let galleryImages = [];

    // --- Navbar Scroll Effect ---
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active nav link
        let scrollPos = window.scrollY + 120;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // --- Hamburger Menu ---
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // --- Lightbox Functions ---
    window.openLightbox = function(galleryId, index) {
        const gallery = document.getElementById(galleryId);
        if (!gallery) return;
        galleryImages = Array.from(gallery.querySelectorAll('img'));
        currentGalleryId = galleryId;
        currentIndex = index;
        showImage(index);
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.openLightboxImg = function(src) {
        // Single image (not in gallery)
        galleryImages = [];
        currentGalleryId = null;
        currentIndex = 0;
        lightboxImg.src = src;
        lightboxCaption.textContent = '';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeLightbox = function() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        galleryImages = [];
        currentGalleryId = null;
    };

    window.navLightbox = function(direction) {
        if (galleryImages.length === 0) return;
        currentIndex = (currentIndex + direction + galleryImages.length) % galleryImages.length;
        showImage(currentIndex);
    };

    function showImage(index) {
        if (index >= 0 && index < galleryImages.length) {
            lightboxImg.src = galleryImages[index].src;
            lightboxCaption.textContent = galleryImages[index].alt || ('界面 ' + (index + 1));
        }
    }

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        switch(e.key) {
            case 'Escape': closeLightbox(); break;
            case 'ArrowLeft': navLightbox(-1); break;
            case 'ArrowRight': navLightbox(1); break;
        }
    });

    // --- Scroll Animation Observer ---
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    function initScrollAnimations() {
        const animateElements = document.querySelectorAll(
            '.modeling-card, .software-card, .research-card, .note-card, .thesis-card, .honors-list li'
        );
        animateElements.forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }

    // --- Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = navbar.offsetHeight + 20;
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });

    // --- Init ---
    initScrollAnimations();
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    console.log('个人简历网站已就绪 v2 - 江恒毅 | 中国科学院大学武汉岩土力学研究所');
});
