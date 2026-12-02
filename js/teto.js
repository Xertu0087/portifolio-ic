// Kasane teto goes brrrrrrrrrrrrr
teto = document.getElementById('teto');
squish = document.getElementById('squish');

// Pra toca
teto.addEventListener('pointerdown', () => {squish.currentTime = 0;squish.play()});