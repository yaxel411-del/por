// ══════════════════════════════════════════
//  El Vórtice · main.js
// ══════════════════════════════════════════

// ─── Fecha actual en la top bar ───
(function setDate() {
  const el = document.getElementById('fecha-actual');
  if (!el) return;
  const dias = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  const meses = ['enero','febrero','marzo','abril','mayo','junio',
                 'julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const hoy = new Date();
  el.textContent = `${dias[hoy.getDay()]}, ${hoy.getDate()} de ${meses[hoy.getMonth()]} de ${hoy.getFullYear()}`;
})();

// ─── Generador de la ciudad CSS ───
(function buildCity() {
  const city = document.getElementById('city');
  if (!city) return;

  // Colores oscuros para edificios con variación
  const buildingColors = [
    '#07071a', '#0c0c22', '#080818', '#100a20',
    '#0a0820', '#120c1a', '#060614', '#0e0e1e'
  ];

  const buildingCount = 28;
  for (let i = 0; i < buildingCount; i++) {
    const b = document.createElement('div');
    b.classList.add('building');
    const h = 30 + Math.random() * 120; // altura en px
    const color = buildingColors[Math.floor(Math.random() * buildingColors.length)];
    const flicker = (3 + Math.random() * 8).toFixed(1) + 's';
    const winOpacity = (0.3 + Math.random() * 0.7).toFixed(2);
    const winDelay = (Math.random() * 4).toFixed(1) + 's';

    b.style.cssText = `
      --c: ${color};
      --f: ${flicker};
      --win: ${winOpacity};
      --wd: ${winDelay};
      height: ${h}px;
    `;
    city.appendChild(b);
  }
})();

// ─── Estrellas animadas ───
(function buildStars() {
  const video = document.getElementById('cssVideo');
  if (!video) return;

  for (let i = 0; i < 55; i++) {
    const s = document.createElement('div');
    s.classList.add('star');
    const size = (0.5 + Math.random() * 2.5).toFixed(1);
    const delay = (Math.random() * 4).toFixed(2) + 's';
    const dur = (1.5 + Math.random() * 3).toFixed(1) + 's';
    const top = (Math.random() * 60).toFixed(1);  // solo parte superior
    const left = (Math.random() * 100).toFixed(1);

    s.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      top: ${top}%;
      left: ${left}%;
      --d: ${dur};
      animation-delay: ${delay};
    `;
    video.appendChild(s);
  }
})();

// ─── Carros animados ───
(function buildCars() {
  const road = document.getElementById('road');
  if (!road) return;

  const carColors = [
    '#D72638', '#F7C948', '#06D6A0',
    '#1A1A6E', '#E85D04', '#fff',
    '#888', '#e2e2e2'
  ];

  const carData = [
    { bottom: 4, speed: '6s', delay: '0s' },
    { bottom: 4, speed: '9s', delay: '3s' },
    { bottom: 4, speed: '7s', delay: '1.5s' },
    { bottom: 4, speed: '11s', delay: '5s' },
    { bottom: 4, speed: '8s', delay: '7s' },
  ];

  carData.forEach(({ bottom, speed, delay }) => {
    const car = document.createElement('div');
    car.classList.add('car');
    const color = carColors[Math.floor(Math.random() * carColors.length)];
    car.style.cssText = `
      background: ${color};
      bottom: ${bottom}px;
      --s: ${speed};
      animation-delay: ${delay};
    `;
    road.appendChild(car);
  });
})();

// ─── Hover highlight en notas ───
document.querySelectorAll('.nota-lateral, .noticia-card, .op-card').forEach(card => {
  card.style.cursor = 'pointer';
  card.addEventListener('click', function () {
    const h = this.querySelector('h3') || this.querySelector('blockquote');
    if (h) {
      const txt = h.textContent.trim().slice(0, 60);
      console.log('Nota seleccionada:', txt);
    }
  });
});

// ─── Nav link activo ───
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelectorAll('nav a').forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

console.log('✦ El Vórtice · Periódico Digital · Cargado correctamente ✦');
