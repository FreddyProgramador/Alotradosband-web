/* ============================================================
   DATA.JS — Aquí editas TODA la información de tu webcómic.
   No necesitas tocar el HTML ni el resto del JS para cambiar
   textos, nombres o imágenes: todo sale de este archivo.
   ============================================================ */

/* ---- 1. INFORMACIÓN GENERAL DEL CÓMIC (banda ficticia) ---- */
const COMIC_INFO = {
  nombreBanda: "ALOTRADOSBAND",              // Nombre del "grupo" = nombre de tu cómic/proyecto
  eslogan: "五人の亡霊が奏でる叫び",       // Frase en japonés (opcional, decorativa)
  esloganLatin: "Alocados y trabados",
  sinopsis: `En la ciudad flotante de Kuroshio, cinco desconocidos son
  arrastrados a un escenario que no eligieron: una banda de música
  formada por error, atrapada entre contratos imposibles de romper
  y un público que exige un espectáculo cada luna llena. Cada
  acorde que tocan libera un recuerdo que preferirían olvidar.
  Esta es la historia de cómo el ruido se convierte en verdad.`,
  fraseCierre: "La próxima función empieza cuando menos lo esperes.",
};

/* ---- 2. PERSONAJES PRINCIPALES (4) ----
   Aparecen en el carrusel de la portada y como tarjetas grandes
   en la página de personajes.
   - imagen: URL de la foto principal
   - rol: su "instrumento" dentro de la banda / su rol narrativo
-------------------------------------------------------------- */
const PERSONAJES_PRINCIPALES = [
  {
    id: "p1",
    nombre: "Ken Casanova",
    alias: "Ken",
    rol: "Bajista",
    edad: 16,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413700487938118/661ea38f-ffe1-4e93-89a1-c91d159392ee.png?ex=6a691fa6&is=6a67ce26&hm=de86b13fefb333350e079b487d72ce4a56c4ed86e00e8084f9af277ee08c15c6&=&format=webp&quality=lossless&width=845&height=845",
    frase: "¿De que sirve esforzarse? al final a nadie le importa.",
    descripcion: `Un muchacho amargado y fan de deftones, de joven gano
    un concurso de guitarra siendo el mejor de su pueblo, le gusta la guitarra
    y es decente cantando, no tiene muchos amigos y vive solo en un apartamento.
    decidio unirse a la banda por verse identificado con la "soledad" de benja.
    le gusta los frijoles con azucar.`,
    habilidad: "Puede tocar bien instrumentos parecidos a la guitarra.",
    color: "red", // red | blue | purple  (color de acento de su tarjeta)
  },
  {
    id: "p2",
    nombre: "Benjamin Nessares",
    alias: "Benja",
    rol: "Guitarrista",
    edad: 16,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413675012002025/b8337e82-7ae5-4e37-8e74-42949b06bfe2.png?ex=6a691fa0&is=6a67ce20&hm=09eabeff37fa89fe06cd6421dc3df48255af94c72588588102069fee7a6c2d57&=&format=webp&quality=lossless&width=845&height=845",
    frase: "Todos juntos, dandolo todo para una melodia... !me hace sentir acompañado!",
    descripcion: `Lider de la banda, un muchacho alto y "alegre" que toca con una guitarra
    desafinada, no es nada bueno en ello pero puede disimularlo, trabaja en una productora
    y es el que hace el aseo total, odia lavar los baños. Busca hacer una banda para poder
    lograr el sueño y sentirse....acompañado.`,
    habilidad: "Puede hablar y llevarse bien con personas con facilidad.",
    color: "white",
  },
  {
    id: "p3",
    nombre: "Billie Diego D’nix",
    alias: "Diego",
    rol: "Baterista",
    edad: 16,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413721283297341/e0e854a9-bb5c-48c9-8e60-14d3523e7379.png?ex=6a691fab&is=6a67ce2b&hm=6211bc6157720ba344d0add878990205b8ccea725c9c7df5dea29a6d285c972c&=&format=webp&quality=lossless&width=845&height=845",
    frase: "...",
    descripcion: `Baterista de la banda con muchisimo dinero en la 
    billetera, vive en la mansion D’nix, siendo su padre el fundador
    de la empresa "Ardidas" no habla mucho ni sonrie. Le gustan los
    pajaros. `,
    habilidad: "Marca el compás incluso en silencio; su pulso «sincroniza» a quien la escucha.",
    color: "purple",
  },
  {
    id: "p4",
    nombre: "Eduardo Stella",
    alias: "Eddie",
    rol: "Vocalista",
    edad: 15,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413648914911312/847e2b5c-aeea-46ab-a6c4-f2e3da0401ab.png?ex=6a691f9a&is=6a67ce1a&hm=0d3724b0ad2fc1f4d6d5d06395127ecb796cc1844a02a36c7a9e9d9e063eddcd&=&format=webp&quality=lossless&width=845&height=845",
    frase: "Al final... ¿soy un fracasado?",
    descripcion: `Uno de los mas extrovertidos del grupo, odia mucho
    su nombre real asi que por eso le gusta que lo llamen eddie, le encanta
    la pasta y vive con sus 3 hermanas (Es consentido pero nunca lo va a aceptar)
    le gusta perderse escuchando musica como manera de escapar de la realidad, tiene
    proyectos pero nunca los termina, asi que solo quedan en el armario.`,
    habilidad: "Puede cantar como mujer.",
    color: "blue",
  },
];

