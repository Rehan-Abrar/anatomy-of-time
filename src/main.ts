import './styles/base.css';
import { chainRatio } from './simulation/gearTrain.ts';

const app = document.querySelector<HTMLElement>('#app');

if (!app) {
  throw new Error('Application root #app was not found.');
}

const ratio = chainRatio([
  { id: 'barrel', teeth: 80 },
  { id: 'centre', teeth: 10 },
]);

app.innerHTML = `
  <p class="eyebrow">Foundation build · W00</p>
  <h1>The Anatomy of Time</h1>
  <p class="lead">
    A development placeholder. The interactive watchmaker's workshop will be built in later work
    packages — this page exists only to verify the engineering foundation.
  </p>

  <section class="status" aria-label="Foundation status">
    <div>
      <h2>Project</h2>
      <p><strong>Anatomy of Time</strong><br />Interactivity, simulation and editorial.</p>
    </div>
    <div>
      <h2>Stack</h2>
      <p><strong>Vite + TypeScript</strong><br />Three.js, GSAP, Vitest, Playwright.</p>
    </div>
    <div>
      <h2>Smoke check</h2>
      <p data-testid="smoke-ratio">
        <strong>Gear ratio</strong><br />80 : 10 → ${ratio.toFixed(2)}
      </p>
    </div>
  </section>

  <p class="note">
    Source: <code>src/main.ts</code>. See <code>AGENTS.md</code> and <code>docs/</code> for the
    architecture, research and skill routing that govern this repository.
  </p>
`;
