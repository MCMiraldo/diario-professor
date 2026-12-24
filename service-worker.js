// Service worker mínimo: não armazena HTML, sessão, notas nem respostas do Supabase.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
