import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initWorld } from './world';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initSmoothScroll() {
  if (reduceMotion) return;
  const lenis = new Lenis({ anchors: { offset: -80 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  document.addEventListener('scroll:lock', () => lenis.stop());
  document.addEventListener('scroll:unlock', () => lenis.start());
}

// Cada sección aparece una sola vez al entrar en pantalla.
function initReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
}

// La frase queda fija mientras se recorre su sección. Desde que se fija, las palabras se encienden una a una en
// orden de lectura y cada una trae su huella del rastro (hay una huella por palabra); al final queda un momento
// quieta antes de seguir. Los círculos dorados de fondo se abren suavemente durante todo el paso de la sección.
function initTagline() {
  const tagline = document.querySelector<HTMLElement>('[data-tagline]');
  const seccion = document.querySelector<HTMLElement>('[data-tagline-seccion]');
  if (!tagline || reduceMotion) return;
  const words = [...tagline.querySelectorAll('.tagline-word')];
  const huellas = [...(seccion?.querySelectorAll('.tagline-huella') ?? [])];
  const tramo = (progreso: number, desde: number, hasta: number) =>
    Math.min(1, Math.max(0, (progreso - desde) / (hasta - desde)));
  ScrollTrigger.create({
    trigger: seccion ?? tagline,
    start: 'top 5%',
    end: 'bottom bottom',
    onUpdate: ({ progress }) => {
      const pasos = Math.round(tramo(progress, 0, 0.85) * words.length);
      words.forEach((word, i) => word.classList.toggle('is-on', i < pasos));
      huellas.forEach((huella, i) => huella.classList.toggle('is-on', i < pasos));
    },
  });

  const anillos = seccion?.querySelector('[data-anillos]');
  if (seccion && anillos) {
    gsap.fromTo(
      anillos,
      { scale: 0.85, opacity: 0.6, transformOrigin: '50% 50%' },
      {
        scale: 1.08,
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: seccion, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  }
}

// Íconos animados: cada uno corre su animación una vez al aparecer en pantalla; los que entran juntos van uno
// tras otro. Al pasar el puntero por su tarjeta se repite (CSS, .group:hover).
function initIconos() {
  if (reduceMotion) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, i) => {
          const icono = entry.target as SVGElement;
          icono.style.setProperty('--icono-retraso', `${i * 140}ms`);
          icono.classList.add('anima');
          observer.unobserve(icono);
        });
    },
    { threshold: 0.6 },
  );
  document.querySelectorAll('.icono-animado').forEach((icono) => observer.observe(icono));
}

// Marca en el menú la sección que se está viendo.
function initCurrentNav() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav]')];
  const byId = new Map(links.map((link) => [link.hash.slice(1), link]));
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const link = byId.get(entry.target.id);
        if (link) link.setAttribute('aria-current', String(entry.isIntersecting));
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  byId.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

initSmoothScroll();
initReveals();
initIconos();
initTagline();
initCurrentNav();
const world = document.querySelector<HTMLElement>('[data-world]');
if (world) initWorld(world, reduceMotion);
