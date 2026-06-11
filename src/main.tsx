import './index.css';

// Import our custom generated World Cup 2026 images
import wcStadium from './assets/images/wc_stadium_1781201624535.jpg';
import wcOpening from './assets/images/wc_opening_1781201636983.jpg';
import wcMatch from './assets/images/wc_match_1781201647826.jpg';
import wcCelebration from './assets/images/wc_celebration_1781201661299.jpg';
import wcTrophy from './assets/images/wc_trophy_1781201673093.jpg';
import designerAvatar from './assets/images/designer_avatar_1781201686102.jpg';

// Set of 5 images representing the 2026 World Cup
const IMAGES_WORLD_CUP = [
  wcStadium,
  wcOpening,
  wcMatch,
  wcCelebration,
  wcTrophy
];

// Execute logic when script runs
const initApp = () => {
  // 1. DOM Elements setup
  const btnBienvenida = document.getElementById('btn-bienvenida') as HTMLButtonElement | null;
  const btnPerfil = document.getElementById('btn-perfil') as HTMLButtonElement | null;
  const seccionBienvenida = document.getElementById('seccion-bienvenida') as HTMLDivElement | null;
  const seccionPerfil = document.getElementById('seccion-perfil') as HTMLDivElement | null;
  
  const avatarEstudiante = document.getElementById('avatar-estudiante') as HTMLImageElement | null;
  const avatarDisenador = document.getElementById('avatar-disenador') as HTMLImageElement | null;

  // 2. Set pictures inside DOM
  if (avatarEstudiante) {
    avatarEstudiante.src = designerAvatar;
  }
  if (avatarDisenador) {
    avatarDisenador.src = wcStadium; // Uses a beautiful World Cup image for Publicidad as requested
  }

  // 3. Navigation controller (Toggle views)
  if (btnBienvenida && btnPerfil && seccionBienvenida && seccionPerfil) {
    btnBienvenida.addEventListener('click', () => {
      seccionBienvenida.classList.remove('d-none');
      seccionPerfil.classList.add('d-none');
      btnBienvenida.classList.add('active');
      btnPerfil.classList.remove('active');
    });

    btnPerfil.addEventListener('click', () => {
      seccionBienvenida.classList.add('d-none');
      seccionPerfil.classList.remove('d-none');
      btnPerfil.classList.add('active');
      btnBienvenida.classList.remove('active');
    });
  }

  // 4. Build Carousel Dynamically (Simple Images without descriptive text)
  const carruselIndicadores = document.getElementById('carrusel-indicadores') as HTMLDivElement | null;
  const carruselImagenes = document.getElementById('carrusel-imagenes') as HTMLDivElement | null;

  if (carruselIndicadores && carruselImagenes) {
    carruselIndicadores.innerHTML = '';
    carruselImagenes.innerHTML = '';

    IMAGES_WORLD_CUP.forEach((imageUrl, index) => {
      // Create indicators
      const indicator = document.createElement('button');
      indicator.type = 'button';
      indicator.setAttribute('data-bs-target', '#carruselMundial');
      indicator.setAttribute('data-bs-slide-to', index.toString());
      indicator.ariaLabel = `Diapositiva ${index + 1}`;
      
      if (index === 0) {
        indicator.classList.add('active');
        indicator.ariaCurrent = 'true';
      }
      carruselIndicadores.appendChild(indicator);

      // Create carousel slide item
      const slideItem = document.createElement('div');
      slideItem.className = `carousel-item ${index === 0 ? 'active' : ''}`;
      
      const img = document.createElement('img');
      img.src = imageUrl;
      img.className = 'd-block w-100 img-fluid';
      img.alt = `Mundial de Fútbol 2026 - Imagen ${index + 1}`;
      img.referrerPolicy = 'no-referrer';
      img.style.maxHeight = '320px';
      img.style.objectFit = 'cover';

      slideItem.appendChild(img);
      carruselImagenes.appendChild(slideItem);
    });
  }

  // 5. Setup interaction on the grid cells to toggle the 'active' class on click
  const celdas = document.querySelectorAll('.caja');
  celdas.forEach(celda => {
    celda.addEventListener('click', () => {
      celda.classList.toggle('activa');
    });
  });
};

// Run setup
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
