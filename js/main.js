// Entry point: loads static media slots and mounts the interactive sections.

import { environments, demoVideos } from './data/content.js';
import { hydrateAllMedia } from './components/media.js';
import { mountEnvironments } from './sections/environments.js';
import { mountOdometry } from './sections/odometry.js';
import { mountMaps } from './sections/maps.js';
import { mountDemo } from './sections/demo.js';
import { mountDualmap } from './sections/dualmap.js';

const byId = (id) => document.getElementById(id);

/** Highlights the active nav link on scroll and toggles the back-to-top button. */
function mountNavigation() {
  const links = new Map(
    [...document.querySelectorAll('.nav-links a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a]),
  );
  const visible = new Set();
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      let active = null;
      for (const id of links.keys()) {
        if (visible.has(id)) {
          active = id;
          break;
        }
      }
      for (const [id, link] of links) {
        if (id === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    },
    { rootMargin: '-20% 0px -65% 0px' },
  );
  for (const id of links.keys()) {
    const section = byId(id);
    if (section) sectionObserver.observe(section);
  }

  const backToTop = byId('back-to-top');
  const hero = byId('inicio');
  if (backToTop && hero) {
    new IntersectionObserver(([entry]) => {
      backToTop.hidden = entry.isIntersecting;
    }).observe(hero);
  }
}

hydrateAllMedia();
mountNavigation();
mountEnvironments(byId('env-box'), environments);
mountOdometry(byId('odometry-box'));
mountMaps(byId('maps-box'));
mountDemo(byId('demo-box'), demoVideos);
mountDualmap(byId('dualmap-box'));
