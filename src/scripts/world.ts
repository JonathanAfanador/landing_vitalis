import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Connection = { saveData?: boolean };

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

// Recorrido por la clínica: cada parada tiene su clip y el scroll fija su `currentTime` (no hay reproducción).
// El clip de una parada avanza mientras su tramo cruza la pantalla; al pasar el siguiente por el centro se
// cambia de clip y de texto. Debajo de cada clip está su póster. En el computador, un lienzo copia cada
// fotograma como fondo desenfocado. Al final del último tramo la imagen se funde con la sección siguiente.
const INICIO_SALIDA = 0.75;
const ANCHO_LIENZO = 480; // basta poca resolución: el lienzo se ve desenfocado
export function initWorld(world: HTMLElement, reduceMotion: boolean) {
  const stops = [...world.querySelectorAll<HTMLElement>('[data-stop]')];
  const posters = [...world.querySelectorAll<HTMLElement>('[data-poster]')];
  const ambientes = [...world.querySelectorAll<HTMLElement>('[data-ambiente]')];
  const puntos = [...world.querySelectorAll<HTMLElement>('[data-punto]')];
  const paneles = [...world.querySelectorAll<HTMLElement>('[data-panel]')];
  const stage = world.querySelector<HTMLElement>('[data-stage]');
  const lienzo = world.querySelector<HTMLCanvasElement>('[data-lienzo]');
  const pincel = lienzo?.getContext('2d') ?? null;
  const clips = [...world.querySelectorAll<HTMLVideoElement>('[data-clip]')];
  if (!stops.length) return;

  const tramos = stops.map((stop) =>
    ScrollTrigger.create({ trigger: stop, start: 'top top', end: 'bottom bottom' }),
  );
  const cortes = stops.map((stop) => ScrollTrigger.create({ trigger: stop, start: 'top center' }));
  const ready = clips.map(() => false);
  let active = 0;
  let marcada = -1;
  let shown = -1;
  let time = 0;
  let dibujado = '';

  // Texto, fondo desenfocado y punto de la parada actual: cambian con la parada, no con el clip.
  const marcar = (index: number) => {
    if (index === marcada) return;
    marcada = index;
    paneles.forEach((panel, i) => {
      panel.classList.toggle('opacity-0', i !== index);
      if (!reduceMotion) panel.classList.toggle('translate-y-6', i !== index);
      panel.inert = i !== index;
    });
    ambientes.forEach((ambiente, i) => ambiente.classList.toggle('opacity-0', i !== index));
    puntos.forEach((punto, i) =>
      i === index ? punto.setAttribute('aria-current', 'step') : punto.removeAttribute('aria-current'),
    );
  };

  const show = (index: number, video: boolean) => {
    const key = video ? index : -1 - index;
    if (key === shown) return;
    shown = key;
    posters.forEach((poster, i) => poster.classList.toggle('opacity-0', i !== index));
    clips.forEach((clip, i) => clip.classList.toggle('opacity-100', video && i === index));
    lienzo?.classList.toggle('opacity-0', !video);
  };

  // Copia el fotograma actual al lienzo de fondo, recortado para cubrir la pantalla (como object-cover).
  // Solo cuando el lienzo se ve (computador) y si el fotograma cambió.
  const dibujar = (clip: HTMLVideoElement) => {
    if (!lienzo || !pincel || !lienzo.offsetWidth) return;
    const clave = `${active}:${clip.currentTime}`;
    if (clave === dibujado) return;
    dibujado = clave;
    const alto = Math.round((ANCHO_LIENZO * lienzo.offsetHeight) / lienzo.offsetWidth);
    if (lienzo.width !== ANCHO_LIENZO || lienzo.height !== alto) {
      lienzo.width = ANCHO_LIENZO;
      lienzo.height = alto;
    }
    const escala = Math.max(lienzo.width / clip.videoWidth, lienzo.height / clip.videoHeight);
    const ancho = lienzo.width / escala;
    const altoFuente = lienzo.height / escala;
    pincel.drawImage(
      clip,
      (clip.videoWidth - ancho) / 2,
      (clip.videoHeight - altoFuente) / 2,
      ancho,
      altoFuente,
      0,
      0,
      lienzo.width,
      lienzo.height,
    );
  };

  const sync = () => {
    const clip = clips[active];
    if (!clip || !ready[active]) return show(active, false);
    if (clip.seeking) return;
    if (Math.abs(clip.currentTime - time) > 0.02) clip.currentTime = time;
    else {
      dibujar(clip);
      show(active, true);
    }
  };

  clips.forEach((clip, i) =>
    clip.addEventListener('seeked', () => {
      if (i === active) sync();
    }),
  );

  const render = () => {
    const y = window.scrollY;
    active = Math.max(
      0,
      cortes.findLastIndex((corte) => y >= corte.start),
    );
    marcar(active);
    const tramo = tramos[active];
    if (!tramo) return;
    const progress = clamp01((y - tramo.start) / (tramo.end - tramo.start || 1));
    // Salida: en el último cuarto del último tramo, la imagen se funde con el color de la sección siguiente.
    const ultima = active === stops.length - 1;
    const salida = ultima ? clamp01((progress - INICIO_SALIDA) / (1 - INICIO_SALIDA)) : 0;
    stage?.style.setProperty('--salida', salida.toFixed(3));
    const clip = clips[active];
    // Ni el primer instante exacto (pedir el segundo 0 deja a algunos navegadores buscando para siempre) ni el
    // último (puede no tener fotograma).
    if (clip && ready[active])
      time = Math.min(Math.max(progress * clip.duration, 0.04), clip.duration - 0.05);
    sync();
  };

  ScrollTrigger.create({
    trigger: world,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: render,
    onRefresh: render,
  });
  render();

  // Con movimiento reducido o ahorro de datos se quedan los pósters.
  const saveData = (navigator as Navigator & { connection?: Connection }).connection?.saveData;
  if (!clips.length || reduceMotion || saveData) return;

  // De uno en uno: primero el clip de la parada actual y después el más cercano.
  const pending = clips.map((_, i) => i);

  const loadNext = async () => {
    pending.sort((a, b) => Math.abs(a - active) - Math.abs(b - active));
    const i = pending.shift();
    const clip = i === undefined ? undefined : clips[i];
    if (i === undefined || !clip) return;
    const src = clip.dataset.src ?? '';

    // Entero como blob para que el scrub no dependa de la red.
    try {
      const res = await fetch(src);
      if (!res.ok) throw new Error(res.statusText);
      clip.src = URL.createObjectURL(await res.blob());
    } catch {
      clip.src = src;
    }

    const loaded = await new Promise<boolean>((resolve) => {
      clip.addEventListener('loadeddata', () => resolve(true), { once: true });
      clip.addEventListener('error', () => resolve(false), { once: true });
    });

    if (loaded) {
      // iOS no pinta los fotogramas buscados hasta que el vídeo se ha reproducido una vez.
      await clip.play().catch(() => {});
      clip.pause();
      ready[i] = true;
      render();
    }
    loadNext();
  };

  if (document.readyState === 'complete') loadNext();
  else window.addEventListener('load', () => loadNext(), { once: true });
}
