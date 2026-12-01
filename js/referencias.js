/* Normas APA · 1 · Arma la referencia */

// Referencia correcta en HTML (también la usa la pestaña de formato)
function refHTML(f, colores = false) {
  let h = '';
  f.piezas.filter((p) => p.ok).forEach((p, i) => {
    if (i > 0 && !p.j) h += ' ';
    let t = esc(p.t);
    if (p.c) t = `<i>${t}</i>`;
    h += colores ? `<span class="parte p-${p.p}">${t}</span>` : t;
  });
  return h;
}
function refTexto(f) {
  return f.piezas.filter((p) => p.ok).map((p, i) => (i > 0 && !p.j ? ' ' : '') + p.t).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const estado = {};
  FUENTES.forEach((f) => {
    estado[f.id] = { linea: [], banco: revolver(f.piezas.map((_, k) => k)), hecho: false, visto: false };
  });
  let actual = FUENTES[0];
  let sel = -1; // índice en la línea de la pieza seleccionada

  const linea = $('ref-linea'), banco = $('ref-banco');
  const caret = document.createElement('span');
  caret.className = 'caret';
  caret.hidden = true;
  linea.appendChild(caret);

  // -------------------------------------------------------------------------
  // Vista de la fuente
  // -------------------------------------------------------------------------
  const lineas = (n, cls = '') => Array.from({ length: n }, (_, i) => `<span class="gris ${cls}" style="width:${i === n - 1 ? 55 + (i * 13) % 30 : 88 + (i * 7) % 12}%"></span>`).join('');

  function portadaHTML(p) {
    return `<div class="portada" style="--c1:${p.color};--c2:${p.color2}">
      <p class="pt-autor">${esc(p.autor)}</p>
      <p class="pt-titulo">${esc(p.titulo)}</p>
      ${p.extra ? `<p class="pt-extra">${esc(p.extra)}</p>` : ''}
      <p class="pt-edit"><span class="logo-ed" aria-hidden="true"></span>${esc(p.editorial)}</p>
    </div>`;
  }
  function legalHTML(l) {
    return `<div class="legal"><p class="fv-label">Página legal (reverso de la portada)</p>${l.map((x) => `<p>${esc(x)}</p>`).join('')}</div>`;
  }
  function navegador(url, cuerpo) {
    return `<div class="fv-nav">
      <div class="nav-barra"><span class="nav-pts" aria-hidden="true"><i></i><i></i><i></i></span><span class="nav-url"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 7V5a3 3 0 016 0v2M4 7h8v6H4z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>${esc(url)}</span></div>
      <div class="nav-cuerpo">${cuerpo}</div>
    </div>`;
  }

  const VISTA = {
    libro: (v) => `<div class="fv-libro">${portadaHTML(v.portada)}${legalHTML(v.legal)}</div>`,
    capitulo: (v) => `<div class="fv-libro">${portadaHTML(v.portada)}
      <div class="legal indice"><p class="fv-label">Índice</p>
        ${v.indice.map((c, i) => `<div class="ind-fila${i === v.leido ? ' leido' : ''}"><span class="ind-t">${esc(c[0])}<small>${esc(c[1])}</small></span><span class="ind-p">${c[2]}</span></div>`).join('')}
        <p class="leido-nota">▲ Leíste este capítulo</p>
        ${v.legal.map((x) => `<p class="mini-txt">${esc(x)}</p>`).join('')}
      </div></div>`,
    articulo: (v) => `<div class="fv-articulo">
      <div class="art-cab"><span class="art-rev">${esc(v.revista)}</span><span class="art-datos">${esc(v.datos)}</span></div>
      <p class="art-doi">DOI: ${esc(v.doi)}</p>
      <h3 class="art-titulo">${esc(v.tituloArt)}</h3>
      <p class="art-autores">${esc(v.autores)}</p>
      ${v.afil.map((a) => `<p class="art-afil">${esc(a)}</p>`).join('')}
      <p class="art-res"><b>Resumen</b></p>
      <div class="gris-bloque">${lineas(5)}</div>
      <p class="art-recibido">${esc(v.recibido)}</p>
      <span class="art-pag">45</span>
    </div>`,
    web: (v) => navegador(v.url, `
      <div class="web-cab"><span class="web-logo" aria-hidden="true">${esc(v.siglas || v.sitio.charAt(0))}</span><span class="web-sitio">${esc(v.sitio)}</span><span class="web-menu" aria-hidden="true"><i></i><i></i><i></i></span></div>
      <p class="web-miga">Inicio › ${esc(v.seccion)}</p>
      <h3 class="web-titulo">${esc(v.tituloPag)}</h3>
      ${v.firma ? `<p class="web-firma">${esc(v.firma)}</p>` : ''}
      <div class="gris-bloque">${lineas(6)}</div>
      ${v.pie ? `<p class="web-pie">${esc(v.pie)}</p>` : ''}
    `) + `<p class="nota-consulta">${esc(v.consulta)}</p>`,
    video: (v) => navegador(v.url, `
      <div class="vid-player"><span class="vid-play" aria-hidden="true"></span><span class="vid-dur">${esc(v.duracion)}</span></div>
      <h3 class="vid-titulo">${esc(v.tituloVid)}</h3>
      <div class="vid-canal"><span class="vid-avatar" aria-hidden="true">CC</span><span><b>${esc(v.canal)}</b><small>${esc(v.subs)}</small></span></div>
      <p class="vid-meta">${esc(v.vistas)} · ${esc(v.fecha)}</p>
    `),
  };

  // -------------------------------------------------------------------------
  // Selector de fuentes
  // -------------------------------------------------------------------------
  function pintarSelector() {
    $('ref-fuentes').innerHTML = FUENTES.map((f, i) => {
      const e = estado[f.id];
      const cls = e.hecho ? ' hecho' : e.visto ? ' visto' : '';
      return `<button type="button" class="fuente-btn${cls}" data-id="${f.id}" aria-pressed="${f === actual}">
        <span class="fb-num">${e.hecho ? '✓' : i + 1}</span><span class="fb-txt">${esc(f.etiqueta)}</span></button>`;
    }).join('');
    const n = FUENTES.filter((f) => estado[f.id].hecho).length;
    $('ref-progreso').textContent = `· ${n} de ${FUENTES.length} resueltas`;
  }
  $('ref-fuentes').addEventListener('click', (ev) => {
    const b = ev.target.closest('.fuente-btn');
    if (b) elegir(FUENTES.find((f) => f.id === b.dataset.id));
  });

  function elegir(f) {
    actual = f;
    sel = -1;
    $('ref-tipo').textContent = f.titulo;
    $('ref-vista').innerHTML = VISTA[f.tipo](f.v);
    $('ref-modelo').innerHTML = f.modelo;
    ocultarResultado();
    pintarSelector();
    pintar();
    const e = estado[f.id];
    if (e.hecho || e.visto) mostrarCorrecta(e.hecho);
  }

  // -------------------------------------------------------------------------
  // Línea y banco
  // -------------------------------------------------------------------------
  function piezaHTML(k, cur, enHoja, i) {
    const p = actual.piezas[k];
    return `<button type="button" class="pieza${enHoja ? ' en-hoja' : ''}${cur ? ' cur' : ''}${enHoja && i === sel ? ' sel' : ''}${enHoja && p.j ? ' junto' : ''}"
      data-k="${k}"${enHoja ? ` data-i="${i}" role="listitem" aria-pressed="${i === sel}"` : ''}>${esc(p.t)}</button>`;
  }
  function pintar() {
    const e = estado[actual.id];
    linea.querySelectorAll('.pieza').forEach((n) => n.remove());
    linea.insertAdjacentHTML('beforeend', e.linea.map((x, i) => piezaHTML(x.k, x.cur, true, i)).join(''));
    $('ref-vacia').hidden = e.linea.length > 0;
    const enLinea = new Set(e.linea.map((x) => x.k));
    banco.innerHTML = e.banco.filter((k) => !enLinea.has(k)).map((k) => piezaHTML(k, false, false)).join('')
      || '<p class="note">Ya usaste todas las piezas.</p>';
    linea.querySelectorAll('.pieza').forEach(conectar);
    banco.querySelectorAll('.pieza').forEach(conectar);
    pintarTools();
  }
  function pintarTools() {
    const e = estado[actual.id];
    const hay = sel >= 0 && sel < e.linea.length;
    $('ref-cursiva').disabled = !hay;
    $('ref-quitar').disabled = !hay;
    $('ref-izq').disabled = !hay || sel === 0;
    $('ref-der').disabled = !hay || sel === e.linea.length - 1;
    $('ref-cursiva').setAttribute('aria-pressed', String(hay && e.linea[sel].cur));
    $('ref-tools').classList.toggle('activa', hay);
    $('ref-hint').textContent = hay ? `Pieza: «${actual.piezas[e.linea[sel].k].t}»` : 'Toca una pieza de la hoja para editarla.';
  }

  function indiceEn(x, y, excluir) {
    const chips = [...linea.querySelectorAll('.pieza')].filter((c) => c !== excluir);
    for (let i = 0; i < chips.length; i++) {
      const r = chips[i].getBoundingClientRect();
      if (y < r.top) return { i, chips };
      if (y <= r.bottom && x < r.left + r.width / 2) return { i, chips };
    }
    return { i: chips.length, chips };
  }
  function ponerCaret(x, y, excluir) {
    const { i, chips } = indiceEn(x, y, excluir);
    const base = linea.getBoundingClientRect();
    let cx, cy, ch;
    if (chips.length === 0) { cx = 14; cy = 12; ch = 30; }
    else if (i < chips.length) { const r = chips[i].getBoundingClientRect(); cx = r.left - base.left - 4; cy = r.top - base.top; ch = r.height; }
    else { const r = chips[chips.length - 1].getBoundingClientRect(); cx = r.right - base.left + 3; cy = r.top - base.top; ch = r.height; }
    caret.style.transform = `translate(${cx}px, ${cy}px)`;
    caret.style.height = ch + 'px';
    caret.hidden = false;
  }

  function cambio() { ocultarResultado(); pintar(); }

  function conectar(el) {
    const enHoja = el.classList.contains('en-hoja');
    const k = +el.dataset.k;
    arrastrable(el, {
      onTap() {
        const e = estado[actual.id];
        if (enHoja) { const i = +el.dataset.i; sel = sel === i ? -1 : i; pintar(); }
        else { e.linea.push({ k, cur: false }); sel = -1; cambio(); }
      },
      onMove(x, y) {
        linea.classList.toggle('sobre', dentro(linea, x, y));
        if (dentro(linea, x, y)) ponerCaret(x, y, el); else caret.hidden = true;
      },
      onDrop(x, y) {
        caret.hidden = true;
        linea.classList.remove('sobre');
        const e = estado[actual.id];
        if (dentro(linea, x, y)) {
          const { i } = indiceEn(x, y, el);
          let item = { k, cur: false };
          if (enHoja) { const de = +el.dataset.i; item = e.linea.splice(de, 1)[0]; }
          e.linea.splice(i, 0, item);
          sel = enHoja ? i : -1;
        } else if (enHoja) {
          e.linea.splice(+el.dataset.i, 1);
          sel = -1;
        } else return;
        cambio();
      },
      onCancel() { caret.hidden = true; linea.classList.remove('sobre'); },
    });
  }

  $('ref-cursiva').addEventListener('click', () => {
    const e = estado[actual.id];
    if (sel < 0) return;
    e.linea[sel].cur = !e.linea[sel].cur;
    cambio();
  });
  function mover(d) {
    const e = estado[actual.id];
    const j = sel + d;
    if (sel < 0 || j < 0 || j >= e.linea.length) return;
    [e.linea[sel], e.linea[j]] = [e.linea[j], e.linea[sel]];
    sel = j;
    cambio();
  }
  $('ref-izq').addEventListener('click', () => mover(-1));
  $('ref-der').addEventListener('click', () => mover(1));
  $('ref-quitar').addEventListener('click', () => {
    const e = estado[actual.id];
    if (sel < 0) return;
    e.linea.splice(sel, 1);
    sel = -1;
    cambio();
  });
  document.addEventListener('keydown', (ev) => {
    if ($('panel-ref').hidden || sel < 0 || !linea.contains(document.activeElement)) return;
    if (ev.key === 'Delete' || ev.key === 'Backspace') { ev.preventDefault(); $('ref-quitar').click(); }
  });

  // -------------------------------------------------------------------------
  // Comprobar
  // -------------------------------------------------------------------------
  function ocultarResultado() {
    $('ref-resultado').hidden = true;
    linea.classList.remove('bien');
  }

  function revisar() {
    const e = estado[actual.id];
    const P = actual.piezas;
    const errores = [];
    const malas = new Set(), malCur = new Set();
    if (!e.linea.length) { aviso('Primero arma la referencia con las piezas.'); return; }

    e.linea.forEach((x, i) => { if (!P[x.k].ok) { malas.add(i); errores.push(P[x.k].por); } });

    const okIdx = P.map((p, k) => (p.ok ? k : -1)).filter((k) => k >= 0);
    const puestas = e.linea.map((x) => x.k).filter((k) => P[k].ok);
    const faltan = okIdx.filter((k) => !puestas.includes(k));
    faltan.forEach((k) => errores.push(`Falta ${P[k].n}.`));

    // orden: las piezas correctas que puso, ¿están en el orden de la referencia?
    const esperado = okIdx.filter((k) => puestas.includes(k));
    const pos = puestas.findIndex((k, i) => k !== esperado[i]);
    if (pos >= 0) {
      const debe = esperado[pos];
      const antes = pos > 0 ? P[esperado[pos - 1]] : null;
      errores.push(antes
        ? `El orden no es correcto: después de ${antes.n} va ${P[debe].n}.`
        : `El orden no es correcto: la referencia empieza con ${P[debe].n}.`);
    }

    e.linea.forEach((x, i) => {
      const p = P[x.k];
      if (!p.ok) return;
      if (!!p.c !== x.cur) { malCur.add(i); errores.push(`${mayus(p.n)} ${p.c ? 'va' : 'no va'} en cursiva.`); }
    });

    linea.querySelectorAll('.pieza').forEach((c) => {
      const i = +c.dataset.i;
      c.classList.toggle('mal', malas.has(i));
      c.classList.toggle('mal-cur', malCur.has(i));
    });

    $('ref-resultado').hidden = false;
    if (!errores.length) {
      e.hecho = true;
      linea.classList.add('bien');
      mostrarCorrecta(true);
      pintarSelector();
    } else {
      $('ref-veredicto').textContent = errores.length === 1 ? 'Casi: hay 1 detalle por corregir.' : `Hay ${errores.length} detalles por corregir.`;
      $('ref-veredicto').className = 'veredicto bad';
      $('ref-revision').innerHTML = errores.map((t) => `<li>${esc(t)}</li>`).join('');
      $('ref-correcta').hidden = true;
    }
    $('ref-resultado').focus({ preventScroll: true });
    $('ref-resultado').scrollIntoView({ behavior: REDUCIR ? 'auto' : 'smooth', block: 'nearest' });
  }

  function mostrarCorrecta(propia) {
    $('ref-resultado').hidden = false;
    $('ref-veredicto').textContent = propia
      ? '¡Correcto! La referencia está completa y bien escrita.'
      : 'Esta es la solución. Estúdiala y luego intenta con otra fuente.';
    $('ref-veredicto').className = propia ? 'veredicto ok' : 'veredicto';
    $('ref-revision').innerHTML = '';
    $('ref-correcta').hidden = false;
    $('ref-final').innerHTML = refHTML(actual, true);
    const usadas = [...new Set(actual.piezas.filter((p) => p.ok).map((p) => p.p))];
    $('ref-leyenda').innerHTML = usadas.map((p) => `<li><i class="sw p-${p}"></i>${PARTES[p].nombre}</li>`).join('');
    $('ref-nota').textContent = actual.nota;
    const sig = FUENTES.find((f) => !estado[f.id].hecho && f !== actual);
    $('ref-siguiente').hidden = !sig;
  }

  $('ref-comprobar').addEventListener('click', revisar);
  $('ref-solucion').addEventListener('click', () => {
    const e = estado[actual.id];
    e.linea = actual.piezas.map((p, k) => (p.ok ? { k, cur: !!p.c } : null)).filter(Boolean);
    if (!e.hecho) e.visto = true;
    sel = -1;
    pintar();
    mostrarCorrecta(e.hecho);
    pintarSelector();
  });
  $('ref-reiniciar').addEventListener('click', () => {
    const e = estado[actual.id];
    e.linea = [];
    e.banco = revolver(e.banco);
    sel = -1;
    cambio();
  });
  $('ref-siguiente').addEventListener('click', () => {
    const i = FUENTES.indexOf(actual);
    const sig = FUENTES.slice(i + 1).concat(FUENTES.slice(0, i)).find((f) => !estado[f.id].hecho);
    if (sig) {
      elegir(sig);
      $('panel-ref').scrollIntoView({ behavior: REDUCIR ? 'auto' : 'smooth', block: 'start' });
    }
  });

  elegir(FUENTES[0]);
});
