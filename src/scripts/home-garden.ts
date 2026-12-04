const garden = document.querySelector<HTMLElement>('[data-home-garden]');
const bed = garden?.querySelector<HTMLElement>('[data-garden-bed]');
const button = garden?.querySelector<HTMLButtonElement>('[data-garden-button]');
const flowers = garden?.querySelector<HTMLElement>('[data-garden-flowers]');
const template = garden?.querySelector<HTMLTemplateElement>('[data-flower-template]');
const instruction = garden?.querySelector<HTMLElement>('[data-garden-instruction]');
const gardenStatus = garden?.querySelector<HTMLElement>('[data-garden-status]');

if (bed && button && flowers && template && instruction && gardenStatus) {
  const varieties = [
    { color: 'peach', shape: 'poppy', name: '粉色' },
    { color: 'gold', shape: 'cup', name: '浅黄色' },
    { color: 'lilac', shape: 'spike', name: '淡紫色' },
    { color: 'cream', shape: 'daisy', name: '奶白色' },
    { color: 'blue', shape: 'bell', name: '浅蓝色' },
  ];
  const buttonPositions = [[17, 84], [37, 64], [56, 79], [72, 87], [86, 73]];
  let count = 0;

  button.hidden = false;
  instruction.hidden = false;

  button.addEventListener('click', (event) => {
    const area = bed.getBoundingClientRect();
    if (!area.width || !area.height) return;

    const [defaultX, defaultY] = buttonPositions[count % buttonPositions.length];
    const x = event.detail === 0 ? defaultX : Math.max(5, Math.min(95, (event.clientX - area.left) / area.width * 100));
    const y = event.detail === 0 ? defaultY : Math.max(43, Math.min(94, (event.clientY - area.top) / area.height * 100));
    const variety = varieties[count % varieties.length];
    const flower = template.content.firstElementChild?.cloneNode(true);
    if (!(flower instanceof HTMLElement)) return;

    flower.classList.add(`garden-flower--${variety.color}`, `garden-flower--${variety.shape}`);
    flower.style.setProperty('--flower-x', `${x}%`);
    flower.style.setProperty('--flower-y', `${y}%`);
    flower.style.setProperty('--flower-size', `${32 + count % 4 * 3}px`);
    flower.style.setProperty('--flower-height', `${70 + count % 5 * 7}px`);
    const lean = [-5, 3, -2, 5, 0, -4, 4][count % 7];
    flower.style.setProperty('--flower-tilt', String(lean) + 'deg');
    flower.style.setProperty('--stem-direction', lean < 0 ? '-1' : '1');
    flower.style.setProperty('--flower-bend', String([.40, .60, .48, .54, .36, .63][count % 6]));
    flowers.append(flower);

    gardenStatus.textContent = `你种下了一朵${variety.name}的小花。`;
    count++;
  });
}

if (bed && typeof IntersectionObserver === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  bed.dataset.bloom = 'waiting';
  const reveal = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      bed.dataset.bloom = 'open';
      reveal.disconnect();
    }
  }, { threshold: .24 });

  reveal.observe(bed);
}
