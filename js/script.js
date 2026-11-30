// =========================================
// A LITTLE BOUQUET
// =========================================


// =========================================
// 1. MUSIC PLAYER
// =========================================

const backgroundMusic = document.getElementById('background-music');
const musicButton = document.getElementById('music-button');

musicButton.addEventListener('click', async function () {

    if (backgroundMusic.paused) {

        try {

            await backgroundMusic.play();

            musicButton.textContent = '♫ Pause Music';

        } catch (error) {

            console.error('Music could not play:', error);

        }

    } else {

        backgroundMusic.pause();

        musicButton.textContent = '♫ Play Music';

    }

});


// =========================================
// 2. FLOATING PETALS
// =========================================

const floatingPetals = document.getElementById('floating-petals');

function createFloatingPetals() {

    if (!floatingPetals) return;

    const numberOfPetals = 15;

    for (let i = 0; i < numberOfPetals; i++) {

        const petal = document.createElement('span');

        petal.classList.add('floating-petal');

        const size = Math.random() * 10 + 8;
        const duration = Math.random() * 8 + 10;
        const delay = Math.random() * -18;
        const position = Math.random() * 100;
        const drift = Math.random() * 100 - 50;

        petal.style.left = `${position}%`;

        petal.style.setProperty('--size', `${size}px`);
        petal.style.setProperty('--duration', `${duration}s`);
        petal.style.setProperty('--delay', `${delay}s`);
        petal.style.setProperty('--drift', `${drift}px`);

        floatingPetals.appendChild(petal);

    }

}

createFloatingPetals();