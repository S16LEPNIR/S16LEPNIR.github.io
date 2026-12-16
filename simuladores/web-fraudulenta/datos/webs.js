/* ==========================================================
   WEBS INVENTADAS
   Aquí están los textos de las páginas simuladas.
   Puedes cambiar cualquier texto entre comillas.
   Todo es inventado: no pongas marcas ni webs reales.
   Los números de «foto» son nombres de archivo de la carpeta img/.
   ========================================================== */
window.DATOS = window.DATOS || {};

DATOS.webs = {

  buscador: {
    nombre: 'Buscolín',
    url: 'www.buscolin.es',
    boton: 'Buscar',
    boton2: 'Búsqueda rápida',
    pais: 'España',
    pie: ['Privacidad', 'Condiciones', 'Ayuda']
  },

  resultados: {
    pestanas: ['Todo', 'Vídeos', 'Imágenes', 'Noticias', 'Más'],
    resumen: 'Cerca de 1.230.000 resultados (0,38 segundos)',
    preguntas: ['¿Dónde ver películas gratis y legal?', '¿Es seguro ver películas en páginas gratuitas?', '¿Qué pasa si entro en una web pirata?'],
    lista: [
      {
        clase: 'res-sospechoso',
        sitio: 'PelisGratisHD24',
        url: 'pelisgratis-hd24.xyz',
        ruta: 'estrenos-2026-gratis',
        color: '#e50914',
        titulo: 'PelisGratisHD24 ✅ Ver películas GRATIS online SIN REGISTRO',
        texto: 'ESTRENOS 2026 en HD y 4K. Películas completas gratis, sin registro y sin pagar. ¡¡Entra ya!! Descarga 1 link.',
        minis: true,
        enlaces: ['Estrenos 2026', 'Películas 4K', 'Sin registro']
      },
      {
        clase: 'res-fiable',
        sitio: 'Filmoteca Municipal de Valdearroyo',
        url: 'filmoteca.valdearroyo.es',
        ruta: 'cine-en-casa',
        color: '#1b5e20',
        titulo: 'Filmoteca Municipal de Valdearroyo · Cine clásico gratuito',
        texto: 'Servicio público del Ayuntamiento de Valdearroyo. Películas clásicas libres de derechos para ver en casa. Aviso legal y contacto.'
      },
      {
        clase: '',
        sitio: 'estrenos4k-full',
        url: 'estrenos4k-full.online-pelis.biz',
        ruta: 'descargar',
        color: '#6a1b9a',
        titulo: 'ESTRENOS 4K GRATIS!!! descargar peliculas completas 1 link',
        texto: 'Descarga directa 1 link sin esperas todas las peliculas de cartelera gratis full hd latino castellano mega'
      },
      {
        clase: '',
        sitio: 'CineClub en Casa',
        url: 'cineclubencasa.es',
        ruta: 'catalogo',
        color: '#0d47a1',
        titulo: 'CineClub en Casa · Películas y series por suscripción',
        texto: 'Catálogo legal de cine y series. Prueba de 7 días. Consulta precios y condiciones.'
      },
      {
        clase: '',
        sitio: 'Consumidor Informado',
        url: 'consumidor-informado.es',
        ruta: 'guias › internet',
        color: '#ef6c00',
        titulo: '¿Es seguro ver películas gratis en internet? Guía rápida',
        texto: '12 mar 2026 — Qué riesgos tienen las webs de películas gratis y cómo reconocerlas antes de entrar.'
      }
    ]
  },

  pelis: {
    nombre: 'PelisGratisHD24',
    url: 'pelisgratis-hd24.xyz',
    menu: ['Inicio', 'Estrenos', 'Películas', 'Series', 'Top 2026', '4K', 'Géneros'],
    generos: ['Acción', 'Aventura', 'Comedia', 'Drama', 'Terror', 'Romance', 'Suspense', 'Familiar', 'Documental', 'Ciencia ficción'],
    anuncioBanda: { titulo: '¡Felicidades! Eres el visitante n.º 1.000.000', texto: 'Has sido seleccionado para ganar un móvil', boton: 'RECLAMAR', foto: 160 },
    botones: ['VER AHORA EN HD', 'DESCARGAR GRATIS'],
    tituloLista: 'Últimos estrenos',
    tituloLista2: 'Más vistas hoy',
    tituloTop: 'Top de la semana',
    anuncioCaja: { titulo: 'Vuelos desde 9 €', texto: 'Solo hoy · Últimas plazas', boton: 'VER OFERTA', foto: 218 },
    anuncioCaja2: { titulo: 'Liquidación −95 %', texto: 'Móviles, tocadiscos y zapatos desde 3 €', boton: 'COMPRAR', foto: 39 },
    anuncioPie: 'Tu conexión es lenta · Acelera tu móvil GRATIS',
    heroes: [3, 8, 13],
    /* estilo de carátula: bebas · anton · playfair · cinzel · marker */
    lista: [
      { titulo: 'La última farola', foto: 232, genero: 'Drama', dur: '1 h 52 min', nota: '8,9', estilo: 'playfair', lema: 'Alguien tiene que apagar la luz', sinopsis: 'Un farolero a punto de jubilarse recorre por última vez las calles de su barrio la noche más fría del invierno.' },
      { titulo: 'Operación Garbanzo', foto: 111, genero: 'Comedia', dur: '1 h 38 min', nota: '8,4', estilo: 'marker', lema: 'El golpe del siglo… pasado', sinopsis: 'Cuatro jubilados deciden recuperar el coche que les embargaron con el plan más disparatado de la historia.' },
      { titulo: 'Mar de fondo', foto: 295, genero: 'Suspense', dur: '2 h 04 min', nota: '9,1', estilo: 'bebas', lema: 'Lo que el mar se lleva, vuelve', sinopsis: 'Tras un temporal, un pueblo pesquero descubre en la playa algo que nadie quiere reconocer.' },
      { titulo: 'El tren de las 7:15', foto: 220, genero: 'Thriller', dur: '1 h 47 min', nota: '9,3', estilo: 'anton', lema: 'Nunca llegó a su destino', sinopsis: 'Una revisora descubre que un vagón de su tren no figura en ningún registro. Y no está vacío.' },
      { titulo: 'Trufa, un perro con suerte', foto: 237, genero: 'Familiar', dur: '1 h 29 min', nota: '8,7', estilo: 'marker', lema: 'El mejor amigo del lío', sinopsis: 'Un perro abandonado encuentra un billete de lotería premiado y una familia que no lo esperaba.' },
      { titulo: 'Noche de verbena', foto: 407, genero: 'Romance', dur: '1 h 41 min', nota: '8,2', estilo: 'playfair', lema: 'Una noche basta', sinopsis: 'Dos desconocidos se reencuentran cada año en la verbena del pueblo, hasta que uno de los dos no aparece.' },
      { titulo: 'El faro dormido', foto: 58, genero: 'Misterio', dur: '1 h 58 min', nota: '9,0', estilo: 'cinzel', lema: 'Su luz no se apagó sola', sinopsis: 'Un inspector viaja a una isla para averiguar por qué el faro lleva tres noches sin encenderse.' },
      { titulo: 'Siete minutos', foto: 181, genero: 'Acción', dur: '1 h 34 min', nota: '8,8', estilo: 'anton', lema: 'El tiempo corre', sinopsis: 'Un relojero recibe una llamada: tiene siete minutos para desactivar algo que él mismo fabricó.' },
      { titulo: 'Velocidad límite', foto: 352, genero: 'Acción', dur: '2 h 11 min', nota: '9,4', estilo: 'bebas', lema: 'No levantes el pie', sinopsis: 'Una conductora de ambulancias se ve atrapada en una persecución que cruza la ciudad de punta a punta.' },
      { titulo: 'La cumbre', foto: 256, genero: 'Aventura', dur: '2 h 02 min', nota: '8,6', estilo: 'cinzel', lema: 'Arriba solo queda el silencio', sinopsis: 'Dos hermanas intentan terminar la ascensión que su padre dejó a medias treinta años atrás.' },
      { titulo: 'Territorio salvaje', foto: 219, genero: 'Documental', dur: '1 h 26 min', nota: '9,2', estilo: 'bebas', lema: 'Ellos estaban antes', sinopsis: 'Un año siguiendo a un leopardo solitario por la sabana, contado paso a paso.' },
      { titulo: 'La última gira', foto: 158, genero: 'Musical', dur: '1 h 55 min', nota: '8,5', estilo: 'anton', lema: 'Una canción más', sinopsis: 'Una banda olvidada vuelve a la carretera para tocar el concierto que nunca llegó a dar.' },
      { titulo: 'Niebla en la vía', foto: 227, genero: 'Terror', dur: '1 h 43 min', nota: '8,1', estilo: 'cinzel', lema: 'No sigas las vías', sinopsis: 'Cinco amigos se pierden en un bosque donde una vía abandonada parece cambiar de sitio cada noche.' },
      { titulo: 'Medianoche en el puente', foto: 249, genero: 'Romance', dur: '1 h 49 min', nota: '8,3', estilo: 'playfair', lema: 'Te espero al otro lado', sinopsis: 'Una taxista y un músico callejero comparten el mismo puente, pero nunca a la misma hora.' },
      { titulo: 'El túnel', foto: 137, genero: 'Ciencia ficción', dur: '2 h 08 min', nota: '9,0', estilo: 'bebas', lema: 'La salida no es el final', sinopsis: 'Unos obreros encuentran un túnel que no aparece en ningún plano. Al otro lado, todo es casi igual.' },
      { titulo: 'Más alto que el miedo', foto: 401, genero: 'Aventura', dur: '1 h 37 min', nota: '8,4', estilo: 'marker', lema: 'Suelta lastre', sinopsis: 'Un abuelo y su nieta cruzan el país en globo para cumplir una promesa.' },
      { titulo: 'La carta que no envié', foto: 403, genero: 'Drama', dur: '1 h 51 min', nota: '8,8', estilo: 'playfair', lema: 'Cincuenta años tarde', sinopsis: 'Al vaciar la casa familiar, una mujer encuentra una carta escrita a máquina dirigida a ella.' },
      { titulo: 'Ciudad sin sueño', foto: 238, genero: 'Cine negro', dur: '1 h 59 min', nota: '9,1', estilo: 'anton', lema: 'Aquí nadie duerme tranquilo', sinopsis: 'Un detective retirado acepta un último caso que le obliga a volver a la ciudad que juró no pisar.' }
    ],
    votos: '12.403 votos',
    servidores: ['Opción 1 · Castellano HD', 'Opción 2 · Latino', 'Opción 3 · Subtitulada', 'Descarga 1 link'],
    comentarios: [
      { quien: 'juanito_84', hace: 'hace 12 minutos', texto: 'se ve genial gracias!!! 10/10 la mejor pagina' },
      { quien: 'Mari_Cine', hace: 'hace 40 minutos', texto: 'todo gratis y rapido, solo hay que pulsar el boton verde y esperar' },
      { quien: 'xX_peli_fan_Xx', hace: 'hace 2 horas', texto: 'a mi me pide descargar un reproductor, es normal??' },
      { quien: 'carlos.m', hace: 'hace 3 horas', texto: 'funciona perfecto en el movil' }
    ],
    pie: ['Inicio', 'DMCA', 'Términos', 'Contacto'],
    pieTexto: '© 2026 PelisGratisHD24 · Este sitio no almacena ningún archivo en su servidor.'
  },

  viajes: {
    nombre: 'Vuelos Chollo 9',
    url: 'vuelos-chollo9.club',
    menu: ['Vuelos', 'Hoteles', 'Paquetes', 'Ofertas flash'],
    titular: 'Vuelos a cualquier destino desde 9 €',
    texto: 'Oferta exclusiva solo hoy. Quedan 2 plazas a este precio.',
    boton: 'RESERVAR AHORA',
    fotoPortada: 49,
    tituloLista: 'Destinos al −95 %',
    destinos: [
      { nombre: 'Islas del sur', foto: 218, precio: '9 €', antes: '489 €' },
      { nombre: 'Escapada romántica', foto: 234, precio: '12 €', antes: '310 €' },
      { nombre: 'Costa oeste', foto: 392, precio: '19 €', antes: '940 €' },
      { nombre: 'Ciudades con canales', foto: 164, precio: '9 €', antes: '275 €' }
    ]
  },

  tienda: {
    nombre: 'Tienda Ofertazas',
    url: 'tienda-ofertazas.shop',
    buscar: 'Buscar entre 2.000.000 de chollos',
    titular: 'LIQUIDACIÓN TOTAL · HASTA −97 %',
    subtitular: 'Cerramos almacén · Todo debe salir hoy',
    productos: [
      { nombre: 'Móvil última generación 256 GB libre', foto: 160, precio: '12,49 €', antes: '749,00 €', dto: '−98 %', vendidos: '10K+ vendidos' },
      { nombre: 'Tocadiscos vintage alta fidelidad', foto: 39, precio: '6,50 €', antes: '240,00 €', dto: '−97 %', vendidos: '1K+ vendidos' },
      { nombre: 'Zapatos de diseño piel auténtica', foto: 21, precio: '3,99 €', antes: '180,00 €', dto: '−98 %', vendidos: '8K+ vendidos' },
      { nombre: 'Coche clásico restaurado · Envío a casa', foto: 133, precio: '499,00 €', antes: '38.000,00 €', dto: '−99 %', vendidos: '300+ vendidos' },
      { nombre: 'Teclado y ratón inalámbricos', foto: 366, precio: '2,99 €', antes: '89,00 €', dto: '−97 %', vendidos: '20K+ vendidos' },
      { nombre: 'Tetera de cristal con juego de tazas', foto: 225, precio: '1,99 €', antes: '65,00 €', dto: '−97 %', vendidos: '3K+ vendidos' },
      { nombre: 'Triciclo infantil metálico', foto: 146, precio: '4,99 €', antes: '129,00 €', dto: '−96 %', vendidos: '900+ vendidos' },
      { nombre: 'Juego de 6 tazas de porcelana', foto: 63, precio: '0,99 €', antes: '39,00 €', dto: '−97 %', vendidos: '15K+ vendidos' }
    ],
    boton: 'COMPRAR AHORA'
  }
};
