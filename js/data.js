// Todos los textos están aquí: edítalos con libertad.
const NOMBRE = "Mey";
const INTRO = [
  "Buenas noches, damas, caballeros y gatos del público.",
  "Bienvenidos a la primera y única edición de Los Premios Mey, la ceremonia más importante de la historia, o al menos de esta noche.",
  "Hoy hay nueve premios, y una sola nominada. Sí, otra vez es ella. El jurado no encontró a nadie más a la altura.",
  "Les pido silencio, aplausos y pañuelos. Empezamos."
];
const PREMIOS = [
  { cat: "Belleza", titulo: "La más preciosa de todas", ops: ["Por su peinado", "Por la buena iluminación", "Por ser bellísima, y punto"],
    broma: "El jurado no aceptó sobornos. Este premio es 100% mérito.",
    texto: "Eres preciosa, Mey. De verdad, la chica más bonita que conozco, por fuera y por dentro, y no hay nadie a tu altura. Sé que a veces no te sientes así, pero este jurado es muy estricto, y aun así votó por unanimidad. Si algún día lo dudas, vuelve a este premio." },
  { cat: "Risa", titulo: "La risa más hermosa", ops: ["Por ser muy ruidosa", "Por contagiar a todos", "Por reírse de chistes malos"],
    broma: "Se midió con aparatos de precisión. Rompió la escala.",
    texto: "Tu risa es hermosa. Es de esas que cambian el ambiente de un lugar: llegas y todo se siente más ligero. Cuando te ríes, la vida te queda muy bien." },
  { cat: "Detalles", titulo: "La más detallista", ops: ["Por acordarse de todo", "Por los regalos con sentido", "Por fijarse en lo pequeño"],
    broma: "Hasta el presentador recibió un detalle. Llorará más tarde.",
    texto: "Eres detallista con quienes quieres, y se siente. Nunca es por obligación: es porque de verdad piensas en la gente. Quien recibe un detalle tuyo sabe que alguien la tiene presente." },
  { cat: "Humor", titulo: "El humor más curioso", ops: ["Por sus ocurrencias", "Por sus caras", "Por un humor que nadie entiende al inicio"],
    broma: "El jurado tardó tres minutos en entender el chiste. Luego se rió una hora.",
    texto: "Tienes un humor medio curioso, y eso lo hace único. No se parece al de nadie, y cuando uno lo entiende ya no hay manera de no reírse. Eres divertida a tu manera, que es la mejor." },
  { cat: "Pasión", titulo: "La que más brilla hablando de lo que ama", ops: ["Por hablar sin respirar", "Por los ojos que se le iluminan", "Por explicar todo con emoción"],
    broma: "El público pidió un tema nuevo. Ella ya tenía veinte más.",
    texto: "Cuando hablas de lo que te encanta se te nota todo: la emoción, los ojos, las ganas. Es una de mis cosas favoritas de ti. Ojalá nunca bajes ese volumen." },
  { cat: "Autenticidad", titulo: "Ser exactamente ella", ops: ["Por no copiar a nadie", "Por decir lo que piensa", "Por ser auténtica"],
    broma: "No hubo competencia. Las demás eran imitaciones.",
    texto: "Eres tú, sin disfraces ni versiones de cartón, y por eso das confianza. Hay mucha gente que actúa; tú simplemente eres, y no hay otra igual." },
  { cat: "Luz propia", titulo: "Brillar aunque no sea su mejor día", ops: ["Por traer buena energía", "Por brillar incluso cansada", "Por no apagarse nunca"],
    broma: "Se midió en un día malo y en uno bueno. El resultado: lo mismo de luz.",
    texto: "Hasta en tus días difíciles brillas. No digo que no te cueste: digo que se nota que tienes luz propia, y que no se apaga aunque tú creas que sí." },
  { cat: "Lealtad", titulo: "La mano que siempre se da", ops: ["Por llegar siempre", "Por no soltar", "Por estar sin que se lo pidan"],
    broma: "El premio se lo entregó, simbólicamente, una mano. La suya.",
    texto: "Siempre estás ahí, pase lo que pase. Das la mano sin dudar y sin pedir explicaciones. Nadie es leal como tú, y lo sé de primera mano." },
  { cat: "Corazón", titulo: "La persona imposible de no amar", ops: ["Por ser buena onda", "Por sus sentimientos hermosos", "Porque no hay otra razón"],
    broma: "Votaron todos. Hasta quienes no la conocen todavía.",
    texto: "Tienes unos sentimientos hermosos, y quien te conoce se da cuenta rápido: dan ganas de cuidarte, de protegerte, de hacerte sentir amada. Es imposible no amarte cuando uno te conoce." }
];
const FINAL = {
  titulo: "Premio de Honor: la persona más importante de mi año",
  texto: [
    "Este último premio no lo decidió el jurado. Lo decidí yo.",
    "Mey, eres una persona súper importante y especial para mí. Sin filtros: te amo, eres preciosa, eres hermosa, eres de lo más bonito que tengo en la vida.",
    "Y quiero que lo tengas clarísimo: aunque algún día te surjan dudas, siempre, siempre vas a ser especial para mí.",
    "Jamás te voy a dejar de lado. Nunca te voy a cambiar por nadie. El lugar que tienes en mi corazón es solo tuyo y de nadie más.",
    "Nunca serías mi última opción en nada. Siempre estás presente para mí, eres importante, y siempre voy a pensar en ti primero.",
    "Así que si alguna vez piensas lo contrario, vuelve a esta página: aquí está escrito, con ovación incluida.",
    "Feliz Navidad, Mey."
  ],
  discurso: "Sube al podio. Di unas palabras, las que quieras, aunque sean dos. Solo tú las vas a leer.",
  ovacion: "El público está de pie. Alguien llora en la fila tres. El presentador también.",
  cierre: "Gracias por existir, Mey. Fin de la ceremonia. El amor, en cambio, sigue."
};
