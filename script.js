// Set the dates for the checkpoints with specific times
const checkpoint1Date = new Date('March 24, 2026 20:00:00').getTime(); // 8:00 PM
const checkpoint2Date = new Date('March 28, 2026 23:00:00').getTime(); // 11:00 PM

function updateCountdown() {
    const now = new Date().getTime();

    // Update Timer 1
    const distance1 = checkpoint1Date - now;
    updateTimerDisplay('timer1', distance1);

    // Update Timer 2
    const distance2 = checkpoint2Date - now;
    updateTimerDisplay('timer2', distance2);
}

function updateTimerDisplay(timerId, distance) {
    const timerElement = document.getElementById(timerId);
    const checkpointContainer = timerElement.closest('.checkpoint');
    const totalDaysSpan = timerId === 'timer1' ? document.getElementById('total-days-1') : document.getElementById('total-days-2');
    
    if (distance < 0) {
        timerElement.innerHTML = "<div class='met'>WE ARE TOGETHER! ✨❤️✨</div>";
        if (totalDaysSpan) totalDaysSpan.innerText = "0";
        return;
    }

    // Comprehensive countdown units
    const weeks = Math.floor(distance / (1000 * 60 * 60 * 24 * 7));
    const days = Math.floor((distance % (1000 * 60 * 60 * 24 * 7)) / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Total days calculation for the back side
    const totalDays = Math.floor(distance / (1000 * 60 * 60 * 24));

    // Update frontend
    timerElement.querySelector('.weeks').innerText = weeks.toString().padStart(2, '0');
    timerElement.querySelector('.days').innerText = days.toString().padStart(2, '0');
    timerElement.querySelector('.hours').innerText = hours.toString().padStart(2, '0');
    timerElement.querySelector('.minutes').innerText = minutes.toString().padStart(2, '0');
    timerElement.querySelector('.seconds').innerText = seconds.toString().padStart(2, '0');

    // Update back side
    if (totalDaysSpan) {
        totalDaysSpan.innerText = totalDays.toString();
    }
}

// Background gold particles/hearts creation
function createHeart() {
    const container = document.querySelector('.stars-container');
    const heartSymbols = ['✨', '⭐', '💛', '🌟', '🔱'];
    
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    
    const startX = Math.random() * 100;
    heart.style.left = startX + 'vw';
    heart.style.bottom = '-50px';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    
    const duration = Math.random() * 5 + 7;
    heart.style.animation = `backgroundFloat ${duration}s linear forwards`;
    heart.style.opacity = Math.random() * 0.5 + 0.3;
    
    container.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Interactive characters
document.getElementById('male-char').addEventListener('click', (e) => {
    const char = document.getElementById('male-char');
    char.style.transform = 'scale(1.4) translateY(-20px) translateZ(120px) rotate(15deg)';
    createFloatingMessage("I Miss You!", e.clientX, e.clientY);
    setTimeout(() => {
        char.style.transform = '';
    }, 600);
});

document.getElementById('female-char').addEventListener('click', (e) => {
    const char = document.getElementById('female-char');
    char.style.transform = 'scale(1.4) translateY(-20px) translateZ(120px) rotate(-15deg)';
    createFloatingMessage("Can't Wait!", e.clientX, e.clientY);
    setTimeout(() => {
        char.style.transform = '';
    }, 600);
});

function createFloatingMessage(text, x, y) {
    const msg = document.createElement('div');
    msg.className = 'floating-msg';
    msg.innerText = text;
    msg.style.left = x + 'px';
    msg.style.top = (y - 50) + 'px';
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 3000);
}

// Parallax effect
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.checkpoint');
    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;

    cards.forEach(card => {
        card.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
    });

    const chars = document.querySelector('.characters-3d');
    const male = document.getElementById('male-char');
    const female = document.getElementById('female-char');

    chars.style.transform = `rotateY(${x / 2}deg) rotateX(${15 - y / 2}deg)`;
    
    // Magnetic lean effect
    if (Math.abs(x) < 5) {
        male.classList.add('leaning-male');
        female.classList.add('leaning-female');
    } else {
        male.classList.remove('leaning-male');
        female.classList.remove('leaning-female');
    }
});


// Initialize
setInterval(updateCountdown, 1000);
updateCountdown();
setInterval(createHeart, 600);
