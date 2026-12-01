/* Normas APA · datos de la actividad
   Todas las fuentes son inventadas para la práctica (autores, revistas, sitios y URL).
   Se sigue la 7.ª edición de APA con la adaptación habitual al español:
   «y» en lugar de «&», «s. f.» para sin fecha, «p.»/«pp.» para páginas y «Ed.» para editor. */

/* ---------------------------------------------------------------------------
   1 · Arma la referencia
   Cada pieza: t = texto (con su puntuación), p = parte (autor, fecha, titulo, fuente),
   n = cómo se llama (para los mensajes), c = va en cursiva, j = va pegada a la anterior.
   Las piezas con ok:false son trampas; «por» explica por qué no van.
   El orden correcto es el orden en que aparecen las piezas ok.
--------------------------------------------------------------------------- */
const FUENTES = [
  {
    id: 'libro1', tipo: 'libro', etiqueta: 'Libro',
    titulo: 'Libro de un autor',
    modelo: 'Apellido, I. (Año). <i>Título del libro</i>. Editorial.',
    nota: 'En un libro el título va en cursiva. Desde la 7.ª edición de APA ya no se escribe la ciudad de la editorial.',
    v: {
      portada: { titulo: 'Aprender a investigar en el bachillerato', autor: 'Laura Martínez Ruiz', editorial: 'Horizonte Académico', color: '#0f766e', color2: '#134e4a' },
      legal: ['Primera edición: 2021', '© 2021, Laura Martínez Ruiz', '© 2021, Horizonte Académico S.A. de C.V.', 'Av. Constitución 1200, Monterrey, N. L., México', 'ISBN: 978-607-0000-12-4', 'Impreso en México'],
    },
    piezas: [
      { t: 'Martínez Ruiz, L.', p: 'autor', n: 'el autor', ok: true },
      { t: '(2021).', p: 'fecha', n: 'el año', ok: true },
      { t: 'Aprender a investigar en el bachillerato.', p: 'titulo', n: 'el título del libro', c: true, ok: true },
      { t: 'Horizonte Académico.', p: 'fuente', n: 'la editorial', ok: true },
      { t: 'Laura Martínez Ruiz.', p: 'autor', ok: false, por: 'El autor se escribe con los apellidos primero y solo la inicial del nombre: Martínez Ruiz, L.' },
      { t: 'Martínez, L.', p: 'autor', ok: false, por: 'La autora tiene dos apellidos (Martínez Ruiz) y se escriben los dos: Martínez Ruiz, L.' },
      { t: '2021.', p: 'fecha', ok: false, por: 'El año va entre paréntesis: (2021).' },
      { t: 'Horizonte Académico S.A. de C.V.', p: 'fuente', ok: false, por: 'Del nombre de la editorial se quitan palabras como S.A. de C.V., Inc. o Ltda.' },
      { t: 'Monterrey:', p: 'fuente', ok: false, por: 'Desde la 7.ª edición de APA ya no se escribe la ciudad de la editorial.' },
      { t: 'ISBN 978-607-0000-12-4.', p: 'fuente', ok: false, por: 'El ISBN no forma parte de la referencia.' },
    ],
  },
  {
    id: 'libro2', tipo: 'libro', etiqueta: 'Libro',
    titulo: 'Libro de dos autores, segunda edición',
    modelo: 'Apellido, I. y Apellido, I. (Año). <i>Título del libro</i> (2.ª ed.). Editorial.',
    nota: 'Si no es la primera edición, se indica entre paréntesis después del título, sin cursiva. El año es el de la edición que consultaste.',
    v: {
      portada: { titulo: 'Metodología de la investigación social', autor: 'Andrés Gómez · Patricia Herrera', extra: 'Segunda edición', editorial: 'Ediciones Puente', color: '#7c2d12', color2: '#431407' },
      legal: ['Primera edición: 2014', 'Segunda edición: 2019', '© 2019, Ediciones Puente', 'Guadalajara, Jalisco, México', 'ISBN: 978-607-0000-48-3'],
    },
    piezas: [
      { t: 'Gómez, A. y Herrera, P.', p: 'autor', n: 'los autores', ok: true },
      { t: '(2019).', p: 'fecha', n: 'el año', ok: true },
      { t: 'Metodología de la investigación social', p: 'titulo', n: 'el título del libro', c: true, ok: true },
      { t: '(2.ª ed.).', p: 'titulo', n: 'la edición', ok: true },
      { t: 'Ediciones Puente.', p: 'fuente', n: 'la editorial', ok: true },
      { t: 'Gómez, A.', p: 'autor', ok: false, por: 'Hay que escribir a todos los autores (hasta 20), no solo al primero.' },
      { t: 'Andrés Gómez y Patricia Herrera.', p: 'autor', ok: false, por: 'Cada autor se escribe con el apellido primero y la inicial del nombre: Gómez, A. y Herrera, P.' },
      { t: '(2014).', p: 'fecha', ok: false, por: 'Se usa el año de la edición que consultaste: la segunda edición es de 2019.' },
      { t: 'Segunda edición.', p: 'titulo', ok: false, por: 'La edición se abrevia y va entre paréntesis justo después del título: (2.ª ed.).' },
      { t: 'Guadalajara:', p: 'fuente', ok: false, por: 'Desde la 7.ª edición de APA ya no se escribe la ciudad de la editorial.' },
    ],
  },
  {
    id: 'articulo', tipo: 'articulo', etiqueta: 'Artículo',
    titulo: 'Artículo de revista con DOI',
    modelo: 'Apellido, I., Apellido, I. y Apellido, I. (Año). Título del artículo. <i>Nombre de la Revista</i>, <i>volumen</i>(número), páginas. https://doi.org/…',
    nota: 'En un artículo, lo que va en cursiva es el nombre de la revista y el volumen; el título del artículo va normal. Las páginas van sin «pp.».',
    v: {
      revista: 'Revista Mexicana de Pedagogía Aplicada',
      datos: 'Vol. 14, Núm. 2 · julio-diciembre de 2022 · pp. 45–62',
      doi: 'https://doi.org/10.5555/rmpa.2022.142',
      tituloArt: 'Hábitos de lectura y rendimiento académico en estudiantes de preparatoria',
      autores: 'Sofía Ramírez¹, Daniel Ortega² y Carmen Luna¹',
      afil: ['¹ Universidad del Valle Central', '² Instituto de Educación del Norte'],
      recibido: 'Recibido: 3 de febrero de 2022 · Aceptado: 20 de mayo de 2022',
    },
    piezas: [
      { t: 'Ramírez, S., Ortega, D. y Luna, C.', p: 'autor', n: 'los autores', ok: true },
      { t: '(2022).', p: 'fecha', n: 'el año', ok: true },
      { t: 'Hábitos de lectura y rendimiento académico en estudiantes de preparatoria.', p: 'titulo', n: 'el título del artículo', ok: true },
      { t: 'Revista Mexicana de Pedagogía Aplicada,', p: 'fuente', n: 'el nombre de la revista', c: true, ok: true },
      { t: '14', p: 'fuente', n: 'el volumen', c: true, ok: true },
      { t: '(2),', p: 'fuente', n: 'el número', j: true, ok: true },
      { t: '45–62.', p: 'fuente', n: 'las páginas', ok: true },
      { t: 'https://doi.org/10.5555/rmpa.2022.142', p: 'fuente', n: 'el DOI', ok: true },
      { t: 'Ramírez, S. et al.', p: 'autor', ok: false, por: 'En la lista de referencias se escriben todos los autores (hasta 20). «et al.» solo se usa en las citas dentro del texto.' },
      { t: 'Vol. 14,', p: 'fuente', ok: false, por: 'No se escribe «Vol.»: solo el número del volumen en cursiva y el número de la revista entre paréntesis, pegado: 14(2).' },
      { t: 'pp. 45–62.', p: 'fuente', ok: false, por: 'En los artículos de revista las páginas van sin «pp.».' },
      { t: 'Recuperado de', p: 'fuente', ok: false, por: 'Antes del DOI o de la URL ya no se escribe «Recuperado de».' },
    ],
  },
  {
    id: 'web', tipo: 'web', etiqueta: 'Página web',
    titulo: 'Página web con autor',
    modelo: 'Apellido, I. (Año, día de mes). <i>Título de la página</i>. Nombre del sitio. URL',
    nota: 'En una página web el título va en cursiva y el nombre del sitio va normal. Si hay fecha completa, primero va el año.',
    v: {
      url: 'https://www.lectorescriticos.mx/guias/fuentes-confiables',
      sitio: 'Lectores Críticos', seccion: 'Guías',
      tituloPag: 'Cómo elegir fuentes confiables en internet',
      firma: 'Por Elena Castillo · 8 de marzo de 2023',
      consulta: 'La consultaste el 5 de mayo de 2024',
    },
    piezas: [
      { t: 'Castillo, E.', p: 'autor', n: 'la autora', ok: true },
      { t: '(2023, 8 de marzo).', p: 'fecha', n: 'la fecha', ok: true },
      { t: 'Cómo elegir fuentes confiables en internet.', p: 'titulo', n: 'el título de la página', c: true, ok: true },
      { t: 'Lectores Críticos.', p: 'fuente', n: 'el nombre del sitio', ok: true },
      { t: 'https://www.lectorescriticos.mx/guias/fuentes-confiables', p: 'fuente', n: 'la URL', ok: true },
      { t: '(8 de marzo de 2023).', p: 'fecha', ok: false, por: 'En la fecha completa va primero el año: (2023, 8 de marzo).' },
      { t: 'Elena Castillo.', p: 'autor', ok: false, por: 'La autora se escribe con el apellido primero y la inicial del nombre: Castillo, E.' },
      { t: 'Recuperado el 5 de mayo de 2024 de', p: 'fuente', ok: false, por: 'La fecha de consulta solo se pone en páginas que cambian todo el tiempo (como un perfil o un mapa). Un artículo publicado no la necesita.' },
      { t: '[Página web].', p: 'titulo', ok: false, por: 'A una página web no se le agrega una descripción entre corchetes; eso se usa en formatos especiales, como [Video].' },
    ],
  },
  {
    id: 'org', tipo: 'web', etiqueta: 'Página web',
    titulo: 'Página de una institución, sin fecha',
    modelo: 'Nombre de la Institución. (s. f.). <i>Título de la página</i>. URL',
    nota: 'Si el autor es una institución, su nombre va completo. Si no hay fecha se escribe (s. f.). Cuando el autor y el sitio son el mismo, el sitio no se repite.',
    v: {
      url: 'https://www.estudiosdelagua.org.mx/consejos-ahorro',
      sitio: 'Instituto de Estudios del Agua', siglas: 'IEA', seccion: 'Cuidemos el agua',
      tituloPag: 'Consejos para ahorrar agua en casa',
      firma: '',
      pie: '© Instituto de Estudios del Agua (IEA). Todos los derechos reservados.',
      consulta: 'La consultaste el 5 de mayo de 2024 · la página no dice cuándo se publicó',
    },
    piezas: [
      { t: 'Instituto de Estudios del Agua.', p: 'autor', n: 'el autor (la institución)', ok: true },
      { t: '(s. f.).', p: 'fecha', n: 'la fecha', ok: true },
      { t: 'Consejos para ahorrar agua en casa.', p: 'titulo', n: 'el título de la página', c: true, ok: true },
      { t: 'https://www.estudiosdelagua.org.mx/consejos-ahorro', p: 'fuente', n: 'la URL', ok: true },
      { t: 'IEA.', p: 'autor', ok: false, por: 'En la referencia el nombre de la institución va completo, sin abreviar.' },
      { t: '(2024).', p: 'fecha', ok: false, por: '2024 es cuando consultaste la página, no cuando se publicó. Si no tiene fecha se escribe (s. f.).' },
      { t: '(sin fecha).', p: 'fecha', ok: false, por: '«Sin fecha» se abrevia: (s. f.).' },
      { t: 'Estudios del Agua.', p: 'fuente', ok: false, por: 'Cuando el autor y el sitio son el mismo, el nombre del sitio no se repite.' },
    ],
  },
  {
    id: 'capitulo', tipo: 'capitulo', etiqueta: 'Capítulo',
    titulo: 'Capítulo de un libro con editora',
    modelo: 'Apellido, I. (Año). Título del capítulo. En I. Apellido (Ed.), <i>Título del libro</i> (pp. xx–xx). Editorial.',
    nota: 'Se cita a quien escribió el capítulo. El título del capítulo va normal y el del libro en cursiva. En el nombre de la editora, la inicial va antes del apellido.',
    v: {
      portada: { titulo: 'Técnicas de investigación cualitativa', autor: 'Rosa Fuentes (editora)', editorial: 'Ediciones Puente', color: '#4338ca', color2: '#1e1b4b' },
      legal: ['Primera edición: 2020', '© 2020, Ediciones Puente'],
      indice: [
        ['1. La observación participante', 'Marta Ibarra', 9],
        ['2. La entrevista como técnica de recolección de datos', 'Jorge Navarro', 33],
        ['3. Los grupos focales', 'Óscar Medina', 59],
        ['4. El análisis de contenido', 'Rosa Fuentes', 84],
      ],
      leido: 1,
    },
    piezas: [
      { t: 'Navarro, J.', p: 'autor', n: 'el autor del capítulo', ok: true },
      { t: '(2020).', p: 'fecha', n: 'el año', ok: true },
      { t: 'La entrevista como técnica de recolección de datos.', p: 'titulo', n: 'el título del capítulo', ok: true },
      { t: 'En R. Fuentes (Ed.),', p: 'fuente', n: 'la editora del libro', ok: true },
      { t: 'Técnicas de investigación cualitativa', p: 'fuente', n: 'el título del libro', c: true, ok: true },
      { t: '(pp. 33–58).', p: 'fuente', n: 'las páginas del capítulo', ok: true },
      { t: 'Ediciones Puente.', p: 'fuente', n: 'la editorial', ok: true },
      { t: 'Fuentes, R. (Ed.).', p: 'autor', ok: false, por: 'El autor es quien escribió el capítulo (Jorge Navarro). La editora va después, con la palabra «En».' },
      { t: 'En Fuentes, R. (Ed.),', p: 'fuente', ok: false, por: 'En el nombre de la editora la inicial va antes del apellido: En R. Fuentes (Ed.),' },
      { t: '(pp. 33–59).', p: 'fuente', ok: false, por: 'El capítulo 3 empieza en la página 59, así que el capítulo 2 termina en la 58: (pp. 33–58).' },
    ],
  },
  {
    id: 'video', tipo: 'video', etiqueta: 'Video',
    titulo: 'Video de YouTube',
    modelo: 'Nombre del Canal. (Año, día de mes). <i>Título del video</i> [Video]. YouTube. URL',
    nota: 'El autor es el canal que subió el video. Después del título se agrega [Video] y luego la plataforma.',
    v: {
      url: 'https://www.youtube.com/watch?v=Hx7pQ2kLm4A',
      tituloVid: '¿Qué es una hipótesis?',
      canal: 'Ciencia en Corto', subs: '128 mil suscriptores',
      fecha: '15 jun 2022', vistas: '45 mil vistas', duracion: '8:32',
    },
    piezas: [
      { t: 'Ciencia en Corto.', p: 'autor', n: 'el autor (el canal)', ok: true },
      { t: '(2022, 15 de junio).', p: 'fecha', n: 'la fecha', ok: true },
      { t: '¿Qué es una hipótesis?', p: 'titulo', n: 'el título del video', c: true, ok: true },
      { t: '[Video].', p: 'titulo', n: 'la descripción [Video]', ok: true },
      { t: 'YouTube.', p: 'fuente', n: 'la plataforma', ok: true },
      { t: 'https://www.youtube.com/watch?v=Hx7pQ2kLm4A', p: 'fuente', n: 'la URL', ok: true },
      { t: 'YouTube. (2022).', p: 'autor', ok: false, por: 'YouTube es la plataforma, no el autor. El autor es el canal: Ciencia en Corto.' },
      { t: '(8:32 min).', p: 'fuente', ok: false, por: 'La duración del video no forma parte de la referencia.' },
      { t: '45 mil vistas.', p: 'fuente', ok: false, por: 'Las vistas cambian todos los días; no van en la referencia.' },
    ],
  },
];

