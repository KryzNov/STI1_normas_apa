/* Normas APA · 3 · Formato de página */
document.addEventListener('DOMContentLoaded', () => {
  const ANCHO = 816, ALTO = 1056; // hoja carta a 96 ppp (21.59 × 27.94 cm)
  const fuente = (id) => FUENTES.find((f) => f.id === id);
  const ORDEN_REFS_OK = DOC.referencias.slice().sort((a, b) => refTexto(fuente(a)).localeCompare(refTexto(fuente(b)), 'es'));

  let s, pagina = 'cuerpo';
  function reiniciar() {
    s = JSON.parse(JSON.stringify(INICIAL));
    s.ordenRefs = DOC.referencias.slice();
  }
  reiniciar();

  const cm = (n) => n + ' cm';
  const num = (n) => n.toFixed(1);

  // -------------------------------------------------------------------------
  // Controles
  // -------------------------------------------------------------------------
  const SEGS = {
    tam: OPCIONES.tam.map((v) => [v, String(v)]),
    inter: OPCIONES.inter.map((v) => [v, num(v)]),
    alinea: OPCIONES.alinea,
    sangria: OPCIONES.sangria.map((v) => [v, v === 0 ? 'Ninguna' : cm(v)]),
    margen: OPCIONES.margen.map((v) => [v, cm(v)]),
    num: OPCIONES.num,
    enc1: OPCIONES.enc,
    enc2: OPCIONES.enc,
    refs: OPCIONES.refs,
  };
  $('fmt-letra').innerHTML = OPCIONES.letra.map((l) => `<option value="${esc(l.v)}" style="font-family:${esc(l.css)}">${esc(l.v)}</option>`).join('');
  Object.entries(SEGS).forEach(([k, ops]) => {
    const g = $('fmt-' + k);
    g.innerHTML = ops.map(([v, t]) => `<button type="button" data-v="${v}">${esc(t)}</button>`).join('');
    g.addEventListener('click', (ev) => {
      const b = ev.target.closest('button');
      if (!b) return;
      const v = b.dataset.v;
      s[k] = isNaN(+v) ? v : +v;
      cambio(g);
    });
  });
  $('fmt-letra').addEventListener('change', (ev) => { s.letra = ev.target.value; cambio(ev.target); });
  $('fmt-negrita').addEventListener('change', (ev) => { s.negrita = ev.target.checked; cambio(ev.target); });

  function cambio(origen) {
    const g = origen.closest('.ctl-grupo');
    if (g && g.dataset.p !== 'cuerpo') pagina = g.dataset.p;
    $('fmt-resultado').hidden = true;
    pintarControles();
    pintarHoja();
  }

  function listaOrden(ol, items, clave) {
    ol.innerHTML = items.map((it, i) => `<li>
      <span class="orden-txt">${esc(it.t)}</span>
      <span class="orden-btns">
        <button type="button" class="mini-btn" data-i="${i}" data-d="-1" aria-label="Subir: ${esc(it.t)}" ${i === 0 ? 'disabled' : ''}>▲</button>
        <button type="button" class="mini-btn" data-i="${i}" data-d="1" aria-label="Bajar: ${esc(it.t)}" ${i === items.length - 1 ? 'disabled' : ''}>▼</button>
      </span></li>`).join('');
    ol.onclick = (ev) => {
      const b = ev.target.closest('button');
      if (!b) return;
      const i = +b.dataset.i, j = i + +b.dataset.d;
      const a = s[clave];
      [a[i], a[j]] = [a[j], a[i]];
      cambio(ol);
      const otro = ol.querySelector(`button[data-i="${j}"][data-d="${b.dataset.d}"]`) || ol.querySelector(`button[data-i="${j}"]`);
      otro && otro.focus();
    };
  }

  function pintarControles() {
    Object.keys(SEGS).forEach((k) => {
      $('fmt-' + k).querySelectorAll('button').forEach((b) => {
        const on = String(s[k]) === b.dataset.v;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
    });
    $('fmt-letra').value = s.letra;
    $('fmt-negrita').checked = s.negrita;
    listaOrden($('fmt-portada'), s.ordenPortada.map((id) => {
      const e = DOC.portada.find((x) => x.id === id);
      return { t: `${e.n}: ${e.t.length > 34 ? e.t.slice(0, 32) + '…' : e.t}` };
    }), 'ordenPortada');
    listaOrden($('fmt-orden-refs'), s.ordenRefs.map((id) => {
      const t = refTexto(fuente(id));
      return { t: t.length > 40 ? t.slice(0, 38) + '…' : t };
    }), 'ordenRefs');
    $('fmt-paginas').querySelectorAll('button').forEach((b) => {
      const on = b.dataset.p === pagina;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  // -------------------------------------------------------------------------
  // Hoja
  // -------------------------------------------------------------------------
  function encabezado(t, estilo, nivel) {
    return `<p class="enc enc-${estilo}" data-nivel="${nivel}">${esc(t)}</p>`;
  }

  function pintarHoja() {
    const hoja = $('fmt-hoja');
    const letra = OPCIONES.letra.find((l) => l.v === s.letra);
    hoja.style.fontFamily = letra.css;
    hoja.style.fontSize = s.tam + 'pt';
    hoja.style.lineHeight = String(s.inter === 1 ? 1.15 : s.inter === 1.5 ? 1.725 : 2.3);
    hoja.style.padding = s.margen + 'cm';
    hoja.style.setProperty('--sangria', s.sangria + 'cm');
    hoja.style.setProperty('--alinea', s.alinea);

    const nPag = { portada: 1, cuerpo: 2, refs: 6 }[pagina];
    const numero = s.num === 'no' ? '' : `<span class="num-pag num-${s.num}" style="${s.num === 'ar' ? `right:${s.margen}cm` : ''}">${nPag}</span>`;
    let h = '';
    if (pagina === 'portada') {
      h = '<div class="portada-hoja"><p class="vacia"> </p><p class="vacia"> </p><p class="vacia"> </p>';
      s.ordenPortada.forEach((id) => {
        const e = DOC.portada.find((x) => x.id === id);
        if (id === 'titulo') h += `<p class="${s.negrita ? 'neg' : ''}">${esc(e.t)}</p><p class="vacia"> </p>`;
        else h += `<p>${esc(e.t)}</p>`;
      });
      h += '</div>';
    } else if (pagina === 'cuerpo') {
      h = DOC.cuerpo.map((b) => (b.h === undefined ? `<p class="parr">${esc(b.t)}</p>`
        : encabezado(b.t, b.h === 2 ? s.enc2 : s.enc1, b.h))).join('');
    } else {
      const cls = { no: '', pl: 'ref-pl', fr: 'ref-fr' }[s.refs];
      h = encabezado('Referencias', s.enc1, 1)
        + s.ordenRefs.map((id) => `<p class="ref ${cls}">${refHTML(fuente(id))}</p>`).join('');
    }
    hoja.innerHTML = numero + `<div class="hoja-txt">${h}</div><p class="sigue" hidden>El texto continúa en la siguiente hoja ↓</p>`;
    const txt = hoja.querySelector('.hoja-txt');
    hoja.querySelector('.sigue').hidden = txt.scrollHeight <= txt.clientHeight + 2;
  }

  function escalar() {
    const marco = $('fmt-marco');
    const w = marco.clientWidth;
    if (!w) return;
    const k = w / ANCHO;
    $('fmt-hoja').style.transform = `scale(${k})`;
    marco.style.height = ALTO * k + 'px';
  }
  new ResizeObserver(escalar).observe($('fmt-marco'));

  $('fmt-paginas').addEventListener('click', (ev) => {
    const b = ev.target.closest('button');
    if (!b) return;
    pagina = b.dataset.p;
    pintarControles();
    pintarHoja();
  });

  // -------------------------------------------------------------------------
  // Comprobar
  // -------------------------------------------------------------------------
  function criterios() {
    const okLetra = LETRA_OK[s.letra] === s.tam;
    const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
    return [
      { p: 'cuerpo', ok: okLetra, t: 'Tipo y tamaño de letra',
        bad: LETRA_OK[s.letra] ? `${s.letra} se usa en ${LETRA_OK[s.letra]} puntos.` : `${s.letra} no es una letra aceptada por APA. Usa Times New Roman 12, o bien Arial, Calibri o Georgia 11.`,
        bien: `${s.letra} ${s.tam} es una de las opciones de APA.` },
      { p: 'cuerpo', ok: s.inter === 2, t: 'Interlineado', bad: 'Todo el trabajo va a doble espacio (2.0), incluso la portada y las referencias.', bien: 'Doble espacio en todo el trabajo.' },
      { p: 'cuerpo', ok: s.margen === 2.54, t: 'Márgenes', bad: 'Los márgenes son de 2.54 cm (una pulgada) en los cuatro lados.', bien: '2.54 cm en los cuatro lados.' },
      { p: 'cuerpo', ok: s.alinea === 'left', t: 'Alineación', bad: 'El texto va alineado a la izquierda, sin justificar: el borde derecho queda irregular.', bien: 'Alineado a la izquierda, sin justificar.' },
      { p: 'cuerpo', ok: s.sangria === 1.27, t: 'Sangría de párrafo', bad: 'La primera línea de cada párrafo lleva sangría de 1.27 cm.', bien: '1.27 cm en la primera línea de cada párrafo.' },
      { p: 'cuerpo', ok: s.num === 'ar', t: 'Número de página', bad: 'El número de página va arriba a la derecha en todas las páginas, empezando por la portada.', bien: 'Arriba a la derecha, desde la portada.' },
      { p: 'cuerpo', ok: s.enc1 === 'cn', t: 'Encabezado de nivel 1', bad: 'El nivel 1 va centrado y en negrita (igual que el título del trabajo y la palabra «Referencias»).', bien: 'Centrado y en negrita.' },
      { p: 'cuerpo', ok: s.enc2 === 'in', t: 'Encabezado de nivel 2', bad: 'El nivel 2 va alineado a la izquierda y en negrita.', bien: 'A la izquierda y en negrita.' },
      { p: 'portada', ok: s.negrita, t: 'Título de la portada', bad: 'El título de la portada va en negrita.', bien: 'En negrita.' },
      { p: 'portada', ok: igual(s.ordenPortada, CORRECTO.ordenPortada), t: 'Orden de la portada', bad: 'El orden es: título, autor, institución, curso, profesor y fecha.', bien: 'Título, autor, institución, curso, profesor y fecha.' },
      { p: 'refs', ok: s.refs === 'fr', t: 'Sangría de las referencias', bad: 'Cada referencia lleva sangría francesa: la primera línea pegada al margen y las siguientes con 1.27 cm.', bien: 'Sangría francesa.' },
      { p: 'refs', ok: igual(s.ordenRefs, ORDEN_REFS_OK), t: 'Orden de las referencias', bad: 'Las referencias van en orden alfabético por el apellido (o nombre) del primer autor.', bien: 'En orden alfabético.' },
    ];
  }

  $('fmt-comprobar').addEventListener('click', () => {
    const c = criterios();
    const n = c.filter((x) => x.ok).length;
    $('fmt-resultado').hidden = false;
    $('fmt-veredicto').textContent = n === c.length ? `¡Perfecto! El trabajo cumple con los ${c.length} puntos de formato APA.` : `Cumple ${n} de ${c.length} puntos. Revisa los marcados con ✕.`;
    $('fmt-veredicto').className = 'veredicto ' + (n === c.length ? 'ok' : 'bad');
    $('fmt-revision').innerHTML = c.map((x, i) => `<li class="${x.ok ? 'ok' : 'bad'}"><button type="button" class="rev-btn" data-i="${i}">
      <span class="rev-ico" aria-hidden="true">${x.ok ? '✓' : '✕'}</span><span><b>${x.t}.</b> ${esc(x.ok ? x.bien : x.bad)}</span></button></li>`).join('');
    $('fmt-revision').onclick = (ev) => {
      const b = ev.target.closest('.rev-btn');
      if (!b) return;
      pagina = c[+b.dataset.i].p;
      pintarControles();
      pintarHoja();
      $('fmt-marco').scrollIntoView({ behavior: REDUCIR ? 'auto' : 'smooth', block: 'nearest' });
    };
    $('fmt-resultado').focus({ preventScroll: true });
    $('fmt-resultado').scrollIntoView({ behavior: REDUCIR ? 'auto' : 'smooth', block: 'nearest' });
  });
  $('fmt-solucion').addEventListener('click', () => {
    Object.assign(s, JSON.parse(JSON.stringify(CORRECTO)));
    s.ordenRefs = ORDEN_REFS_OK.slice();
    $('fmt-resultado').hidden = true;
    pintarControles();
    pintarHoja();
    aviso('Así queda el trabajo con formato APA. Revisa las tres páginas.');
  });
  $('fmt-reiniciar').addEventListener('click', () => {
    reiniciar();
    pagina = 'cuerpo';
    $('fmt-resultado').hidden = true;
    pintarControles();
    pintarHoja();
  });

  pintarControles();
  pintarHoja();
  APP.alMostrar['#formato'] = () => { escalar(); pintarHoja(); };
});
