document.addEventListener('DOMContentLoaded', () => {
    
    // --- Video Player Controls ---
    const video = document.getElementById('hero-video');
    const videoOverlay = document.getElementById('video-overlay');

    if (video && videoOverlay) {
        // Play video when overlay is clicked
        videoOverlay.addEventListener('click', () => {
            video.play();
        });

        // Pause video when video element itself is clicked
        video.addEventListener('click', () => {
            if (!video.paused) {
                video.pause();
            }
        });

        // Show/hide overlay based on video state
        video.addEventListener('play', () => {
            videoOverlay.classList.add('hidden');
        });

        video.addEventListener('pause', () => {
            videoOverlay.classList.remove('hidden');
        });

        video.addEventListener('ended', () => {
            videoOverlay.classList.remove('hidden');
            video.currentTime = 0; // Reset video to start
        });
    }

    // --- Scroll Animations ---
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        root: null, // Viewport
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                
                // Add animate.css compat classes
                target.classList.add('animated', 'fadeInUp');
                target.classList.add('animate-triggered');
                
                // Stop observing this element once animated
                observer.unobserve(target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        scrollObserver.observe(element);
    });

    // --- Testimonials Slider ---
    const track = document.getElementById('testimonials-track');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const sliderContainer = document.getElementById('testimonials-slider-container');
    
    if (track && slides.length > 0 && sliderContainer) {
        let currentIndex = 0;
        let slideInterval;

        const goToSlide = (index) => {
            currentIndex = index;
            // Since track width is 300% (3 slides), we translate by index * 33.333%
            track.style.transform = `translateX(-${currentIndex * 33.3333}%)`;
            
            // Update dots
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentIndex);
            });
        };

        const startAutoSlide = () => {
            slideInterval = setInterval(() => {
                goToSlide((currentIndex + 1) % slides.length);
            }, 4000); // Slide every 4 seconds
        };

        const stopAutoSlide = () => {
            clearInterval(slideInterval);
        };

        // Event listeners for hovering to pause
        sliderContainer.addEventListener('mouseenter', stopAutoSlide);
        sliderContainer.addEventListener('mouseleave', startAutoSlide);

        // Click on dots to navigate
        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const slideIndex = parseInt(e.target.getAttribute('data-slide'));
                goToSlide(slideIndex);
            });
        });

        // Initialize slider
        startAutoSlide();
    }

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');

    if (faqItems.length > 0) {
        // Initialize the default open item height
        const defaultActiveItem = document.querySelector('.faq-item.active');
        if (defaultActiveItem) {
            const body = defaultActiveItem.querySelector('.faq-body');
            body.style.maxHeight = body.scrollHeight + 'px';
        }

        faqItems.forEach(item => {
            const header = item.querySelector('.faq-header');
            const body = item.querySelector('.faq-body');
            const icon = item.querySelector('.faq-icon');

            if (header && body && icon) {
                header.addEventListener('click', () => {
                    const isOpen = item.classList.contains('active');

                    // Close all items
                    faqItems.forEach(otherItem => {
                        otherItem.classList.remove('active');
                        const otherBody = otherItem.querySelector('.faq-body');
                        const otherIcon = otherItem.querySelector('.faq-icon');
                        if (otherBody) otherBody.style.maxHeight = '0px';
                        if (otherIcon) otherIcon.textContent = '+';
                    });

                    // If it was not open, open it
                    if (!isOpen) {
                        item.classList.add('active');
                        body.style.maxHeight = body.scrollHeight + 'px';
                        icon.textContent = '−';
                    }
                });
            }
        });
    }

    // --- Hero Read More / Read Less ---
    const readMoreBtn = document.getElementById('readMoreBtn');
    const readLessBtn = document.getElementById('readLessBtn');
    const moreText = document.getElementById('moreText');
    const readMoreDots = document.getElementById('dots');

    if (readMoreBtn && readLessBtn && moreText && readMoreDots) {
        readMoreBtn.addEventListener('click', () => {
            moreText.classList.remove('more-text-hidden');
            readMoreDots.style.display = 'none';
            readMoreBtn.style.display = 'none';
        });

        readLessBtn.addEventListener('click', () => {
            moreText.classList.add('more-text-hidden');
            readMoreDots.style.display = 'inline';
            readMoreBtn.style.display = 'inline';
        });
    }
});

