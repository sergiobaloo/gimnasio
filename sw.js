/* Service worker de Serie a Serie. Sube VERSION cuando cambies fotos o iconos. */
    const VERSION = 'sas-owner-v1';
    const PFX = 'sas-owner-';
    const FONTS = 'sas-fonts';
    const SKIP = '/companero/';
    const CORE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png",
  "img/activacion-hiit.jpg",
  "img/biceps-concentrado-poleas.jpg",
  "img/biceps-inclinado-mancuernas.jpg",
  "img/biceps-maquina.jpg",
  "img/contractora.jpg",
  "img/cruces-poleas-bajas.jpg",
  "img/elev-frontal-alterna-sentado.jpg",
  "img/elev-frontal-apoyo-inclinado.jpg",
  "img/elevacion-talones-sentado.jpg",
  "img/encogimientos-piernas-90.jpg",
  "img/encogimientos-sobre-banca.jpg",
  "img/extension-una-pierna.jpg",
  "img/fondos-apoyo-inclinado.jpg",
  "img/fondos-triceps-banco.jpg",
  "img/jalon-pecho.jpg",
  "img/mountain-climbers.jpg",
  "img/posteriores-apoyo-banca.jpg",
  "img/posteriores-contractor.jpg",
  "img/press-banca-plano.jpg",
  "img/press-frances-polea-alta.jpg",
  "img/press-militar-alterno.jpg",
  "img/remo-maquina.jpg",
  "img/remo-prono-banca.jpg",
  "img/remo-una-mano-polea-baja.jpg",
  "img/sentadilla-polea-baja.jpg",
  "img/sentadilla-rusa.jpg",
  "img/torsion-lateral-trx.jpg",
  "img/traccion-isquios-fitball.jpg",
  "img/triceps-copa-sentado.jpg"
];

    self.addEventListener('install', e => {
      e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
    });
    self.addEventListener('activate', e => {
      e.waitUntil(caches.keys()
        .then(ks => Promise.all(ks.filter(k => k.indexOf(PFX) === 0 && k !== VERSION).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
    });
    self.addEventListener('fetch', e => {
      const r = e.request;
      if (r.method !== 'GET') return;
      const u = new URL(r.url);
      if (SKIP && u.pathname.indexOf(SKIP) >= 0) return;
      if (r.mode === 'navigate') {
        // La página: red primero (así llegan las actualizaciones) y, sin conexión, la copia guardada.
        e.respondWith(fetch(r).then(res => {
          const cp = res.clone(); caches.open(VERSION).then(c => c.put('index.html', cp)); return res;
        }).catch(() => caches.match('index.html')));
        return;
      }
      if (u.origin === location.origin) {
        e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
          const cp = res.clone(); caches.open(VERSION).then(c => c.put(r, cp)); return res;
        })));
        return;
      }
      if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
        e.respondWith(caches.open(FONTS).then(c => c.match(r).then(hit => {
          const net = fetch(r).then(res => { c.put(r, res.clone()); return res; }).catch(() => hit);
          return hit || net;
        })));
      }
    });
    