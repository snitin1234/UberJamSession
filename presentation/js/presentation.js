// Presentation state
let currentSlide = 1;
const totalSlides = 12;

// Initialize presentation
document.addEventListener('DOMContentLoaded', () => {
    updateSlideCounter();
    updateNavigationButtons();

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'Right') {
            nextSlide();
        } else if (e.key === 'ArrowLeft' || e.key === 'Left') {
            previousSlide();
        } else if (e.key === 'Home') {
            goToSlide(1);
        } else if (e.key === 'End') {
            goToSlide(totalSlides);
        } else if (e.key >= '1' && e.key <= '9') {
            const slideNum = parseInt(e.key);
            if (slideNum <= totalSlides) {
                goToSlide(slideNum);
            }
        }
    });

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            nextSlide();
        }
        if (touchEndX > touchStartX + 50) {
            previousSlide();
        }
    }

    // Hide navigation hint after first interaction
    setTimeout(() => {
        const hint = document.querySelector('.navigation-hint');
        if (hint) {
            hint.style.transition = 'opacity 1s';
            hint.style.opacity = '0';
            setTimeout(() => {
                hint.style.display = 'none';
            }, 1000);
        }
    }, 5000);
});

// Navigate to next slide
function nextSlide() {
    if (currentSlide < totalSlides) {
        goToSlide(currentSlide + 1);
    }
}

// Navigate to previous slide
function previousSlide() {
    if (currentSlide > 1) {
        goToSlide(currentSlide - 1);
    }
}

// Go to specific slide
function goToSlide(slideNumber) {
    // Remove active class from current slide
    const currentSlideElement = document.getElementById(`slide-${currentSlide}`);
    if (currentSlideElement) {
        currentSlideElement.classList.remove('active');
        currentSlideElement.classList.add('previous');
    }

    // Add active class to new slide
    const newSlideElement = document.getElementById(`slide-${slideNumber}`);
    if (newSlideElement) {
        newSlideElement.classList.remove('previous');
        newSlideElement.classList.add('active');
    }

    currentSlide = slideNumber;
    updateSlideCounter();
    updateNavigationButtons();
}

// Update slide counter
function updateSlideCounter() {
    const counter = document.getElementById('slideCounter');
    if (counter) {
        counter.textContent = `${currentSlide} / ${totalSlides}`;
    }
}

// Update navigation button states
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (prevBtn) {
        prevBtn.disabled = currentSlide === 1;
        prevBtn.style.opacity = currentSlide === 1 ? '0.3' : '1';
    }

    if (nextBtn) {
        nextBtn.disabled = currentSlide === totalSlides;
        nextBtn.style.opacity = currentSlide === totalSlides ? '0.3' : '1';
    }
}

// Fullscreen toggle (optional - press F for fullscreen)
document.addEventListener('keydown', (e) => {
    if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
    }
});

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}
