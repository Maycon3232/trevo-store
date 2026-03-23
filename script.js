function setupCarousel(carouselId) {
    const track = document.getElementById(carouselId);
    const cards = track.querySelectorAll(".card");
    const prevBtn = document.querySelector(`.prev[data-carousel="${carouselId}"]`);
    const nextBtn = document.querySelector(`.next[data-carousel="${carouselId}"]`);

    let index = 0;

    function getCardsPerView() {
        return window.innerWidth <= 900 ? 1 : 3;
    }

    function getGap() {
        return 24;
    }

    function updateCarousel() {
        const cardWidth = cards[0].offsetWidth + getGap();
        track.style.transform = `translateX(-${index * cardWidth}px)`;
    }

    nextBtn.addEventListener("click", () => {
        const cardsPerView = getCardsPerView();
        const maxIndex = cards.length - cardsPerView;

        if (index >= maxIndex) {
            index = 0;
        } else {
            index++;
        }

        updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
        const cardsPerView = getCardsPerView();
        const maxIndex = cards.length - cardsPerView;

        if (index <= 0) {
            index = maxIndex;
        } else {
            index--;
        }

        updateCarousel();
    });

    window.addEventListener("resize", () => {
        const cardsPerView = getCardsPerView();
        const maxIndex = cards.length - cardsPerView;

        if (index > maxIndex) {
            index = 0;
        }

        updateCarousel();
    });

    updateCarousel();
}

setupCarousel("perfumes-carousel");
setupCarousel("capilar-carousel");