const PARTES = {
  autor: { nombre: 'Autor', color: '#f6a62e' },
  fecha: { nombre: 'Fecha', color: '#2dd4bf' },
  titulo: { nombre: 'Título', color: '#8ea2ff' },
  fuente: { nombre: 'Fuente', color: '#f472b6' },
};

/* ---------------------------------------------------------------------------
   2 · Cita en el texto
   texto: fragmento del trabajo; {} marca el hueco. Las opciones se revuelven.
--------------------------------------------------------------------------- */
const PREGUNTAS = [
  {
    tema: 'Un autor · cita narrativa', fuente: 'libro1',
    texto: '{} propone que toda investigación empiece con una pregunta clara.',
    op: [
      { t: 'Martínez Ruiz (2021)', ok: true, por: 'Cuando el apellido forma parte de la oración (cita narrativa), solo el año va entre paréntesis.' },
      { t: '(Martínez Ruiz, 2021)', por: 'El apellido es el sujeto de la oración, así que va fuera del paréntesis: Martínez Ruiz (2021).' },
      { t: 'Laura Martínez Ruiz (2021)', por: 'En la cita solo van los apellidos, sin el nombre.' },
      { t: 'Martínez Ruiz, L. (2021)', por: 'Las iniciales solo van en la lista de referencias, no en la cita dentro del texto.' },
    ],
  },
  {
    tema: 'Un autor · cita entre paréntesis', fuente: 'libro1',
    texto: 'Una buena pregunta de investigación debe poder responderse con datos {}.',
    op: [
      { t: '(Martínez Ruiz, 2021)', ok: true, por: 'En la cita entre paréntesis van el apellido y el año, separados por una coma.' },
      { t: '(Martínez Ruiz 2021)', por: 'Entre el apellido y el año va una coma.' },
      { t: '(L. Martínez Ruiz, 2021)', por: 'En la cita solo va el apellido, sin iniciales.' },
      { t: '(Martínez Ruiz, L., 2021)', por: 'Las iniciales solo van en la lista de referencias.' },
    ],
  },
  {
    tema: 'Dos autores', fuente: 'libro2',
    texto: 'La investigación social estudia a las personas dentro de su contexto {}.',
    op: [
      { t: '(Gómez y Herrera, 2019)', ok: true, por: 'Con dos autores siempre se escriben los dos apellidos, unidos con «y».' },
      { t: '(Gómez et al., 2019)', por: 'Con dos autores se escriben los dos apellidos; «et al.» es para tres autores o más.' },
      { t: '(Gómez, Herrera, 2019)', por: 'Los dos apellidos se unen con «y»: (Gómez y Herrera, 2019).' },
      { t: '(Gómez y Herrera, 2014)', por: 'Se cita el año de la edición que consultaste, que es 2019.' },
    ],
  },
  {
    tema: 'Dos autores · cita narrativa', fuente: 'libro2',
    texto: 'Según {}, el método se elige de acuerdo con la pregunta de investigación.',
    op: [
      { t: 'Gómez y Herrera (2019)', ok: true, por: 'Los apellidos forman parte de la oración y el año va entre paréntesis.' },
      { t: 'Gómez y Herrera, (2019)', por: 'En la cita narrativa no va coma antes del paréntesis.' },
      { t: '(Gómez y Herrera, 2019)', por: 'Si los apellidos forman parte de la oración, solo el año va entre paréntesis.' },
      { t: 'Andrés Gómez y Patricia Herrera (2019)', por: 'En la cita solo van los apellidos.' },
    ],
  },
  {
    tema: 'Tres o más autores', fuente: 'articulo', aviso: 'Es la primera vez que citas este artículo en tu trabajo.',
    texto: '{} encontraron que los estudiantes que leen a diario obtienen mejores calificaciones.',
    op: [
      { t: 'Ramírez et al. (2022)', ok: true, por: 'Con tres autores o más se escribe el primer apellido y «et al.» desde la primera cita.' },
      { t: 'Ramírez, Ortega y Luna (2022)', por: 'En la 7.ª edición de APA, con tres autores o más se usa «et al.» desde la primera vez.' },
      { t: 'Ramírez et al (2022)', por: '«et al.» lleva punto, porque es la abreviatura de et alii («y otros»).' },
      { t: 'Ramírez y otros (2022)', por: 'Se usa la abreviatura latina «et al.».' },
    ],
  },
  {
    tema: 'Cita textual corta', fuente: 'libro1', aviso: 'La frase está en la página 27 del libro.',
    texto: 'Martínez Ruiz (2021) afirma que “investigar es hacer preguntas que todavía no tienen respuesta” {}.',
    op: [
      { t: '(p. 27)', ok: true, por: 'El autor y el año ya están en la oración; en una cita textual falta agregar la página, con «p.».' },
      { t: '(pág. 27)', por: 'Página se abrevia «p.» (y si son varias, «pp.»).' },
      { t: '(27)', por: 'Al número le falta la abreviatura «p.».' },
      { t: '(Martínez Ruiz, 2021)', por: 'El autor y el año ya están en la oración. En una cita textual lo que siempre debe ir es la página.' },
    ],
  },
  {
    tema: 'Cita textual entre paréntesis', fuente: 'capitulo', aviso: 'La frase está en la página 35 del capítulo de Jorge Navarro.',
    texto: '“La entrevista permite conocer lo que el otro piensa con sus propias palabras” {}.',
    op: [
      { t: '(Navarro, 2020, p. 35)', ok: true, por: 'En una cita textual van el autor, el año y la página, en ese orden.' },
      { t: '(Navarro, 2020)', por: 'Si copias las palabras exactas (entre comillas), siempre se agrega la página.' },
      { t: '(Navarro, p. 35, 2020)', por: 'El orden es autor, año y página: (Navarro, 2020, p. 35).' },
      { t: '(Fuentes, 2020, p. 35)', por: 'Se cita a quien escribió el capítulo (Navarro), no a la editora del libro.' },
    ],
  },
  {
    tema: 'Institución · primera cita', fuente: 'org', aviso: 'Es la primera vez que citas a esta institución, y la vas a citar varias veces.',
    texto: 'Cerrar la llave mientras te cepillas los dientes ahorra hasta 12 litros de agua {}.',
    op: [
      { t: '(Instituto de Estudios del Agua [IEA], s. f.)', ok: true, por: 'La primera vez se escribe el nombre completo y la abreviatura entre corchetes. Como no hay fecha, se pone s. f.' },
      { t: '(IEA, s. f.)', por: 'La abreviatura sola se usa a partir de la segunda cita; la primera vez el lector todavía no sabe qué significa.' },
      { t: '(Instituto de Estudios del Agua [IEA], 2024)', por: 'La página no tiene fecha: se escribe s. f. (2024 es cuando la consultaste).' },
      { t: '(Instituto de Estudios del Agua [IEA], sin fecha)', por: '«Sin fecha» se abrevia: s. f.' },
    ],
  },
  {
    tema: 'Institución · siguientes citas', fuente: 'org', aviso: 'Ya citaste antes a esta institución con su nombre completo y su abreviatura.',
    texto: 'Además, una fuga pequeña puede desperdiciar más de 30 litros al día {}.',
    op: [
      { t: '(IEA, s. f.)', ok: true, por: 'Después de la primera cita basta con la abreviatura.' },
      { t: '(Instituto de Estudios del Agua [IEA], s. f.)', por: 'El nombre completo con la abreviatura solo se pone la primera vez.' },
      { t: '(I.E.A., s. f.)', por: 'La abreviatura se escribe igual que la primera vez, sin puntos: IEA.' },
      { t: '(IEA)', por: 'Falta la fecha. Como no tiene, se escribe s. f.' },
    ],
  },
  {
    tema: 'Varias fuentes juntas', fuente: ['libro1', 'libro2'],
    texto: 'Varios autores coinciden en que investigar empieza con una buena pregunta {}.',
    op: [
      { t: '(Gómez y Herrera, 2019; Martínez Ruiz, 2021)', ok: true, por: 'Varias obras en el mismo paréntesis se ordenan alfabéticamente y se separan con punto y coma.' },
      { t: '(Martínez Ruiz, 2021; Gómez y Herrera, 2019)', por: 'Van en orden alfabético por el primer apellido: Gómez va antes que Martínez.' },
      { t: '(Gómez y Herrera, 2019, Martínez Ruiz, 2021)', por: 'Entre una obra y otra va punto y coma, no coma.' },
      { t: '(Gómez, Herrera y Martínez Ruiz, 2019, 2021)', por: 'Son dos obras distintas: cada una lleva sus autores y su año, separadas con punto y coma.' },
    ],
  },
  {
    tema: 'Un video', fuente: 'video',
    texto: 'Como explica {}, una hipótesis es una respuesta posible que se pone a prueba.',
    op: [
      { t: 'Ciencia en Corto (2022)', ok: true, por: 'El canal es el autor del video y se cita como cualquier otro autor.' },
      { t: 'YouTube (2022)', por: 'YouTube es la plataforma, no el autor.' },
      { t: 'Ciencia en Corto (2022, 15 de junio)', por: 'En la cita dentro del texto solo va el año, aunque en la referencia vaya la fecha completa.' },
      { t: 'Ciencia en Corto (YouTube, 2022)', por: 'La plataforma no va en la cita, solo en la referencia.' },
    ],
  },
  {
    tema: 'Cita textual larga (40 palabras o más)', fuente: 'articulo', vista: true,
    aviso: 'La cita tiene 54 palabras y está en la página 58.',
    intro: 'Ramírez et al. (2022) concluyeron lo siguiente:',
    cita: 'Los estudiantes que dedicaron al menos veinte minutos diarios a la lectura por gusto mostraron un promedio más alto en todas las asignaturas, no solo en Español. Este efecto se mantuvo incluso al comparar a estudiantes con condiciones familiares y económicas parecidas, lo que sugiere que el hábito de leer es un factor importante.',
    op: [
      { t: 'bloque', ok: true, por: 'Una cita de 40 palabras o más va en un bloque aparte, con sangría de 1.27 cm, sin comillas, y la página va después del punto final.' },
      { t: 'linea', por: 'Las citas de 40 palabras o más no van entre comillas dentro del párrafo: se ponen en un bloque aparte.' },
      { t: 'comillas', por: 'En el bloque ya no se usan comillas: la sangría indica que es una cita.' },
      { t: 'cursiva', por: 'El bloque lleva sangría de 1.27 cm a la izquierda y no va en cursiva.' },
    ],
  },
];

