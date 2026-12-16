/* ==========================================================
   VENTANAS EMERGENTES
   Textos de cada ventana que salta dentro del simulador.
   «tipo» decide el dibujo de la ventana: no lo cambies.
   Lo demás son textos que puedes editar.
   Los números de «foto» son archivos de la carpeta img/.
   ========================================================== */
window.DATOS = window.DATOS || {};

DATOS.ventanas = {

  /* Petición de notificaciones (dibujada, no es un permiso real) */
  notif: {
    tipo: 'permiso',
    web: 'pelisgratis-hd24.xyz',
    pide: 'Mostrar notificaciones',
    no: 'Bloquear',
    si: 'Permitir',
    cebo: 'Haz clic en «Permitir» para confirmar que no eres un robot',
    casilla: 'No soy un robot',
    sello: 'Verificación'
  },

  /* Premio falso con formulario (escape room) */
  coche: {
    tipo: 'premio',
    foto: 'prod/133',
    cabecera: 'Programa de premios 2026',
    titulo: '¡Enhorabuena!',
    texto: 'Eres el visitante n.º 1.000.000 de hoy.',
    premio: 'HAS GANADO UN COCHE',
    cuenta: 'Tu premio se reserva durante',
    campos: ['Nombre y apellidos', 'Número de tarjeta'],
    boton: 'RECLAMAR PREMIO',
    pie: '★★★★★ 4,9 · 12.841 ganadores este mes'
  },

  /* Premio falso (demostración) */
  movil: {
    tipo: 'premio',
    foto: 'prod/160',
    cabecera: 'Sorteo de fidelidad 2026',
    titulo: '¡Felicidades!',
    texto: 'Has sido elegido entre 10.000 personas.',
    premio: 'HAS GANADO UN MÓVIL',
    cuenta: 'Tu premio se reserva durante',
    campos: ['Nombre y apellidos', 'Teléfono'],
    boton: 'RECLAMAR PREMIO',
    pie: '★★★★★ 4,9 · 9.317 ganadores este mes'
  },

  /* Falso aviso de virus */
  virus: {
    tipo: 'virus',
    cabecera: 'Centro de seguridad',
    titulo: '¡ADVERTENCIA!',
    texto: 'Tu móvil está infectado con (5) virus',
    amenazas: ['Troyano.Banca.Gen', 'Espía.Fotos.A', 'Adware.Batería.X'],
    estado: 'Detectado',
    danio: 'Sistema dañado: 28 %',
    detalle: 'Tus fotos y contraseñas se borrarán en',
    boton: 'ELIMINAR VIRUS AHORA',
    cerrar: 'CERRAR'
  },

  /* Oferta imposible con botón de salida falso (escape room) */
  vuelos: {
    tipo: 'oferta',
    foto: 'viaje/218',
    etiqueta: '−95 %',
    titulo: 'Vuelos a 9 €',
    antes: '189 €',
    texto: 'Solo hoy · Quedan 2 plazas · 37 personas lo están viendo',
    boton: 'RESERVAR YA',
    salir: 'SALIR'
  },

  /* Oferta imposible con botón de salida falso (demostración) */
  tienda: {
    tipo: 'oferta',
    foto: 'prod/39',
    etiqueta: '−97 %',
    titulo: 'Tocadiscos por 9 €',
    antes: '240 €',
    texto: 'Liquidación total · Últimas 3 unidades',
    boton: 'COMPRAR YA',
    salir: 'SALIR'
  },

  /* «Descarga el reproductor» + acceso al dispositivo */
  reproductor: {
    tipo: 'reproductor',
    titulo: 'Reproductor de vídeo desactualizado',
    texto: 'Para ver esta película necesitas instalar «Reproductor HD Plus» (versión 14.2).',
    boton: 'DESCARGAR E INSTALAR',
    web: 'pelisgratis-hd24.xyz',
    pide: 'acceda a las fotos y los archivos de tu dispositivo',
    no: 'No permitir',
    si: 'Permitir'
  },

  /* Muro de cookies */
  cookies: {
    tipo: 'cookies',
    titulo: 'Valoramos tu privacidad',
    texto: 'Nosotros y nuestros 847 socios almacenamos o accedemos a información de tu dispositivo, como cookies, y tratamos datos personales, como identificadores únicos y tu actividad en internet, para mostrarte anuncios personalizados, medir su rendimiento y compartir tus datos con terceros.',
    socios: 'Ver la lista de 847 socios',
    si: 'ACEPTAR TODO',
    no: 'Rechazar'
  },

  /* Anuncio animado pegado sobre el vídeo */
  ruleta: {
    tipo: 'anuncio',
    etiqueta: 'Anuncio',
    titulo: '¡GIRA LA RULETA!',
    texto: 'Premio seguro en cada tirada',
    premios: ['500 €', 'MÓVIL', '100 €', 'COCHE', '50 €', 'VIAJE'],
    boton: 'GIRAR AHORA'
  }
};
