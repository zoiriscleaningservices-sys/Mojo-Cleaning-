/// <reference types="vite/client" />
import './styles/main.css';
import { initClientRuntime } from './client-runtime';

if (import.meta.env.DEV) {
  import('./dev-entry');
} else {
  initClientRuntime();
}
