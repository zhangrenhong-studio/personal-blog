const scene = document.querySelector<HTMLElement>('[data-sunbathing]');

if (scene) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const glint = scene.querySelector('.home-sunbathing-glint');
  const grass = scene.querySelector('.home-sunbathing-grass--left');
  const lightProperties = ['--sun-x', '--sun-y', '--sun-opacity', '--sun-hue', '--meadow-light', '--meadow-dusk', '--lens-shine'];
  let frame: number | null = null;
  let previousProgress: number | undefined;

  const updateFlightAnchors = () => {
    if (!grass || !glint) return;

    const area = scene.getBoundingClientRect();
    if (!area.width || !area.height) return;
    const perch = grass.getBoundingClientRect();
    const lens = glint.getBoundingClientRect();

    scene.style.setProperty('--butterfly-start-x', `${(perch.left + perch.width * .62 - area.left) / area.width * 100}%`);
    scene.style.setProperty('--butterfly-start-y', `${(perch.top + perch.height * .05 - area.top) / area.height * 100}%`);
    scene.style.setProperty('--butterfly-stop-x', `${(lens.right + 7 - area.left) / area.width * 100}%`);
    scene.style.setProperty('--butterfly-stop-y', `${(lens.top - 7 - area.top) / area.height * 100}%`);
  };

  const updateScene = () => {
    frame = null;

    if (reducedMotion.matches) {
      for (const property of lightProperties) scene.style.removeProperty(property);
      scene.removeAttribute('data-butterfly-flight');
      previousProgress = undefined;
      return;
    }

    const viewport = window.innerHeight;
    const { top } = scene.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (viewport * .8 - top) / (viewport * .78)));
    if (progress === previousProgress) return;

    const descent = Math.max(0, (progress - .53) / .47);
    const fade = Math.max(0, (progress - .67) / .33);
    const sunX = 13 + progress * 75;
    const sunY = 17 - Math.sin(Math.PI * progress) * 11 + 63 * descent ** 2.65;
    const opacity = Math.max(0, 1 - fade * fade * (3 - 2 * fade));
    const shine = Math.max(0, 1 - Math.abs(progress - .505) / .061) ** 1.3;

    scene.style.setProperty('--sun-x', `${sunX}%`);
    scene.style.setProperty('--sun-y', `${sunY}%`);
    scene.style.setProperty('--sun-opacity', String(opacity));
    scene.style.setProperty('--sun-hue', `${descent * -22}deg`);
    scene.style.setProperty('--meadow-light', String(opacity * (.59 - descent * .21)));
    scene.style.setProperty('--meadow-dusk', String(.46 * descent ** 1.2));
    scene.style.setProperty('--lens-shine', String(shine));
    previousProgress = progress;
  };

  const queueUpdate = () => {
    if (frame === null) frame = window.requestAnimationFrame(updateScene);
  };

  if (typeof IntersectionObserver === 'function') {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (!entry.isIntersecting) {
        scene.removeAttribute('data-butterfly-flight');
      } else if (entry.intersectionRatio >= .54 && !reducedMotion.matches && !scene.hasAttribute('data-butterfly-flight')) {
        updateFlightAnchors();
        scene.setAttribute('data-butterfly-flight', '');
      }
    }, { threshold: [0, .54] });
    observer.observe(scene);
  }

  updateFlightAnchors();
  updateScene();
  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', () => {
    updateFlightAnchors();
    queueUpdate();
  });
  window.addEventListener('pageshow', queueUpdate);
  reducedMotion.addEventListener('change', queueUpdate);
}