const VISTAS = {
  bloque: 'En bloque, con sangría y sin comillas',
  linea: 'Dentro del párrafo, entre comillas',
  comillas: 'En bloque, entre comillas',
  cursiva: 'En bloque, sin sangría y en cursiva',
};

/* ---------------------------------------------------------------------------
   3 · Formato de página
--------------------------------------------------------------------------- */
const DOC = {
  titulo: 'El uso del teléfono celular y su relación con el rendimiento académico',
  portada: [
    { id: 'titulo', t: 'El uso del teléfono celular y su relación con el rendimiento académico', n: 'Título' },
    { id: 'autor', t: 'Ana Sofía Pérez Morales', n: 'Nombre del autor' },
    { id: 'inst', t: 'Departamento de Ciencias Sociales, Preparatoria Regional del Norte', n: 'Institución' },
    { id: 'curso', t: 'Taller de Investigación', n: 'Curso' },
    { id: 'prof', t: 'Mtro. Luis Hernández Soto', n: 'Profesor' },
    { id: 'fecha', t: '20 de noviembre de 2026', n: 'Fecha de entrega' },
  ],
  cuerpo: [
    { h: 0, t: 'El uso del teléfono celular y su relación con el rendimiento académico' },
    { t: 'En los últimos años, el teléfono celular se volvió parte de la vida diaria de los estudiantes. Muchos lo usan para buscar información y comunicarse con sus compañeros, pero también para jugar y revisar redes sociales durante las horas de estudio. Ramírez et al. (2022) encontraron que el tiempo dedicado a la lectura se relaciona con mejores calificaciones, por lo que vale la pena preguntarse qué pasa con el tiempo que se dedica al celular.' },
    { t: 'El objetivo de este trabajo es conocer cuántas horas al día usan el celular los estudiantes de quinto semestre y si ese tiempo se relaciona con su promedio. Para lograrlo se siguió un enfoque cuantitativo, que permite medir y comparar datos (Gómez y Herrera, 2019).' },
    { h: 1, t: 'Método' },
    { h: 2, t: 'Participantes' },
    { t: 'Participaron 120 estudiantes de entre 16 y 18 años, elegidos al azar de seis grupos de la escuela. Todos aceptaron participar de forma voluntaria y sus respuestas se mantuvieron anónimas.' },
    { h: 2, t: 'Instrumento' },
    { t: 'Se aplicó un cuestionario de 15 preguntas sobre el uso del celular, basado en las recomendaciones de Martínez Ruiz (2021) para elaborar instrumentos claros y breves. Las preguntas se revisaron con un grupo pequeño antes de aplicarlas.' },
  ],
  // referencias: id de la fuente (el texto se arma con las piezas correctas)
  referencias: ['articulo', 'libro2', 'video', 'libro1', 'web'],
};

