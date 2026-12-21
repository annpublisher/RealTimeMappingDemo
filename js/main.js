// Entry point: loads static media slots and mounts the interactive sections.

import { environments, demoVideos } from './data/content.js';
import { hydrateAllMedia } from './components/media.js';
import { mountEnvironments } from './sections/environments.js';
import { mountOdometry } from './sections/odometry.js';
import { mountMaps } from './sections/maps.js';
import { mountDemo } from './sections/demo.js';
import { mountDualmap } from './sections/dualmap.js';

const byId = (id) => document.getElementById(id);

hydrateAllMedia();
mountEnvironments(byId('env-box'), environments);
mountOdometry(byId('odometry-box'));
mountMaps(byId('maps-box'));
mountDemo(byId('demo-box'), demoVideos);
mountDualmap(byId('dualmap-box'));
