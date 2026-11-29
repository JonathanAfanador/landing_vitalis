// Solo los iconos de Phosphor (regular) que usa la web. Para añadir uno, impórtalo aquí.

import bone from '@phosphor-icons/core/regular/bone.svg?raw';
import brain from '@phosphor-icons/core/regular/brain.svg?raw';
import personSimpleWalk from '@phosphor-icons/core/regular/person-simple-walk.svg?raw';
import bug from '@phosphor-icons/core/regular/bug.svg?raw';
import pill from '@phosphor-icons/core/regular/pill.svg?raw';
import thermometerSimple from '@phosphor-icons/core/regular/thermometer-simple.svg?raw';
import firstAid from '@phosphor-icons/core/regular/first-aid.svg?raw';
import drop from '@phosphor-icons/core/regular/drop.svg?raw';
import dog from '@phosphor-icons/core/regular/dog.svg?raw';
import cat from '@phosphor-icons/core/regular/cat.svg?raw';
import stethoscope from '@phosphor-icons/core/regular/stethoscope.svg?raw';
import path from '@phosphor-icons/core/regular/path.svg?raw';
import chatCircleText from '@phosphor-icons/core/regular/chat-circle-text.svg?raw';
import shieldCheck from '@phosphor-icons/core/regular/shield-check.svg?raw';
import whatsappLogo from '@phosphor-icons/core/regular/whatsapp-logo.svg?raw';
import mapPin from '@phosphor-icons/core/regular/map-pin.svg?raw';
import clock from '@phosphor-icons/core/regular/clock.svg?raw';
import phone from '@phosphor-icons/core/regular/phone.svg?raw';
import envelopeSimple from '@phosphor-icons/core/regular/envelope-simple.svg?raw';
import instagramLogo from '@phosphor-icons/core/regular/instagram-logo.svg?raw';
import facebookLogo from '@phosphor-icons/core/regular/facebook-logo.svg?raw';
import arrowRight from '@phosphor-icons/core/regular/arrow-right.svg?raw';
import arrowDown from '@phosphor-icons/core/regular/arrow-down.svg?raw';
import caretDown from '@phosphor-icons/core/regular/caret-down.svg?raw';
import calendarCheck from '@phosphor-icons/core/regular/calendar-check.svg?raw';
import shoppingBag from '@phosphor-icons/core/regular/shopping-bag.svg?raw';
import minus from '@phosphor-icons/core/regular/minus.svg?raw';
import plus from '@phosphor-icons/core/regular/plus.svg?raw';
import trash from '@phosphor-icons/core/regular/trash.svg?raw';
import magnifyingGlass from '@phosphor-icons/core/regular/magnifying-glass.svg?raw';
import warningCircle from '@phosphor-icons/core/regular/warning-circle.svg?raw';
import checkCircle from '@phosphor-icons/core/regular/check-circle.svg?raw';
import prescription from '@phosphor-icons/core/regular/prescription.svg?raw';
import paquete from '@phosphor-icons/core/regular/package.svg?raw';
import userCircle from '@phosphor-icons/core/regular/user-circle.svg?raw';
import huella from '@phosphor-icons/core/fill/paw-print-fill.svg?raw';

export const iconos = {
  bone: bone,
  brain: brain,
  'person-simple-walk': personSimpleWalk,
  bug: bug,
  pill: pill,
  'thermometer-simple': thermometerSimple,
  'first-aid': firstAid,
  drop: drop,
  dog: dog,
  cat: cat,
  stethoscope: stethoscope,
  path: path,
  'chat-circle-text': chatCircleText,
  'shield-check': shieldCheck,
  'whatsapp-logo': whatsappLogo,
  'map-pin': mapPin,
  clock: clock,
  phone: phone,
  'envelope-simple': envelopeSimple,
  'instagram-logo': instagramLogo,
  'facebook-logo': facebookLogo,
  'arrow-right': arrowRight,
  'arrow-down': arrowDown,
  'caret-down': caretDown,
  'calendar-check': calendarCheck,
  'shopping-bag': shoppingBag,
  minus: minus,
  plus: plus,
  trash: trash,
  'magnifying-glass': magnifyingGlass,
  'warning-circle': warningCircle,
  'check-circle': checkCircle,
  prescription: prescription,
  package: paquete,
  'user-circle': userCircle,
  'paw-print-fill': huella,
};

export type NombreIcono = keyof typeof iconos;

// Animación de cada ícono (relacionada con lo que representa) y desde dónde gira o crece. Se usan con
// <Icono animado />: corren una vez al aparecer en pantalla y en bucle mientras el puntero está sobre su tarjeta.
type Animacion = { nombre: string; origen?: 'center' | 'bottom' | 'top' };
export const animaciones: Partial<Record<NombreIcono, Animacion>> = {
  bone: { nombre: 'icono-menear' },
  brain: { nombre: 'icono-latir' },
  'person-simple-walk': { nombre: 'icono-caminar', origen: 'bottom' },
  bug: { nombre: 'icono-reptar' },
  pill: { nombre: 'icono-girar' },
  'thermometer-simple': { nombre: 'icono-subir', origen: 'bottom' },
  'first-aid': { nombre: 'icono-latir' },
  drop: { nombre: 'icono-gotear', origen: 'bottom' },
  dog: { nombre: 'icono-ladear', origen: 'bottom' },
  cat: { nombre: 'icono-ladear', origen: 'bottom' },
  stethoscope: { nombre: 'icono-balancear', origen: 'top' },
  path: { nombre: 'icono-recorrer' },
  'chat-circle-text': { nombre: 'icono-hablar', origen: 'bottom' },
  'shield-check': { nombre: 'icono-latir' },
  'map-pin': { nombre: 'icono-marcar', origen: 'bottom' },
  clock: { nombre: 'icono-tictac' },
  'calendar-check': { nombre: 'icono-saltar', origen: 'bottom' },
};
