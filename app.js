// Borjita: navegación, preguntas, talleres, guardado y reportes.
{
const $ = id => document.getElementById(id);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;

/* ---------- Datos fijos ---------- */
const VERSIONES = [['1.0', 'diciembre de 2026', '84 conceptos, 5 talleres y reportes']];
const REVISADO = 'diciembre de 2026';
const ETAPAS = [null,
 ['Brote', '3 a 5 años', 'Prekínder y kínder. Para mirar y escuchar en brazos de alguien, en ratos muy cortos.', 15],
 ['Raíces', '6 y 7 años', '1° y 2° básico. Leer, contar y preguntar por todo.', 20],
 ['Ramas', '8 y 9 años', '3° y 4° básico. Descubrir cómo se conectan las cosas.', 30],
 ['Sol', '10 y 11 años', '5° y 6° básico. Explicar con palabras propias.', 40],
 ['Viento', '12 y 13 años', '7° y 8° básico. Dudar, comparar y argumentar.', 45],
 ['Altura', '14 y 15 años', '1° y 2° medio. Ideas grandes y proyectos propios.', 60],
 ['Cumbre', '16 y 17 años', '3° y 4° medio. Pensar el mundo y elegir un camino.', 60]];
const MATS = {
 len: ['Lenguaje', '#ffdc2e', '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v13"/>'],
 mat: ['Matemática', '#8fd14f', '<path d="M7 4v6M4 7h6M14 7h6M5 15l4 4M9 15l-4 4M14 15.5h6M14 18.5h6"/>'],
 bio: ['Biología', '#fff0a3', '<path d="M12 21V11M12 13C6 13 4 9 4 5c5 0 8 3 8 8zM12 16c0-5 3-7 8-7 0 4-3 7-8 7z"/>'],
 fis: ['Física', '#c8eba0', '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>'],
 qui: ['Química', '#8fd14f', '<path d="M9 3h6M10 3v6l-5 9c-.8 1.600.3 3 2 3h10c1.700 0 2.800-1.400 2-3l-5-9V3M7.500 15h9"/>'],
 his: ['Historia y geografía', '#ffdc2e', '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>'],
 art: ['Arte', '#c8eba0', '<path d="M12 3a9 9 0 1 0 0 18c2 0 2-1.500 1.400-2.600C12.600 17 13.500 15.500 15 15.500h3c2 0 3-1.500 3-3.500 0-5-4-9-9-9z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7.500" r="1"/><circle cx="16" cy="10" r="1"/>'],
 mus: ['Música', '#fff0a3', '<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>'],
 ing: ['Inglés', '#fff0a3', '<path d="M4 4h16v12h-9l-5 4v-4H4zM8 8.500h8M8 12h5"/>'],
 tec: ['Tecnología', '#c8eba0', '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 16h6M2.500 12v4M21.500 12v4"/><circle cx="9.500" cy="12.500" r="1"/><circle cx="14.500" cy="12.500" r="1"/>'],
 fil: ['Pensar', '#ffdc2e', '<path d="M9 18h6M10 21h4M9 18c0-3-3.500-4.500-3.500-9a6.500 6.500 0 0 1 13 0c0 4.500-3.500 6-3.500 9"/>'],
 cue: ['Cuerpo y emociones', '#8fd14f', '<path d="M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 15 12 20z"/>']};
const icono = m => `<svg viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MATS[m][2]}</svg>`;
const TONOS = [['#fffbe0', '#fff0a3'], ['#fdf7c4', '#e2f3b0'], ['#eef9d3', '#c9eda6'], ['#fff3c2', '#ffe08a'], ['#e0f7ea', '#bfeedd'], ['#e8f6c9', '#b7e59a'], ['#fdeedd', '#ffe39b']];
const ENLACES = [
 ['Currículum Nacional', 'https://www.curriculumnacional.cl/', 'Programas y recursos del Mineduc por curso.', 1, 'len mat bio fis qui his art mus ing tec fil cue'],
 ['Chile para Niños', 'https://www.chileparaninos.gob.cl/', 'Historia y tradiciones, de la Biblioteca Nacional.', 1, 'his len art'],
 ['Biblioteca Digital Escolar', 'https://bdescolar.mineduc.cl/', 'Préstamo de libros y audiolibros para escolares; el acceso depende del colegio.', 2, 'len'],
 ['Memoria Chilena', 'https://www.memoriachilena.gob.cl/', 'Documentos y archivos de la historia de Chile.', 4, 'his len fil'],
 ['Chrome Music Lab', 'https://musiclab.chromeexperiments.com/', 'Experimentos para jugar con ritmo, melodía y ondas.', 1, 'mus fis'],
 ['PhET', 'https://phet.colorado.edu/es/', 'Simulaciones de ciencias y matemática, Universidad de Colorado.', 3, 'fis qui mat bio'],
 ['NASA Space Place', 'https://spaceplace.nasa.gov/', 'Espacio y Tierra; tiene versión en español.', 3, 'fis bio ing'],
 ['Scratch', 'https://scratch.mit.edu/', 'Programar cuentos y juegos con bloques.', 3, 'tec art mus'],
 ['Khan Academy en español', 'https://es.khanacademy.org/', 'Lecciones y ejercicios paso a paso.', 3, 'mat bio fis qui'],
 ['GeoGebra', 'https://www.geogebra.org/?lang=es', 'Gráficos y geometría que se mueven.', 4, 'mat fis'],
 ['DEMRE', 'https://demre.cl/', 'Información y preguntas oficiales de la PAES.', 7, 'len mat bio fis qui his']];
const INTERESES = {
 Dinosaurios: ['bio his', 'Hagan un fósil: presionen un juguete en masa de sal, dejen secar y escóndanlo para excavarlo.'],
 Espacio: ['fis mat', 'Miren la Luna a la misma hora durante una semana y dibujen su forma cada noche.'],
 Mar: ['bio qui', 'Recorran la playa y clasifiquen lo que encuentren: animal, planta, piedra o basura. La basura se va con ustedes.'],
 Animales: ['bio fil', 'Elijan un animal del barrio y anoten durante tres días qué come, dónde duerme y qué lo asusta.'],
 Trenes: ['fis tec', 'Construyan una vía con cartón y prueben qué pendiente aguanta el tren sin caerse.'],
 Música: ['mus fis', 'Armen una banda con objetos de cocina y ensayen una canción de tres partes.'],
 Fútbol: ['fis cue', 'Midan a qué distancia llega la pelota con tres maneras distintas de patear.'],
 Cocina: ['qui mat', 'Preparen pan y observen la levadura: ¿qué pasa con agua fría y con agua tibia?'],
 Dibujo: ['art len', 'Hagan un cómic de seis cuadros sobre algo que pasó hoy.'],
 Robots: ['tec mat', 'Diseñen un robot de cartón y escriban las diez instrucciones que entiende.'],
 Cuentos: ['len fil', 'Cambien el final de un cuento conocido y cuéntenlo en la noche.'],
 Naturaleza: ['bio art', 'Junten hojas caídas, ordénenlas por forma y hagan un herbario.']};
const CHARLA = [
 [1, 2, 'torre', 'Se te cae la torre de cubos. ¿Qué haces?', ['La hago de nuevo', 'Pido ayuda', 'Me da rabia', 'Juego a otra cosa']],
 [1, 2, 'nuevo', 'Llega un niño nuevo a la plaza. ¿Qué haces?', ['Lo invito a jugar', 'Lo miro primero', 'Sigo jugando solo', 'Busco a mi mamá']],
 [1, 2, 'elige', '¿Qué te gustaría hacer ahora?', ['Pintar', 'Correr', 'Escuchar un cuento', 'Construir algo']],
 [1, 2, 'hoy12', '¿Cómo te sientes hoy?', ['Contento', 'Cansado', 'Triste', 'Enojado']],
 [3, 4, 'dificil', 'Una tarea te sale difícil. ¿Qué haces primero?', ['Pruebo de otra manera', 'Pido ayuda', 'La dejo para después', 'Me frustro']],
 [3, 4, 'grupo', 'En un trabajo en grupo, lo que más te gusta es…', ['Tener ideas', 'Organizar', 'Hacer las cosas con las manos', 'Contar lo que hicimos']],
 [3, 4, 'aprende', '¿Cómo aprendes mejor algo nuevo?', ['Mirando', 'Escuchando', 'Haciéndolo', 'Explicándoselo a alguien']],
 [3, 4, 'hoy34', '¿Cómo estuvo tu semana?', ['Muy buena', 'Tranquila', 'Cansadora', 'Difícil']],
 [5, 7, 'desac', 'Un amigo dice algo que no compartes. ¿Qué haces?', ['Le pregunto por qué lo piensa', 'Discuto', 'Me quedo callado', 'Cambio de tema']],
 [5, 7, 'motiva', '¿Qué te da más ganas de aprender algo?', ['Que me sirva', 'Que sea un desafío', 'Hacerlo con otros', 'Que lo elija yo']],
 [5, 7, 'futuro', 'Cuando piensas en el futuro, sientes sobre todo…', ['Ganas', 'Curiosidad', 'Dudas', 'Nervios']],
 [5, 7, 'hoy57', '¿Cómo estuvo tu semana?', ['Muy buena', 'Tranquila', 'Cansadora', 'Difícil']]];
const OBS = {cur: ['Curiosidad', 'Hace preguntas o explora por iniciativa propia'], con: ['Concentración', 'Se mantiene en algo que le interesa'], fru: ['Manejo de la frustración', 'Vuelve a intentar cuando algo no resulta'], len: ['Comunicación', 'Cuenta lo que piensa o lo que le pasa'], soc: ['Relación con otros', 'Comparte, espera su turno o coopera'], aut: ['Autonomía', 'Hace cosas propias de su edad sin ayuda'], ani: ['Ánimo', 'Se ve tranquilo o contento'], sue: ['Descanso', 'Duerme bien y despierta con energía']};
const FREC = ['Casi nunca', 'A veces', 'Seguido', 'Casi siempre'];
const CARAS = [['Difícil', 'M8 16.5c2-2.500 6-2.500 8 0'], ['Más o menos', 'M8 15.500h8'], ['Me encantó', 'M7.500 14c2 3.500 7 3.500 9 0']];

/* ---------- Guardado ----------
   En Claude: data/users/<id>/ es privado de cada cuenta. Fuera de Claude: este navegador. */
const LS = {get(k, d) { try { return JSON.parse(localStorage.getItem('borjita.' + k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem('borjita.' + k, JSON.stringify(v)); return true } catch { return false } }};
const disp = LS.get('disp', null) || (() => { const d = Math.random().toString(36).slice(2, 7); LS.set('disp', d); return d })();
const fecha = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` };
const M = {cfg: {}, prog: {}, ev: [], dias: {}};
let modo = 'conectando', db = null, base = '', cola = [], guardaError = '';
// Eventos y tiempo van agrupados por mes y dispositivo, para que quepan muchos años.
const bloque = e => { const pre = `${fecha(e.t).slice(0, 7)}-${disp}`; return `${pre}-${Math.floor(M.ev.filter(x => x.b?.startsWith(pre)).length / 700)}` };
const ruta = (tipo, id) => tipo === 'cfg' ? `${base}/config` : tipo === 'prog' ? `${base}/c-${id}` : tipo === 'ev' ? `${base}/lists/ev/${M.ev.find(e => e.id === id).b}` : `${base}/lists/dias/${id.slice(0, 7)}${id.slice(10)}`;
const contenido = (tipo, id) => { let d; if (tipo === 'cfg') d = M.cfg; else if (tipo === 'prog') d = M.prog[id]; else if (tipo === 'ev') { const b = M.ev.find(e => e.id === id).b; d = {ev: M.ev.filter(e => e.b === b)} } else d = {dias: Object.fromEntries(Object.entries(M.dias).filter(([k]) => ruta('dias', k) === ruta('dias', id)))}; return JSON.parse(JSON.stringify(d)) };
const enCurso = {}, espera = {};
function escribir(tipo, id) { // una escritura a la vez por documento; si se acumulan, solo va la última
 const r = ruta(tipo, id); espera[r] = contenido(tipo, id);
 enCurso[r] ??= (async () => { while (espera[r]) { const doc = espera[r]; delete espera[r]; try { await db.doc(r).set(doc); guardaError = '' } catch (e) { guardaError = 'No se pudo guardar lo último. Revisa la conexión y haz un respaldo.'; console.warn(e?.code || e) } pie() } delete enCurso[r] })();
}
function guardar(tipo, id, doc) {
 if (tipo === 'cfg') M.cfg = doc; else if (tipo === 'prog') M.prog[id] = doc; else if (tipo === 'dias') M.dias[id] = doc;
 else { const i = M.ev.findIndex(e => e.id === id); if (i < 0) M.ev.push({...doc, b: bloque(doc)}); else M.ev[i] = {...doc, b: M.ev[i].b} }
 if (modo === 'nube') escribir(tipo, id);
 else if (modo === 'local') { if (!LS.set('datos', M)) { guardaError = 'Este navegador no deja guardar. Los avances se perderán al cerrar.'; pie() } }
 else cola.push([tipo, id, doc]);
}
async function leer(c) { // nunca partir de una copia sin confirmar: se podría pisar lo guardado
 for (let i = 0; i < 6; i++) { const s = await db.collection(c).get(); if (!s.metadata.fromCache) return s.docs; await new Promise(r => setTimeout(r, 1500)) }
 throw {code: 'sin confirmar'};
}
const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const evento = o => { const d = {id: nuevoId(), t: Date.now(), ...o}; guardar('ev', d.id, d); return d };
async function conectar() {
 try {
  if (window.claude?.use) {
   const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]);
   const id = d && u ? await u.id() : null;
   if (d && id) {
    db = d; base = `data/users/${id}`;
    const [a, b, c] = await Promise.all([base, `${base}/lists/ev`, `${base}/lists/dias`].map(leer));
    a.forEach(s => { if (s.id === 'config') M.cfg = {...s.data()}; else if (s.id.startsWith('c-')) M.prog[s.id.slice(2)] = {...s.data()} });
    M.ev = b.flatMap(s => s.data().ev.map(e => ({...e}))); c.forEach(s => Object.assign(M.dias, s.data().dias));
    modo = 'nube';
   }
  }
 } catch (e) { console.warn(e?.code || e); if (db) { modo = 'error'; listo(); return } }
  if (modo !== 'nube') { const g = LS.get('datos', null); if (g) Object.assign(M, g); modo = 'local' }
 const q = cola; cola = [];
 q.forEach(([t, id, doc]) => { if (t === 'prog' && M.prog[id]) doc = {n: M.prog[id].n + doc.n, ok: M.prog[id].ok + doc.ok, t: doc.t}; guardar(t, id, doc) });
 listo();
}
function listo() { document.documentElement.classList.toggle('calma', !!M.cfg.calma); if (!tocoEtapa && M.cfg.etapa) et = M.cfg.etapa; pie(); ruteo(true) }
function pie() { $('modo').textContent = guardaError || {conectando: 'Abriendo tu espacio…', nube: 'Los avances se guardan en tu cuenta.', local: 'Los avances se guardan solo en este navegador.', error: 'No se pudo abrir lo guardado. Vuelve a cargar la página antes de seguir.'}[modo] }

/* ---------- Navegación ---------- */
let et = LS.get('etapa', 1), tocoEtapa = false, vista = 'inicio', abierto = false, famTab = 'reporte', periodo = 30, ejemplo = false;
const VISTAS = ['inicio', 'aprender', 'concepto', 'talleres', 'conversar', 'intereses', 'familia'];
function ruteo(mismo) {
 const h = location.hash.slice(1), c = /^c-([1-7])-([a-z]{3})$/.exec(h);
 const v = c && MATS[c[2]] ? 'concepto' : VISTAS.includes(h) && h !== 'concepto' ? h : 'inicio';
 if (vista === 'familia' && v !== 'familia') { abierto = false; ejemplo = false }
 if (mismo === true && v === 'concepto' && vista === 'concepto' && $('v-concepto').innerHTML) return;
 vista = v; callar();
 VISTAS.forEach(x => $('v-' + x).hidden = x !== v);
 $$('nav a').forEach(a => a.getAttribute('href') === '#' + (v === 'concepto' ? 'aprender' : v) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
 if (v === 'concepto') { et = +c[1]; concepto(et, c[2]) }
 if (v === 'conversar') charla();
 if (v === 'intereses') intereses();
 if (v === 'familia') familia();
 if (v === 'talleres') requestAnimationFrame(ajustar);
 etapas();
 if (mismo !== true) scrollTo(0, 0);
}
function elegir(n) { et = n; tocoEtapa = true; LS.set('etapa', n); if (modo === 'nube' || modo === 'local') guardar('cfg', 'config', {...M.cfg, etapa: n}); etapas() }
function etapas() {
 $$('[data-etapas]').forEach(d => { d.innerHTML = ETAPAS.slice(1).map((e, i) => `<button style="--a:${TONOS[i][0]};--b:${TONOS[i][1]}" data-e="${i + 1}" aria-pressed="${et === i + 1}">${e[0]}<small>${e[1]}</small></button>`).join('') });
 $('t-etapa').textContent = `${ETAPAS[et][0]}, ${ETAPAS[et][1]}`; $('d-etapa').textContent = ETAPAS[et][2];
 const gustos = new Set((M.cfg.int || []).flatMap(i => INTERESES[i]?.[0].split(' ') || []));
 const nuevo = Object.keys(MATS).map((m, i) => { const p = M.prog[`${et}-${m}`];
  return `<button class="mat" style="--i:${i}" data-c="${et}-${m}"><span class="ic" style="background:${MATS[m][1]}">${MATS[m][0]}${icono(m)}</span><span class="t"><b>${CONCEPTOS[et][m][0]}</b><small>${p ? 'Ya lo exploraste' : gustos.has(m) ? 'Va con lo que te gusta' : 'Por descubrir'}</small></span></button>` }).join('');
 if ($('mats').dataset.h !== nuevo) { $('mats').dataset.h = nuevo; $('mats').innerHTML = nuevo }
}
document.addEventListener('click', e => {
 const b = e.target.closest('[data-e]'); if (b) { const enInicio = vista === 'inicio'; elegir(+b.dataset.e); if (enInicio) location.hash = 'aprender'; return }
 const c = e.target.closest('[data-c]'); if (c) location.hash = 'c-' + c.dataset.c;
});
addEventListener('hashchange', () => ruteo());
$('b-empezar').onclick = () => location.hash = 'aprender';

/* ---------- El jilguero y las hojitas ---------- */
const PAJARO = `<svg viewBox="0 0 120 110" aria-hidden="true"><path d="M20 66L2 84l24-4z" fill="#1f7a35"/><path d="M50 92v12M62 92v12M44 105h12M57 105h12" stroke="#111" stroke-width="3" stroke-linecap="round"/><ellipse cx="54" cy="66" rx="36" ry="28" fill="#ffdc2e"/><circle cx="74" cy="38" r="23" fill="#ffdc2e"/><path d="M52 32C54 14 72 9 86 17c7 4 10 10 11 16-14-7-30-6-45-1z" fill="#111"/><path d="M95 36l17 6-17 6z" fill="#f59f00"/><g class="ojo"><circle cx="82" cy="38" r="4.500" fill="#111"/><circle cx="83.500" cy="36.500" r="1.500" fill="#fff"/></g><circle cx="74" cy="48" r="4.500" fill="#ffb84d"/><g class="ala"><path d="M58 54C40 46 22 54 14 74c16 8 38 6 44-20z" fill="#2f9e44"/><path d="M50 60C38 58 28 64 22 73M54 65c-8 0-16 5-20 11" stroke="#c8eba0" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>`;
const DICHOS = ['Soy un jilguero. ¡Vivo en Chile, igual que las araucarias!', '¿Sabías que una araucaria puede vivir más de mil años?', 'Hoy pregunta tres veces «¿por qué?».', '¿Qué fue lo más raro que viste hoy?', 'Toca un árbol: cada uno es una etapa.', '¿Cuántas cosas verdes ves a tu alrededor?', 'Equivocarse también es aprender.', '¿Y si hoy dibujas un animal inventado?'];
let dicho = 0; const mq = matchMedia('(prefers-reduced-motion:reduce)'), quieto = {get matches() { return mq.matches || !!M.cfg.calma }};
let ub = 0, bx = 0, by = 0;
function brillo(x, y, n = 1) { if (quieto.matches) return; for (let i = 0; i < n; i++) { const b = document.createElement('i'); b.className = 'brillo'; b.style.cssText = `left:${x + Math.random() * 18 - 9}px;top:${y + Math.random() * 18 - 9}px;--s:${10 + Math.random() * 14}px;--c:${['#ffdc2e', '#8fd14f', '#ffc928', '#a9e3c4', '#ffd0a8'][Math.floor(Math.random() * 5)]};--dx:${Math.random() * 40 - 20}px;--dy:${14 + Math.random() * 34}px`; b.onanimationend = () => b.remove(); document.body.append(b) } }
addEventListener('pointermove', e => {
 const t = e.target.closest?.('button'); if (t) { const r = t.getBoundingClientRect(); t.style.setProperty('--x', `${e.clientX - r.left}px`); t.style.setProperty('--y', `${e.clientY - r.top}px`) }
 if (vista === 'familia' || e.target.id === 'lienzo' || performance.now() - ub < 45 || Math.hypot(e.clientX - bx, e.clientY - by) < 12) return;
 ub = performance.now(); bx = e.clientX; by = e.clientY; brillo(bx, by, e.target.closest?.('button,a') ? 2 : 1);
}, {passive: true});
addEventListener('pointerdown', e => { if (vista !== 'familia' && e.target.id !== 'lienzo') brillo(e.clientX, e.clientY, 7) }, {passive: true});
$$('[data-pajaro]').forEach(b => b.innerHTML = PAJARO);
function hojas(el, n = 26) {
 if (quieto.matches || !el) return; const r = el.getBoundingClientRect();
 for (let i = 0; i < n; i++) { const h = document.createElement('i'), a = Math.random() * 2 * Math.PI, d = 70 + Math.random() * 190; h.className = 'hojita'; h.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${['#8fd14f', '#ffdc2e', '#2f9e44', '#c8eba0'][i % 4]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + 90}px;--rot:${Math.random() * 720 - 360}deg`; h.onanimationend = () => h.remove(); document.body.append(h) }
}
function celebrar(b) { if (!b) return; b.classList.remove('feliz'); void b.offsetWidth; b.classList.add('feliz'); setTimeout(() => b.classList.remove('feliz'), 1900) }
document.addEventListener('click', e => { const b = e.target.closest('[data-pajaro]'); if (!b) return; celebrar(b); hojas(b, 12); const g = b.parentElement.querySelector('.globo'); if (g) g.textContent = DICHOS[dicho++ % DICHOS.length] });

/* ---------- Voz ---------- */
let voz = null; window.claude?.use?.('tts').then(t => voz = t, () => {});
function hablar(t) { callar(); if (voz) voz.speak(t).catch(e => { if (e?.code === 'not_granted' || e?.code === 'rate_limited') navegador(t) }); else navegador(t) }
function navegador(t) { if (!('speechSynthesis' in window)) return; const u = new SpeechSynthesisUtterance(t); u.lang = 'es-CL'; u.rate = .9; speechSynthesis.speak(u) }
function callar() { try { voz?.stop(); window.speechSynthesis?.cancel() } catch {} }

/* ---------- Concepto y preguntas ---------- */
const mezclar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
function concepto(e, m) {
 const [tit, txt, mis, ...qs] = CONCEPTOS[e][m], id = `${e}-${m}`, S = $('v-concepto');
 const reg = {k: 'c', c: id, m, e, q: [], p: 0, a: null}; let ev = null, i = 0;
 const lk = ENLACES.filter(l => l[3] <= e && l[4].includes(m)).slice(0, 4);
 S.className = e < 3 ? 'peq' : '';
 S.innerHTML = `<div class="cab" style="background:${MATS[m][1]}"><div class="in"><div><p>${MATS[m][0]}, ${ETAPAS[e][1]}</p><h1>${tit}</h1></div>${icono(m)}</div></div>
 <div class="band"><div class="in dos"><div><p class="leer">${txt}</p><button data-voz>Escuchar</button>
 <div class="mision"><h3>Misión sin pantalla</h3><p>${mis}</p><button data-mis>¡Misión cumplida!</button></div>
 ${lk.length ? `<h3 style="margin-top:26px">Para saber más</h3><ul>${lk.map(l => `<li><a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a></li>`).join('')}</ul>` : ''}
 <p class="chico">Concepto revisado en ${REVISADO}.</p></div><div><div class="fila" style="flex-wrap:nowrap;margin-bottom:20px"><button class="pajaro" data-pajaro aria-label="Tocar al jilguero" style="width:96px">${PAJARO}</button><p class="globo" data-g2>Lee o escucha con calma. Yo te acompaño.</p></div><div data-quiz aria-live="polite"></div></div></div>
 <div class="in fila" style="margin-top:26px"><button data-ir="aprender">Volver a las materias</button>${e < 7 ? `<button data-ir="c-${e + 1}-${m}">Seguir este hilo: ${CONCEPTOS[e + 1][m][0]}</button>` : ''}</div></div>`;
 const Q = S.querySelector('[data-quiz]');
 S.querySelector('[data-voz]').onclick = () => hablar(`${tit}. ${txt}`);
 S.querySelector('[data-mis]').onclick = x => { evento({k: 'm', c: id, m}); x.target.disabled = true; x.target.textContent = 'Anotado. ¡Bien hecho!'; hojas(x.target, 34); celebrar(S.querySelector('.pajaro')) };
 S.onclick = x => { const b = x.target.closest('[data-ir]'); if (b) location.hash = b.dataset.ir };
 const pregunta = () => {
  const [t, ok, x, y, por] = qs[i], ini = Date.now(); let n = 0;
  Q.innerHTML = `<h3>Pregunta ${i + 1} de ${qs.length}</h3><p style="font-size:20px;font-weight:800">${t}</p>${mezclar([ok, x, y]).map(o => `<button class="op">${o}</button>`).join('')}<div class="fila" style="margin-top:12px"><button data-oir>Escuchar la pregunta</button><button data-pista>Pista</button></div><p data-r style="margin-top:14px"></p>`;
  const ops = $$('.op', Q), r = Q.querySelector('[data-r]');
  Q.querySelector('[data-oir]').onclick = () => hablar(`${t} ${ops.map(o => o.textContent).join('. ')}`);
  Q.querySelector('[data-pista]').onclick = z => { reg.p++; const mal = ops.find(o => o.textContent !== ok && !o.disabled); if (mal) { mal.disabled = true; mal.classList.add('no') } z.target.disabled = true; r.textContent = 'Saqué una que no era. Piensa con calma.' };
  ops.forEach(o => o.onclick = () => {
   n++;
   if (o.textContent !== ok) { o.disabled = true; o.classList.add('no'); r.textContent = 'Casi. Equivocarse ayuda a aprender: prueba otra vez.'; S.querySelector('[data-g2]').textContent = 'Uy, casi. ¡Vamos de nuevo!'; return }
   ops.forEach(z => z.disabled = true); o.classList.add('ok'); hojas(o); celebrar(S.querySelector('.pajaro')); S.querySelector('[data-g2]').textContent = n === 1 ? '¡A la primera!' : '¡No te rendiste y resultó!';
   reg.q.push({ok: n === 1, n, s: Math.min(600, Math.round((Date.now() - ini) / 1000))});
   $$('[data-oir],[data-pista]', Q).forEach(z => z.disabled = true);
   r.innerHTML = `<b>¡Eso es!</b> ${por}<br><br>`; const s = document.createElement('button'); s.className = 'p'; s.textContent = i + 1 < qs.length ? 'Siguiente pregunta' : 'Terminar'; r.append(s); s.focus();
   s.onclick = () => { i++; i < qs.length ? pregunta() : fin() };
  });
 };
 const fin = () => {
  ev = evento(reg); const p = M.prog[id] || {n: 0, ok: 0};
  guardar('prog', id, {n: p.n + qs.length, ok: p.ok + reg.q.filter(q => q.ok).length, t: Date.now()});
  Q.innerHTML = `<h3>¿Cómo te pareció?</h3><div class="caras">${CARAS.map((c, j) => `<button data-a="${j}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8.500 9.500v.6M15.500 9.500v.6${c[1]}"/></svg>${c[0]}</button>`).join('')}</div><p data-g style="margin-top:16px"></p><button data-otra>Repetir las preguntas</button>`;
  $$('[data-a]', Q).forEach(b => b.onclick = () => { ev = {...ev, a: +b.dataset.a}; guardar('ev', ev.id, ev); $$('[data-a]', Q).forEach(z => z.setAttribute('aria-pressed', z === b)); Q.querySelector('[data-g]').textContent = 'Gracias por contarlo. Ahora, ¿vamos por la misión sin pantalla?' });
  Q.querySelector('[data-otra]').onclick = () => { reg.q = []; reg.p = 0; reg.a = null; i = 0; pregunta() };
 };
 pregunta();
}

/* ---------- Conversar ---------- */
function charla() {
 const hoy = new Date().toDateString(), hechas = new Set(M.ev.filter(e => e.k === 'y' && new Date(e.t).toDateString() === hoy).map(e => e.p));
 const q = CHARLA.find(c => et >= c[0] && et <= c[1] && !hechas.has(c[2]));
 if (!q) { $('charla').innerHTML = '<h3>Gracias por conversar hoy</h3><p>Mañana hay más preguntas. También puedes hacerle una tú a tu mamá.</p>'; return }
 $('charla').innerHTML = `<h3 style="font-size:28px">${q[3]}</h3>${q[4].map(o => `<button class="op">${o}</button>`).join('')}<div class="fila" style="margin-top:14px"><button data-oir>Escuchar</button><button data-salta>Prefiero no contestar</button></div>`;
 $$('.op', $('charla')).forEach((b, i) => b.onclick = () => { evento({k: 'y', p: q[2], r: i}); charla() });
 $('charla').querySelector('[data-oir]').onclick = () => hablar(`${q[3]} ${q[4].join('. ')}`);
 $('charla').querySelector('[data-salta]').onclick = () => { evento({k: 'y', p: q[2], r: -1}); charla() };
}

/* ---------- Intereses ---------- */
function intereses() {
 const mios = M.cfg.int || [];
 $('ints').innerHTML = Object.keys(INTERESES).map(i => `<button data-i="${i}" aria-pressed="${mios.includes(i)}">${i}</button>`).join('');
 $$('[data-i]').forEach(b => b.onclick = () => { if (modo === 'conectando' || modo === 'error') return; const s = new Set(M.cfg.int || []); s.has(b.dataset.i) ? s.delete(b.dataset.i) : s.add(b.dataset.i); guardar('cfg', 'config', {...M.cfg, int: [...s]}); intereses(); $$('[data-i]').find(z => z.dataset.i === b.dataset.i).focus() });
 $('proy').innerHTML = (mios.length ? mios : ['Espacio', 'Mar', 'Música']).filter(i => INTERESES[i]).map(i => `<div><h3>${i}</h3><p>${INTERESES[i][1]}</p><div class="fila">${INTERESES[i][0].split(' ').map(m => `<button data-c="${et}-${m}">${CONCEPTOS[et][m][0]}</button>`).join('')}</div></div>`).join('');
}
$('enl').innerHTML = ENLACES.map(l => `<li><a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a><br>${l[2]} <span class="chico">Desde ${ETAPAS[l[3]][1].split(' ')[0]} años.</span></li>`).join('');

/* ---------- Tiempo de pantalla ---------- */
let actividad = Date.now(), extra = 0, sinGuardar = 0;
['pointerdown', 'keydown', 'scroll'].forEach(x => addEventListener(x, () => actividad = Date.now(), {passive: true}));
const segHoy = () => Object.values(M.dias).filter(d => d.d === fecha()).reduce((s, d) => s + d.s, 0);
const limite = () => M.cfg.min ?? ETAPAS[et][3];
setInterval(() => {
 if (document.hidden || vista === 'familia' || vista === 'inicio' || $('pausa').open || Date.now() - actividad > 90000) return;
 const k = `${fecha()}-${disp}`, d = M.dias[k] || {d: fecha(), s: 0, t: Date.now()};
 M.dias[k] = {...d, s: d.s + 1};
 if (++sinGuardar >= 30) { sinGuardar = 0; guardar('dias', k, M.dias[k]) }
 const l = limite(); if (l && segHoy() >= (l + extra) * 60) pausa();
}, 1000);
function pausa() {
 callar(); guardar('dias', `${fecha()}-${disp}`, M.dias[`${fecha()}-${disp}`]); const ms = Object.values(CONCEPTOS[et]).map(c => c[1 + 1]);
 $('p-m').textContent = ms[Math.floor(Math.random() * ms.length)]; $('p-e').textContent = ''; $('p-c').value = '';
 $('p-c').hidden = $('p-l').hidden = !M.cfg.clave; $('pausa').showModal();
}
$('pausa').addEventListener('cancel', e => e.preventDefault());
$('p-b').onclick = async () => { if (M.cfg.clave && await hash($('p-c').value) !== M.cfg.clave) { $('p-e').textContent = 'Esa no es la clave.'; return } extra = Math.ceil(segHoy() / 60) - limite() + 10; $('pausa').close() };

/* ---------- Espacio de mamá ---------- */
async function hash(s) {
 s = 'borjita:' + s;
 if (crypto.subtle) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('') }
 let h = 5381; for (const c of s) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return 'x' + h;
}
function familia() {
 const F = $('fam');
 if (modo === 'conectando' || modo === 'error') { F.innerHTML = `<h2>Espacio de mamá</h2><p>${modo === 'error' ? 'No se pudo abrir lo guardado. Vuelve a cargar la página.' : 'Abriendo tu espacio…'}</p>`; return }
 if (!abierto) {
  const nueva = !M.cfg.clave, r = M.cfg.reset;
  F.innerHTML = `<h2>Espacio de mamá</h2><p>${nueva ? 'Crea una clave de al menos 4 números. Aquí estarán los reportes, tus observaciones y los límites de pantalla.' : 'Escribe tu clave para ver los reportes.'}</p><form class="fila"><label for="f-c">Clave</label><input id="f-c" type="password" inputmode="numeric" autocomplete="off" size="10" required minlength="4"><button class="p">${nueva ? 'Crear y entrar' : 'Entrar'}</button></form><p id="f-e" role="alert"></p>
  <p class="chico" style="margin-top:20px">${modo === 'nube' ? 'Lo que se guarda queda en el espacio privado de la cuenta de Claude que está usando la aplicación ahora. Por eso conviene que Borjita la use siempre desde la cuenta de su mamá.' : 'En esta versión lo guardado vive solo en este navegador.'} La clave evita miradas en un dispositivo compartido; no reemplaza el bloqueo del teléfono.</p>${nueva ? '' : `<button id="f-o">${r ? 'Ver cambio de clave pedido' : 'Olvidé mi clave'}</button>`}`;
  F.querySelector('form').onsubmit = async e => { e.preventDefault(); const v = $('f-c').value; if (v.length < 4) { $('f-e').textContent = 'Usa al menos 4 números.'; return }
   const h = await hash(v); if (nueva) guardar('cfg', 'config', {...M.cfg, clave: h, reset: null}); else if (h !== M.cfg.clave) { $('f-e').textContent = 'Esa no es la clave.'; $('f-c').value = ''; return }
   if (!nueva && r) guardar('cfg', 'config', {...M.cfg, reset: null}); abierto = true; familia() };
  if ($('f-o')) $('f-o').onclick = () => { if (!M.cfg.reset) guardar('cfg', 'config', {...M.cfg, reset: Date.now()}); const q = M.cfg.reset + 864e5 - Date.now(); if (q <= 0) { guardar('cfg', 'config', {...M.cfg, clave: null, reset: null}); familia() } else $('f-e').textContent = `Podrás crear una clave nueva en ${plural(Math.ceil(q / 36e5), 'hora', 'horas')}. La espera evita que alguien más la cambie en un minuto. Si entras con la clave actual, el cambio se cancela.` };
  return;
 }
 F.innerHTML = `<h2>Espacio de mamá</h2><div class="tabs">${[['reporte', 'Reporte'], ['obs', 'Mis observaciones'], ['ajustes', 'Ajustes y respaldo']].map(t => `<button data-ft="${t[0]}" aria-pressed="${famTab === t[0]}">${t[1]}</button>`).join('')}<button data-salir>Cerrar con clave</button></div><div id="fp"></div>`;
 $$('[data-ft]', F).forEach(b => b.onclick = () => { famTab = b.dataset.ft; familia() });
 F.querySelector('[data-salir]').onclick = () => { abierto = false; ejemplo = false; familia() };
 ({reporte: verReporte, obs: verObs, ajustes: verAjustes})[famTab]();
}

