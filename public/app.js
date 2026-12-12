// L'app sul telefono: ogni pagina (ordini del cliente, area pizzeria) si può installare con la sua icona.
// L'icona è il logo della pizzeria, se caricato; altrimenti una pizza con la scritta (es. "Ordina la pizza").
// Il manifest si crea qui, uno per pizzeria, così ogni pizzeria ha la sua app con il suo nome.
(function () {
  const IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const INSTALLATA = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let richiesta = null, opz = null, fatto = false;

  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); richiesta = e; mostraBarra(); });
  addEventListener('appinstalled', () => { richiesta = null; document.getElementById('app-barra')?.remove(); });

  const carica = src => new Promise((ok, no) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = no; i.src = src; });

  // disegna l'icona quadrata: il logo al centro su fondo chiaro, oppure la scritta su fondo rosso
  async function icona(lato, logo, righe) {
    const c = document.createElement('canvas'); c.width = c.height = lato; const x = c.getContext('2d');
    if (logo) {
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, lato, lato);
      const m = lato * 0.12, s = Math.min((lato - 2 * m) / logo.width, (lato - 2 * m) / logo.height);
      x.drawImage(logo, (lato - logo.width * s) / 2, (lato - logo.height * s) / 2, logo.width * s, logo.height * s);
    } else {
      x.fillStyle = '#c2392a'; x.fillRect(0, 0, lato, lato);
      // una pizza stilizzata in alto
      const cx = lato / 2, cy = lato * 0.33, r = lato * 0.2;
      x.fillStyle = '#f1c27d'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
      x.fillStyle = '#e0452f'; x.beginPath(); x.arc(cx, cy, r * 0.8, 0, 7); x.fill();
      x.fillStyle = '#fff6e5'; for (const [a, d] of [[0.3, 0.45], [2.2, 0.5], [4.1, 0.42], [5.4, 0.1]]) { x.beginPath(); x.arc(cx + Math.cos(a) * r * d, cy + Math.sin(a) * r * d, r * 0.17, 0, 7); x.fill(); }
      x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle';
      const fs = lato * (righe.length > 1 ? 0.15 : 0.17); x.font = `800 ${fs}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
      righe.forEach((t, i) => x.fillText(t, cx, lato * 0.66 + i * fs * 1.08));
    }
    return c.toDataURL('image/png');
  }

  function link(rel, attr) {
    let l = document.querySelector(`link[rel="${rel}"]`); if (!l) { l = document.createElement('link'); l.rel = rel; document.head.appendChild(l); }
    Object.assign(l, attr); return l;
  }
  function meta(name, content) {
    let m = document.querySelector(`meta[name="${name}"]`); if (!m) { m = document.createElement('meta'); m.name = name; document.head.appendChild(m); }
    m.content = content;
  }

  // o: { id, nome, corto, start, logo, righe, invito }
  window.appInstallabile = async function (o) {
    if (fatto) return; fatto = true; opz = o;
    let logo = null;
    if (o.logo && /^https:\/\//.test(o.logo)) logo = await carica(o.logo).catch(() => null);
    let i512, i192, i180;
    try { [i512, i192, i180] = await Promise.all([512, 192, 180].map(l => icona(l, logo, o.righe))); }
    catch (e) { logo = null; [i512, i192, i180] = await Promise.all([512, 192, 180].map(l => icona(l, null, o.righe))); }
    const base = location.origin + location.pathname.replace(/[^/]*$/, '');
    const man = {
      id: base + o.id, name: o.nome, short_name: (o.corto || o.nome).slice(0, 24), lang: 'it',
      start_url: base + o.start, scope: base, display: 'standalone', orientation: 'portrait',
      background_color: '#fcf9f5', theme_color: '#c2392a',
      icons: [{ src: i192, sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: i512, sizes: '512x512', type: 'image/png', purpose: 'any' }]
    };
    link('manifest', { href: URL.createObjectURL(new Blob([JSON.stringify(man)], { type: 'application/manifest+json' })) });
    link('apple-touch-icon', { href: i180 });
    meta('theme-color', '#c2392a'); meta('apple-mobile-web-app-capable', 'yes'); meta('mobile-web-app-capable', 'yes');
    meta('apple-mobile-web-app-title', (o.corto || o.nome).slice(0, 24));
    mostraBarra();
  };

  // la barra in basso: "Installa" su Android e computer, le istruzioni su iPhone
  function mostraBarra() {
    if (!opz || INSTALLATA || document.getElementById('app-barra')) return;
    if (!richiesta && !IOS) return;
    const chiave = 'pz_app_no_' + opz.id;
    try { if (localStorage.getItem(chiave)) return; } catch (e) { }
    const b = document.createElement('div'); b.id = 'app-barra'; b.className = 'app-barra'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Installa l\'app');
    const ic = document.querySelector('link[rel="apple-touch-icon"]')?.href || '';
    b.innerHTML = `<img src="${ic}" alt="" width="44" height="44"><div class="app-txt"><b></b><small></small></div>
      ${richiesta ? '<button type="button" class="primary small app-si">Installa</button>' : ''}<button type="button" class="app-no" aria-label="Non ora">×</button>`;
    b.querySelector('b').textContent = opz.invito;
    b.querySelector('small').textContent = richiesta ? 'Si apre con un tocco, come un\'app' : 'Tocca Condividi ⬆︎ e poi "Aggiungi alla schermata Home"';
    b.querySelector('.app-no').onclick = () => { try { localStorage.setItem(chiave, '1'); } catch (e) { } b.remove(); };
    const si = b.querySelector('.app-si');
    if (si) si.onclick = async () => { const r = richiesta; richiesta = null; b.remove(); if (r) { r.prompt(); await r.userChoice.catch(() => {}); } };
    document.body.appendChild(b);
  }
})();
