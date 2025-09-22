class Presentation {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 11;
        this.initializePresentation();
    }

    initializePresentation() {
        document.getElementById('total').textContent = this.totalSlides;
        this.updateSlideCounter();
        this.setupNavigation();
    }

    setupNavigation() {
        document.getElementById('prevBtn').addEventListener('click', () => this.previousSlide());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextSlide());

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.previousSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.currentSlide++;
            this.updateSlideCounter();
        }
    }

    previousSlide() {
        if (this.currentSlide > 1) {
            this.currentSlide--;
            this.updateSlideCounter();
        }
    }

    updateSlideCounter() {
        document.getElementById('current').textContent = this.currentSlide;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Presentation();
});