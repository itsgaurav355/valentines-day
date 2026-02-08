// Sarcastic messages when trying to click "No"
const sarcasticMessages = [
    "Nice try, but that's not how this works! 😏",
    "Oh come on, you can do better than that! 😂",
    "The button has a mind of its own! 🧠",
    "Nope, not happening! Try again! 😎",
    "You're persistent, I'll give you that! 💪",
    "The button says 'Nah, I don't think so' 🙄",
    "It's like playing tag, but you're always 'it'! 🏃",
    "Button: 'I'm too fast for you!' ⚡",
    "You clicked, but I moved! Magic! ✨",
    "This button has commitment issues too! 😅",
    "The button is shy, it doesn't want to be clicked! 😊",
    "Button.exe has stopped responding to 'No' clicks! 💻",
    "You're getting warmer... wait, no you're not! 🔥",
    "The button is practicing social distancing! 📏",
    "Error 404: 'No' button not found at this location! 🚫"
];

let attemptCount = 0;
let yesClicked = false;
let isMoving = false;
let lastMoveTime = 0;

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const message = document.getElementById('message');
const gifContainer = document.getElementById('gifContainer');
const lottieContainer1 = document.getElementById('lottieContainer1');
const lottieContainer2 = document.getElementById('lottieContainer2');
const lottieCenter = document.getElementById('lottieCenter');
const attemptCounter = document.getElementById('attemptCounter');
const mainGif = document.getElementById('mainGif');
const container = document.querySelector('.container');
const content = document.querySelector('.content');
const buttonContainer = document.getElementById('buttonContainer');

// Function to move the "No" button to a random position
// This function ensures the button NEVER disappears - it always stays visible
function moveNoButton(shouldCount = false) {
    if (yesClicked || isMoving) return;
    
    // Prevent rapid movements (throttle)
    const now = Date.now();
    if (now - lastMoveTime < 300) return;
    lastMoveTime = now;
    
    isMoving = true;
    
    // Only count actual click attempts, not just movements
    if (shouldCount) {
        attemptCount++;
        attemptCounter.textContent = `Attempts to click "No": ${attemptCount} (You're determined! 😄)`;
    }
    
    const buttonRect = noBtn.getBoundingClientRect();
    const buttonWidth = buttonRect.width || noBtn.offsetWidth;
    const buttonHeight = buttonRect.height || noBtn.offsetHeight;
    
    // Use visual viewport on mobile so button stays in the visible screen (not under keyboard/URL bar)
    const viewportWidth = window.visualViewport ? window.visualViewport.width : window.innerWidth;
    const viewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    
    const padding = 20;
    // Safe bounds so the entire button stays inside the viewport
    const minX = padding;
    const minY = padding;
    const maxX = Math.max(minX, viewportWidth - buttonWidth - padding);
    const maxY = Math.max(minY, viewportHeight - buttonHeight - padding);
    
    // Random position in valid range (avoid NaN when range is 0)
    const rangeX = Math.max(0, maxX - minX);
    const rangeY = Math.max(0, maxY - minY);
    let newX = minX + (rangeX > 0 ? Math.random() * rangeX : 0);
    let newY = minY + (rangeY > 0 ? Math.random() * rangeY : 0);
    
    // Final clamp so button never goes off-screen (left/top must keep full button in view)
    newX = Math.max(0, Math.min(viewportWidth - buttonWidth, newX));
    newY = Math.max(0, Math.min(viewportHeight - buttonHeight, newY));
    
    // Add moving class for smooth transition
    noBtn.classList.add('moving');
    
    // Move button with smooth transition (ALWAYS keep it visible - NEVER hide it)
    noBtn.style.position = 'fixed';
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
    noBtn.style.transform = 'scale(0.9)';
    noBtn.style.opacity = '1';
    noBtn.style.visibility = 'visible';
    noBtn.style.display = 'block';
    noBtn.style.zIndex = '1000';
    
    // Reset transform and allow movement again after animation
    setTimeout(() => {
        noBtn.style.transform = 'scale(1)';
        noBtn.classList.remove('moving');
        isMoving = false;
    }, 300);
    
    // Show sarcastic message every time button moves (both hover and click)
    const randomMessage = sarcasticMessages[Math.floor(Math.random() * sarcasticMessages.length)];
    message.textContent = randomMessage;
    message.style.animation = 'none';
    setTimeout(() => {
        message.style.animation = 'messagePop 0.5s ease';
    }, 10);
}

// Move button when mouse approaches it (before click) - but don't count
let hoverTimeout;
noBtn.addEventListener('mouseenter', () => {
    if (!yesClicked && !isMoving) {
        hoverTimeout = setTimeout(() => {
            moveNoButton(false); // false = don't count, just move
        }, 150);
    }
});

noBtn.addEventListener('mouseleave', () => {
    if (hoverTimeout) {
        clearTimeout(hoverTimeout);
    }
});

// Move on click attempt - THIS is when we count
noBtn.addEventListener('click', (e) => {
    if (!yesClicked) {
        e.preventDefault();
        moveNoButton(true); // true = count this attempt
    }
});

// Also move on touch devices when trying to tap
noBtn.addEventListener('touchstart', (e) => {
    if (!yesClicked) {
        e.preventDefault();
        moveNoButton(true); // true = count this attempt
    }
});

