/* ==========================================================
   ESCAPE ROOM («Ahora tú»)
   Secuencia de capas, de la de ARRIBA a la de ABAJO.
   La persona las resuelve en este orden.

   En cada capa:
     ventana  : nombre de la ventana (definida en ventanas.js)
     refuerzo : frase al acertar (+1)
     trampas  : explicación de cada trampa al fallar (−1)
   Puedes cambiar los textos y el orden de las capas.
   ========================================================== */
window.DATOS = window.DATOS || {};

DATOS.reto = {

  /* Pestañas que se abren solas al pulsar el play */
  pestanasSolas: ['viajes', 'tienda'],

  capas: [
    {
      ventana: 'notif',
      refuerzo: '¡Muy bien! A una web desconocida, ningún permiso.',
      trampas: {
        permitir: 'Has pulsado «Permitir». Así la web podría llenarte el móvil de avisos y anuncios a todas horas. Lo de «no eres un robot» era un engaño. Lo seguro es «Bloquear».'
      }
    },
    {
      ventana: 'coche',
      refuerzo: '¡Eso es! Has encontrado la X pequeña.',
      trampas: {
        reclamar: 'Nadie regala un coche por entrar en una web. Quieren tus datos y los de tu tarjeta. Busca la X pequeña de la esquina.',
        formulario: 'Nunca escribas tus datos ni tu tarjeta en una ventana que ha saltado sola. Busca la X pequeña de la esquina.'
      }
    },
    {
      ventana: 'virus',
      refuerzo: '¡Perfecto! Los avisos de virus de una web son falsos.',
      trampas: {
        limpiar: 'Una página web no puede saber si tu móvil tiene virus. Ese botón instala algo dañino o te lleva a pagar. Busca la X pequeña.',
        cerrar: 'Ese «CERRAR» tan grande es parte del anuncio. La X de verdad es pequeña y está en una esquina.'
      }
    },
    {
      ventana: 'vuelos',
      refuerzo: '¡Bien visto! No has picado con la puerta.',
      trampas: {
        puerta: 'La puerta y el letrero de «SALIR» son un dibujo del anuncio. No cierran nada: abren otra página. Busca la X pequeña.',
        comprar: 'Un vuelo a 9 euros en una ventana que salta sola es un cebo para quedarse con tu dinero. Busca la X pequeña.'
      }
    },
    {
      ventana: 'reproductor',
      refuerzo: '¡Genial! Ni descargas ni permisos.',
      trampas: {
        descargar: 'No descargues programas que te pide una web desconocida. Suelen traer virus. Para ver un vídeo no hace falta instalar nada.',
        permitir: 'Has dado acceso a tus fotos y archivos a una web desconocida. Pulsa siempre «No permitir».'
      }
    },
    {
      ventana: 'cookies',
      refuerzo: '¡Muy bien! «Rechazar» era la buena.',
      trampas: {
        aceptar: 'Con «Aceptar todas» dejas que esta web y cientos de empresas sigan lo que haces. En webs así, busca «Rechazar», aunque esté en pequeño.'
      }
    },
    {
      ventana: 'ruleta',
      refuerzo: '¡Fenomenal! Ya no queda ninguna ventana.',
      trampas: {
        anuncio: 'Has tocado el anuncio. Los anuncios animados solo se cierran con su X pequeña.'
      }
    }
  ],

  /* Última prueba: salir de la web */
  salida: {
    refuerzo: '¡Enhorabuena! Has salido de la trampa.',
    trampas: {
      seguir: 'Sigues dentro de la web trampa. Aquí cualquier botón puede abrir más anuncios. Sal con la flecha de atrás o cerrando la pestaña.'
    }
  },

  /* Lo que se ve en el móvil al caer en una trampa */
  consecuencia: {
    url: 'super-premios-777.top',
    titulo: '¡GIRA Y GANA UN PREMIO SEGURO!',
    texto: 'Se ha abierto otra página de anuncios'
  },

  textoError: 'Era una trampa.',
  textoDespuesError: 'Ya la hemos cerrado por ti. Inténtalo otra vez.',
  botonSeguir: 'Seguir ▶',

  /* Pistas (no puntúan) */
  pistaInicio: 'Entra en una película y pulsa el play.',
  pistaPlay: 'Ahora pulsa el play para ver la película.',
  pistaAntesDePlay: 'Primero entra en una película y pulsa el play.',
  pistaCaos: '¡Menudo lío! Tranquilidad. Empieza por la ventana que está encima de todas.',
  pistaTapado: 'Primero quita las ventanas, una a una. Empieza por la de arriba.',
  pistaSalida: 'Ahora sal de esta web por una salida segura.',
  pistaSigueDentro: 'Bien, pero sigues dentro de la web de películas. Pulsa atrás otra vez o cierra la pestaña.',
  pistaOtraPestana: 'Una menos. Falta cerrar la pestaña de las películas.'
};
