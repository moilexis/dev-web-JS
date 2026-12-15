/* ==========================================================
   RHUM-RUSH 3000 : mini-jeu WTF, injecté sous #result.
   Aucun autre fichier à modifier : tout (HTML + CSS) est créé ici.
   ========================================================== */
(function () {
  'use strict';

  const CSS = `
.jeu{box-sizing:border-box;width:min(94vw,920px);margin:60px auto;padding:14px;background:#000c;border:10px double gold;border-radius:24px;color:#fff;font-family:"Comic Sans MS","Comic Sans",cursive;text-align:center}
.jeu-titre{font:900 clamp(1.3rem,4vw,2.4rem) Impact,sans-serif;background:linear-gradient(90deg,#f0f,#0ff,#ff0,#f0f);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:jeu-def 3s linear infinite}
@keyframes jeu-def{to{background-position:300% 0}}
.jeu-barre{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin:10px 0;font-size:1.1rem}
.jeu-arene{position:relative;height:460px;overflow:hidden;border-radius:16px;touch-action:none;background:repeating-linear-gradient(0deg,#0a7bd8 0 30px,#0966b8 30px 60px);animation:jeu-mer 2s linear infinite;box-shadow:inset 0 0 0 0 #f00;transition:box-shadow .4s}
@keyframes jeu-mer{to{background-position:0 60px}}
.jeu-arene.touche{box-shadow:inset 0 0 70px 25px #f00}
.jeu-arene.secousse{animation:jeu-mer 2s linear infinite,jeu-sec .5s linear}
@keyframes jeu-sec{20%{translate:-10px 6px}40%{translate:9px -7px}60%{translate:-7px -5px}80%{translate:8px 7px}}
.jeu-scene{position:absolute;inset:0;transition:transform .6s,filter .6s}
.jeu-scene[data-mode="1"]{transform:rotate(180deg)}
.jeu-scene[data-mode="2"]{transform:scaleX(-1)}
.jeu-scene[data-mode="3"]{animation:jeu-toupie 6s linear infinite}
.jeu-scene[data-mode="5"]{filter:blur(2.5px) hue-rotate(120deg) saturate(2)}
@keyframes jeu-toupie{to{transform:rotate(360deg)}}
.jeu-obj{position:absolute;left:0;top:0;width:44px;height:44px;font-size:36px;line-height:44px;pointer-events:none;will-change:transform}
.jeu-face{box-sizing:border-box;border:3px solid gold;border-radius:50%;background-size:cover;background-position:center 20%}
.jeu-joueur{width:56px;height:56px;border-color:#fff;line-height:50px}
.jeu-joueur::after{content:"⛵";position:absolute;left:50%;bottom:-26px;translate:-50% 0;font-size:34px;line-height:1}
.jeu-pop{position:absolute;translate:-50% 0;white-space:nowrap;font:900 1.7rem Impact,sans-serif;color:#fff;text-shadow:0 0 6px #f0f,2px 2px 0 #000;pointer-events:none;animation:jeu-pop .9s ease-out forwards}
@keyframes jeu-pop{to{transform:translateY(-60px);opacity:0}}
.jeu-annonce{position:absolute;left:0;right:0;top:40%;font:900 clamp(1.6rem,5vw,3rem) Impact,sans-serif;color:#ff0;-webkit-text-stroke:2px #000;opacity:0;pointer-events:none}
.jeu-annonce.go{animation:jeu-an 1.8s ease-out}
@keyframes jeu-an{0%{opacity:0;scale:.3}15%{opacity:1;scale:1.2}80%{opacity:1;scale:1}100%{opacity:0;scale:1.4}}
.jeu-voile{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:#000b;font-size:1.4rem}
.jeu-voile[hidden]{display:none}
.jeu-voile p{margin:0 20px}
.jeu-voile button{font:900 1.6rem Impact,sans-serif;padding:12px 28px;color:#fff;border:6px ridge gold;border-radius:16px;background:linear-gradient(#f0f,#f80);cursor:pointer;animation:jeu-pulse .7s ease-in-out infinite alternate}
@keyframes jeu-pulse{to{scale:1.12;rotate:-2deg}}
.jeu-aide{margin-top:10px;font-size:.95rem;opacity:.85}
body.jeu-actif img{animation-duration:1.2s !important}
`;

  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MODES = ['normal', 'ÉCRAN À L’ENVERS 🙃', 'MIROIR 🪞', 'TOUPIE 🌀', 'BATEAU EN GUIMAUVE 🍡', 'FLOU DE RHUM 🥴'];
  const CRIS = ['GLOU GLOU !', 'SANTÉ !', 'YO HO HO !', 'MOUETTE DÉTECTÉE', 'ÇA TANGUE !', 'ENCORE UN !'];
  const alea = (a) => a[Math.floor(Math.random() * a.length)];

  function init() {
    document.head.appendChild(Object.assign(document.createElement('style'), { textContent: CSS }));

    // Les photos de la page servent de visages (on lit leurs src, on ne les modifie pas)
    const faces = [...document.querySelectorAll('img')].map((i) => i.src);
    const TYPES = [
      { e: '🍾', pts: 10, w: 36 },
      { e: '🧀', pts: 50, w: 8, txt: 'FROMAGE !' },
      { face: 1, pts: 100, w: 12, txt: 'SKIPPER SAUVÉ !' },
      { e: '🦈', dmg: 1, w: 20 },
      { e: '🐙', dmg: 1, w: 10, big: 1 },
      { e: '🦆', duck: 1, w: 10, txt: 'COIN COIN !' },
    ].filter((t) => !t.face || faces.length);
    const tirer = () => {
      let r = Math.random() * TYPES.reduce((s, t) => s + t.w, 0);
      return TYPES.find((t) => (r -= t.w) < 0) || TYPES[0];
    };

    // Interface
    const jeu = document.createElement('section');
    jeu.className = 'jeu';
    jeu.innerHTML = `
      <div class="jeu-titre">🏴‍☠️ RHUM-RUSH 3000 : SAUVE LES SKIPPERS 🍾</div>
      <div class="jeu-barre"><span class="jeu-score">Score : 0</span><span class="jeu-vies">❤️❤️❤️</span><span class="jeu-mode">Mode : normal</span></div>
      <div class="jeu-arene">
        <div class="jeu-scene" data-mode="0"></div>
        <div class="jeu-annonce"></div>
        <div class="jeu-voile"><p>Bouge ton bateau avec la souris ou le doigt.<br>Attrape les 🍾, évite les 🦈🐙.</p><button type="button">JOUER 🚨</button></div>
      </div>
      <div class="jeu-aide">🍾 +10 · 🧀 +50 · skipper +100 · 🦈🐙 = aïe · 🦆 = les lois de la physique changent</div>`;
    const cible = document.getElementById('result');
    cible ? cible.after(jeu) : document.body.append(jeu);

    const $ = (s) => jeu.querySelector(s);
    const arene = $('.jeu-arene'), scene = $('.jeu-scene'), voile = $('.jeu-voile');
    const joueur = document.createElement('div');
    joueur.className = 'jeu-obj jeu-face jeu-joueur';
    if (!faces.length) joueur.textContent = '🧑‍✈️';
    scene.append(joueur);

    const titre0 = document.title;
    let W = arene.clientWidth, H = arene.clientHeight;
    let px = W / 2, py = H - 70, tx = px, ty = py;
    let objets = [], score = 0, vies = 3, mode = 0, tMode = 5, tSpawn = 0, enCours = false, prec = 0, record = 0;
    try { record = +localStorage.getItem('rhumRecord') || 0; } catch (e) { /* pas grave */ }

    const majScore = () => {
      $('.jeu-score').textContent = 'Score : ' + score;
      document.title = score ? '🍾 ' + score + ' pts !!!' : titre0;
    };
    const majVies = () => { $('.jeu-vies').textContent = '❤️'.repeat(Math.max(vies, 0)) || '💀'; };
    const skin = () => { if (faces.length) joueur.style.backgroundImage = `url("${alea(faces)}")`; };
    const annonce = (t) => {
      const a = $('.jeu-annonce');
      a.textContent = t;
      a.classList.remove('go');
      void a.offsetWidth;
      a.classList.add('go');
    };
    const pop = (t, x, y) => {
      const s = document.createElement('span');
      s.className = 'jeu-pop';
      s.textContent = t;
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      scene.append(s);
      setTimeout(() => s.remove(), 900);
    };
    const bref = (classe, ms) => {
      arene.classList.add(classe);
      setTimeout(() => arene.classList.remove(classe), ms);
    };

    function changerMode() {
      mode = alea((reduit ? [0, 4] : [0, 1, 2, 3, 4, 5]).filter((m) => m !== mode));
      scene.dataset.mode = mode;
      $('.jeu-mode').textContent = 'Mode : ' + MODES[mode];
      if (mode) annonce(MODES[mode]);
      tMode = 6 + Math.random() * 4;
      skin();
    }

    function creer() {
      const type = tirer(), el = document.createElement('div');
      el.className = 'jeu-obj';
      if (type.face) {
        el.classList.add('jeu-face');
        el.style.backgroundImage = `url("${alea(faces)}")`;
      } else {
        el.textContent = type.e;
      }
      scene.append(el);
      const s = type.big ? 1.7 : 1;
      objets.push({
        type, el, s, r: 20 * s, t: 0, a: 0,
        x: 30 + Math.random() * (W - 60), y: -30,
        v: 90 + score * 0.35 + Math.random() * 90,
        f: 1 + Math.random() * 3, amp: Math.random() * 60,
        rot: (Math.random() - 0.5) * 400,
      });
    }

    function toucher(o, x) {
      const t = o.type;
      if (t.dmg) {
        vies--;
        majVies();
        pop('AÏE !', x, o.y);
        bref('touche', 400);
        if (vies <= 0) fin();
        return;
      }
      if (t.duck) { pop(t.txt, x, o.y); changerMode(); return; }
      score += t.pts;
      majScore();
      pop((t.txt || (Math.random() < 0.25 ? alea(CRIS) : '')) + ' +' + t.pts, x, o.y);
      if (t.face) joueur.style.backgroundImage = o.el.style.backgroundImage;
      if (t.pts >= 50 && !reduit) bref('secousse', 500);
    }

    function fin() {
      enCours = false;
      document.body.classList.remove('jeu-actif');
      document.title = titre0;
      if (score > record) {
        record = score;
        try { localStorage.setItem('rhumRecord', record); } catch (e) { /* pas grave */ }
      }
      voile.querySelector('p').innerHTML = `💀 NAUFRAGE ! 💀<br>Score : ${score} / Record : ${record}`;
      voile.querySelector('button').textContent = 'REJOUER 🔁';
      voile.hidden = false;
    }

    function boucle(t) {
      if (!enCours) return;
      const dt = Math.min((t - prec) / 1000, 0.05);
      prec = t;

      const k = 1 - Math.pow(1 - (mode === 4 ? 0.03 : 0.3), dt * 60);
      px += (tx - px) * k;
      py += (ty - py) * k;
      joueur.style.transform = `translate(${px - 28}px,${py - 28}px)`;

      tMode -= dt;
      if (tMode <= 0) changerMode();
      tSpawn -= dt;
      if (tSpawn <= 0) { creer(); tSpawn = Math.max(0.3, 1 - score / 700); }

      for (const o of objets) {
        o.t += dt; o.y += o.v * dt; o.a += o.rot * dt;
        const x = o.x + Math.sin(o.t * o.f) * o.amp;
        o.el.style.transform = `translate(${x - 22}px,${o.y - 22}px) rotate(${o.a}deg) scale(${o.s})`;
        if (Math.hypot(x - px, o.y - py) < o.r + 24) { toucher(o, x); o.mort = true; }
        else if (o.y > H + 40) o.mort = true;
      }
      objets = objets.filter((o) => { if (o.mort) o.el.remove(); return !o.mort; });
      requestAnimationFrame(boucle);
    }

    function demarrer() {
      W = arene.clientWidth; H = arene.clientHeight;
      px = tx = W / 2; py = ty = H - 70;
      objets.forEach((o) => o.el.remove());
      objets = []; score = 0; vies = 3; mode = 0; tMode = 5; tSpawn = 0;
      scene.dataset.mode = 0;
      $('.jeu-mode').textContent = 'Mode : normal';
      skin(); majScore(); majVies();
      voile.hidden = true;
      document.body.classList.add('jeu-actif');
      enCours = true;
      prec = performance.now();
      requestAnimationFrame(boucle);
    }

    const bouger = (e) => {
      const r = arene.getBoundingClientRect();
      tx = Math.max(0, Math.min(W, e.clientX - r.left));
      ty = Math.max(0, Math.min(H, e.clientY - r.top));
    };
    arene.addEventListener('pointermove', bouger);
    arene.addEventListener('pointerdown', bouger);
    voile.querySelector('button').addEventListener('click', demarrer);
    addEventListener('resize', () => { W = arene.clientWidth; H = arene.clientHeight; });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
