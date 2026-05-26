// ===================================================
// KITTY'S PIZZERIA — Main interactions
// - Animated counters (constant velocity)
// - Pizza spin with cumulative click acceleration
// ===================================================

// Animated number counter — constant velocity (duration proportional to target)
function animateCounter(el, target) {
  const isPercent = String(target).includes('%');
  const finalText = String(target);

  // Extract numeric part
  const numericTarget = parseInt(String(target).replace(/\D/g, ''), 10);
  if (isNaN(numericTarget)) {
    el.textContent = finalText;
    return;
  }

  // Velocidad ~ constante: duración proporcional al target con clamp
  // Esto hace que contar a 5 y a 247 se sienta parejo (mismo "ritmo" visual)
  const duration = Math.max(600, Math.min(1500, numericTarget * 6));

  const start = performance.now();
  const startVal = 0;

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic (suave al final)
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(startVal + (numericTarget - startVal) * eased);
    el.textContent = isPercent ? current + '%' : current;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = finalText;
    }
  }
  requestAnimationFrame(step);
}

// Intersection observer for stats — trigger animation when scrolled into view
function setupStatsAnimation() {
  const stats = document.querySelectorAll('.stat-number');
  if (!stats.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.dataset.animated === '1') return;
        const target = el.dataset.target;
        // Skip animation si el target tiene "/" (ej 24/7) — solo mostrar valor final
        if (target && !target.includes('/')) {
          animateCounter(el, target);
        } else if (target) {
          el.textContent = target;
        }
        el.dataset.animated = '1';
      }
    });
  }, { threshold: 0.4 });

  stats.forEach(el => observer.observe(el));

  // Click handler: re-animate, pero NO en el 24/7 (queda estático)
  stats.forEach(el => {
    const target = el.dataset.target;
    const animatable = target && !target.includes('/');
    const parent = el.closest('.stat-item');

    if (animatable) {
      el.style.cursor = 'pointer';
      if (parent) parent.style.cursor = 'pointer';

      const handler = () => animateCounter(el, target);
      el.addEventListener('click', handler);
      if (parent) parent.addEventListener('click', handler);
    } else {
      // 24/7: no cursor pointer, no animación
      if (parent) parent.style.cursor = 'default';
      el.style.cursor = 'default';
    }
  });
}

// ===================================================
// Pizza spin — cumulative click acceleration
// ===================================================
function setupPizzaSpin() {
  const pizza = document.querySelector('.hero-pizza');
  if (!pizza) return;

  // Sacar la animación CSS para controlarlo todo desde JS
  pizza.style.animation = 'none';
  pizza.style.cursor = 'pointer';

  // Estado de la animación
  let angle = 0;
  let degPerFrame = 0.1;        // velocidad base (lenta, equivale a ~60s/rotación a 60fps)
  const BASE_SPEED = 0.15;
  const MAX_SPEED = 10.0;        // tope (no más de ~1s/rotación)
  const CLICK_BOOST = 2.5;      // cada click multiplica la velocidad por esto
  const DECAY = 0.99;          // cada frame la velocidad cae 1.5% hasta volver al base

  // Estado del "salto" (scale)
  let scaleBonus = 0;           // 0 = sin salto, sube al click y decae

  function frame() {
    // 1) Actualizar ángulo
    angle = (angle + degPerFrame) % 360;

    // 2) Decay de velocidad hacia el base
    if (degPerFrame > BASE_SPEED) {
      degPerFrame = Math.max(BASE_SPEED, degPerFrame * DECAY);
    }

    // 3) Decay del scale bonus
    if (scaleBonus > 0) {
      scaleBonus *= 0.88;
      if (scaleBonus < 0.001) scaleBonus = 0;
    }

    // 4) Aplicar transform combinado
    const scale = 1 + scaleBonus;
    pizza.style.transform = `rotate(${angle}deg) scale(${scale})`;

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // Click: acelerar + salto
  pizza.addEventListener('click', () => {
    // Acumular velocidad con cap
    degPerFrame = Math.min(MAX_SPEED, degPerFrame * CLICK_BOOST);
    // Si estaba en base, dar un boost inicial
    if (degPerFrame < 0.5) degPerFrame = 1.2;
    // Trigger del salto
    scaleBonus = 0.12; // se ve como un ~12% de agrandado que decae rápido
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupStatsAnimation();
  setupPizzaSpin();
});
