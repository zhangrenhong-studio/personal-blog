type TrailPoint = { x: number; y: number };
type TrailSample = TrailPoint & { nx: number; ny: number; distance: number };

function sampleTrail(points: TrailPoint[]) {
  const samples: TrailSample[] = [];
  let distance = 0;

  for (let index = 1; index < points.length; index++) {
    const from = points[index - 1];
    const to = points[index];
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const count = Math.max(2, Math.ceil(Math.hypot(dx, dy) / 7));

    for (let step = index === 1 ? 0 : 1; step <= count; step++) {
      const t = step / count;
      const x = from.x + dx * t * t * (3 - 2 * t);
      const y = from.y + dy * t;
      const slope = 6 * dx * t * (1 - t);
      const length = Math.hypot(dy, slope);
      const previous = samples[samples.length - 1];
      if (previous) distance += Math.hypot(x - previous.x, y - previous.y);
      samples.push({ x, y, nx: dy / length, ny: -slope / length, distance });
    }
  }

  return samples;
}

function bankWidth(sample: TrailSample, side: number, width: number) {
  const distance = sample.distance;
  return width * (.5 + .059 * Math.sin(distance / 65) + .026 * Math.sin(distance / 16 + side * 1.8));
}

function trailShape(samples: TrailSample[], width: number, sidePadding: number) {
  const boundary = new Path2D();
  const append = (sample: TrailSample, side: number, start = false) => {
    const offset = side * (bankWidth(sample, side, width) + sidePadding);
    const x = sample.x + sample.nx * offset;
    const y = sample.y + sample.ny * offset;
    if (start) boundary.moveTo(x, y);
    else boundary.lineTo(x, y);
  };

  samples.forEach((sample, index) => append(sample, 1, index === 0));
  for (let index = samples.length - 1; index >= 0; index--) append(samples[index], -1);
  boundary.closePath();
  return boundary;
}

function paintGrassTrail(context: CanvasRenderingContext2D, samples: TrailSample[], width: number, height: number) {
  const inner = trailShape(samples, width, -3);
  context.fillStyle = '#bdcf9740';
  context.fill(trailShape(samples, width, 8));
  context.fillStyle = '#c9d6a98c';
  context.fill(trailShape(samples, width, 2));

  const ground = context.createLinearGradient(0, 0, 0, height);
  ground.addColorStop(0, '#dfdfba');
  ground.addColorStop(.33, '#d9debb');
  ground.addColorStop(.68, '#e7d6ab');
  ground.addColorStop(1, '#dce3d4');
  context.fillStyle = ground;
  context.fill(inner);

  const grain = (value: number) => {
    const number = Math.sin(value * 129.1 + 17.73) * 18703.18;
    return number - Math.floor(number);
  };

  context.save();
  context.clip(inner);
  for (const [index, sample] of samples.entries()) {
    for (let spot = 0; spot < 3; spot++) {
      const seed = index * 5 + spot;
      const spread = (grain(seed) - .5) * width;
      const x = sample.x + sample.nx * spread + (grain(seed + 3) - .5) * 6;
      const y = sample.y + sample.ny * spread + (grain(seed + 8) - .5) * 8;
      context.fillStyle = spot % 2 ? '#889a622d' : '#fff7da6b';
      context.beginPath();
      context.ellipse(x, y, 1 + grain(seed + 12) * 3.2, .65 + grain(seed + 20) * 1.6, .7, 0, Math.PI * 2);
      context.fill();
    }
  }
  context.restore();

  context.lineWidth = 1.25;
  context.lineCap = 'round';
  context.strokeStyle = '#91a56f93';
  for (let index = 11; index < samples.length - 6; index += 8) {
    const sample = samples[index];
    const side = grain(index + 5) > .5 ? 1 : -1;
    const offset = side * (bankWidth(sample, side, width) + 6 + grain(index + 14) * 6);
    const x = sample.x + sample.nx * offset;
    const y = sample.y + sample.ny * offset;
    context.beginPath();
    context.moveTo(x, y);
    context.quadraticCurveTo(x - 2, y - 5, x - 5, y - 7);
    context.moveTo(x, y);
    context.quadraticCurveTo(x + 1, y - 5, x + 3, y - 9);
    context.moveTo(x, y);
    context.quadraticCurveTo(x + 3, y - 2, x + 6, y - 4);
    context.stroke();
  }
}

const village = document.querySelector<HTMLElement>('[data-village-yard]');
const canvas = village?.querySelector('canvas');
const stops = village ? Array.from(village.querySelectorAll<HTMLElement>('[data-village-stop]')) : [];
const entrances = stops.flatMap((stop) => {
  const house = stop.querySelector('.project-house');
  const door = stop.querySelector('.house-door');
  return house && door ? [{ stop, house, door }] : [];
});

if (canvas && entrances.length) {
  const context = canvas.getContext('2d');
  if (context) {
    const drawTrail = () => {
      const area = canvas.getBoundingClientRect();
      if (area.width < 1 || area.height < 1) return;

      const scale = Math.min(window.devicePixelRatio || 1, 2, 8192 / area.height);
      canvas.width = Math.ceil(area.width * scale);
      canvas.height = Math.ceil(area.height * scale);
      context.scale(scale, scale);

      const width = Math.max(25, Math.min(65, area.width * .064));
      const points = entrances.map(({ stop, house, door }) => {
        const threshold = door.getBoundingClientRect();
        return {
          x: threshold.left - area.left + threshold.width / 2,
          y: stop.getBoundingClientRect().top - area.top + threshold.bottom - house.getBoundingClientRect().top - 6,
        };
      });
      const last = points[points.length - 1];
      const direction = last.x < area.width * .54 ? 1 : -1;
      const beyond = Math.max(width, Math.min(area.width - width, last.x + direction * area.width * .29));
      points.push({ x: beyond, y: area.height + 28 });

      paintGrassTrail(context, sampleTrail(points), width, area.height);
    };

    drawTrail();
    if (typeof ResizeObserver === 'function') {
      const resize = new ResizeObserver(drawTrail);
      resize.observe(canvas);
      stops.forEach((stop) => resize.observe(stop));
    } else {
      window.addEventListener('resize', drawTrail);
    }
  }
}

if (stops.length && typeof IntersectionObserver === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-arriving');
        reveal.unobserve(entry.target);
      }
    }
  }, { threshold: .2 });

  stops.forEach((stop) => reveal.observe(stop));
}
