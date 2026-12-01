/* Normas APA · 2 · Cita en el texto */
document.addEventListener('DOMContentLoaded', () => {
  const PAG = 58; // página de la cita larga
  let orden = [], idx = 0, puntos = 0, racha = 0, resultados = [], respondida = false;

  const fuente = (id) => FUENTES.find((f) => f.id === id);

  function vistaHTML(tipo, q) {
    const c = esc(q.cita), intro = esc(q.intro);
    switch (tipo) {
      case 'bloque': return `<p class="pp">${intro}</p><blockquote class="bq">${c} (p. ${PAG})</blockquote>`;
      case 'linea': return `<p class="pp">${intro} “${c}” (p. ${PAG}).</p>`;
      case 'comillas': return `<p class="pp">${intro}</p><blockquote class="bq">“${c}” (p. ${PAG})</blockquote>`;
      default: return `<p class="pp">${intro}</p><blockquote class="bq sin-sangria"><i>${c}</i> (p. ${PAG})</blockquote>`;
    }
  }

  function nuevaRonda() {
    orden = PREGUNTAS.map((q) => ({ q, op: revolver(q.op) }));
    idx = 0; puntos = 0; racha = 0; resultados = [];
    $('cita-fin').hidden = true;
    $('cita-juego').hidden = false;
    pintarPuntos();
    mostrar();
  }

  function pintarPuntos() {
    $('cita-puntos').innerHTML = orden.map((_, i) => {
      const r = resultados[i];
      const cls = r === undefined ? (i === idx ? 'actual' : '') : r ? 'ok' : 'bad';
      return `<li class="${cls}"><span class="sr">Pregunta ${i + 1}${r === undefined ? '' : r ? ': correcta' : ': incorrecta'}</span></li>`;
    }).join('');
    $('cita-score').textContent = puntos;
    $('cita-racha').textContent = racha;
  }

  function mostrar() {
    const { q, op } = orden[idx];
    respondida = false;
    $('cita-num').textContent = `Pregunta ${idx + 1} de ${orden.length}`;
    $('cita-tema').textContent = q.tema;
    $('cita-retro').hidden = true;

    const ids = Array.isArray(q.fuente) ? q.fuente : [q.fuente];
    $('cita-ficha').innerHTML = `<p class="field-label">${ids.length > 1 ? 'Tus fuentes (así están en tu lista de referencias)' : 'Tu fuente (así está en tu lista de referencias)'}</p>
      ${ids.map((id) => `<p class="ficha-ref">${refHTML(fuente(id))}</p>`).join('')}
      ${q.aviso ? `<p class="ficha-aviso">${esc(q.aviso)}</p>` : ''}`;

    if (q.vista) {
      $('cita-papel').innerHTML = `<p class="pp">${esc(q.intro)}</p><div class="hueco hueco-bloque" id="cita-hueco">¿Cómo se escribe esta cita?</div>`;
      $('cita-op-label').textContent = 'Elige cómo debe quedar la cita en el trabajo';
      $('cita-opciones').className = 'cita-opciones vistas';
      $('cita-opciones').innerHTML = op.map((o, i) => `<button type="button" class="vista-op" data-i="${i}">
          <span class="mini">${vistaHTML(o.t, q)}</span><span class="vista-nom">${esc(VISTAS[o.t])}</span></button>`).join('');
      $('cita-opciones').querySelectorAll('.vista-op').forEach((b) => b.addEventListener('click', () => responder(+b.dataset.i)));
    } else {
      const [a, b] = q.texto.split('{}');
      $('cita-papel').innerHTML = `<p class="pp">${esc(a)}<span class="hueco" id="cita-hueco">          </span>${esc(b)}</p>`;
      $('cita-op-label').textContent = 'Arrastra la cita correcta al hueco, o tócala';
      $('cita-opciones').className = 'cita-opciones';
      $('cita-opciones').innerHTML = op.map((o, i) => `<button type="button" class="cita-op" data-i="${i}">${esc(o.t)}</button>`).join('');
      $('cita-opciones').querySelectorAll('.cita-op').forEach((b) => {
        const hueco = () => $('cita-hueco');
        arrastrable(b, {
          onTap: () => responder(+b.dataset.i),
          onMove: (x, y) => hueco().classList.toggle('sobre', dentro(hueco(), x, y) || dentro($('cita-papel'), x, y)),
          onDrop: (x, y) => { hueco().classList.remove('sobre'); if (dentro($('cita-papel'), x, y)) responder(+b.dataset.i); },
          onCancel: () => hueco().classList.remove('sobre'),
        });
      });
    }
    pintarPuntos();
  }

  function responder(i) {
    if (respondida) return;
    respondida = true;
    const { q, op } = orden[idx];
    const o = op[i];
    const bien = !!o.ok;
    const correcta = op.find((x) => x.ok);
    resultados[idx] = bien;
    if (bien) { racha++; puntos += 10 + Math.min(10, (racha - 1) * 2); } else racha = 0;

    if (q.vista) {
      $('cita-papel').innerHTML = vistaHTML(o.t, q);
      $('cita-papel').classList.add(bien ? 'ok' : 'bad');
      $('cita-opciones').querySelectorAll('.vista-op').forEach((b) => {
        b.disabled = true;
        const x = op[+b.dataset.i];
        if (x.ok) b.classList.add('ok'); else if (x === o) b.classList.add('bad');
      });
    } else {
      const h = $('cita-hueco');
      h.textContent = o.t;
      h.classList.add('lleno', bien ? 'ok' : 'bad');
      $('cita-opciones').querySelectorAll('.cita-op').forEach((b) => {
        b.disabled = true;
        const x = op[+b.dataset.i];
        if (x.ok) b.classList.add('ok'); else if (x === o) b.classList.add('bad');
      });
    }

    $('cita-retro').hidden = false;
    $('cita-retro').className = 'retro ' + (bien ? 'ok' : 'bad');
    $('cita-retro-titulo').textContent = bien
      ? (racha >= 3 ? `¡Correcto! Llevas ${racha} seguidas.` : '¡Correcto!')
      : 'No es correcto.';
    $('cita-retro-texto').innerHTML = bien ? esc(o.por)
      : `${esc(o.por)}${q.vista ? '' : `<br><b>Lo correcto:</b> ${esc(correcta.t)}`}`;
    $('cita-sig').textContent = idx === orden.length - 1 ? 'Ver resultado' : 'Siguiente';
    pintarPuntos();
    $('cita-retro').scrollIntoView({ behavior: REDUCIR ? 'auto' : 'smooth', block: 'nearest' });
    $('cita-sig').focus({ preventScroll: true });
  }

  $('cita-sig').addEventListener('click', () => {
    $('cita-papel').classList.remove('ok', 'bad');
    if (idx < orden.length - 1) {
      idx++;
      mostrar();
      $('cita-juego').scrollIntoView({ behavior: REDUCIR ? 'auto' : 'smooth', block: 'nearest' });
    } else fin();
  });

  function fin() {
    const n = resultados.filter(Boolean).length;
    const total = orden.length;
    const est = n >= total - 1 ? 3 : n >= Math.ceil(total * 0.66) ? 2 : n >= Math.ceil(total * 0.4) ? 1 : 0;
    $('cita-juego').hidden = true;
    $('cita-fin').hidden = false;
    $('fin-estrellas').textContent = '★'.repeat(est) + '☆'.repeat(3 - est);
    $('fin-titulo').textContent = `${n} de ${total} correctas · ${puntos} puntos`;
    $('fin-texto').textContent = est === 3 ? '¡Excelente! Ya dominas las citas en el texto.'
      : est === 2 ? 'Muy bien. Repasa los casos que fallaste y vuelve a intentarlo.'
      : 'Repasa las reglas rápidas y vuelve a intentarlo.';
    const errores = orden.filter((_, i) => !resultados[i]);
    $('fin-errores').innerHTML = errores.map(({ q, op }) => {
      const c = op.find((x) => x.ok);
      return `<li><b>${esc(q.tema)}:</b> ${q.vista ? esc(VISTAS[c.t]) : esc(c.t)}</li>`;
    }).join('');
    $('cita-fin').focus?.();
  }
  $('fin-otra').addEventListener('click', nuevaRonda);

  APP.alMostrar['#citas'] = () => { if (!orden.length) nuevaRonda(); };
});
