const random = (min, max) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

document.querySelector('.open-btn').addEventListener('click', () => {
    document.getElementById('views').textContent =
        random(1000, 99999).toLocaleString('en-US');

    document.getElementById('days').textContent = random(1, 365);

    document.getElementById('messages').textContent =
        random(100, 9999).toLocaleString('en-US');

    document.getElementById('points').textContent =
        random(500, 99999).toLocaleString('en-US');
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        document.querySelector('.modal-bg').classList.remove('show');
    }
});