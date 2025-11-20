import { server as actions } from 'virtual:astro:actions/entrypoint';
import { manifest } from 'virtual:astro:manifest';
import { App } from '../core/app/index.js';

const app = new App(manifest);
const { renderers } = manifest;

// Export middleware lazy-loaded
const middleware = () => import('virtual:astro:middleware');

export { app, manifest, renderers, middleware, actions };
