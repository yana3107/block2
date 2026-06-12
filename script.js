const button = document.querySelector('.more');
const content = document.querySelector('.content');
button.addEventListener('click', () => {
    content.classList.toggle('open');
    if (content.classList.contains('open')) {
        button.textContent = 'Скрыть';
    } else {
        button.textContent = 'Показать все';
    }
});

if (window.innerWidth <= 767) {
    new Swiper('.swiper', {
        slidesPerView: 1.2,
        spaceBetween: 16,

        pagination: {
            el: '.swiper-pagination',
            clickable: true
        }
    });
}