/* ---- 3. PERSONAJES SECUNDARIOS (13) ----
   Se muestran con una foto normal y, al pasar el cursor por
   encima, cambian a una segunda foto (imagenHover).
-------------------------------------------------------------- */
const PERSONAJES_SECUNDARIOS = [
  {
    id: "s1",
    nombre: "Jorge Curin ",
    alias: "Jorge",
    rol: "Dueño de POCSTAR",
    edad: 30,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413813189021767/bdad1d8b-b2af-4256-9981-ee3042bd9ff2.png?ex=6a691fc1&is=6a67ce41&hm=e3222a7fbd9d70c3879af533886683aa8fd93569a3d88b3ccf41671015f7736a&=&format=webp&quality=lossless&width=845&height=845",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531416792969379920/image.png?ex=6a692287&is=6a67d107&hm=f0395b9ae041292b99fe8996b0cfccf94eadd20d49b5d84fe60c0a00db270455&=&format=webp&quality=lossless&width=518&height=845",
    frase: "¿Mi negocio se volvio una guarderia?",
    descripcion: `Un hombre que apenas llego a la edad adulta. Viene de estudiar
    en el conservatorio de la ciudad, fue el bajista de una de las bandas mas populares,
    sin embargo al ver que no ganaba el dinero que esperaba, agarro lo que tenia y fundo
    POCSTAR, aunque gracias a ello dejo de dormir sus 8 horas y mantiene en reunion a reunion
    y ayudando a bandas a conseguir el sonido que quieren.`,
    habilidad: "Tiene un buen oido.",
    color: "brown",
  },
  {
    id: "s2",
    nombre: "Layra Encle",
    alias: "Layra",
    rol: "Presidenta del club de literatura",
    edad: 16,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413745526374400/b6bf7592-4fbe-4a64-ac05-4c53f04f8d6e.png?ex=6a691fb1&is=6a67ce31&hm=259893a0138fbf603a86fe988b3633cdcad47b7f945cd58cc7bca35752118055&=&format=webp&quality=lossless&width=845&height=845",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531418227161169981/image.png?ex=6a6923dd&is=6a67d25d&hm=710c69b69d3465e1bb8ec851fbd2cd58c21aed1d433fab136e8439df3daab351&=&format=webp&quality=lossless&width=450&height=698",
    frase: "Solo quiero volver a tener esos momentos antes de graduarme...",
    descripcion: `Presidenta del casi muerto, club de literatura. Se esmera en
    intentar conseguir miembros para el club, sin embargo muchos de esos intentos
    son en vano, recuerda mucho las epocas con sus superiores donde hacian actividades
    y escribian novelas entre ellos, sin embargo esos solo son recuerdos. Le gusta las
    novelas BL.`,
    habilidad: "Recuerda con detalle perfecto.",
    color: "white",
  },
  {
    id: "s3",
    nombre: "Ivan Mendez",
    alias: "Ivan",
    rol: "Vicepresidente del club de literatura",
    edad: 16,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413767085232320/b5c357ef-e48e-4f95-a841-7c1c9c60f456.png?ex=6a691fb6&is=6a67ce36&hm=99d2ff6003f3bff7af437db54e7ea61768c5100f087ba3896445888f6d826aaa&=&format=webp&quality=lossless&width=525&height=525",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531418343423086803/image.png?ex=6a6923f9&is=6a67d279&hm=c70b3daf10ba8745f7887c67e67e28784f4173e12f75de559ff87373c0c786f9&=&format=webp&quality=lossless&width=515&height=830",
    frase: "!Quiero volver a agradecerle todo lo que hizo por mi!",
    descripcion: `Vicepresidente del casi muerto, club de literatura.
    Le gusta mucho encerrarse en sus libros ya que le teme a socializar,
    sin embargo gracias al club de literatura pudo superar ese miedo poco a 
    poco y quiere intentar ayudar a Layra. Le gusta Layra.`,
    habilidad: "Detecta cliches en las historias.",
    color: "white",
  },
  {
    id: "s4",
    nombre: "Ilda Jordan",
    alias: "IJ",
    rol: "Vendedora musical",
    edad: 30,
    imagen: "https://cdn.discordapp.com/attachments/919286289554083881/1531414030021955694/1ccb760b-57ba-4627-9b2c-c4ec61571e8e.png?ex=6a691ff5&is=6a67ce75&hm=18055002ac5c40df25cf6a76f0f7ec09f824f38fbb6ece681a00057700b2296d",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531421337707479090/image.png?ex=6a6926c3&is=6a67d543&hm=567ee2feeae07ff05c427a58fb555f7ce83164c624e49343f0026e52bb98e2c8&=&format=webp&quality=lossless&width=543&height=845",
    frase: "Lo mio no es nada barato.",
    descripcion: `Uno de los contactos de Jorge, dueña de una de las
    tiendas musicales de la ciudad y costurera de bandas, le gusta mucho
    el cafe y dibujar, viene del mismo conservatorio en el que viene Jorge.`,
    habilidad: "Dibuja bien",
    color: "white",
  },
  // ---- 9 NUEVOS PERSONAJES SECUNDARIOS ----
  {
    id: "s5",
    nombre: "Whiskey",
    alias: "Whiskey",
    rol: "Perro de la calle",
    edad: 6,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413788127924224/17811639-3bb8-40a5-8aac-6d1c92b1c174.png?ex=6a691fbb&is=6a67ce3b&hm=8d18e7a47ab600c44732e9f58af070a28d59ab3aeaee6ca936b21e7af76856cb&=&format=webp&quality=lossless&width=845&height=845",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531422211280343263/image.png?ex=6a692793&is=6a67d613&hm=5d1684fc0c041ed4ee9b10a9727bc17ae8cd51fdc016ac9eb6c390ba0859a3dc&=&format=webp&quality=lossless&width=539&height=845",
    frase: "arf",
    descripcion: `Un perro de la calle con collar que se dedica a pasear
    para recoger flores, los vecinos lo conocen asi que a veces le dan algo
    de sobras, es un perro inteligente...y le tiene miedo al agua.`,
    habilidad: "Oler flores desde lejos.",
    color: "white",
  },
  {
    id: "s6",
    nombre: "Lazlie Stella",
    alias: "Lazlie",
    rol: "Hermana mayor de eddie",
    edad: 17,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413961986019488/c1dabb76-732c-4069-a4a2-7c3dde7bade6.png?ex=6a691fe4&is=6a67ce64&hm=92240ece1baa37f49817eb13807062440256fc986e6f28eaa20c861231b8096b&=&format=webp&quality=lossless&width=845&height=845",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531423996510470154/image.png?ex=6a69293d&is=6a67d7bd&hm=379c3fc27c84e6aae445cc62e4b6fa1a05bafede83a04909dd51ce4fc51dfe34&=&format=webp&quality=lossless&width=479&height=744",
    frase: "No quiero que me digan mala hermana.",
    descripcion: `La hermana mayor de Eddie por 2 años, es una chica centrada en la 
    escuela pero tranquila, estudia en la preparatoria de solo chicas de la escuela y
    aunque no se ve mucho, se preocupa de forma genuina por sus hermanos.`,
    habilidad: "Estudiar rapido.",
    color: "blue",
  },
  {
    id: "s7",
    nombre: "Dabi Stella",
    alias: "Dabi",
    rol: "Hermana menor de Eddie",
    edad: 8,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531414004281643259/0d4319f8-935b-44f1-896a-0e90302f5951.png?ex=6a691fee&is=6a67ce6e&hm=a19e03e939918ca48640f63d5e9772f36efb8364c036d64369197b3cf14a6b14&=&format=webp&quality=lossless&width=845&height=845",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531425021547778068/image.png?ex=6a692a31&is=6a67d8b1&hm=c5a606d40baa23ef903a8fa00f3a77a100b42417fc5dd4089d5e4f4176fdb268&=&format=webp&quality=lossless&width=326&height=528",
    frase: "Tralalero tralala >>> tun tun tun sahur",
    descripcion: `Un niña fastidiosa que le gusta molestar a su hermano,
    le gusta comer muchos dulces y escala con facilidad arboles. Gacha life
    kid btw.`,
    habilidad: "Comer demasiado rapido.",
    color: "blue",
  },
  {
    id: "s8",
    nombre: "Dalia Stella",
    alias: "Dalia",
    rol: "Hermana mayor de Eddie",
    edad: 21,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413981011644508/5fe2c066-3242-44f4-9ef8-d84f2765f4cf.png?ex=6a691fe9&is=6a67ce69&hm=7112ca2fb5178fa2859663d777e31942663d4dd1a13d8ab14a57cb093cb9c4fd&=&format=webp&quality=lossless&width=845&height=845",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531426309488644176/image.png?ex=6a692b64&is=6a67d9e4&hm=1ab6b54f2b9526aba916e3d028fea427906535904152627f7fcc32775b89a124&=&format=webp&quality=lossless&width=396&height=564",
    frase: "Me gustaria empezar a vivir sin depender de alguien.",
    descripcion: `La hermana mayor de todos los hermanos de Eddie,
    es un universitaria enfocada en estudiar y empieza a buscar 
    apartamentos para vivir sola, sin embargo, quiere mucho a sus
    hermanos.`,
    habilidad: "Hace ensayos por hora.",
    color: "blue",
  },
  {
    id: "s9",
    nombre: "???",
    alias: "???",
    rol: "Vagabundo de la calle",
    edad: 30,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413929094414346/c3d6d3b1-ec9a-4837-90d1-eccba10b6843.png?ex=6a691fdc&is=6a67ce5c&hm=d9cf28eb6fb1c0d29c37048d17cf6ef5bc06f22c005c322f5ce27d6c692e4f20&=&format=webp&quality=lossless&width=525&height=525",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531427258349129728/image.png?ex=6a692c46&is=6a67dac6&hm=a1b9affc6a37741c43c9f78f15118548829416e5240669db18595cd09815d281&=&format=webp&quality=lossless&width=236&height=392",
    frase: "Solo quedan...las ganas de soplar...",
    descripcion: `  
    https://youtu.be/HN4mpTLZOrc?si=hGi6oqsDL7QYp8kj`,
    habilidad: "El mejor.",
    color: "green",
  },
  {
    id: "s10",
    nombre: "???",
    alias: "???",
    rol: "Lider de idol",
    edad: 16,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413830343594004/b1e1633b-f0b4-4a7e-b00e-2d46a9e3d1ba.png?ex=6a691fc5&is=6a67ce45&hm=922dfe7fcda6a95cd5fd4fddf4130a28c74913f39ea804bc198ef85397371c57&=&format=webp&quality=lossless&width=845&height=845",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531428963358871733/image.png?ex=6a692ddd&is=6a67dc5d&hm=04b240264854dc3a9762de7e4a99648b5036e4bfdda38997e9a615c7c8e8e7f1&=&format=webp&quality=lossless&width=321&height=524",
    frase: "Quiero hacer sonreir a todos, ese es mi verdadero sueño.",
    descripcion: `https://www.youtube.com/watch?v=N4CYtiDrCFM`,
    habilidad: "Tiene mucha determinacion.",
    color: "yellow",
  },
  {
    id: "s11",
    nombre: "???",
    alias: "???",
    rol: "Escritora y compositora",
    edad: 16,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413854964416522/994536b0-6c80-4f3f-bab7-3eead5721aca.png?ex=6a691fcb&is=6a67ce4b&hm=9137755700c26a48b46e2176045f9d8c84fefb89d90efa3a42aafee9e0e0fda4&=&format=webp&quality=lossless&width=845&height=845",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531430011628814356/image.png?ex=6a692ed7&is=6a67dd57&hm=81013d8bb84ef25631ac69a0dc41aaae8758b8badbdfcb13466414ffe1e7b7d7&=&format=webp&quality=lossless&width=335&height=549",
    frase: "그녀들과 함께 있으면… 내가 진짜 ‘나’로 느껴져.",
    descripcion: `https://youtu.be/W8x4m-qpmJ8?si=GK89p04XhaEoo2rh`,
    habilidad: "Sabe hacer rimas.",
    color: "white",
  },
  {
    id: "s12",
    nombre: "???",
    alias: "???",
    rol: "Manager de idols",
    edad: 17,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413879903490190/37c612fe-53c8-4de5-aef4-d79685d9dba5.png?ex=6a691fd1&is=6a67ce51&hm=f24674efbef897f6880eb1386e3460f7b5aab6c3248164b6f7fa2cb31759e9c3&=&format=webp&quality=lossless&width=845&height=845",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531431750767476756/image.png?ex=6a693076&is=6a67def6&hm=c90c69d3114557bc52de4a8634646a6c899312407cf4fc32b7ec4f4b8f3e3b86&=&format=webp&quality=lossless&width=362&height=591",
    frase: "No hay nada de malo en aferrarse a tus principios, al final... es eso lo que nos hace quienes somos.",
    descripcion: `https://youtu.be/l78T0Wh6zvU?si=_oMqIzmJZmecxbAv`,
    habilidad: "Puede tener 4 llamadas al mismo tiempo.",
    color: "purple",
  },
  {
    id: "s13",
    nombre: "???",
    alias: "???",
    rol: "Costurera de trajes idols",
    edad: 17,
    imagen: "https://media.discordapp.net/attachments/919286289554083881/1531413907254804561/79026235-3fd0-4925-88b3-7d7f32930fc8.png?ex=6a691fd7&is=6a67ce57&hm=e3b843dc82b457348ac25d0710f5b1a0030bb8c93cd5954d1ff3915c56e67f7f&=&format=webp&quality=lossless&width=845&height=845",
    imagenHover: "https://media.discordapp.net/attachments/919286289554083881/1531434245812260894/image.png?ex=6a6932c8&is=6a67e148&hm=b11e021ea056aac317c157e538bb45feb3c1e863d043cf196c3ff4ae74fc0ef6&=&format=webp&quality=lossless&width=240&height=387",
    frase: "Perdimos a una cutie, pero ganamos a una baddie",
    descripcion: `https://youtu.be/Sz_wWzgh-vQ?si=P_tmrelFA15FQIJY`,
    habilidad: "Puede detectar 50 tonos distintos de un color.",
    color: "red",
  },
];

/* Lista completa, útil si quieres recorrer TODOS los personajes */
const TODOS_LOS_PERSONAJES = [...PERSONAJES_PRINCIPALES, ...PERSONAJES_SECUNDARIOS];