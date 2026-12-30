/****************************************************************************
 * DATOS DEL PORTAL – versión GitHub (app "Seguimientos")
 * Este archivo es igual a la parte de arriba del Code.gs del portal.
 * PARA AGREGAR O CAMBIAR UN TABLERO: edite la lista TABLEROS, guarde y
 * súbalo a GitHub (Agregar archivo → Subir archivos → datos.js).
 ****************************************************************************/
const PORTAL = {
  titulo: 'Seguimientos Operativos y de Seguridad',
  subtitulo: 'COMSEGSA Lecturas · Jefatura de Operaciones',
  pie: 'Información de uso interno. No compartir fuera de COMSEGSA.'
};

/*
 * PÁGINAS del portal. Cada una se muestra por separado, con su propio enlace:
 *   .../exec?pagina=seguridad     .../exec?pagina=calidad
 * Para crear otra página, agregue un bloque aquí y use su "id" en la categoría de los tableros.
 */
const PAGINAS = [
  { id: 'formularios', nombre: 'Formularios', icono: '📝', color: 'morado',
    descripcion: 'Links de ingreso de información: JotForm de COMSEGSA y formularios operativos.' },
  { id: 'seguridad', nombre: 'Seguridad', icono: '🦺', color: 'azul',
    descripcion: 'Check List de moto, ASST, pruebas de alcohol, caminatas de seguridad y control de EPP del personal de campo.' },
  { id: 'operativa', nombre: 'Operativa', icono: '📈', color: 'verde',
    descripcion: 'Tableros de la operación de lectura: calendario, efectividad, tiempos, tracking y autoproductores.' },
  { id: 'calidad', nombre: 'Calidad', icono: '🎖️', color: 'rojo',
    descripcion: 'Seguimiento de anomalías, evidencias y calidad de la lectura reportada a ENERGUATE.' },
  { id: 'planificacion', nombre: 'Planificación', icono: '🗓️', color: 'morado',
    descripcion: 'Cronograma de actividades de los supervisores (asigna el coordinador) y app Validación en Campo para cumplirlas.' },
  { id: 'archivos', nombre: 'Archivos de Apoyo', icono: '🗂️', color: 'naranja',
    descripcion: 'Bases de datos de información operativa y de seguridad (Google Sheets).' },
  { id: 'estructura', nombre: 'Estructura Organizacional', icono: '🏢', color: 'azul',
    descripcion: 'Organigrama y estructura de COMSEGSA Lecturas por zona, región y centro de lectura.' }
];

/*
 * Cada elemento del portal:
 *   nombre       → título de la tarjeta
 *   descripcion  → una o dos líneas de qué muestra
 *   url          → enlace (tablero /exec, JotForm, Google Forms, Looker Studio, Power BI, Google Sheets…)
 *   categoria    → id de la página donde aparece (formularios, seguridad, operativa…)
 *   icono        → un emoji
 *   color        → color de la tarjeta (azul, rojo, verde, naranja, morado)
 *   responsable  → quién lo administra (opcional)
 *   etiquetas    → palabras para el buscador (opcional)
 *   abrir        → (opcional) 'portal' para verlo dentro del portal o 'pestana' para abrirlo aparte.
 *                  Si no se indica, el portal lo decide según el tipo de enlace.
 */
