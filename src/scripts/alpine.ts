import type { Alpine } from 'alpinejs';

export default function registerAlpine(Alpine: Alpine) {
  Alpine.store('darkMode', {
    on: document.documentElement.classList.contains('dark'),
    toggle() {
      this.on = !this.on;
      document.documentElement.classList.toggle('dark', this.on);
      localStorage.setItem('theme', this.on ? 'dark' : 'light');
    },
  });
}
