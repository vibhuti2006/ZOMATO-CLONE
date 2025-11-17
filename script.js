// Countdown Timer
const countdown = document.getElementById('countdown');
const festDate = new Date('December 10, 2024 09:00:00').getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = festDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdown.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    if (distance < 0) {
        clearInterval(countdown);
        countdown.innerHTML = "The fest has started!";
    }
}, 1000);