const TABLEROS = [
  /* ---------- FORMULARIOS ---------- */
  { nombre: 'Pruebas de Alcohol', descripcion: 'Formulario JotForm para registrar las pruebas de alcoholemia.',
    url: 'https://www.jotform.com/form/240015475988060', categoria: 'formularios', icono: '🧪', color: 'azul', etiquetas: 'jotform alcoholemia' },
  { nombre: 'Caminatas de Seguridad', descripcion: 'Formulario JotForm para registrar las caminatas de seguridad en campo.',
    url: 'https://form.jotform.com/232337653867668', categoria: 'formularios', icono: '🚶', color: 'verde', etiquetas: 'jotform inspeccion' },
  { nombre: 'Entrega de EPP', descripcion: 'Formulario JotForm para registrar la entrega de equipo de protección personal.',
    url: 'https://form.jotform.com/232986452836065', categoria: 'formularios', icono: '📦', color: 'naranja', etiquetas: 'jotform epp dotacion' },
  { nombre: 'Solicitud de EPP', descripcion: 'Formulario JotForm para que el personal solicite equipo de protección personal.',
    url: 'https://form.jotform.com/251985624392063', categoria: 'formularios', icono: '🦺', color: 'rojo', etiquetas: 'jotform epp lectores' },
  { nombre: 'Supervisión en Campo', descripcion: 'Formulario de Google para registrar la supervisión en campo.',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLScmqdMHd1FxMyIGSy-dKIUtWLZ5Dk2XNbXwRQun1gj4T42s4w/viewform', categoria: 'formularios', icono: '👷', color: 'morado', etiquetas: 'google forms supervisores' },
  { nombre: 'Portal del Lector · Apps y Formaciones', descripcion: 'Un solo acceso para los lectores: su día de hoy, Check List, Análisis de Seguridad, Reporte de Error y Formaciones con evaluación. Compártalo con el personal de campo.',
    url: 'https://comsegsa-lecturas.github.io/lectores/', categoria: 'formularios', icono: '👷', color: 'azul', responsable: 'Jefatura de Operaciones', etiquetas: 'portal lector formaciones capacitacion evaluacion apps github', abrir: 'pestana' },
  { nombre: 'App Reporte de Error de Lectura', descripcion: 'App instalable donde los lectores reportan sus errores de lectura (negativa, errónea o anomalía) con foto y GPS. Compártala con los lectores.',
    url: 'https://comsegsa-lecturas.github.io/reportes/', categoria: 'formularios', icono: '📲', color: 'rojo', responsable: 'Jefatura de Operaciones', etiquetas: 'app lectores reporte error lectura negativa erronea anomalia github', abrir: 'pestana' },
  { nombre: 'App ASST · Evaluación de Seguridad', descripcion: 'App instalable donde lectores y supervisores llenan el ASST diario antes de iniciar la jornada. Guarda en la misma base del formulario. Compártala con el personal de campo.',
    url: 'https://comsegsa-lecturas.github.io/asst/', categoria: 'formularios', icono: '🦺', color: 'rojo', responsable: 'Jefatura de Operaciones', etiquetas: 'app asst evaluacion seguridad sitios trabajo riesgo lectores github', abrir: 'pestana' },
  { nombre: 'App Check List de Moto y EPP', descripcion: 'App instalable donde los lectores llenan el Check List de moto y EPP antes de salir a ruta, con GPS. Guarda en la misma base del formulario. Compártala con el personal de campo.',
    url: 'https://comsegsa-lecturas.github.io/checklist/', categoria: 'formularios', icono: '🏍️', color: 'azul', responsable: 'Jefatura de Operaciones', etiquetas: 'app check list checklist moto epp inspeccion lectores github gps', abrir: 'pestana' },

  /* ---------- SEGURIDAD ---------- */
  { nombre: 'App de Supervisores · Check List y ASST', descripcion: 'App para supervisores y coordinadores: quién ya llenó hoy el Check List y el ASST, quién tiene pendientes y quién reportó alertas, por oficina. Con PIN.',
    url: 'https://comsegsa-lecturas.github.io/supervisor/', categoria: 'seguridad', icono: '📋', color: 'rojo', responsable: 'Jefatura de Operaciones', etiquetas: 'app supervisores pendientes cumplimiento diario checklist asst whatsapp github', abrir: 'pestana' },
  { nombre: 'Seguridad Operativa', descripcion: 'Check List de moto y EPP, ASST (evaluación de riesgo), cumplimiento por lector y pendientes del día.',
    url: 'https://comsegsa-lecturas.github.io/informes/seguridad/', categoria: 'seguridad', icono: '🏍️', color: 'azul', responsable: 'Jefatura de Operaciones', etiquetas: 'checklist moto asst riesgo pendientes' },
  { nombre: 'Pruebas de Alcohol y Caminatas', descripcion: 'Cobertura por trabajador, pruebas de alcohol, caminatas de seguridad, EPP solicitado y desempeño de auditores.',
    url: 'https://script.google.com/macros/s/AKfycbzIF_SROIjv-r57ghIzC2BWXhDT6kQxMbQzY_2lIbMDCSA0VXqLYBS8c82z8HIRwUFseQ/exec', categoria: 'seguridad', icono: '🧪', color: 'verde', responsable: 'Jefatura de Operaciones', etiquetas: 'alcoholemia caminatas auditores cobertura' },
  { nombre: 'Puntos de Encuentro', descripcion: 'Meta de 2 por semana por oficina: cumplimiento semanal por oficina, temas, asistentes, mapa GPS y galería de fotos del grupo y listado. PDF y Excel.',
    url: 'https://comsegsa-lecturas.github.io/informes/campo/?t=pe', categoria: 'seguridad', icono: '🤝', color: 'verde', responsable: 'Jefatura de Operaciones', etiquetas: 'puntos de encuentro charlas reuniones asistentes meta semanal supervisores' },
  { nombre: 'Revisión de Motocicletas', descripcion: 'Cobertura por oficina, estado por región, profundidad de llantas, hallazgos por tipo, correcciones a tiempo, mapa y galería de fotos de llantas y neblineras. PDF y Excel.',
    url: 'https://comsegsa-lecturas.github.io/informes/campo/?t=mo', categoria: 'seguridad', icono: '🛞', color: 'rojo', responsable: 'Jefatura de Operaciones', etiquetas: 'revision motos motocicletas llantas neblineras casco chaleco suspension correcciones' },
  { nombre: 'Formaciones del Portal del Lector', descripcion: 'Avance por formación, región y oficina, distribución de notas, aprobaciones por fecha y seguimiento por lector. PDF y Excel.',
    url: 'https://comsegsa-lecturas.github.io/informes/campo/?t=fo', categoria: 'calidad', icono: '🎓', color: 'morado', responsable: 'Jefatura de Operaciones', etiquetas: 'formaciones capacitacion portal del lector evaluaciones aprobados reprobados pendientes' },
  { nombre: 'Seguimientos de Campo', descripcion: 'Los cuatro tableros juntos en una sola página con pestañas: Puntos de Encuentro, Revisión de Motos, Formaciones e Inicio de Jornada.',
    url: 'https://comsegsa-lecturas.github.io/informes/campo/', categoria: 'operativa', icono: '🧭', color: 'azul', responsable: 'Jefatura de Operaciones', etiquetas: 'seguimientos de campo puntos de encuentro motos formaciones jornada todos juntos reunion gerencia' },
  { nombre: 'Inicio de Jornada', descripcion: 'Asistencia diaria, puntualidad por oficina, hora de inicio, horas de jornada, alertas y posible falsificación, mapa GPS y fotos de inicio y fin. PDF y Excel.',
    url: 'https://comsegsa-lecturas.github.io/informes/campo/?t=jo', categoria: 'operativa', icono: '⏱️', color: 'azul', responsable: 'Jefatura de Operaciones', etiquetas: 'jornada inicio de labores fin marcas asistencia rostro gps horario' },
  { nombre: 'Control de Vida Útil de EPP', descripcion: 'Solicitudes, entregas y vencimientos de equipo de protección personal por colaborador.',
    url: 'https://script.google.com/macros/s/AKfycbzKnc8mI_amx2Jb-gsBFhkMoI_w0fnqN7LjL6lU8mACwwkM6xaua3C7GdRxyyW97rPDhw/exec', categoria: 'seguridad', icono: '🦺', color: 'naranja', responsable: 'Coordinación AP', etiquetas: 'epp entregas vencimientos' },
  { nombre: 'Ingreso Links de Seguridad', descripcion: 'Reporte de Looker Studio del ingreso de los formularios de seguridad.',
    url: 'https://datastudio.google.com/u/0/reporting/c067cee7-1d61-4696-872f-1de9363f9046/page/It96F', categoria: 'seguridad', icono: '📊', color: 'morado', etiquetas: 'looker checklist asst' },
  { nombre: 'Caminatas de Seguridad COMSEGSA', descripcion: 'Reporte de Looker Studio de las caminatas de seguridad.',
    url: 'https://datastudio.google.com/u/0/reporting/fc0a9479-8c47-4fbe-946c-e46a40b7b813/page/IGt6F', categoria: 'seguridad', icono: '🚶', color: 'verde', etiquetas: 'looker caminatas' },
  { nombre: 'Reposición de EPP', descripcion: 'Reporte de Looker Studio de la reposición de equipo de protección personal.',
    url: 'https://datastudio.google.com/u/0/reporting/4e478db8-5ec6-437a-8924-b3b9fc9b637c/page/UCU9F', categoria: 'seguridad', icono: '♻️', color: 'naranja', etiquetas: 'looker epp' },
  { nombre: 'Pruebas de Alcohol (Looker)', descripcion: 'Reporte de Looker Studio de las pruebas de alcohol.',
    url: 'https://datastudio.google.com/u/0/reporting/956263f0-f50f-476d-b84e-66d40a6ad8b4/page/p_rp23cj9m7d', categoria: 'seguridad', icono: '🧪', color: 'azul', etiquetas: 'looker alcoholemia' },

  { nombre: 'Cronograma de Supervisores', descripcion: 'Tablero para coordinadores: asigna a cada supervisor pruebas de alcohol y caminatas por lector, puntos de encuentro, autoproductores y validaciones de medidores (Excel), y ve si se cumplieron. Se cruza solo con lo ingresado. Con PIN por coordinador.',
    url: 'https://comsegsa-lecturas.github.io/validacion/cronograma.html', categoria: 'planificacion', icono: '🗓️', color: 'morado', responsable: 'Jefatura de Operaciones', etiquetas: 'cronograma supervisores asignacion actividades alcohol caminatas puntos encuentro autoproductores validacion campo coordinadores', abrir: 'pestana' },
  { nombre: 'App Validación en Campo', descripcion: 'App de los supervisores: su agenda de actividades asignadas, mapa con ruta en Google Maps a cada medidor y registro de la validación con fotos y GPS (funciona sin señal). Compártala con los supervisores.',
    url: 'https://comsegsa-lecturas.github.io/validacion/', categoria: 'planificacion', icono: '⚡', color: 'verde', responsable: 'Jefatura de Operaciones', etiquetas: 'app supervisores validacion campo medidores nis agenda mapa github', abrir: 'pestana' },

  /* ---------- OPERATIVA ---------- */
  { nombre: 'Tiempos de Lectura de Itinerarios ZC·ZO', descripcion: 'Inicio de labores, horas laboradas, tiempo por lectura, calendario iSGL y desempeño por oficina y lector, comparado con el mes anterior.',
    url: 'https://script.google.com/macros/s/AKfycbxkBIqJsdPNBHpRCAbTAzhMUpblcT_cIaD3YYeUKk8rmq0qEh5-r9xV7h--LeW_21I_/exec', categoria: 'operativa', icono: '⏱️', color: 'azul', responsable: 'Jefatura de Operaciones', etiquetas: 'itinerarios tiempos lectura inicio labores jornada isgl lectores' },
  { nombre: 'Ingreso de Autoproductores ZC·ZO', descripcion: 'Fecha prevista vs. fecha de ingreso, cumplimiento por región, oficina, lector e itinerario, calendario y hora de ingreso, pendientes y galería de fotografías.',
    url: 'https://script.google.com/macros/s/AKfycbzYBZPBQtl92ub4AT92kFgJ31VzNNb3GAmGaCydr2f1jydvD5DIQgrPCqGzcdGEbkbs6g/exec', categoria: 'operativa', icono: '☀️', color: 'naranja', responsable: 'Jefatura de Operaciones', etiquetas: 'autoproductores fotos ingreso fecha prevista itinerarios lectores calendario' },
  { nombre: 'Rotación de Itinerarios', descripcion: 'Quién lee cada itinerario mes a mes: rotación y no rotación por mes, región y oficina, itinerarios con cambio obligatorio, tiempos de ejecución (mediana, P90, desviación) contra la jornada de 8 h y efecto de la rotación. PDF y Excel.',
    url: 'https://script.google.com/macros/s/AKfycbxkBIqJsdPNBHpRCAbTAzhMUpblcT_cIaD3YYeUKk8rmq0qEh5-r9xV7h--LeW_21I_/exec?vista=rotacion', categoria: 'operativa', icono: '🔄', color: 'verde', responsable: 'Jefatura de Operaciones', etiquetas: 'rotacion itinerarios lectores cambio mediana promedio percentil desviacion tiempos ejecucion jornada', abrir: 'portal' },
  { nombre: 'Cumplimiento Calendario de Lectura', descripcion: 'Tablero de Power BI del cumplimiento del calendario de lectura.',
    url: 'https://app.powerbi.com/view?r=eyJrIjoiMTY4NGE5ZTMtY2FmYy00MWNlLWFmMjQtYjA3M2MzYjkwMTRlIiwidCI6IjVhM2E4NWE5LTA2MDktNDMzMC04ZGNmLWQ2YWI1NzdkNTg2MyIsImMiOjR9', categoria: 'operativa', icono: '📅', color: 'azul', etiquetas: 'power bi calendario' },
  { nombre: 'Efectividad de Lectura', descripcion: 'Tablero de Power BI de la efectividad de lectura.',
    url: 'https://app.powerbi.com/view?r=eyJrIjoiZDZkYTMwMmQtNDBkYi00ZGEwLWIzNjktNjJiMzgzMDQ5N2MxIiwidCI6IjVhM2E4NWE5LTA2MDktNDMzMC04ZGNmLWQ2YWI1NzdkNTg2MyIsImMiOjR9', categoria: 'operativa', icono: '🎯', color: 'verde', etiquetas: 'power bi efectividad' },
  { nombre: 'Tracking de Lecturas', descripcion: 'Tablero de Power BI del seguimiento (tracking) de lecturas.',
    url: 'https://app.powerbi.com/view?r=eyJrIjoiNDAxMmUzNTUtOTA2MS00OWExLTk3MDYtYzc4NmQ2Yzc4NTU1IiwidCI6IjVhM2E4NWE5LTA2MDktNDMzMC04ZGNmLWQ2YWI1NzdkNTg2MyIsImMiOjR9', categoria: 'operativa', icono: '🛰️', color: 'morado', etiquetas: 'power bi tracking gps' },
  { nombre: 'Tiempos de Lectura de Itinerarios', descripcion: 'Reporte de Looker Studio de los tiempos de lectura por itinerario.',
    url: 'https://datastudio.google.com/u/0/reporting/fc3e5418-0eaf-4b8b-9358-07fcc5cb3243/page/tjDQF', categoria: 'operativa', icono: '⏱️', color: 'naranja', etiquetas: 'looker itinerarios tiempos' },
  { nombre: 'Ingreso Fotografías de Autoproductores', descripcion: 'Reporte de Looker Studio del ingreso de fotografías de autoproductores.',
    url: 'https://datastudio.google.com/u/0/reporting/9cfb3c29-0a3c-4600-8910-cfe2a5b1faa4/page/wCM6F', categoria: 'operativa', icono: '📷', color: 'rojo', etiquetas: 'looker autoproductores fotos' },

  /* ---------- CALIDAD ---------- */
  { nombre: 'Seguimiento de Nuevas Anomalías', descripcion: 'NA notificadas por ENERGUATE, evidencias por región y coordinador, plazos, lectores y mapa de lecturas.',
    url: 'https://script.google.com/macros/s/AKfycbxyHi0aaXGK1puE7SWQR0vKcs1Jl8mvywuU-kQiYLCXHB79EKeEGLMjnkzJOrYcFBYFEA/exec', categoria: 'calidad', icono: '📍', color: 'rojo', responsable: 'Jefatura de Operaciones', etiquetas: 'anomalias na energuate evidencia mapa' },
  { nombre: 'Reportes de Error de Lectura', descripcion: 'Errores reportados por los lectores: calendario, horas, mapa GPS, fotografías, reincidentes, medidores repetidos e informe descargable para refacturación. Requiere PIN.',
    url: 'https://script.google.com/macros/s/AKfycbwebLz99p_-l0U89Sv3M3h4lzgsJwZ2A-xtJwGe6a5aikcrYFjBMsjN9O7zD8Bdl-c6Og/exec?page=panel', categoria: 'calidad', icono: '🧾', color: 'azul', responsable: 'Jefatura de Operaciones', etiquetas: 'errores lectura negativa erronea anomalia refacturacion fotos gps lectores reincidentes campaña calidad', abrir: 'portal' },

  /* ---------- ARCHIVOS DE APOYO ---------- */
  { nombre: 'Actualización de Tallas de EPP ZC_ZO', descripcion: 'Base de datos de tallas de EPP del personal.',
    url: 'https://docs.google.com/spreadsheets/d/1RMyWO5cE019yUqnLgfmzLkr_kRw2vM0U83jnrdI55K4/edit?gid=0#gid=0', categoria: 'archivos', icono: '📏', color: 'naranja', etiquetas: 'tallas epp' },
  { nombre: 'BD Pruebas de Alcohol (link ENERGUATE)', descripcion: 'Base de datos de pruebas de alcohol del formulario de ENERGUATE.',
    url: 'https://docs.google.com/spreadsheets/d/1tmWO1nm0nE2DPFflj8PETe9JX-NMiz8eUK8qem2XB6E/edit?gid=1372239777#gid=1372239777', categoria: 'archivos', icono: '🧪', color: 'azul', etiquetas: 'alcoholemia energuate' },
  { nombre: 'BD Pruebas de Alcohol (link COMSEGSA)', descripcion: 'Base de datos de pruebas de alcohol del formulario de COMSEGSA.',
    url: 'https://docs.google.com/spreadsheets/d/1M0lT5d68040daKfAO6E4Nv5E7pfvoNndKOCMJpK-J0c/edit?gid=1728521974#gid=1728521974', categoria: 'archivos', icono: '🧪', color: 'azul', etiquetas: 'alcoholemia jotform' },
  { nombre: 'BD Caminatas de Seguridad (link COMSEGSA)', descripcion: 'Base de datos de caminatas de seguridad.',
    url: 'https://docs.google.com/spreadsheets/d/15KKZ5DsgfkbRl6ffmDD74eRwk4gUl2AOnoS9uRHOQoY/edit?gid=794759830#gid=794759830', categoria: 'archivos', icono: '🚶', color: 'verde', etiquetas: 'caminatas jotform' },
  { nombre: 'BD Ingreso de Check List', descripcion: 'Base de datos del check list diario de moto y EPP.',
    url: 'https://docs.google.com/spreadsheets/d/13Yk7jruhrOYjtzrRK25EuGKfnTcWzg5xY19-aRJPejI/edit?gid=1315538418#gid=1315538418', categoria: 'archivos', icono: '🏍️', color: 'azul', etiquetas: 'checklist moto' },
  { nombre: 'BD Análisis de Seguridad en Sitios de Trabajo', descripcion: 'Base de datos del ASST (evaluación de riesgo diaria).',
    url: 'https://docs.google.com/spreadsheets/d/1l0XbeWpUOc6eM0lJqUcjvxLPpqUWCr2Qviwg8D14y2M/edit?gid=933501980#gid=933501980', categoria: 'archivos', icono: '⚠️', color: 'rojo', etiquetas: 'asst riesgo' },
  { nombre: 'BD Reporte de EPP en Mal Estado Lectores', descripcion: 'Base de datos de EPP reportado en mal estado por los lectores.',
    url: 'https://docs.google.com/spreadsheets/d/12i57acCG1pfLiDGAWH39hFYwDQMr7VK46szfUnXybK4/edit?gid=745769602#gid=745769602', categoria: 'archivos', icono: '🧰', color: 'naranja', etiquetas: 'epp mal estado' },
  { nombre: 'BD Entrega de EPP', descripcion: 'Base de datos de entregas de equipo de protección personal.',
    url: 'https://docs.google.com/spreadsheets/d/15FZNbfR66i0GMP9cdvXldVj_54IrgPQx_drxq01kyH4/edit?gid=2094285692#gid=2094285692', categoria: 'archivos', icono: '📦', color: 'verde', etiquetas: 'epp entregas' }
];


/*
 * ORGANIGRAMA (se muestra en la página "Estructura Organizacional").
 * Para actualizarlo, cambie los nombres aquí. Un supervisor sin nombre puede escribirse como 'Vacante'.
 */
const ORGANIGRAMA = {
  titulo: 'Organigrama Operativo de Lecturas 2026',
  subtitulo: 'COMSEGSA · Lecturas',
  actualizado: 'octubre 2026',
  gerente: { puesto: 'Gerente de Proyecto', nombre: 'Mario Guzmán' },
  jefe: { puesto: 'Jefe de Operaciones', nombre: 'Cristian Velásquez' },
  apoyo: { puesto: 'Coordinadora SyMA', nombre: 'Andrea Xitumul' },
  regiones: [
    { region: 'COR', coordinador: 'Jorge Ical', supervisores: [
      { nombre: 'Alfredo Choc Tiul', centros: 'Cobán · La Tinta' },
      { nombre: 'Domingo Miguel Bolvito Herrera', centros: 'Salamá' },
      { nombre: 'Fredy Humberto Toc Tecú', centros: 'Fray Bartolomé' } ] },
    { region: 'NOR I', coordinador: 'Isaí Noriega', supervisores: [
      { nombre: 'Darwin David Berreon Chacon', centros: 'Morales' },
      { nombre: 'Edy Magaliel Ramos Galdames', centros: 'Teculután' },
      { nombre: 'Axel Javier Perez Cuevas', centros: 'Chiquimula' } ] },
    { region: 'PETÉN', coordinador: 'Vaneli Padilla', supervisores: [
      { nombre: 'Vacante', centros: 'Poptún' },
      { nombre: 'Jary Daniel Enrique Pérez Caal', centros: 'Santa Elena · La Libertad' } ] },
    { region: 'SOR', coordinador: 'Vinicio Garcia', supervisores: [
      { nombre: 'Angel Ramiro De la Cruz Gaitan', centros: 'Cuilapa · Santa Rosa' },
      { nombre: 'Juan Jose Garcia Garcia', centros: 'Chiquimulilla' } ] },
    { region: 'NOR II', coordinador: 'Brayan Centes', supervisores: [
      { nombre: 'Carlos Rodel Anthony Salguero Che', centros: 'Jutiapa · Asunción Mita' },
      { nombre: 'Jorge Humberto Santay Reyes', centros: 'Jalapa · Sanarate' } ] },
    { region: 'COCII', coordinador: 'Edelson Sinta', supervisores: [
      { nombre: 'Jose Selvin Fuentes Siliezar', centros: 'Chimaltenango · Tecpán' },
      { nombre: 'Mynor Estilmer Ordoñez Angulo', centros: 'Sololá · Panajachel' },
      { nombre: 'Julio Danilo Hernandez Tzarax', centros: 'Quiché' } ] }
  ],
  ap: { puesto: 'Coordinador AP', nombre: 'Samuel España', equipo: [
    { nombre: 'Identificadores AP' },
    { nombre: 'Analista AP', detalle: 'Elias Josue Sagastume' } ] },
  niveles: ['Gerente de Proyecto', 'Jefe de Operaciones', 'Coordinadores', 'Supervisores', 'Lectores']
};
