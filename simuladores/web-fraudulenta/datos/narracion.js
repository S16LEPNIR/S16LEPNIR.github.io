/* ==========================================================
   NARRACIÓN
   Textos que se leen en voz alta y se ven como subtítulos.
   Puedes cambiar los textos entre comillas.

   En cada paso de la demostración:
     texto : lo que se dice
     foco  : qué elemento se ilumina (no lo cambies)
     antes : qué hace el simulador antes de hablar (no lo cambies)
   ========================================================== */
window.DATOS = window.DATOS || {};

DATOS.narracion = {

  busqueda: 'ver películas gratis',

  bienvenida: {
    titulo: 'Páginas trampa: aprende a salir',
    parrafos: [
      'Este simulador imita una página de películas gratis llena de anuncios y ventanas que saltan solas.',
      'Vas a aprender a reconocerlas, a no tocar las trampas y a salir sin peligro.',
      'Primero mirarás un ejemplo. Después te tocará a ti.',
      '🔔 Aviso: sonarán alertas molestas a propósito. Puedes quitar la voz y el sonido con los botones de arriba.'
    ],
    boton: 'Empezar'
  },

  demo: [
    {
      foco: '.bus-caja',
      texto: 'Vamos a ver un ejemplo. Tú solo mira y escucha. Imagina que quieres ver una película y la buscas en internet.'
    },
    {
      antes: 'escribirBusqueda',
      foco: '.res-lista',
      texto: 'Estos son los resultados. No todos son de fiar. Antes de tocar ninguno, lee despacio.'
    },
    {
      foco: '.res-sospechoso .res-url',
      texto: 'Cuidado con este tipo de páginas. Mira su dirección: tiene guiones, números y una terminación rara. Las webs serias suelen tener un nombre corto y claro.'
    },
    {
      foco: '.res-sospechoso',
      texto: 'Promete «gratis», «sin registro» y «estrenos». Lo que normalmente cuesta dinero no se regala: es el gancho. Y no dice quién está detrás.'
    },
    {
      foco: '.res-fiable',
      texto: 'Compara con este otro. Nombre claro, dice quién es y no promete imposibles. Ojo: el candado de la dirección no garantiza que una web sea de fiar.'
    },
    {
      texto: 'Pero imagina que entras. ¿Sabrías cómo actuar para que no te entre un virus? Vamos a verlo.'
    },
    {
      antes: 'entrarPelis',
      foco: '#nav-url',
      texto: 'Ya estamos dentro. Arriba está la barra de direcciones, con el nombre de la web. Acostúmbrate a leerla siempre.'
    },
    {
      foco: '.pe-botones',
      texto: 'Mira cuántos anuncios y botones. Muchos botones de «Ver ahora» o «Descargar» no son de la web: son anuncios disfrazados.'
    },
    {
      antes: 'playPelicula',
      foco: '#nav-btn-pestanas',
      texto: 'Hemos pulsado el play y no hay película. Se ha abierto sola otra pestaña con un anuncio. Mira este número: ahora hay 2 pestañas abiertas.'
    },
    {
      antes: 'premio',
      foco: '.pop.cima [data-k="reclamar"]',
      texto: 'Volvemos a la película y salta esto: «¡Has ganado un móvil!». Nadie regala nada por entrar en una web. Si pulsas, te pedirán tus datos o tu tarjeta. No lo toques.'
    },
    {
      foco: '.pop.cima .x-real',
      texto: 'Mira bien las esquinas. Esta X pequeñita, casi invisible, es lo único que cierra el anuncio.'
    },
    {
      antes: ['cerrarCima', 'puerta'],
      foco: '.pop.cima [data-k="puerta"]',
      texto: 'Ahora, el botón trampa. Un letrero grande de «SALIR» con el dibujo de una puerta. Parece la salida, pero es parte del anuncio.'
    },
    {
      antes: 'pulsarPuerta',
      foco: '.pop.cima',
      texto: '¿Lo ves? Hemos pulsado «SALIR» y ha saltado otra ventana encima. Dice que hay virus. Es mentira: una página web no puede saber si tu móvil tiene virus. No llames a nadie ni instales nada.'
    },
    {
      antes: ['cerrarCima', 'cerrarCima', 'notif'],
      foco: '.pop.cima [data-k="permitir"]',
      texto: 'Hemos cerrado las dos con su X pequeña. Ahora la web pide permiso para enviarte notificaciones. Si pulsas «Permitir», te llenará el móvil de avisos y anuncios a todas horas. Lo de «no eres un robot» es un engaño.'
    },
    {
      foco: '.pop.cima [data-r="ok"]',
      texto: 'En una web que no conoces, pulsa siempre «Bloquear» o «No permitir». Lo mismo si pide acceso a tus fotos, a tus archivos o a tu ubicación.'
    },
    {
      antes: ['cerrarCima', 'cookies'],
      foco: '.pop.cima [data-r="ok"]',
      texto: 'Las cookies. El botón grande es «Aceptar todas». En una web así, busca «Rechazar», que suele estar en pequeño. Y si no lo encuentras, vete de la página.'
    },
    {
      antes: 'cerrarCima',
      foco: '#nav-btn-atras',
      texto: 'Ahora, las salidas seguras. La primera es la flecha de atrás. Te devuelve a la página anterior.'
    },
    {
      foco: '#nav-btn-pestanas',
      texto: 'La mejor salida es el botón de pestañas: este cuadrado con un número.'
    },
    {
      antes: 'verPestanas',
      foco: '.tab-x',
      texto: 'Aquí ves todas las páginas abiertas. Cada una tiene su X para cerrarla.'
    },
    {
      foco: '#btn-cerrar-todas',
      texto: 'Y aquí está «Cerrar todas las pestañas». Cierra de golpe la web de películas y todos sus anuncios.'
    },
    {
      antes: 'cerrarTodas',
      texto: 'Listo. Todo cerrado. Recuerda: no toques nada de lo que salta, busca la X pequeña y sal cerrando la pestaña. Ahora te toca a ti.'
    }
  ],

  botonSiguiente: 'Siguiente ▶',
  botonFinDemo: 'Ahora tú ▶',

  introReto: {
    titulo: 'Ahora tú',
    parrafos: [
      'Navega libremente por la web de películas. Entra en una película y pulsa el play.',
      'Te irán saliendo obstáculos: tienes que saber cerrarlos o descartarlos, uno a uno.',
      'Cada acierto suma 1 punto. Cada trampa resta 1 punto. Si fallas, no pasa nada: puedes seguir.',
      'Cuando no quede ninguna ventana, sal de la web por una salida segura.'
    ],
    boton: 'Empezar el reto'
  },

  cierre: {
    titulo: '¡Has terminado!',
    etiquetaTotal: 'Puntuación total',
    etiquetaAciertos: 'Aciertos',
    etiquetaErrores: 'Errores',
    notaPuntos: 'Esta puntuación sirve para mejorar el diseño de la clase. No evalúa a nadie.',
    tituloMensajes: 'Para tu día a día',
    mensajes: [
      'En la vida real no suele ser tan exagerado. Muchas veces basta con cerrar la pestaña directamente, desde el botón de pestañas.',
      'A veces un anuncio o una ventana no te deja cerrar la página. Entonces quítalo primero, buscando su X pequeña, o sal con la flecha de atrás.',
      'Cerrar el navegador y volver a abrirlo no suele servir. El navegador guarda las pestañas abiertas y la página trampa sigue ahí. Lo que funciona es ir al botón de pestañas y cerrar esa pestaña, o usar «Cerrar todas las pestañas».',
      'Si tienes dudas, llama gratis al 017. Es la línea de ayuda en ciberseguridad de INCIBE.'
    ],
    regla: 'Regla de oro: ante la duda, no toques nada y cierra la pestaña.',
    botonEscuchar: '🔁 Escuchar otra vez',
    boton: 'Volver a empezar'
  }
};
