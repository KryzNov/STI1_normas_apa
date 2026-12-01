# Normas APA · actividad interactiva

Página independiente para practicar las normas APA (7.ª edición) en el Taller de Investigación. No depende de ningún otro archivo ni necesita internet. Esta carpeta se puede copiar sola a una memoria USB, a un servidor, a GitHub Pages o a una plataforma educativa.

## Cómo abrirla

Haz doble clic en `index.html`.

## Tres partes

1. **Arma la referencia.** Hay siete fuentes:
   - un libro de un autor
   - un libro de dos autores en segunda edición
   - un artículo de revista con DOI
   - una página web con autor
   - una página de una institución sin fecha
   - un capítulo de un libro con editora
   - un video de YouTube

   Cada fuente se muestra como se vería en la realidad: la portada y la página legal del libro, la primera página del artículo, la página en el navegador o el video. El alumno saca los datos y arrastra las piezas a la hoja en el orden correcto. También tiene que poner en cursiva lo que corresponde.

   Algunas piezas son trampas: la ciudad de la editorial, el ISBN, «Recuperado de», «Vol.», «pp.» en un artículo, el nombre sin invertir, el año de consulta, etc.

   **Comprobar** explica cada error por separado (pieza que sobra, dato que falta, orden, cursiva). Al acertar, muestra la referencia final con sangría francesa y con sus cuatro partes de colores: autor, fecha, título y fuente.

2. **Cita en el texto.** Son 12 situaciones dentro de un trabajo escrito:
   - un autor, en cita narrativa y entre paréntesis
   - dos autores y tres o más (*et al.*)
   - cita textual con página
   - institución con abreviatura, la primera vez y las siguientes
   - fuente sin fecha
   - varias obras en el mismo paréntesis
   - un video
   - una cita larga en bloque

   El alumno arrastra la cita al hueco o la toca, y la lee en contexto. Cada respuesta explica por qué es correcta o incorrecta. Lleva puntos con bono por racha y al final da estrellas y la lista de errores. A un lado siempre está la tabla de **reglas rápidas**.

3. **Formato de página.** Muestra un trabajo con el formato equivocado: la portada, la primera página y las referencias. El alumno cambia el tipo y tamaño de letra, el interlineado, la alineación, la sangría, los márgenes, el número de página y los encabezados de nivel 1 y 2. También ordena la portada y la lista de referencias y pone la sangría francesa. La hoja cambia al momento.

   **Comprobar** revisa 12 puntos. Al tocar un punto marcado se muestra la página donde está el problema. En el celular, la hoja se queda fija arriba mientras se mueven las opciones.

## Convenciones que se usan

- 7.ª edición de APA con la adaptación habitual al español:
  - «y» en lugar de «&»
  - «s. f.» cuando no hay fecha
  - «p.» o «pp.» para las páginas
  - «Ed.» para editor
  - «2.ª ed.» para la edición
- Las letras que se aceptan son Times New Roman 12, Arial 11, Calibri 11 y Georgia 11. Si en tu escuela solo se pide Times New Roman 12, cambia `LETRA_OK` en `js/datos.js`.
- Todos los autores, revistas, sitios y URL de los ejemplos son **inventados**. El DOI usa el prefijo 10.5555, que es de prueba y no apunta a ningún artículo real.

## Cambiar o agregar ejemplos

Todo el contenido está en `js/datos.js`:

- `FUENTES`: cada fuente tiene sus piezas. Las piezas con `ok: true` forman la referencia en el orden en que aparecen. Las piezas con `ok: false` son trampas y su texto `por` explica el error. `c: true` indica que la pieza va en cursiva.
- `PREGUNTAS`: las situaciones de cita. `{}` marca el hueco y cada opción lleva su explicación.
- `DOC`, `INICIAL` y `CORRECTO`: el texto del trabajo, el formato equivocado con el que empieza y el formato correcto.

## Archivos

```
index.html          estructura de la página
css/styles.css      diseño (paleta: #233c7b, #142037, #3758f9, #f6a62e)
js/datos.js         fuentes, preguntas y contenido del trabajo
js/comun.js         pestañas, arrastre y avisos
js/referencias.js   1 · Arma la referencia
js/citas.js         2 · Cita en el texto
js/formato.js       3 · Formato de página
fonts/              fuente Lato (licencia SIL Open Font License)
```
