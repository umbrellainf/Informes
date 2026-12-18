/* ============================================================
   CONFIGURACIÓN DE LA PÁGINA  (único archivo que se toca para
   cambiar la clave o agregar una planilla nueva)
   ============================================================ */
window.APP = {
  nombre: 'Planillas de mantenimiento',
  subtitulo: 'Mantenimiento Reactivo',

  /* CLAVE DE ACCESO. No está escrita en claro: es una huella (hash).
     Clave inicial: Ezeiza2026  → cambiala con clave.html (ver la guía). */
  claveSalt: 'ez-informes-v1',
  claveIter: 150000,
  claveHash: '3685c8203cd209c69b8495800cb7c0bb39a4024f6abd04fbd5383cccd4335c58',
  recordarDias: 30,

  /* PLANILLAS DEL MENÚ. Para sumar una nueva: copiá un bloque, cambiá los
     textos y el archivo, y agregá ese archivo a la lista de sw.js. */
 modulos: [
    { id: 'informes',  titulo: 'Informes diarios',            detalle: 'Informe de trabajo diario con fotos, ATS y descarga en Word o PDF.', url: 'informes.html',  icono: 'informe' },
    { id: 'solicitud', titulo: 'Solicitud de muestra de aceite', detalle: 'Planilla del laboratorio con los datos de cada equipo ya cargados.', url: 'solicitud.html', icono: 'aceite' },
    { id: 'consultas', titulo: 'Consultas', detalle: 'Planos, alarmas y puntos RTU de los CCSS.', url: 'consultas.html', icono: 'consultas' }
  ]
};