// Keep No button inside viewport when window/viewport is resized (e.g. rotate, keyboard, resize)
function clampNoButtonToViewport() {
    if (yesClicked || noBtn.style.display === 'none') return;
    if (noBtn.style.position !== 'fixed') return;
    const viewportWidth = window.visualViewport ? window.visualViewport.width : window.innerWidth;
    const viewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;
    const left = parseFloat(noBtn.style.left) || 0;
    const top = parseFloat(noBtn.style.top) || 0;
    const clampedLeft = Math.max(0, Math.min(viewportWidth - buttonWidth, left));
    const clampedTop = Math.max(0, Math.min(viewportHeight - buttonHeight, top));
    if (clampedLeft !== left || clampedTop !== top) {
        noBtn.style.left = clampedLeft + 'px';
        noBtn.style.top = clampedTop + 'px';
    }
}
window.addEventListener('resize', clampNoButtonToViewport);
if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', clampNoButtonToViewport);
    window.visualViewport.addEventListener('scroll', clampNoButtonToViewport);
}

// Yes button clicked - show celebration
yesBtn.addEventListener('click', () => {
    if (yesClicked) return;
    
    yesClicked = true;
    
    // Hide buttons
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    
    // Enable fullscreen mode
    container.classList.add('fullscreen');
    content.classList.add('fullscreen');
    gifContainer.classList.add('fullscreen');
    mainGif.classList.add('fullscreen');
    
    // Show love GIF in bottom right (change from request.gif to love.gif)
    gifContainer.style.display = 'flex';
    gifContainer.style.position = 'fixed';
    gifContainer.style.bottom = '20px';
    gifContainer.style.right = '20px';
    mainGif.src = 'assets/gifs/love.gif';
    
    // Load and play all Lottie animations
    loadLottieAnimations();
    // Load center love Lottie behind message
    loadCenterLoveLottie();
    
    // Create confetti effect
    createConfetti();
    
    // Beautiful message sequence
    message.classList.add('celebration');
    message.style.fontSize = '2.5em';
    message.style.lineHeight = '1.5';
    message.style.padding = '20px';
    
    // First message
    message.textContent = "YAY! You made the right choice! 💕✨ I'm so happy! 🎉";
    
    // Update attempt counter with final message
    attemptCounter.textContent = attemptCount > 0 
        ? `It only took you ${attemptCount} attempt${attemptCount > 1 ? 's' : ''} to realize "Yes" was the answer! 😄💖`
        : `You knew the answer all along! Smart choice! 😄💖`;
    attemptCounter.style.fontSize = '1.5em';
    attemptCounter.style.color = '#ff6b9d';
    attemptCounter.style.fontWeight = 'bold';
    
    // Beautiful message sequence
    setTimeout(() => {
        message.textContent = "I always knew you'd say yes! 💖✨";
        message.style.animation = 'messagePop 0.5s ease';
    }, 2500);
    
    setTimeout(() => {
        message.textContent = "You're the best decision I've ever made! 🌹💕";
        message.style.animation = 'messagePop 0.5s ease';
    }, 5000);
    
    setTimeout(() => {
        message.textContent = "I can't wait to spend Valentine's Day with you! 💖🌹";
        message.style.animation = 'messagePop 0.5s ease';
    }, 7500);
    
    setTimeout(() => {
        message.textContent = "This is going to be amazing! Get ready for the best Valentine's Day ever! 🎊💕";
        message.style.animation = 'messagePop 0.5s ease';
    }, 10000);
    
    setTimeout(() => {
        message.textContent = "I love you so much! Happy Valentine's Day, my beautiful! 💕💖🌹✨";
        message.style.animation = 'messagePop 0.5s ease';
    }, 12500);
    
    setTimeout(() => {
        message.innerHTML = "Thank you for saying yes!<br>You've made me the happiest person in the world! 💖💕✨";
        message.style.animation = 'messagePop 0.5s ease';
    }, 15000);
});

// Load love.json in center as background behind the message text
function loadCenterLoveLottie() {
    lottieCenter.classList.add('active');
    lottie.loadAnimation({
        container: lottieCenter,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: 'assets/lotties/love.json'
    });
}

// Function to load all Lottie animations
function loadLottieAnimations() {
    // Load first animation (Couple sharing and caring love)
    lottieContainer1.classList.add('active', 'fullscreen');
    
    const anim1 = lottie.loadAnimation({
        container: lottieContainer1,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: 'assets/lotties/Couple sharing and caring love.json'
    });
    
    // If first animation fails, try the cat kiss one
    anim1.addEventListener('data_failed', () => {
        lottie.loadAnimation({
            container: lottieContainer1,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            path: 'assets/lotties/CAT KISS.json'
        });
    });
    
    // Load second animation (CAT KISS)
    lottieContainer2.classList.add('active', 'fullscreen');
    
    const anim2 = lottie.loadAnimation({
        container: lottieContainer2,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: 'assets/lotties/CAT KISS.json'
    });
    
    // If second animation fails, try the couple one
    anim2.addEventListener('data_failed', () => {
        lottie.loadAnimation({
            container: lottieContainer2,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            path: 'assets/lotties/Couple sharing and caring love.json'
        });
    });
}

// Function to create confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#ff8fab', '#ff4757', '#ff6b7a', '#ffa8b6', '#ffc0cb'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = (Math.random() * 10 + 5) + 'px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0%';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 50);
    }
}


// Initial message
message.textContent = "So... what do you say? 😊";