/* Cálculo del reporte: función pura */
function calcular(evs, dias, desde) {
 const E = evs.filter(e => e.t >= desde), C = E.filter(e => e.k === 'c'), q = C.flatMap(e => e.q), D = {};
 Object.values(dias).filter(d => new Date(d.d + 'T23:59:59') >= desde).forEach(d => D[d.d] = (D[d.d] || 0) + d.s);
 const mats = Object.keys(MATS).map(m => { const c = C.filter(e => e.m === m), z = c.flatMap(e => e.q); return {m, veces: c.length, n: z.length, ok: z.filter(x => x.ok).length, amor: c.filter(e => e.a === 2).length, dif: c.filter(e => e.a === 0).length, mis: E.filter(e => e.k === 'm' && e.m === m).length} });
 const fr = [['En la mañana', 0, 12], ['En la tarde', 12, 19], ['En la noche', 19, 24]].map(([n, a, b]) => { const z = C.filter(e => { const h = new Date(e.t).getHours(); return h >= a && h < b }).flatMap(e => e.q); return {n, t: z.length, ok: z.filter(x => x.ok).length} });
 const err = q.filter(x => !x.ok), s = q.map(x => x.s).sort((a, b) => a - b);
 return {conc: new Set(C.map(e => e.c)).size, ses: C.length, n: q.length, ok: q.filter(x => x.ok).length, dias: Object.keys(D).length, min: Object.values(D).reduce((a, b) => a + b, 0) / 60, mats, fr, err: err.length, segundo: err.filter(x => x.n === 2).length, apuro: err.filter(x => x.s / x.n < 3).length, med: s.length ? s[Math.floor(s.length / 2)] : 0, pistas: C.reduce((a, e) => a + (e.p || 0), 0), mis: E.filter(e => e.k === 'm').length, y: E.filter(e => e.k === 'y'), o: E.filter(e => e.k === 'o').sort((a, b) => b.t - a.t), anim: [0, 1, 2].map(a => C.filter(e => e.a === a).length)};
}
function lecturas(r) {
 const L = [], conDatos = r.mats.filter(m => m.n >= 6), nom = m => MATS[m.m][0];
 if (r.n < 12) L.push('Todavía hay pocas respuestas para hablar de tendencias. Con unas dos o tres semanas de uso tranquilo se verá mejor.');
 const am = r.mats.filter(m => m.veces >= 2).sort((a, b) => (b.amor + b.mis + b.veces / 2) - (a.amor + a.mis + a.veces / 2))[0];
 if (am) L.push(`<b>Lo que más lo llama:</b> ${nom(am)}. La exploró ${plural(am.veces, 'vez', 'veces')} y marcó «me encantó» en ${am.amor}. Es un buen punto de entrada para otros temas.`);
 const f = [...conDatos].sort((a, b) => b.ok / b.n - a.ok / a.n);
 if (f.length > 1) { const a = f[0], z = f.at(-1); if (pct(a.ok, a.n) >= 70) L.push(`<b>Se ve seguro en:</b> ${nom(a)}, con ${pct(a.ok, a.n)} % de aciertos al primer intento.`); if (pct(z.ok, z.n) < 60) L.push(`<b>Le está costando más:</b> ${nom(z)}, con ${pct(z.ok, z.n)} % al primer intento. Prueben la misión sin pantalla o la etapa anterior; la dificultad es parte de aprender.`) }
 if (r.err >= 5) { L.push(`<b>Cuando se equivoca:</b> acierta en el segundo intento el ${pct(r.segundo, r.err)} % de las veces.`); if (pct(r.apuro, r.err) >= 40) L.push('<b>Ritmo:</b> varias respuestas erradas fueron en menos de 3 segundos. Puede estar adivinando, cansado o con ganas de otra cosa. Ayuda leer la pregunta juntos.') }
 const h = r.fr.filter(x => x.t >= 8).sort((a, b) => b.ok / b.t - a.ok / a.t); if (h.length > 1 && pct(h[0].ok, h[0].t) - pct(h.at(-1).ok, h.at(-1).t) >= 15) L.push(`<b>Mejor momento:</b> ${h[0].n.toLowerCase()} acierta más (${pct(h[0].ok, h[0].t)} % contra ${pct(h.at(-1).ok, h.at(-1).t)} %).`);
 const fuera = r.mats.filter(m => !m.veces); if (r.ses >= 8 && fuera.length) L.push(`<b>Aún sin explorar:</b> ${fuera.slice(0, 4).map(nom).join(', ')}.`);
 if (r.ses >= 5) L.push(r.mis ? `<b>Fuera de la pantalla:</b> cumplió ${plural(r.mis, 'misión', 'misiones')}.` : '<b>Fuera de la pantalla:</b> no hay misiones anotadas. Elijan una para el fin de semana.');
 if (r.o.length > 1) { const a = r.o[0].d, b = r.o.at(-1).d, sube = Object.keys(OBS).filter(k => a[k] - b[k] >= 1), baja = Object.keys(OBS).filter(k => b[k] - a[k] >= 1); if (sube.length) L.push(`<b>Según tus observaciones, aumentó:</b> ${sube.map(k => OBS[k][0].toLowerCase()).join(', ')}.`); if (baja.length) L.push(`<b>Según tus observaciones, bajó:</b> ${baja.map(k => OBS[k][0].toLowerCase()).join(', ')}. Si se mantiene varias semanas, vale la pena conversarlo con su educadora o su pediatra.`) }
 return L;
}
const barra = (n, w, v) => `<div class="barra"><span>${n}</span><i style="--w:${w}%"></i><span>${v}</span></div>`;
function deEjemplo() { // datos inventados, solo para mostrar cómo se ve
 let x = 7; const R = () => (x = x * 16807 % 2147483647) / 2147483647, ks = Object.keys(MATS), ev = [], dias = {}, gus = {bio: .9, mus: .85, fis: .75, mat: .5, len: .7};
 for (let d = 0; d < 28; d++) { if (R() < .35) continue; const t = Date.now() - d * 864e5; dias[d] = {d: fecha(t), s: 400 + R() * 500, t}; for (let k = 0; k < 2; k++) { const m = R() < .6 ? ['bio', 'mus', 'fis', 'mat', 'len'][Math.floor(R() * 5)] : ks[Math.floor(R() * 9)], p = gus[m] || .65, h = new Date(t); h.setHours(R() < .5 ? 10 : 17);
  ev.push({k: 'c', t: h.getTime(), c: `2-${m}`, m, e: 2, p: R() < .2 ? 1 : 0, a: R() < p ? 2 : R() < .5 ? 1 : 0, q: [0, 1].map(() => { const ok = R() < p; return {ok, n: ok ? 1 : R() < .7 ? 2 : 3, s: Math.round(5 + R() * 25)} })}); if (R() < .3) ev.push({k: 'm', t: h.getTime(), c: `2-${m}`, m}) } }
 [[26, 2, 1], [2, 3, 2]].forEach(([d, a, b]) => ev.push({k: 'o', t: Date.now() - d * 864e5, d: {cur: a, con: b, fru: b, len: a, soc: 2, aut: b, ani: 2, sue: 2}, n: d === 2 ? 'Preguntó por qué las olas no se acaban.' : ''}));
 ['torre', 'nuevo', 'hoy12'].forEach((p, i) => ev.push({k: 'y', t: Date.now() - i * 864e5, p, r: i % 2}));
 return [ev, dias];
}
let textoReporte = '';
function verReporte() {
 const [ev, dias] = ejemplo ? deEjemplo() : [M.ev, M.dias], r = calcular(ev, dias, Date.now() - periodo * 864e5), L = lecturas(r), P = $('fp');
 const pers = {30: 'Último mes', 90: 'Últimos 3 meses', 365: 'Último año'}, fila = r.mats.filter(m => m.n).sort((a, b) => b.n - a.n), maxV = Math.max(1, ...r.mats.map(m => m.veces));
 const nota = '<p class="aviso">Este reporte describe lo que pasó en la aplicación y lo que tú anotaste. No es un diagnóstico ni mide inteligencia. Ante cualquier preocupación, llévalo a su educadora o pediatra como punto de partida.</p>';
 const cab = `<div class="fila">${Object.keys(pers).map(k => `<button data-p="${k}" aria-pressed="${periodo == k}">${pers[k]}</button>`).join('')}</div>`;
 if (!r.ses && !r.o.length && !r.y.length) P.innerHTML = cab + `<div class="bloque"><h3>Aquí aparecerá su camino</h3><p>Cuando Borjita explore su primer concepto, verás qué le interesa, qué le cuesta y cómo va cambiando.</p><button class="p" data-ej>Ver un reporte de ejemplo</button></div>`;
 else P.innerHTML = `${ejemplo ? '<p class="aviso"><b>Ejemplo con datos inventados.</b> Sirve para ver cómo se leerá el reporte. <button data-ej>Cerrar ejemplo</button></p>' : ''}${cab}
 <div class="cifras"><div><b>${r.conc}</b>conceptos explorados</div><div><b>${r.n ? pct(r.ok, r.n) + ' %' : '–'}</b>aciertos al primer intento</div><div><b>${r.dias ? Math.round(r.min / r.dias) : 0} min</b>por día de uso</div><div><b>${r.mis}</b>misiones sin pantalla</div></div>
 <h3>Lo que se observa</h3><ul class="lect">${L.map(l => `<li>${l}</li>`).join('')}</ul>${nota}
 ${fila.length ? `<div class="bloque"><h3>Aciertos al primer intento, por materia</h3>${fila.map(m => m.n < 6 ? barra(MATS[m.m][0], 0, 'pocos datos') : barra(MATS[m.m][0], pct(m.ok, m.n), `${pct(m.ok, m.n)} % de ${m.n}`)).join('')}</div>
 <div class="bloque"><h3>Veces que eligió cada materia</h3>${[...r.mats].sort((a, b) => b.veces - a.veces).map(m => barra(MATS[m.m][0], 100 * m.veces / maxV, m.veces)).join('')}</div>
 <div class="bloque"><h3>Cómo dijo que le pareció</h3>${CARAS.map((c, i) => barra(c[0], pct(r.anim[i], r.anim[0] + r.anim[1] + r.anim[2]), plural(r.anim[i], 'vez', 'veces'))).reverse().join('')}</div>` : ''}
 ${r.o.length ? `<div class="bloque"><h3>Tus observaciones más recientes</h3>${Object.keys(OBS).map(k => barra(OBS[k][0], 100 * ((r.o[0].d[k] ?? 0) + 1) / 4, FREC[r.o[0].d[k]] || '–')).join('')}${r.o.filter(o => o.n).slice(0, 6).map(o => `<p style="margin-top:12px"><b>${new Date(o.t).toLocaleDateString('es-CL')}</b><br>${esc(o.n)}</p>`).join('')}</div>` : ''}
 ${r.y.length ? `<div class="bloque"><h3>Lo que contó al conversar</h3>${CHARLA.map(c => { const z = r.y.filter(y => y.p === c[2]).sort((a, b) => b.t - a.t); return z.length ? `<p><b>${c[3]}</b><br>Lo último: ${z[0].r < 0 ? 'prefirió no contestar' : c[4][z[0].r]}${z.length > 1 ? `. Respondió ${z.length} veces.` : '.'}</p>` : '' }).join('')}</div>` : ''}
 <div class="fila"><button class="p" data-copia>Copiar resumen</button><button data-baja>Descargar resumen</button><span id="rp" role="status"></span></div>`;
 textoReporte = `BORJITA, reporte (${pers[periodo].toLowerCase()})${ejemplo ? ' EJEMPLO CON DATOS INVENTADOS' : ''}\n${new Date().toLocaleDateString('es-CL')}\n\nConceptos explorados: ${r.conc}\nAciertos al primer intento: ${pct(r.ok, r.n)} % de ${r.n}\nMinutos por día de uso: ${r.dias ? Math.round(r.min / r.dias) : 0}\nMisiones sin pantalla: ${r.mis}\n\n${L.map(l => '- ' + l.replace(/<[^>]+>/g, '')).join('\n')}\n\nNo es un diagnóstico. Describe el uso de la aplicación y las observaciones de su mamá.`;
 $$('[data-p]', P).forEach(b => b.onclick = () => { periodo = +b.dataset.p; verReporte() });
 $$('[data-ej]', P).forEach(b => b.onclick = () => { ejemplo = !ejemplo; verReporte() });
 const c = P.querySelector('[data-copia]'); if (c) c.onclick = () => navigator.clipboard.writeText(textoReporte).then(() => $('rp').textContent = 'Copiado.', () => $('rp').textContent = 'No se pudo copiar en este navegador.');
 const d = P.querySelector('[data-baja]'); if (d) d.onclick = () => bajar(`borjita-reporte-${fecha()}.txt`, textoReporte, $('rp'));
}
async function bajar(filename, data, out) {
 try {
  if (window.claude?.use) { const d = await claude.use('downloads'); if (!d) { out.textContent = 'La descarga no está disponible aquí.'; return } await d.save({filename, data}) }
  else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data])); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000) }
  out.textContent = 'Listo.';
 } catch { out.textContent = 'No se descargó.' }
}
let borrador = {};
function verObs() {
 $('fp').innerHTML = `<h3>¿Cómo lo has visto estas semanas?</h3><p>Una vez al mes basta. Piensa en lo habitual, no en el peor día.</p><form id="fo">${Object.keys(OBS).map(k => `<fieldset><legend>${OBS[k][0]}: ${OBS[k][1].toLowerCase()}</legend><div class="fila">${FREC.map((f, i) => `<button type="button" data-k="${k}" data-v="${i}" aria-pressed="${borrador[k] === i}">${f}</button>`).join('')}</div></fieldset>`).join('')}<label for="fo-n" style="display:block;font-weight:800;margin:12px 0 6px">Algo que quieras recordar</label><textarea id="fo-n" rows="4" maxlength="2000" style="width:100%">${esc(borrador.n)}</textarea><div class="fila" style="margin-top:14px"><button class="p">Guardar observación</button><span id="fo-e" role="status"></span></div></form>`;
 $$('[data-k]', $('fo')).forEach(b => b.onclick = () => { borrador[b.dataset.k] = +b.dataset.v; $$(`[data-k=${b.dataset.k}]`, $('fo')).forEach(z => z.setAttribute('aria-pressed', z === b)) });
 $('fo-n').oninput = e => borrador.n = e.target.value;
 $('fo').onsubmit = e => { e.preventDefault(); const falta = Object.keys(OBS).filter(k => borrador[k] == null); if (falta.length) { $('fo-e').textContent = `Falta: ${falta.map(k => OBS[k][0].toLowerCase()).join(', ')}.`; return } const {n = '', ...d} = borrador; evento({k: 'o', d, n}); borrador = {}; famTab = 'reporte'; ejemplo = false; familia() };
}
function verAjustes() {
 $('fp').innerHTML = `<div class="bloque" style="margin-top:0"><h3>Límite diario de pantalla</h3><p>Al llegar al límite aparece una misión para hacer sin pantalla. La OMS aconseja como máximo una hora diaria entre los 2 y los 4 años, y menos es mejor. Las sugerencias por etapa son de esta aplicación.</p><div class="fila"><label for="a-m">Minutos al día</label><select id="a-m"><option value="">Sugerido para la etapa: ${ETAPAS[et][3]}</option>${[10, 15, 20, 30, 45, 60, 90].map(n => `<option value="${n}" ${M.cfg.min === n ? 'selected' : ''}>${n}</option>`).join('')}<option value="0" ${M.cfg.min === 0 ? 'selected' : ''}>Sin límite</option></select></div></div>
 <div class="bloque"><h3>Modo tranquilo</h3><p>Si los brillitos y movimientos lo distraen o lo cansan, puedes apagarlos.</p><button id="a-q" aria-pressed="${!!M.cfg.calma}">${M.cfg.calma ? 'Modo tranquilo activado' : 'Activar modo tranquilo'}</button></div>
 <div class="bloque"><h3>Respaldo</h3><p>Catorce años es mucho tiempo para confiar en un solo lugar. Descarga una copia cada cierto tiempo y guárdala bien: contiene información privada de Borjita.</p><div class="fila"><button class="p" id="a-b">Descargar respaldo</button><label for="a-r">Recuperar uno: <input type="file" id="a-r" accept=".json,application/json"></label></div><p id="a-e" role="status"></p></div>
 <div class="bloque"><h3>Borrar todo</h3><p>Elimina respuestas, observaciones, tiempo de uso y clave. No se puede deshacer.</p><button id="a-x">Borrar los datos</button></div>`;
 $('a-m').onchange = e => { const c = {...M.cfg}; if (e.target.value === '') delete c.min; else c.min = +e.target.value; guardar('cfg', 'config', c) };
 $('a-q').onclick = () => { guardar('cfg', 'config', {...M.cfg, calma: !M.cfg.calma}); document.documentElement.classList.toggle('calma', !!M.cfg.calma); verAjustes(); $('a-q').focus() };
 $('a-b').onclick = () => bajar(`borjita-respaldo-${fecha()}.json`, JSON.stringify({borjita: 1, prog: M.prog, ev: M.ev, dias: M.dias, int: M.cfg.int || []}), $('a-e'));
 $('a-r').onchange = async e => { try { const j = JSON.parse(await e.target.files[0].text()); if (j.borjita !== 1 || !Array.isArray(j.ev)) throw 0; const hay = new Set(M.ev.map(x => x.id)); let n = 0;
   j.ev.filter(x => /^[a-z0-9]{6,20}$/.test(x?.id) && !hay.has(x.id) && Number.isFinite(x.t) && 'cmyo'.includes(x.k) && (x.k !== 'c' || (Array.isArray(x.q) && MATS[x.m])) && (x.k !== 'o' || x.d)).forEach(x => { guardar('ev', x.id, x); n++ });
   Object.entries(j.prog || {}).filter(([k]) => /^[1-7]-[a-z]{3}$/.test(k) && !M.prog[k]).forEach(([k, v]) => guardar('prog', k, v)); Object.entries(j.dias || {}).filter(([k]) => /^[\w-]{10,20}$/.test(k) && !M.dias[k]).forEach(([k, v]) => guardar('dias', k, v)); $('a-e').textContent = `Se recuperaron ${plural(n, 'registro', 'registros')}.` } catch { $('a-e').textContent = 'Ese archivo no es un respaldo de Borjita.' } };
 let seguro = false; $('a-x').onclick = async e => { if (!seguro) { seguro = true; e.target.textContent = 'Sí, borrar para siempre'; return }
  e.target.disabled = true; const rs = [ruta('cfg'), ...Object.keys(M.prog).map(k => ruta('prog', k)), ...new Set(M.ev.map(x => ruta('ev', x.id))), ...new Set(Object.keys(M.dias).map(k => ruta('dias', k)))];
  try { if (modo === 'nube') { await Promise.all(Object.values(enCurso)); for (const r of rs) await db.doc(r).delete() } Object.assign(M, {cfg: {}, prog: {}, ev: [], dias: {}}); if (modo === 'local') LS.set('datos', M); abierto = false; familia() } catch { e.target.textContent = 'No se borró todo. Intenta otra vez'; e.target.disabled = false } };
}

