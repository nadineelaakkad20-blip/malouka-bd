// Variable globale pour stocker le code tapé
let currentPin = "";
const correctPin = "0912"; // Change ici ton code PIN secret

function updateDots() {
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, index) => {
    if (index < currentPin.length) {
      dot.classList.add('filled');
    } else {
      dot.classList.remove('filled');
    }
  });
}

function pressKey(num) {
  if (currentPin.length < 4) {
    currentPin += num;
    updateDots();
    
    if (currentPin.length === 4) {
      setTimeout(checkPin, 300);
    }
  }
}

function deleteKey() {
  currentPin = currentPin.slice(0, -1);
  updateDots();
}

function clearKeypad() {
  currentPin = "";
  updateDots();
}

function checkPin() {
  if (currentPin === correctPin) {
    switchStep('step-passcode', 'step-date');
    triggerConfetti();
    setTimeout(() => {
      switchStep('step-date', 'step-loading');
      startLoading();
    }, 2500);
  } else {
    alert("Code incorrect ! Astuce: tente 0101 😉");
    clearKeypad();
  }
}

function switchStep(fromId, toId) {
  document.getElementById(fromId).classList.remove('active');
  document.getElementById(toId).classList.add('active');
}

function triggerConfetti() {
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }
}

function startLoading() {
  let progress = 0;
  const progressBar = document.getElementById('progress-bar');
  const interval = setInterval(() => {
    progress += 2;
    progressBar.style.width = progress + '%';
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        switchStep('step-loading', 'step-envelope');
      }, 500);
    }
  }, 50);
}

function openEnvelope() {
  switchStep('step-envelope', 'step-hero');
}

function showLetter() {
  switchStep('step-hero', 'step-letter');
}

function goToWish() {
  switchStep('step-letter', 'step-wish');
}

function blowCandles() {
  document.getElementById('flame1').classList.add('off');
  document.getElementById('flame2').classList.add('off');
  document.getElementById('flame3').classList.add('off');
  
  document.getElementById('wish-instruction').innerText = "🎉 Ton vœu a été envoyé ! Joyeux Anniversaire ! ❤️";
  triggerConfetti();
}