// Create confetti celebration
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    const colors = ['#ff6b6b', '#ee5a6f', '#ff006e', '#f093fb', '#667eea', '#764ba2', '#FFD700', '#FF69B4'];
    const confettiCount = 100;
    const shapes = ['circle', 'square'];
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            
            confetti.style.position = 'absolute';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-20px';
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = (Math.random() * 10 + 5) + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = shape === 'circle' ? '50%' : '0';
            confetti.style.pointerEvents = 'none';
            confetti.style.opacity = Math.random() * 0.7 + 0.3;
            confetti.style.zIndex = '100';
            
            confettiContainer.appendChild(confetti);
            
            animateConfetti(confetti);
        }, i * 30);
    }
}

function animateConfetti(confetti) {
    let posY = -20;
    let posX = parseFloat(confetti.style.left);
    let rotation = Math.random() * 360;
    const velocity = Math.random() * 3 + 2;
    const drift = (Math.random() - 0.5) * 3;
    const rotationSpeed = (Math.random() - 0.5) * 10;
    
    function animate() {
        posY += velocity;
        posX += drift * 0.1;
        rotation += rotationSpeed;
        
        confetti.style.top = posY + 'px';
        confetti.style.left = posX + '%';
        confetti.style.transform = `rotate(${rotation}deg)`;
        
        if (posY < window.innerHeight + 20) {
            requestAnimationFrame(animate);
        } else {
            confetti.remove();
        }
    }
    
    animate();
}

// Create falling hearts
function createFallingHearts() {
    const heartsRain = document.querySelector('.hearts-rain');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '🩷', '💞'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '-30px';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        heart.style.pointerEvents = 'none';
        
        heartsRain.appendChild(heart);
        
        animateHeart(heart);
    }, 300);
}

function animateHeart(heart) {
    let posY = -30;
    let posX = parseFloat(heart.style.left);
    const velocity = Math.random() * 2 + 1;
    const swing = Math.sin(Date.now() / 1000) * 5;
    
    function animate() {
        posY += velocity;
        posX += Math.sin(posY / 30) * 0.5;
        
        heart.style.top = posY + 'px';
        heart.style.left = posX + '%';
        
        if (posY < 600) {
            requestAnimationFrame(animate);
        } else {
            heart.remove();
        }
    }
    
    animate();
}

// Create sparkle effect around the title
function createSparkles() {
    const card = document.querySelector('.celebration-card');
    
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'absolute';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 30 + '%';
        sparkle.style.fontSize = (Math.random() * 15 + 10) + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1';
        
        card.appendChild(sparkle);
        
        let opacity = 1;
        let scale = 0.5;
        
        function animate() {
            opacity -= 0.02;
            scale += 0.02;
            
            sparkle.style.opacity = opacity;
            sparkle.style.transform = `scale(${scale})`;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                sparkle.remove();
            }
        }
        
        animate();
    }, 500);
}

// Play a celebration sound (optional, requires sound file)
function playSound() {
    // You can add a celebration sound here if you have an audio file
    // const audio = new Audio('celebration.mp3');
    // audio.play();
}

// Animate the message box with a typewriter effect
function typewriterEffect() {
    const messageElement = document.querySelector('.love-message');
    const message = messageElement.textContent;
    messageElement.textContent = '';
    let i = 0;
    
    const interval = setInterval(() => {
        if (i < message.length) {
            messageElement.textContent += message.charAt(i);
            i++;
        } else {
            clearInterval(interval);
        }
    }, 50);
}

// Initialize all effects on page load
window.addEventListener('load', () => {
    createConfetti();
    
    setTimeout(() => {
        createFallingHearts();
    }, 500);
    
    setTimeout(() => {
        createSparkles();
    }, 1000);
    
    setTimeout(() => {
        typewriterEffect();
    }, 1500);
    
    // Continue confetti for 5 seconds
    setTimeout(() => {
        createConfetti();
    }, 3000);
});

// Add a subtle parallax effect to the card
document.addEventListener('mousemove', (e) => {
    const card = document.querySelector('.celebration-card');
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    const xPercent = (clientX / innerWidth - 0.5) * 20;
    const yPercent = (clientY / innerHeight - 0.5) * 20;
    
    card.style.transform = `perspective(1000px) rotateY(${xPercent}deg) rotateX(${-yPercent}deg)`;
});

// Reset transform when mouse leaves
document.addEventListener('mouseleave', () => {
    const card = document.querySelector('.celebration-card');
    card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
});