/* ---------- Talleres ---------- */
const TALL = {piano: 'Piano', pintar: 'Pintar', pendulo: 'Péndulo', atomo: 'Átomos', fraccion: 'Fracciones'};
$('tabs-t').innerHTML = Object.keys(TALL).map((k, i) => `<button data-tt="${k}" aria-pressed="${!i}">${TALL[k]}</button>`).join('');
$$('[data-tt]').forEach(b => b.onclick = () => { $$('[data-tt]').forEach(z => z.setAttribute('aria-pressed', z === b)); $$('[data-t]').forEach(d => d.hidden = d.dataset.t !== b.dataset.tt); ajustar() });
let ac; const NOTAS = [['do', 0, '#ffd9d0'], ['re', 2, '#ffe6bf'], ['mi', 4, '#fff3a6'], ['fa', 5, '#d6f2b4'], ['sol', 7, '#bdeed6'], ['la', 9, '#cbe9fb'], ['si', 11, '#dff5c8'], ['do', 12, '#ffd9d0']], NEG = [['do♯', 1, 1], ['re♯', 3, 2], ['fa♯', 6, 4], ['sol♯', 8, 5], ['la♯', 10, 6]];
$('piano').innerHTML = NOTAS.map(n => `<button class="b" style="--t:${n[2]}" data-s="${n[1]}">${n[0]}</button>`).join('') + NEG.map(n => `<button class="n" data-s="${n[1]}" style="left:${n[2] * 12.5 - 4}%">${n[0]}</button>`).join('');
function sonar(b) {
 ac ??= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
 o.type = 'triangle'; o.frequency.value = 261.63 * 2 ** (b.dataset.s / 12); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.25, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + 1.2); o.connect(g).connect(ac.destination); o.start(); o.stop(t + 1.2); b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 220);
}
$$('#piano button').forEach(b => { b.onpointerdown = e => { b.releasePointerCapture?.(e.pointerId); sonar(b) }; b.onpointerenter = e => { if (e.buttons && e.pressure !== 0) sonar(b) }; b.onclick = e => { if (!e.detail) sonar(b) } });
const cv = $('lienzo'), cx = cv.getContext('2d'); let color = '#ff7a59', trazos = [], act = null;
$('colores').innerHTML = [['Coral', '#ff7a59'], ['Amarillo', '#ffd23f'], ['Verde', '#3b9b57'], ['Celeste', '#38b6d8'], ['Azul', '#2a4fc4'], ['Turquesa', '#2bb5a0'], ['Rosado', '#ff8fb3'], ['Café', '#8a5a36'], ['Negro', '#111'], ['Blanco', '#ffffff']].map((c, i) => `<button class="col" style="background:${c[1]}" data-col="${c[1]}" aria-label="${c[0]}" aria-pressed="${!i}"></button>`).join('');
$$('.col').forEach(b => b.onclick = () => { color = b.dataset.col; $$('.col').forEach(z => z.setAttribute('aria-pressed', z === b)) });
function trazar(t) { cx.strokeStyle = t.c; cx.lineWidth = t.g; cx.lineCap = cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(t.p[0][0], t.p[0][1]); t.p.forEach(p => cx.lineTo(p[0] + .01, p[1])); cx.stroke() }
function ajustar() { const w = cv.clientWidth, h = cv.clientHeight, r = devicePixelRatio || 1; if (!w) return; cv.width = w * r; cv.height = h * r; cx.setTransform(r, 0, 0, r, 0, 0); trazos.forEach(trazar) }
addEventListener('resize', ajustar);
cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); act = {c: color, g: +$('grosor').value, p: [[e.offsetX, e.offsetY]]}; trazos.push(act); trazar(act) };
cv.onpointermove = e => { if (act) { act.p.push([e.offsetX, e.offsetY]); trazar({...act, p: act.p.slice(-2)}) } };
cv.onpointerup = cv.onpointercancel = () => act = null;
$('b-desh').onclick = () => { trazos.pop(); ajustar() }; $('b-limp').onclick = () => { trazos = []; ajustar() };
let soltado = 0, raf = 0;
function pend() {
 const L = $('largo').value / 100, T = 2 * Math.PI * Math.sqrt(L / $('planeta').value), a = .42 * (soltado ? Math.cos(2 * Math.PI * (performance.now() - soltado) / 1000 / T) : 1), l = 60 + L * 125, x = 200 + l * Math.sin(a), y = 20 + l * Math.cos(a);
 $('o-largo').textContent = `${Math.round(L * 100)} cm`; $('o-per').textContent = `${T.toFixed(2).replace('.', ',')} segundos`;
 $('s-pend').innerHTML = `<path d="M110 16h180" stroke="var(--ink)" stroke-width="8" stroke-linecap="round"/><path d="M200 20L${x} ${y}" stroke="var(--ink)" stroke-width="3"/><circle cx="${x}" cy="${y}" r="24" fill="#2f9e44"/><circle cx="${x - 7}" cy="${y - 8}" r="6" fill="#c8eba0"/>`;
 cancelAnimationFrame(raf); if (soltado && vista === 'talleres' && $('s-pend').clientWidth) raf = requestAnimationFrame(pend); else if (soltado) { soltado = 0; $('b-pend').textContent = 'Soltar' }
}
$('largo').oninput = $('planeta').onchange = pend; $('b-pend').onclick = e => { soltado = soltado ? 0 : performance.now(); e.target.textContent = soltado ? 'Detener' : 'Soltar'; pend() };
const ELEM = 'Hidrógeno,H,Forma el agua junto al oxígeno y abunda en las estrellas.|Helio,He,Hace flotar los globos.|Litio,Li,Está en las baterías; Chile tiene grandes reservas en el salar de Atacama.|Berilio,Be,Se usa en piezas livianas y resistentes de satélites.|Boro,B,Está en vidrios que resisten el calor.|Carbono,C,Forma el diamante, el grafito del lápiz y a los seres vivos.|Nitrógeno,N,Es cerca del 78 % del aire.|Oxígeno,O,Lo necesitas para respirar.|Flúor,F,Se usa en la pasta de dientes en forma de fluoruro.|Neón,Ne,Brilla en los letreros luminosos.|Sodio,Na,Forma la sal de mesa junto al cloro.|Magnesio,Mg,Está en la clorofila de las plantas.|Aluminio,Al,Se usa en latas y ventanas.|Silicio,Si,Está en la arena y en los chips.|Fósforo,P,Está en los huesos y en el ADN.|Azufre,S,Es amarillo y aparece cerca de los volcanes.|Cloro,Cl,En compuestos ayuda a desinfectar el agua.|Argón,Ar,Es un gas que casi no reacciona.|Potasio,K,Está en el plátano y ayuda a los nervios.|Calcio,Ca,Da firmeza a huesos y dientes.'.split('|').map(e => { const [n, s, ...u] = e.split(','); return [n, s, u.join(',')] });
function atomo() {
 const z = +$('z').value, e = ELEM[z - 1], capas = []; let q = z; for (const m of [2, 8, 8, 2]) { if (q > 0) capas.push(Math.min(m, q)); q -= m }
 $('o-z').textContent = z; $('o-elem').textContent = `${e[0]} (${e[1]})`; $('o-uso').textContent = `${e[2]} Capas de electrones: ${capas.join(', ')}.`;
 $('s-atom').innerHTML = capas.map((n, i) => { const r = 72 + i * 38; return `<circle cx="200" cy="200" r="${r}" fill="none" stroke="var(--line)" stroke-width="2"/>` + Array.from({length: n}, (_, k) => { const a = k / n * 2 * Math.PI - Math.PI / 2 + i * .3; return `<circle cx="${200 + r * Math.cos(a)}" cy="${200 + r * Math.sin(a)}" r="9" fill="#ffdc2e" stroke="#111" stroke-width="1.5"/>` }).join('') }).join('') + `<circle cx="200" cy="200" r="44" fill="#2f9e44"/><text x="200" y="212" text-anchor="middle" font-size="34" font-weight="800" fill="#fff">${e[1]}</text>`;
}
$('z').oninput = atomo;
function frac() {
 const d = +$('den').value; $('num').max = d; const n = +$('num').value, mcd = (a, b) => b ? mcd(b, a % b) : a, g = mcd(n, d) || 1, pt = i => { const a = i / d * 2 * Math.PI - Math.PI / 2; return `${200 + 170 * Math.cos(a)} ${200 + 170 * Math.sin(a)}` };
 $('o-frac').textContent = `${n}/${d}`; $('o-dec').textContent = `${+(n / d).toFixed(3)} = ${+(100 * n / d).toFixed(1)} %`.replaceAll('.', ',') + (g > 1 && n ? `. Es lo mismo que ${n / g}/${d / g}.` : '.');
 $('s-frac').innerHTML = d === 1 ? `<circle cx="200" cy="200" r="170" fill="${n ? '#8fd14f' : 'var(--card)'}" stroke="var(--ink)" stroke-width="4"/>` : Array.from({length: d}, (_, i) => `<path d="M200 200L${pt(i)}A170 170 0 0 1 ${pt(i + 1)}Z" fill="${i < n ? '#8fd14f' : 'var(--card)'}" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/>`).join('');
}
$('den').oninput = $('num').oninput = frac;

