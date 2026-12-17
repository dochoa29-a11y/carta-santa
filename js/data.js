/* =========================================================================
   CONTENIDO DE LA CARTA
   -------------------------------------------------------------------------
   Todo el texto de la página vive aquí, separado de la lógica (main.js).
   Fuentes originales:
     · CARTA INICIAL/CARTA INICIAL.docx
     · CARTA INICIAL/INSTRUCCIONES DE LA LISTA DE DESEOS.rtf
     · WISHLIST REGALOS/CARTA DE NAVIDAD.docx
   Formato en línea: **texto** se muestra en negrilla.
   ========================================================================= */

window.CARTA = (function () {
  'use strict';

  /* -----------------------------------------------------------------------
     1. CARTA INICIAL — repartida en pergaminos sin cortar párrafos.
     Cada pergamino es una lista de bloques: { t: 'p' | 'greeting' | 'sign', text }
     ----------------------------------------------------------------------- */
  const letterPages = [
    [
      { t: 'greeting', text: 'Hola, Santa. 🎅🏻❤️' },
      { t: 'p', text: 'Sé que esta carta llegó un poquito tarde. También sé que quizás durante el año no me he portado tan bien y que probablemente en algún momento terminé en la lista negra. Pero estoy segura de que también he hecho muchas cosas buenas y que todavía tengo un lugarcito en la lista de los niños que se portaron muy bien. ¡Espero que sí! JAJAJA.' },
      { t: 'p', text: 'Me demoré bastante escribiendo esta carta porque, sinceramente, no sabía qué quería de Navidad. Normalmente te diría que me gustaría que me sorprendieras con cualquier cosita, pero creo que llevaba bastante tiempo sin decirte que quería algo en específico y dejarlo todo a tu imaginación podía hacerte un poquito difícil la misión.' }
    ],
    [
      { t: 'p', text: 'Aunque, si me preguntas, hay algunos regalos que me harían muchísima ilusión y que no necesariamente vienen envueltos en papel navideño.' },
      { t: 'p', text: 'Uno de ellos sería que nuestra relación siga mejorando, creciendo y escalando. Que sigamos construyendo algo bonito juntos y que cada día encontremos más razones para elegirnos.' },
      { t: 'p', text: 'Otro regalo que me encantaría recibir sería que te volvieras un poquito, un poquito más romántico conmigo. Que volvieran muchas de esas cositas que hacías antes y que le ponían ese picante tan bonito a nuestra relación. Esos detalles, esas sorpresas y esas pequeñas muestras de amor que me hacían sentir tan especial.' }
    ],
    [
      { t: 'p', text: 'También recuerdo con mucho cariño aquel cubito de fotos del año pasado y todos esos regalitos que alguna vez me diste sin necesidad de que existiera una carta de Navidad. Esas cosas que escogías porque me conocías tanto que sabías que me harían feliz. Y creo que precisamente eso es lo que más me gusta de recibir un regalo: saber que alguien pensó en mí al elegirlo. Por eso, aunque esta vez no tenía muy claro qué pedir, decidí hacerte una pequeña ayudita y preparar mi propia lista de deseos. Más adelante encontrarás varias cositas que me gustan, con sus respectivos nombres, colores, lugares donde puedes conseguirlas y precios aproximados para que tu trabajo en el Polo Norte sea un poquito más sencillo.' }
    ],
    [
      { t: 'p', text: 'Pero quiero aclararte algo muy importante: **¡NO tienes que comprarme todo!** JAJAJA. Hay varias opciones para que puedas escoger, combinar y armar tu propio paquetico de regalos. Busqué alternativas económicas y no espero que gastes una fortuna para hacerme feliz.' },
      { t: 'p', text: 'De hecho, quiero que aproveches promociones, descuentos y cualquier oportunidad para conseguir las cositas al mejor precio posible. No me importa la marca, no me importa si es el más costoso ni necesito que sea el producto más exclusivo. Si encuentras algo bonito, que cumpla con lo que quiero y que puedas conseguir mucho más económico, ¡bienvenido sea!' }
    ],
    [
      { t: 'p', text: 'Eso sí, hay una cosita que debes tener presente: si compras algún regalo por internet y existe la posibilidad de que no llegue antes del 24 de diciembre, tendrás que dejarme la evidencia de que sí lo compraste. Puede ser el número de guía, una captura de la compra o cualquier comprobante que me permita saber que mi regalito viene en camino. ¡No quiero quedarme esperando algo que todavía está en el taller de los elfos! JAJAJA.' },
      { t: 'p', text: 'Y aunque más adelante encontrarás mis opciones de regalos, quiero que sepas que no tienes que limitarte a ellas. Si hay algo que se te ocurre, algo que viste y te recordó a mí o alguna cosita que pensaste que me haría feliz, puedes incluirla.' }
    ],
    [
      { t: 'p', text: 'Porque, si soy completamente sincera, me haría muchísima ilusión recibir algo que no esté en esta lista, algo que haya nacido de ti y que hayas escogido pensando en mí. No importa si es pequeñito, si costó $3.000 o si no tiene ninguna marca especial. Esos detalles que salen de ti son los que tienen un significado muy especial para mí.' },
      { t: 'p', text: 'Y bueno, Santa, creo que por ahora eso es todo. Espero que los elfos reciban esta carta, que llegue a tiempo al Polo Norte y que tengas muchas ganas de cumplir algunos de mis deseos.' }
    ],
    [
      { t: 'p', text: '¡Ah! Y no olvides que me encanta abrir regalitos, así que si puedes empacar cada cosita en una bolsita diferente, aunque sean muchas pequeñitas, me harías inmensamente feliz. Tú ya sabes que para mí la emoción está en descubrir qué hay dentro de cada paquetico.' },
      { t: 'p', text: 'Con mucho cariño,' },
      { t: 'sign', text: 'Tu niña de Navidad. 🎄❤️' }
    ]
  ];

  /* -----------------------------------------------------------------------
     2. INSTRUCCIONES DE LA LISTA DE DESEOS
     ----------------------------------------------------------------------- */
  const instructions = {
    title: 'Instrucciones de la lista de deseos',
    stop: '¡ALTO AHÍ, SANTA! 🎅🏻',
    intro: 'Antes de comenzar a revisar mi lista de deseos, los elfos y yo tenemos algunas instrucciones importantes que debes leer. Por favor, **presta mucha atención** porque hay ciertas reglas que debes cumplir para completar esta misión navideña.',
    steps: [
      {
        icon: 'shuffle',
        title: 'El orden de los regalos no importa.',
        body: [
          'Los regalos están organizados de manera **aleatoria**. No hay un orden de prioridad ni significa que los primeros sean más importantes que los últimos. Puedes escoger y combinar las opciones como prefieras.',
          'Eso sí, hay una condición: **todos los regalitos deben estar empacados en envolturas o bolsitas diferentes.** ¡Quiero abrir muchos paqueticos!'
        ]
      },
      {
        icon: 'bag',
        title: 'No tienes que comprarlo todo.',
        body: [
          'La lista contiene varias opciones y recomendaciones. **No es necesario que compres absolutamente todos los productos.** Puedes escoger los que más te gusten, combinar diferentes opciones y aprovechar las promociones que encuentres. Recuerda que **la misión no es gastar mucho dinero, sino hacerme feliz.**'
        ]
      },
      {
        icon: 'letter',
        title: '¡Ningún regalo puede llegar sin su cartita!',
        body: [
          '**Cada regalito debe venir acompañado de una pequeña carta.** No tiene que ser algo demasiado elaborado, pero sí quiero que cada paquete tenga unas palabritas tuyas. Puedes contarme por qué escogiste ese regalo, qué pensaste cuando lo viste o simplemente escribirme algo bonito.'
        ]
      },
      {
        icon: 'lock',
        important: true,
        title: 'Los últimos dos regalos son obligatorios y no negociables.',
        body: [
          'Sí, Santa, leíste bien. **Los dos últimos regalos de la lista son obligatorios.** No puedes saltártelos, cambiarlos ni negociar su cumplimiento.',
          'Y no te preocupes por el presupuesto, porque estos dos regalos **no tienen un valor monetario.** Su importancia está en lo que representan, así que tendrás que cumplirlos **sí o sí.** ❤️'
        ]
      },
      {
        icon: 'tag',
        title: 'Aprende a utilizar las recomendaciones de compra.',
        body: [
          'En cada producto encontrarás su nombre, fotografías, colores o características necesarias para identificarlo, recomendaciones de compra, tiendas donde puedes conseguirlo, enlaces directos y un precio aproximado en pesos colombianos.',
          'Además, algunos productos tendrán recomendaciones especiales para que puedas conseguirlos más económicos: alternativas de compra, promociones, descuentos o sugerencias de otras tiendas.',
          '**¡Aprovecha todos los beneficios que encuentres!** No necesitas comprar en el primer lugar que aparezca.'
        ]
      },
      {
        icon: 'truck',
        title: 'Si el regalo no llega antes de Navidad…',
        body: [
          'Si compras algo por internet y no alcanza a llegar **antes del 24 de diciembre**, tendrás que mostrarme la **evidencia de compra**: puede ser la captura del pedido, el comprobante o el número de guía.',
          'Los elfos necesitan pruebas de que el regalo realmente está en camino. ¡No aceptamos promesas de regalos imaginarios! JAJAJA.'
        ]
      }
    ],
    remember: '**Y recuerda, Santa:** la misión no consiste en gastar una fortuna, sino en **escoger con cariño, preparar muchos paqueticos** y hacer que esta niña disfrute muchísimo su Navidad.',
    outro: [
      'Ahora sí, puedes continuar con tu misión.',
      '¡Que comience el trabajo en el Polo Norte! 🎅🏻'
    ]
  };

  /* -----------------------------------------------------------------------
     3. WISHLIST
     Campos de cada regalo:
       id, img, imgFit ('cover' | 'contain'), imgPos, name, variant,
       price { label, note, approx } (opcional: si no hay precio, no se muestra),
       store, link { url, label } | null (si es null, no se muestra botón),
       details [ { label, text | list } ],
       wide (tarjeta ancha para productos con más indicaciones)
     ----------------------------------------------------------------------- */
  const giftCardRule = 'Todas las gift cards que me regales **deben tener su respectiva carta, a mano o impresa, con el monto que puedo comprar**, y deben estar **empacadas** para que yo pueda abrirlas.';

  const gifts = [
    {
      id: 'cobija',
      img: 'assets/images/regalos/01-cobija.webp',
      alt: 'Cobijas de felpa enrolladas en colores beige, rosado, gris, crema y verde',
      name: 'Cobija suavecita',
      variant: 'Rosada, vinotinto, azul rey o negra',
      store: 'Tú sabes dónde conseguirla 😉',
      link: null,
      details: [
        { text: 'Puede ser **como la tuya.**' }
      ]
    },
    {
      id: 'amazon',
      img: 'assets/images/regalos/02-giftcard-amazon.webp',
      alt: 'Tarjetas de regalo de Amazon sobre un plato de cerámica',
      name: 'Gift card de Amazon',
      variant: 'Tarjeta de regalo',
      giftCard: true,
      price: { label: 'El valor que tú quieras' },
      store: 'Amazon',
      link: null,
      details: [
        { text: 'La quiero para comprar **maquillaje y skincare de Estados Unidos.**' },
        { label: 'Cómo conseguirla', text: 'Puedes comprarla **directamente en la página de Amazon.**' }
      ]
    },
    {
      id: 'pandora',
      img: 'assets/images/regalos/03-giftcard-pandora.webp',
      imgFit: 'cover',
      alt: 'Ilustración de una tarjeta de regalo rosada con moño',
      name: 'Gift card de Pandora Makeup',
      variant: 'Tarjeta de regalo',
      giftCard: true,
      price: { label: 'El valor que tú quieras' },
      store: 'Pandora Makeup — la tienda de maquillaje que queda a dos locales del Miniso',
      link: { url: 'https://www.instagram.com/maquillajebucaramanga_1/', label: 'Ver su Instagram' },
      details: [
        { text: 'Con ella puedo comprar **maquillaje y otras cositas.**' },
        { label: 'Instagram', text: '@maquillajebucaramanga_1' }
      ]
    },
    {
      id: 'shein',
      img: 'assets/images/regalos/04-carrito-shein.webp',
      alt: 'Ilustración de un carrito de compras con el texto “carrito de shein”',
      name: 'Mi carrito de Shein',
      variant: 'Pedido en Shein',
      giftCard: true,
      price: { label: 'El valor que tú quieras' },
      store: 'Shein',
      link: null,
      details: [
        { text: 'El valor puede ser **el que tú escojas.**' },
        { label: '¡Importante!', important: true, text: '**Debe pedirse antes de que termine el año.**' },
        { label: 'Cómo conseguirla', text: 'Puedes hacerlo **directamente en la página de Shein.**' }
      ]
    },
    {
      id: 'suspiro',
      wide: true,
      img: 'assets/images/regalos/05-llavero-suspiro.webp',
      imgPos: '50% 72%',
      alt: 'Llavero de conejo de pelo, foto de referencia',
      name: 'Llavero Suspiro de Mario Hernández',
      variant: 'El conejito · de preferencia color Pimiento',
      price: { label: '$129.000 COP', note: '≈ $116.000 COP con el 10 % de descuento', approx: true },
      store: 'Mario Hernández',
      link: { url: 'https://www.mariohernandez.com.co/suspiro', label: 'Ver los Suspiro' },
      details: [
        { label: '¡Importante!', important: true, text: '**No puede ser el del año pasado.**' },
        { label: 'Descuento del 10 %', list: [
          'Si **no estás registrado** en Mario Hernández y te registras, te dan el **10 % de descuento** y el conejo te queda en **$116.000 COP**.',
          'Si **ya estás registrado** y actualizas tus datos, **también te dan el 10 % de descuento.**'
        ] },
        { label: 'Cómo escogerlo', list: [
          'Cada llavero es diferente porque **es una pieza artesanal**, así que debes ver todos y escoger **el que más te recuerde a mí.**',
          'Me gustan los que son **más gorditos y con orejas grandes.**'
        ] },
        { label: 'Colores disponibles', chips: ['Pimiento', 'Hielo', 'Espiga', 'Negro'],
          text: '**De preferencia, el Pimiento**, que es como un vinotinto y acaba de llegar a la tienda. Solo quiero que sea **gordito y con orejas grandes.**' },
        { label: 'Nota extra: ya hay uno apartado 🐰', important: true, text: 'En la tienda Mario Hernández del **centro comercial La Quinta** hay un conejo **gordito y orejón** en tono **Pimiento**, **apartado a mi nombre.** ¡Pregunta por él!' },
        { label: 'Nota', text: 'La foto es solo de referencia.' }
      ]
    },
    {
      id: 'bolso',
      img: 'assets/images/regalos/06-bolso.webp',
      alt: 'Bolso de mano vinotinto de charol sostenido en una tienda',
      name: 'Bolso de mano',
      variant: 'De preferencia vinotinto, blanco o borgoña',
      price: { label: '$23.000 – $24.000 COP', note: 'cada bolso en Shein · los tres: ≈ $69.000 – $72.000 COP', approx: true },
      store: 'Shein (o cualquier marca)',
      link: null,
      details: [
        { text: '**No me importa la marca**, me da igual, mientras sea **chiquito.**' },
        { label: 'Tres mejor que uno 👜👜👜', important: true, list: [
          'Si un solo bolso resulta **demasiado costoso**, es preferible que escojas **tres opciones más económicas** en Shein.',
          'Cada bolso cuesta aproximadamente entre **$23.000 y $24.000 COP**, así que los tres quedarían en unos **$69.000 a $72.000 COP**.',
          '**Prefiero tener tres bolsos diferentes** antes que recibir uno solo que resulte demasiado costoso. ¡Jejeje!'
        ] }
      ]
    },
    {
      id: 'maquillaje',
      img: 'assets/images/regalos/07-maquillaje.webp',
      alt: 'Productos de maquillaje variados sobre una sábana blanca',
      name: 'Maquillaje',
      variant: 'Productos variados',
      store: 'Con las gift cards',
      link: null,
      details: [
        { text: 'No me hacen falta muchas cosas, pero **lo podría comprar con las gift cards.**' }
      ]
    },
    {
      id: 'splash',
      img: 'assets/images/regalos/08-splash.webp',
      alt: 'Splash, gel de ducha y crema corporal de Bath & Body Works',
      name: 'Splash corporal',
      variant: 'Bath & Body Works, Victoria’s Secret o YOI',
      store: 'Bath & Body Works · Victoria’s Secret · YOI',
      link: null,
      details: [
        { label: 'Aromas que me gustan', list: [
          '**Victoria’s Secret:** Velvet Petals o Bare Vanilla.',
          '**Bath & Body Works:** Gingham Gorgeous.',
          '**YOI:** cualquiera que sea dulcecito, que huela a rositas, **dulce pero no empalagoso.** ¡Confío en tu olfato!'
        ] }
      ]
    },
    {
      id: 'velas',
      img: 'assets/images/regalos/09-velas.webp',
      alt: 'Velas aromáticas rosadas y rojas de Bath & Body Works',
      name: 'Velas aromáticas',
      variant: 'Bath & Body Works',
      store: 'Bath & Body Works o Amazon',
      link: null,
      details: [
        { label: 'Recomendación', text: 'He escuchado que **están más baratas en Amazon.** Si no, ¡aprovecha alguna promoción de la marca!' },
        { label: 'Si vienen en camino ✨', text: 'Si las pides por internet y no alcanzan a llegar antes de Navidad, me encantaría que me compartieras **una capturita de la compra, el comprobante o el número de guía**. Así sabré que mi regalito ya viene en camino desde el Polo Norte y podré esperarlo con mucha ilusión. 🕯️💕' }
      ]
    },
    {
      id: 'exfoliante',
      img: 'assets/images/regalos/12-exfoliante.webp',
      alt: 'Exfoliante corporal de sandía en un frasco, junto a otros productos de cuidado personal',
      name: 'Exfoliante corporal',
      variant: 'Cualquier marca · aromas dulces y frutales',
      price: { label: '$18.000 – $30.000 COP', note: 'por unidad, según la marca', approx: true },
      store: 'Lili Pink, YOI, Éxito, Farmatodo o Jumbo',
      link: null,
      details: [
        { text: 'Hay de **varias marcas y precios**, como Natura, y la verdad **no me importa ni la marca ni el costo**, jajaja.' },
        { label: 'Varios mejor que uno', important: true, text: 'Me gustaría que me compraras **varios en vez de uno súper caro**, ¡mientras huelan rico!' },
        { label: 'Aromas que me gustan', chipsPlain: ['Sandía', 'Fresa', 'Vainilla', 'Frutos rojos'], text: '¡O el que sea! Jejeje.' }
      ]
    },
    {
      id: 'collar',
      img: 'assets/images/regalos/13-collar.webp',
      alt: 'Collares dorados con dijes de corazón, moño, sol, estrella y mariposa',
      name: 'Un collar con significado especial',
      variant: 'De preferencia, joyería dorada',
      link: null,
      details: [
        { label: '¡Con su cartita!', important: true, text: 'Este regalo **sí o sí debe venir con su cartita**, explicando **qué significa** el collar.' },
        { label: 'Por qué es especial', text: 'Una vez me regalaste un **ancla** que significaba **Dios, tú y yo**, y me marcó para siempre. Quiero un collar que **pueda usar todos los días** y que **me recuerde a ti.**' },
        { label: 'Material', text: 'De preferencia **joyería dorada**. No tiene que ser de oro de mil kilates: lo importante es **su significado.**' }
      ]
    }
  ];

  const mandatory = [
    {
      id: 'cartas',
      img: 'assets/images/regalos/10-carta-a-mano.webp',
      alt: 'Cartas escritas a mano con un sobre que dice “I love you”',
      name: 'Una carta escrita a mano',
      variant: 'Y cartas todo el 2027',
      details: [
        { text: '**Este regalo no es negociable.** De preferencia, que cada regalo tenga su respectiva carta: me haría muy feliz.' },
        { text: '**No puede ser una carta corta.** Quiero a mi novio **romántico y enamorado.**' },
        { text: 'Quiero que me regales **cartas cada mes del año 2027.** Este regalo me haría muy, muy feliz, y me gustaría tu compromiso conmigo para no volver a pedirlo.' }
      ]
    },
    {
      id: 'girasol',
      img: 'assets/images/regalos/11-girasol.webp',
      alt: 'Acuarela de tres girasoles amarillos',
      name: 'Mi girasol pintado por ti',
      variant: 'De flores amarillas',
      details: [
        { text: 'Un girasol de flores amarillas **pintado por tiiiii.** Con color o sin color, me da igual.' },
        { text: 'Quiero una **dedicatoria en la parte de atrás.**' }
      ]
    }
  ];

  return { letterPages, instructions, giftCardRule, gifts, mandatory };
})();
