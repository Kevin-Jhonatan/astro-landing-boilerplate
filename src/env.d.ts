/// <reference types="astro/client" />

import type { Alpine as AlpineType } from 'alpinejs';

declare global {
  var Alpine: AlpineType;
}