/* ---------- Portada: araucarias que crecen ---------- */
function araucaria(i) {
 const x = 95 + i * 168, y = 472 - Math.sin(i * .9) * 12, h = [38, 74, 112, 152, 196, 240, 284][i], n = i + 1, claro = i % 2 ? '#5fb84a' : '#4cab4a', osc = i % 2 ? '#3a9440' : '#2f8a3c';
 let s = `<g class="arbol" data-e="${i + 1}"><title>${ETAPAS[i + 1][0]}, ${ETAPAS[i + 1][1]}</title><ellipse cx="${x + 12}" cy="${y + 2}" rx="${16 + i * 8}" ry="${4 + i}" fill="#3a8a2c" opacity=".35"/><g class="c" style="animation-delay:${i * .13}s,${1.2 + i * .3}s">`;
 if (!i) return s + `<path d="M${x} ${y}q-3-20 0-34" stroke="#2f8a3c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x} ${y - 30}c-24 2-28-14-27-22 16 0 26 8 27 22z" fill="${claro}"/><path d="M${x} ${y - 32}c0-18 12-26 28-26 0 16-10 26-28 26z" fill="#2f8a3c"/></g></g>`;
 const w = 3 + i * 1.6;
 s += `<path d="M${x - w} ${y}L${x - w * .5} ${y - h}h${w}L${x + w} ${y}z" fill="#8a5f3c"/><path d="M${x - w} ${y}L${x - w * .5} ${y - h}h${w * .4}L${x - w * .3} ${y}z" fill="#b98a5e"/>`;
 for (let k = 0; k < n; k++) { const ty = y - h * (i < 4 ? .32 : .48) - k * h * (i < 4 ? .7 : .54) / n, r = (20 + i * 10) * (1 - k / n * .55), a = 7 + i * 1.9;
  s += `<path d="M${x} ${ty + a}C${x - r * .5} ${ty + a * 1.5} ${x - r * .9} ${ty + a} ${x - r} ${ty - a}C${x - r * .6} ${ty - a * .5} ${x - r * .3} ${ty - a} ${x} ${ty - a * 1.3}C${x + r * .3} ${ty - a} ${x + r * .6} ${ty - a * .5} ${x + r} ${ty - a}C${x + r * .9} ${ty + a} ${x + r * .5} ${ty + a * 1.5} ${x} ${ty + a}z" fill="${osc}"/><path d="M${x} ${ty}C${x + r * .4} ${ty + a * .5} ${x + r * .8} ${ty} ${x + r} ${ty - a}C${x + r * .6} ${ty - a * .5} ${x + r * .3} ${ty - a} ${x} ${ty - a * 1.3}z" fill="${claro}"/>` }
 return s + '</g></g>';
}
const nube = (x, y, k, d) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="nube" style="animation-delay:-${d}s"><path d="M10 40a20 20 0 0 1 6-39 30 30 0 0 1 56-4 24 24 0 0 1 34 14 15 15 0 0 1 0 29z" fill="#fff" stroke="#c8eba0" stroke-width="4"/></g></g>`;
const mariposa = (x, y, c, d) => `<g transform="translate(${x} ${y})"><g class="mari" style="animation-delay:-${d}s"><g><path d="M0 0C-16-20-26-6-16 2-26 12-10 18 0 2 10 18 26 12 16 2 26-6 16-20 0 0z" fill="${c}" stroke="#111" stroke-width="1.5"/></g><path d="M0-6V9" stroke="#111" stroke-width="3" stroke-linecap="round"/></g></g>`;
$('paisaje').innerHTML = `<defs><linearGradient id="g-c" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fffbe0"/><stop offset="1" stop-color="#fff3a8"/></linearGradient><linearGradient id="g-s" x2="0" y2="1"><stop offset="0" stop-color="#a5dc66"/><stop offset="1" stop-color="#7cc544"/></linearGradient></defs>
<path fill="url(#g-c)" d="M0 0h1200v540H0z"/><g class="rayos">${Array.from({length: 14}, (_, i) => `<path d="M1033 26l7-24 7 24z" fill="#ffdc2e" transform="rotate(${i * 360 / 14} 1040 96)"/>`).join('')}</g><circle cx="1040" cy="96" r="58" fill="#ffdc2e"/><path d="M1040 38a58 58 0 0 1 0 116 70 70 0 0 0 0-116z" fill="#ffc928"/>
${nube(610, 70, 1, 3)}${nube(850, 170, .7, 9)}
<g class="vuela"><path d="M0 150q12-14 22 0 10-14 22 0M50 172q9-10 16 0 8-10 16 0" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/></g>
<path fill="#e3f4c4" d="M0 412L110 350 200 392 320 312 430 380 560 290 680 372 800 280 920 362 1040 300 1200 372V540H0z"/><path fill="#fff" d="M560 290l-30 23 18-3 12 10 16-11 15 4zM800 280l-32 25 20-4 13 11 16-11 16 3zM320 312l-24 18 14-2 10 8 13-9 12 3z"/>
<path fill="#c8eba0" d="M0 440C120 396 220 424 330 400S560 408 680 382 900 408 1010 388s140 10 190 0V540H0z"/>
<path fill="url(#g-s)" d="M0 480c140-34 260-8 400-20s260-14 400 0 280-16 400-6V540H0z"/>${Array.from({length: 22}, (_, i) => { const x = 20 + i * 54, y = 500 + i * 37 % 28; return `<g fill="${i % 3 ? '#ffdc2e' : '#fff'}"><circle cx="${x - 5}" cy="${y}" r="4"/><circle cx="${x + 5}" cy="${y}" r="4"/><circle cx="${x}" cy="${y - 5}" r="4"/><circle cx="${x}" cy="${y + 5}" r="4"/></g><circle cx="${x}" cy="${y}" r="3" fill="#f59f00"/>` }).join('')}${[0, 1, 2, 3, 4, 5, 6].map(araucaria).join('')}${mariposa(180, 400, '#ffdc2e', 0)}${mariposa(660, 430, '#fff0a3', 5)}`;
$('versiones').innerHTML = VERSIONES.map(v => `<b>Versión ${v[0]}, ${v[1]}:</b> ${v[2]}.`).join('<br>');

/* ---------- Partida ---------- */
window.claude?.hot?.snapshot?.(() => ({borrador, et, periodo}));
const partir = d => { if (d?.borrador) borrador = d.borrador; if (d?.et) { et = d.et; tocoEtapa = true } if (d?.periodo) periodo = d.periodo; pend(); atomo(); frac(); pie(); ruteo(); conectar() };
window.claude?.hot?.ready ? claude.hot.ready(partir) : partir(window.claude?.hot?.data);
}