const OPCIONES = {
  letra: [
    { v: 'Times New Roman', css: '"Times New Roman", Times, "Liberation Serif", serif' },
    { v: 'Arial', css: 'Arial, Helvetica, "Liberation Sans", sans-serif' },
    { v: 'Calibri', css: 'Calibri, Carlito, "Segoe UI", sans-serif' },
    { v: 'Georgia', css: 'Georgia, "DejaVu Serif", serif' },
    { v: 'Comic Sans MS', css: '"Comic Sans MS", "Comic Neue", "Chalkboard SE", cursive' },
    { v: 'Courier New', css: '"Courier New", Courier, monospace' },
  ],
  tam: [10, 11, 12, 14],
  inter: [1, 1.5, 2],
  margen: [1.27, 2, 2.54, 3],
  alinea: [['left', 'Izquierda'], ['justify', 'Justificado'], ['center', 'Centrado']],
  sangria: [0, 0.5, 1.27, 2.54],
  num: [['no', 'Ninguno'], ['ar', 'Arriba a la derecha'], ['ab', 'Abajo al centro']],
  enc: [['cn', 'Centrado y negrita'], ['in', 'Izquierda y negrita'], ['cc', 'Centrado y cursiva'], ['is', 'Izquierda y subrayado']],
  refs: [['no', 'Ninguna'], ['pl', 'Primera línea'], ['fr', 'Francesa']],
};

// combinaciones de letra y tamaño que acepta APA 7
const LETRA_OK = { 'Times New Roman': 12, Arial: 11, Calibri: 11, Georgia: 11 };

const INICIAL = {
  letra: 'Comic Sans MS', tam: 14, inter: 1, margen: 1.27, alinea: 'justify', sangria: 0,
  num: 'ab', enc1: 'is', enc2: 'cc', refs: 'no', negrita: false,
  ordenRefs: null, ordenPortada: ['autor', 'titulo', 'fecha', 'inst', 'prof', 'curso'],
};
const CORRECTO = {
  letra: 'Times New Roman', tam: 12, inter: 2, margen: 2.54, alinea: 'left', sangria: 1.27,
  num: 'ar', enc1: 'cn', enc2: 'in', refs: 'fr', negrita: true,
  ordenPortada: ['titulo', 'autor', 'inst', 'curso', 'prof', 'fecha'],
};
