// Mini BD interna de sesiones navideñas.
// No exponer contraseñas en la UI; este módulo solo se usa para validar y leer datos.
(function () {
  'use strict';

  const STORAGE_ACTIVE = 'navidad_session_activa';
  const STORAGE_OPENED_PREFIX = 'navidad_carta_abierta_';

  const SESIONES = [
    {
      name: 'Pitu',
      pass: 'MofetaGrr',
      msg: 'PITUUUU FELIZ NAVIDADDD SE TE QUIERE MILLL ESPERO LA PASES MUY BIEN HOY MUAKSSS',
      theme: { accent: '#d94a4a', soft: '#fff1ef', frame: '#d94a4a', badge: '#ffe3e0', deco: '✦' }
    },
    {
      name: 'Bren',
      pass: 'PapaAusente',
      msg: 'BRENNNN FELIZ NAVIDADDDD espero la pases muy bien hoy muaks',
      theme: { accent: '#c0392b', soft: '#fff3ee', frame: '#c86a2a', badge: '#fff0d9', deco: '★' }
    },
    
  ];

  function norm(s) {
    return String(s || '').trim();
  }

  function findByPass(pass) {
    const p = norm(pass);
    if (!p) return null;
    // Comparación exacta (case-sensitive) para evitar colisiones accidentales.
    return SESIONES.find((s) => s.pass === p) || null;
  }

  function findByName(name) {
    const n = norm(name).toLowerCase();
    if (!n) return null;
    return SESIONES.find((s) => s.name.toLowerCase() === n) || null;
  }

  function openedKey(name) {
    return STORAGE_OPENED_PREFIX + norm(name).toLowerCase();
  }

  function isOpened(name) {
    try { return localStorage.getItem(openedKey(name)) === '1'; } catch (e) { return false; }
  }

  function markOpened(name) {
    try { localStorage.setItem(openedKey(name), '1'); } catch (e) { /* ignore */ }
  }

  function setActive(name) {
    try { localStorage.setItem(STORAGE_ACTIVE, norm(name)); } catch (e) { /* ignore */ }
  }

  function getActiveName() {
    try { return localStorage.getItem(STORAGE_ACTIVE) || ''; } catch (e) { return ''; }
  }

  function getActiveSession() {
    const name = getActiveName();
    if (!name) return null;
    return findByName(name);
  }

  function clearActive() {
    try { localStorage.removeItem(STORAGE_ACTIVE); } catch (e) { /* ignore */ }
  }

  // Resetea estado para pruebas (solo consola/dev): NavidadSession.reset() o NavidadSession.reset('Ace')
  function reset(name) {
    try {
      if (name) {
        localStorage.removeItem(openedKey(name));
        if (getActiveName().toLowerCase() === norm(name).toLowerCase()) clearActive();
      } else {
        clearActive();
        SESIONES.forEach((s) => localStorage.removeItem(openedKey(s.name)));
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  window.SESIONES_DB = SESIONES;
  window.NavidadSession = {
    STORAGE_ACTIVE: STORAGE_ACTIVE,
    STORAGE_OPENED_PREFIX: STORAGE_OPENED_PREFIX,
    findByPass: findByPass,
    findByName: findByName,
    isOpened: isOpened,
    markOpened: markOpened,
    setActive: setActive,
    getActiveName: getActiveName,
    getActiveSession: getActiveSession,
    clearActive: clearActive,
    reset: reset
  };
})();
