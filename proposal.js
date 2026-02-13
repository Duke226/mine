// Prevent pinch zoom on mobile
document.addEventListener('touchmove', function(e) {
    if (e.scale !== 1) {
        e.preventDefault();
    }
}, { passive: false });

let currentPage = 1;
let musicPlaying = true;

// Initialize music on page load
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('backgroundMusic');
    const musicBtn = document.getElementById('musicToggle');

    // Try to autoplay music
    audio.volume = 0.5; // Set volume to 50%

    // Attempt autoplay - on mobile, user interaction might be required
    const playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            // Autoplay was prevented, music button will allow manual start
            console.log('Autoplay prevented, click music button to play');
            musicPlaying = false;
            updateMusicButton();
        });
    }
});

function toggleMusic() {
    const audio = document.getElementById('backgroundMusic');
    const musicBtn = document.getElementById('musicToggle');

    if (audio.paused) {
        audio.play();
        musicPlaying = true;
    } else {
        audio.pause();
        musicPlaying = false;
    }

    updateMusicButton();

    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(30);
    }
}

function updateMusicButton() {
    const musicBtn = document.getElementById('musicToggle');

    if (musicPlaying) {
        musicBtn.textContent = '🔊 Music On';
        musicBtn.classList.remove('disabled');
    } else {
        musicBtn.textContent = '🔇 Music Off';
        musicBtn.classList.add('disabled');
    }
}

function nextPage() {
    const currentPageEl = document.getElementById('page' + currentPage);
    currentPage++;
    const nextPageEl = document.getElementById('page' + currentPage);

    if (nextPageEl) {
        currentPageEl.classList.add('hidden');
        nextPageEl.classList.remove('hidden');
    }
}

function selectRating(rating) {
    // Remove previously selected rating
    document.querySelectorAll('.rating-btn').forEach(btn => {
        btn.classList.remove('selected');
    });

    // Add selected class to clicked button
    event.target.closest('.rating-btn').classList.add('selected');

    // Move to next page after a short delay
    setTimeout(() => {
        nextPage();
    }, 300);

    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
}

function showYesResponse() {
    const responseDiv = document.getElementById('responseMessage');
    responseDiv.innerHTML = `
        <h2>💍 YES! 💍</h2>
        <p>You've made me the happiest person alive!</p>
        <p>I love you more than words can express.</p>
        <p>Forever starts today! 💕</p>
    `;
    responseDiv.classList.add('show');

    // Create confetti
    createConfetti();

    // Haptic feedback on mobile
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
}

function moveButton(button) {
    if (event) {
        event.preventDefault();
    }

    const padding = 50;
    const randomX = Math.random() * (window.innerWidth - padding * 2) + padding;
    const randomY = Math.random() * (window.innerHeight - padding * 2) + padding;

    button.style.position = 'fixed';
    button.style.left = randomX + 'px';
    button.style.top = randomY + 'px';
    button.style.zIndex = '99';
}

function createConfetti() {
    const confettiCount = window.innerWidth < 600 ? 30 : 50;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.background = ['#ff6b9d', '#667eea', '#764ba2', '#ff8787', '#FFD700'][Math.floor(Math.random() * 5)];
        confetti.style.animation = `confetti-fall ${2 + Math.random() * 1}s ease-in forwards`;
        confetti.style.boxShadow = '0 0 3px rgba(0,0,0,0.2)';

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 3000);
    }
}
