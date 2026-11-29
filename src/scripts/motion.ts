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

// Las palabras del tagline se encienden una a una, en orden de lectura, según avanza el scroll. Las huellas del
// rastro aparecen una a una mientras su fila cruza la pantalla (desde que entra por abajo hasta el tercio
// superior). Los círculos dorados de fondo se abren suavemente mientras la sección cruza la pantalla.
function initTagline() {
  const tagline = document.querySelector<HTMLElement>('[data-tagline]');
  const seccion = document.querySelector<HTMLElement>('[data-tagline-seccion]');
  if (!tagline || reduceMotion) return;
  const words = [...tagline.querySelectorAll('.tagline-word')];
  const huellas = [...(seccion?.querySelectorAll('.tagline-huella') ?? [])];
  ScrollTrigger.create({
    trigger: tagline,
    start: 'top 80%',
    end: 'bottom 45%',
    onUpdate: ({ progress }) => {
      const on = Math.round(progress * words.length);
      words.forEach((word, i) => word.classList.toggle('is-on', i < on));
    },
  });

  const rastro = seccion?.querySelector('[data-rastro]');
  if (rastro && huellas.length) {
    ScrollTrigger.create({
      trigger: rastro,
      start: 'top 95%',
      end: 'top 35%',
      onUpdate: ({ progress }) => {
        const pasos = Math.round(progress * huellas.length);
        huellas.forEach((huella, i) => huella.classList.toggle('is-on', i < pasos));
      },
    });
  }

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
initTagline();
initCurrentNav();
const world = document.querySelector<HTMLElement>('[data-world]');
if (world) initWorld(world, reduceMotion);
