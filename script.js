// Crear 20 colibríes
function createHummingbirds() {
  const container = document.getElementById("hummingbirds")
  const hummingbirdEmojis = ["🐦", "🦜", "🕊️"]

  for (let i = 0; i < 20; i++) {
    const bird = document.createElement("div")
    bird.className = "hummingbird"
    bird.textContent = hummingbirdEmojis[Math.floor(Math.random() * hummingbirdEmojis.length)]

    // Posición inicial aleatoria
    const startX = Math.random() * window.innerWidth
    const startY = Math.random() * window.innerHeight
    bird.style.left = startX + "px"
    bird.style.top = startY + "px"

    // Duración de animación aleatoria
    const duration = 10 + Math.random() * 15
    bird.style.animationDuration = duration + "s"

    // Retraso aleatorio
    const delay = Math.random() * 5
    bird.style.animationDelay = delay + "s"

    container.appendChild(bird)
  }
}

// Crear confetti
function createConfetti() {
  const container = document.getElementById("confetti")
  const colors = ["#ff6b35", "#f7931e", "#ffd700", "#ff1493", "#00bfff", "#7fff00"]

  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div")
    confetti.className = "confetti"
    confetti.style.left = Math.random() * 100 + "%"
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]
    confetti.style.animationDuration = 3 + Math.random() * 4 + "s"
    confetti.style.animationDelay = Math.random() * 2 + "s"
    container.appendChild(confetti)
  }
}

// Navegar a la sección de cumpleaños
function goToNextSection() {
  document.getElementById("love-section").classList.remove("active")
  document.getElementById("birthday-section").classList.add("active")

  // Crear confetti cuando se muestra la sección de cumpleaños
  const confettiContainer = document.getElementById("confetti")
  if (confettiContainer.children.length === 0) {
    createConfetti()
  }
}

// Volver a la sección de amor
function goBackToLove() {
  document.getElementById("birthday-section").classList.remove("active")
  document.getElementById("love-section").classList.add("active")
}

// Configuración del audio
let backgroundMusic;

function initializeAudio() {
  try {
    backgroundMusic = new Audio('./music/Calibre 50 - Simplemente Gracias (Visualizer).mp3');
    backgroundMusic.loop = true;
    backgroundMusic.volume = 0.5;
    
    backgroundMusic.addEventListener('error', (e) => {
      console.error('Error detallado:', e.target.error);
      alert('No se pudo cargar la música. Error: ' + e.target.error.code);
    });
  } catch (error) {
    console.error('Error al inicializar audio:', error);
    alert('Error al inicializar el audio');
  }
}

// Inicializar cuando carga la página
window.addEventListener("DOMContentLoaded", () => {
  createHummingbirds();
  initializeAudio();
  
  // Agregar botón para reproducir música
  const musicButton = document.createElement('button');
  musicButton.textContent = '🎵 Reproducir Música';
  musicButton.style.position = 'fixed';
  musicButton.style.bottom = '20px';
  musicButton.style.right = '20px';
  musicButton.style.padding = '10px';
  musicButton.style.zIndex = '1000';
  
  // Modificar el evento click del botón
  musicButton.addEventListener('click', () => {
    try {
      let playPromise = backgroundMusic.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log('Audio started playing');
            musicButton.style.display = 'none';
          })
          .catch(error => {
            console.error('Error playing audio:', error);
            alert('Error al reproducir la música');
          });
      }
    } catch (error) {
      console.error('Error:', error);
    }
  });
  
  document.body.appendChild(musicButton);
});
