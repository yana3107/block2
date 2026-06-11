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