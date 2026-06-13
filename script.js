// Scroll top
window.addEventListener('scroll', () => {
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});

// Lang toggle (demo)
let esES = true;
function toggleLang() {
  esES = !esES;
  document.getElementById('langBtn').textContent = esES ? 'EN' : 'ES';
  document.querySelector('.hero-tag').textContent = esES
    ? '// Colombia 5.0 — Tecnologías Emergentes'
    : '// Colombia 5.0 — Emerging Technologies';
}

// LIGHTBOX
const lbSrcs = ['foto1.jpeg','foto2.jpeg','foto3.jpeg','foto4.jpeg','foto5.jpeg','foto6.jpeg','foto7.jpeg'];
let lbIdx = 0;
function openLb(i) {
  lbIdx = i;
  document.getElementById('lbImg').src = lbSrcs[i];
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLb() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function closeLbOutside(e) { if (e.target === document.getElementById('lightbox')) closeLb(); }
function lbStep(d) {
  lbIdx = (lbIdx + d + lbSrcs.length) % lbSrcs.length;
  document.getElementById('lbImg').src = lbSrcs[lbIdx];
}
document.addEventListener('keydown', e => {
  if (document.getElementById('lightbox').classList.contains('open')) {
    if (e.key === 'ArrowRight') lbStep(1);
    if (e.key === 'ArrowLeft') lbStep(-1);
    if (e.key === 'Escape') closeLb();
  }
});

// GLOSARIO
const terms = [
  { term:'Phishing', cat:'ataque', def:'Técnica de ingeniería social donde el atacante se hace pasar por una entidad legítima para robar credenciales o datos sensibles mediante correos o mensajes falsos.' },
  { term:'Ransomware', cat:'ataque', def:'Tipo de malware que cifra los archivos de la víctima y exige un pago (ransom) para restaurar el acceso. Ejemplos conocidos: WannaCry, LockBit, Conti.' },
  { term:'Ingeniería Social', cat:'ataque', def:'Manipulación psicológica de personas para obtener información confidencial o lograr accesos. No explota código, sino comportamiento humano.' },
  { term:'Deepfake', cat:'social', def:'Contenido audiovisual creado o manipulado con IA para hacer que una persona diga o haga algo que nunca ocurrió. Herramienta creciente de desinformación.' },
  { term:'DDoS', cat:'ataque', def:'Distributed Denial of Service. Ataque que satura un servidor con tráfico masivo desde miles de equipos comprometidos (botnet), dejando el servicio inaccesible.' },
  { term:'Hacker Ético', cat:'defensa', def:'Profesional de ciberseguridad autorizado para simular ataques sobre sistemas con el objetivo de encontrar vulnerabilidades antes que actores maliciosos.' },
  { term:'CVE', cat:'defensa', def:'Common Vulnerabilities and Exposures. Sistema de identificación estandarizado para vulnerabilidades de seguridad conocidas. Cada CVE tiene un puntaje CVSS de gravedad (0–10).' },
  { term:'Red Team', cat:'defensa', def:'Equipo de profesionales que simula ser un atacante real para evaluar las defensas de una organización desde adentro, encontrando brechas que los controles normales no detectan.' },
  { term:'Pentest', cat:'defensa', def:'Prueba de penetración. Evaluación de seguridad donde se intenta activamente explotar vulnerabilidades en un sistema, red o aplicación, con autorización del propietario.' },
  { term:'MFA', cat:'defensa', def:'Multi-Factor Authentication. Método de autenticación que requiere dos o más factores independientes para acceder a una cuenta.' },
  { term:'Fake News', cat:'social', def:'Información deliberadamente falsa presentada como noticia legítima. Se distingue de la desinformación no intencional porque existe intención de engañar.' },
  { term:'Spyware', cat:'ataque', def:'Software que se instala sin conocimiento del usuario y recopila información: contraseñas, historial de navegación, mensajes privados.' },
  { term:'Ley 1273', cat:'legal', def:'Ley colombiana de 2009 que tipifica los delitos informáticos. Penaliza el acceso abusivo a sistemas, interceptación ilegal y daño de datos. Penas de hasta 8 años.' },
  { term:'CSIRT', cat:'legal', def:'Computer Security Incident Response Team. En Colombia, el CSIRT gubernamental coordina la respuesta a incidentes que afectan infraestructura crítica del Estado.' },
  { term:'Zero-Day', cat:'ataque', def:'Vulnerabilidad desconocida por el fabricante del software, para la cual no existe parche disponible. Altamente valiosa en mercados de ciberarmas.' },
  { term:'Fact-checking', cat:'social', def:'Práctica periodística de verificar la veracidad de afirmaciones públicas. En Colombia, organizaciones como ColombiaCheck hacen este trabajo.' },
  { term:'Firewall', cat:'defensa', def:'Sistema de seguridad que monitorea y controla el tráfico de red entrante y saliente según reglas predefinidas. Primera capa de defensa perimetral.' },
  { term:'Botnet', cat:'ataque', def:'Red de computadores infectados y controlados remotamente por un atacante. Se usan para spam masivo, ataques DDoS y minería de criptomonedas.' },
];

let activeFilter = 'todos';
function renderGlosario(list) {
  document.getElementById('glosarioGrid').innerHTML = list.map(t => `
    <div class="glosario-card" data-cat="${t.cat}">
      <div class="glosario-term">${t.term}<span class="glosario-cat">${t.cat}</span></div>
      <p class="glosario-def">${t.def}</p>
    </div>`).join('');
}
renderGlosario(terms);

function filterGlosario() {
  const q = document.getElementById('glSearch').value.toLowerCase();
  document.querySelectorAll('.glosario-card').forEach(c => {
    const match = (c.querySelector('.glosario-term').textContent.toLowerCase().includes(q) ||
                   c.querySelector('.glosario-def').textContent.toLowerCase().includes(q)) &&
                  (activeFilter === 'todos' || c.dataset.cat === activeFilter);
    c.classList.toggle('hidden', !match);
  });
}
function setFilter(cat, btn) {
  activeFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  filterGlosario();
}

// DILEMAS
const dilemmas = [
  { title:'El exploit sin autorización', scenario:'Eres pentester freelance. Navegando el sitio de una empresa local, descubres accidentalmente una vulnerabilidad grave que expone datos de miles de usuarios. No tienes contrato con ellos. ¿Qué haces?',
    options:[{l:'OPCIÓN A',t:'Explotar la vulnerabilidad para demostrar el impacto real y convencerlos de contratarte.'},{l:'OPCIÓN B',t:'Contactar a la empresa por correo formal, describir la vulnerabilidad y dar 30 días para responder.'},{l:'OPCIÓN C',t:'Publicarlo en redes sociales para presionar a la empresa a corregirlo rápido.'},{l:'OPCIÓN D',t:'Ignorarlo, no es tu problema y podrías meterte en problemas legales.'}],
    result:'La opción B es la práctica de Responsible Disclosure: notificar al afectado primero, sin explotar ni divulgar públicamente. La opción A es un delito bajo la Ley 1273 aunque tus intenciones sean buenas. La C puede dañar usuarios. La D, aunque legal, es éticamente cuestionable cuando hay datos de personas en riesgo.' },
  { title:'La noticia no verificada', scenario:'Eres periodista de redes sociales. Recibes un video viral que muestra a un político colombiano admitiendo corrupción. La fuente es anónima y ya tiene 50.000 compartidos. Tu editor quiere publicarlo ahora. ¿Qué haces?',
    options:[{l:'OPCIÓN A',t:'Publicarlo de inmediato, otros medios ya lo hacen y no quieres quedarte atrás.'},{l:'OPCIÓN B',t:'Verificar el video con herramientas de detección de deepfakes y buscar dos fuentes independientes antes de publicar.'},{l:'OPCIÓN C',t:'Publicarlo con disclaimer: "No verificado, se comparte para análisis".'},{l:'OPCIÓN D',t:'Reportarlo internamente y esperar 24 horas para verificación antes de decidir.'}],
    result:'La opción B es el estándar periodístico responsable. La velocidad no puede superar la veracidad. La C crea una falsa sensación de responsabilidad pero amplifica igual el daño. La A rompe el principio básico del periodismo. Recuerda: en la era deepfake, ver no es creer.' },
  { title:'Los datos del empleado', scenario:'Eres el CISO de una empresa. Descubres que un empleado está filtrando datos confidenciales a la competencia. Tienes acceso a su computador y podrías monitorear sus comunicaciones privadas para obtener más pruebas. ¿Qué haces?',
    options:[{l:'OPCIÓN A',t:'Monitorear todo, personal y corporativo, para construir el caso más sólido posible.'},{l:'OPCIÓN B',t:'Monitorear solo los sistemas corporativos del empleado, que están bajo políticas de uso firmadas.'},{l:'OPCIÓN C',t:'Contactar al área legal y de RR.HH. antes de cualquier acción y actuar según el protocolo.'},{l:'OPCIÓN D',t:'Bloquear sus accesos inmediatamente sin investigar más.'}],
    result:'La opción C es la correcta: antes de actuar, involucrar legal y RR.HH. La B es aceptable si hay políticas de monitoreo firmadas. La A viola la Ley 1581 y puede invalidar el caso judicial. La D destruye evidencia sin sustento. El monitoreo de comunicaciones personales es ilegal sin orden judicial.' },
  { title:'La vulnerabilidad del hospital', scenario:'Eres investigador de ciberseguridad y encuentras una vulnerabilidad crítica en el sistema de un hospital público que podría usarse para modificar historias clínicas. El hospital no tiene presupuesto para seguridad. ¿Qué haces?',
    options:[{l:'OPCIÓN A',t:'Reportarlo directamente al hospital con plazo estándar de 90 días antes de divulgación pública.'},{l:'OPCIÓN B',t:'Publicarlo en medios para generar presión pública y forzar corrección urgente.'},{l:'OPCIÓN C',t:'Reportarlo al CSIRT Colombia y al Ministerio de Salud simultáneamente, dada la naturaleza crítica.'},{l:'OPCIÓN D',t:'Explotarla para demostrar el daño potencial y tener más peso al reportarla.'}],
    result:'La opción C es la más adecuada para infraestructura crítica de salud: escalar a entidades regulatorias con poder de acción. La A es válida pero lenta para este nivel de riesgo. La B puede alertar a actores maliciosos antes de la corrección. La D es un delito sin importar la intención.' }
];

function showDilemma(i, btn) {
  document.querySelectorAll('.dilemma-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const d = dilemmas[i];
  document.getElementById('dilemmaContainer').innerHTML = `
    <div class="dilemma-content visible">
      <div class="dilemma-scenario">
        <p><strong style="color:var(--white)">${d.title}</strong></p>
        <p style="margin-top:8px">${d.scenario}</p>
      </div>
      <div class="dilemma-options">
        ${d.options.map(o => `<div class="dilemma-opt" onclick="showResult(this,${i})"><span class="opt-label">${o.l}</span><p>${o.t}</p></div>`).join('')}
      </div>
      <div class="dilemma-result" id="dr${i}">${d.result}</div>
    </div>`;
}
function showResult(el, i) {
  document.querySelectorAll('.dilemma-opt').forEach(o => o.style.opacity='0.5');
  el.style.opacity='1'; el.style.borderColor='var(--green)';
  const r = document.getElementById('dr'+i);
  if(r) r.classList.add('visible');
}
showDilemma(0, document.querySelector('.dilemma-btn'));

// Active nav
const secs = ['inicio','conferencias','galeria','glosario','etica','autor'];
window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(id => { const el = document.getElementById(id); if(el && window.scrollY >= el.offsetTop - 80) cur = id; });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.remove('active-link');
    if(a.getAttribute('href') === '#'+cur) a.classList.add('active-link');
  });
});
