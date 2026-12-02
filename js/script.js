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

            backgroundMusic.load();

            await backgroundMusic.play();

            musicButton.textContent = '♫ Pause Music';
            musicButton.classList.add('playing');

        } catch (error) {

            console.error('Music could not play:', error);

            musicButton.textContent = '♫ Music Error';

        }

    } else {

        backgroundMusic.pause();

        musicButton.textContent = '♫ Play Music';
        musicButton.classList.remove('playing');

    }

});

backgroundMusic.addEventListener('pause', function () {

    musicButton.textContent = '♫ Play Music';
    musicButton.classList.remove('playing');

});

backgroundMusic.addEventListener('play', function () {

    musicButton.textContent = '♫ Pause Music';
    musicButton.classList.add('playing');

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


// =========================================
// 3. FLOATING BUTTERFLIES
// =========================================

const butterflyLayer = document.createElement('div');

butterflyLayer.classList.add('butterfly-layer');

document.body.appendChild(butterflyLayer);


function createButterflies() {

    const numberOfButterflies = 3;

    for (let i = 0; i < numberOfButterflies; i++) {

        const butterfly = document.createElement('div');

        butterfly.classList.add('butterfly');

        butterfly.innerHTML = `
            <span class="butterfly-wing left-wing"></span>
            <span class="butterfly-body"></span>
            <span class="butterfly-wing right-wing"></span>
        `;

        const position = 15 + Math.random() * 70;
        const duration = 15 + Math.random() * 8;
        const delay = Math.random() * -15;

        butterfly.style.left = `${position}%`;
        butterfly.style.animationDuration = `${duration}s`;
        butterfly.style.animationDelay = `${delay}s`;

        butterflyLayer.appendChild(butterfly);

    }

}

createButterflies();


// =========================================
// 4. HIDDEN MESSAGE
// =========================================

const messageButton = document.getElementById('message-button');
const hiddenMessage = document.getElementById('hidden-message');

messageButton.addEventListener('click', function () {

    hiddenMessage.classList.toggle('show');

    if (hiddenMessage.classList.contains('show')) {

        messageButton.textContent = '♡ Close the Little Note';

    } else {

        messageButton.textContent = '♡ A Little Note for You';

    }

});