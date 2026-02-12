// Enhanced messages with more personality
const messages = [
    "Are you sure? 🥺",
    "Really sure?? 😢",
    "Think about it! 💭",
    "Pookie please... 🙏",
    "Don't break my heart! 💔",
    "I'll be so sad... 😭",
    "Pretty please? 🌹",
    "With a cherry on top? 🍒",
    "You're killing me here... ☠️",
    "One more chance? 🎯",
    "I believe in second chances! ✨",
    "This is your last chance! ⚠️",
    "Just kidding! Say yes! ❤️"
];

let messageIndex = 0;
let noClickCount = 0;

// Create floating hearts on page load
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.hearts-background');
    const heartEmojis = ['💖', '💕', '💗', '💓', '💝', '❤️', '🩷'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        heart.style.opacity = '0.3';
        heart.style.animation = `float ${Math.random() * 10 + 10}s infinite`;
        heart.style.animationDelay = Math.random() * 5 + 's';
        heartsContainer.appendChild(heart);
    }
}

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    const questionCard = document.querySelector('.question-card');
    
    noClickCount++;
    
    // Change the "No" button text
    noButton.querySelector('.button-text').textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    
    // Shake effect on the card
    questionCard.classList.add('shake');
    setTimeout(() => {
        questionCard.classList.remove('shake');
    }, 500);
    
    // Increase "Yes" button size
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.2}px`;
    
    // Add padding proportionally
    const currentPadding = parseFloat(window.getComputedStyle(yesButton).paddingTop);
    yesButton.style.padding = `${currentPadding * 1.1}px ${currentPadding * 1.5}px`;
    
    // After 5 clicks, make "No" button harder to click
    if (noClickCount >= 5) {
        noButton.style.position = 'relative';
        noButton.addEventListener('mouseenter', moveNoButton);
    }
    
    // After 8 clicks, shrink the "No" button
    if (noClickCount >= 8) {
        const noButtonSize = parseFloat(window.getComputedStyle(noButton).fontSize);
        noButton.style.fontSize = `${noButtonSize * 0.9}px`;
        const noButtonPadding = parseFloat(window.getComputedStyle(noButton).paddingTop);
        noButton.style.padding = `${noButtonPadding * 0.9}px ${noButtonPadding * 0.9}px`;
    }
    
    // Create a heart explosion effect
    createHeartExplosion(noButton);
}

function moveNoButton(e) {
    const button = e.target;
    const container = document.querySelector('.question-card');
    const containerRect = container.getBoundingClientRect();
    
    // Random position within the card
    const maxX = containerRect.width - button.offsetWidth - 40;
    const maxY = 300;
    
    const randomX = Math.random() * maxX - maxX / 2;
    const randomY = Math.random() * maxY - maxY / 2;
    
    button.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

function createHeartExplosion(element) {
    const rect = element.getBoundingClientRect();
    const heartCount = 8;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.textContent = '💔';
        heart.style.position = 'fixed';
        heart.style.left = rect.left + rect.width / 2 + 'px';
        heart.style.top = rect.top + rect.height / 2 + 'px';
        heart.style.fontSize = '20px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';
        
        const angle = (i / heartCount) * Math.PI * 2;
        const velocity = 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        document.body.appendChild(heart);
        
        let posX = rect.left + rect.width / 2;
        let posY = rect.top + rect.height / 2;
        let opacity = 1;
        
        const animate = () => {
            posX += vx * 0.02;
            posY += vy * 0.02;
            opacity -= 0.02;
            
            heart.style.left = posX + 'px';
            heart.style.top = posY + 'px';
            heart.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                heart.remove();
            }
        };
        
        animate();
    }
}

function handleYesClick() {
    // Create celebration effect
    createConfetti();
    
    // Wait a bit for the animation, then redirect
    setTimeout(() => {
        window.location.href = "yes_page.html";
    }, 1000);
}

function createConfetti() {
    const colors = ['#ff6b6b', '#ee5a6f', '#ff006e', '#667eea', '#764ba2', '#f093fb'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        
        document.body.appendChild(confetti);
        
        let posY = -10;
        let posX = parseFloat(confetti.style.left);
        let rotation = 0;
        const velocity = Math.random() * 3 + 2;
        const drift = (Math.random() - 0.5) * 2;
        
        const animate = () => {
            posY += velocity;
            posX += drift;
            rotation += 5;
            
            confetti.style.top = posY + 'px';
            confetti.style.left = posX + '%';
            confetti.style.transform = `rotate(${rotation}deg)`;
            
            if (posY < window.innerHeight) {
                requestAnimationFrame(animate);
            } else {
                confetti.remove();
            }
        };
        
        animate();
    }
}

// Initialize floating hearts on page load
window.addEventListener('load', createFloatingHearts);
