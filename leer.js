// Aprender a leer: contenidos y voz para quien todavía no lee.
// Orden: escuchar sonidos -> vocales -> letras y sílabas -> palabras -> frases.
window.LEER = {
 pasos: [
  ['oir', 'Escuchar', '👂', 'Desde los 3 años', 'Antes de las letras viene el oído. Jueguen a buscar rimas y sonidos iguales, sin apuro y sin escribir nada.'],
  ['voc', 'Vocales', '🅰️', 'Desde los 4 años', 'Digan el sonido y tracen la letra con el dedo. Una vocal por semana está bien.'],
  ['let', 'Letras', '✏️', 'Desde los 5 años', 'Nombren la letra por su sonido: mmm, y no solo «eme». Así después es más fácil juntar m con a.'],
  ['pal', 'Palabras', '🧩', 'Desde los 5 o 6 años', 'Se arman uniendo sílabas. Si se traba, digan la palabra lento y aplaudan cada parte.'],
  ['fra', 'Frases', '📖', 'Desde los 6 años', 'Aquí la voz no lee sola: primero intenta él, y la ayuda queda a mano.']],
 // [consigna hablada, dibujo de la consigna, [correcta, dibujo], [otra, dibujo], [otra, dibujo]]
 oir: [
  ['Gato. ¿Qué suena parecido a gato?', '🐱', ['zapato', '👞'], ['luna', '🌙'], ['perro', '🐶']],
  ['Ratón. ¿Qué suena parecido a ratón?', '🐭', ['camión', '🚚'], ['flor', '🌸'], ['pato', '🦆']],
  ['Abeja. ¿Qué suena parecido a abeja?', '🐝', ['oveja', '🐑'], ['sol', '☀️'], ['mano', '✋']],
  ['Rana. ¿Qué suena parecido a rana?', '🐸', ['campana', '🔔'], ['pez', '🐟'], ['tren', '🚂']],
  ['Corazón. ¿Qué suena parecido a corazón?', '❤️', ['león', '🦁'], ['uva', '🍇'], ['casa', '🏠']],
  ['Mamá. ¿Qué empieza como mamá?', '👩', ['mano', '✋'], ['sol', '☀️'], ['uva', '🍇']],
  ['Pato. ¿Qué empieza como pato?', '🦆', ['pan', '🍞'], ['luna', '🌙'], ['oso', '🐻']],
  ['Sol. ¿Qué empieza como sol?', '☀️', ['sopa', '🍲'], ['gato', '🐱'], ['flor', '🌸']],
  ['Luna. ¿Qué empieza como luna?', '🌙', ['limón', '🍋'], ['pera', '🍐'], ['auto', '🚗']],
  ['Árbol. ¿Qué empieza como árbol?', '🌳', ['avión', '✈️'], ['tomate', '🍅'], ['queso', '🧀']]],
 // letra: [nombre, tres palabras con dibujo, sílabas]
 letras: {
  a: ['a', [['abeja', '🐝'], ['avión', '✈️'], ['árbol', '🌳']]], e: ['e', [['elefante', '🐘'], ['estrella', '⭐'], ['escoba', '🧹']]], i: ['i', [['iguana', '🦎'], ['iglesia', '⛪'], ['imán', '🧲']]], o: ['o', [['oso', '🐻'], ['oveja', '🐑'], ['ojo', '👁️']]], u: ['u', [['uva', '🍇'], ['unicornio', '🦄'], ['uno', '1️⃣']]],
  m: ['eme', [['mano', '✋'], ['mono', '🐵'], ['manzana', '🍎']], 'ma me mi mo mu'], p: ['pe', [['pato', '🦆'], ['pelota', '⚽'], ['pera', '🍐']], 'pa pe pi po pu'], l: ['ele', [['luna', '🌙'], ['león', '🦁'], ['limón', '🍋']], 'la le li lo lu'], s: ['ese', [['sol', '☀️'], ['sopa', '🍲'], ['silla', '🪑']], 'sa se si so su'], t: ['te', [['tomate', '🍅'], ['tortuga', '🐢'], ['taza', '☕']], 'ta te ti to tu'], n: ['ene', [['nube', '☁️'], ['naranja', '🍊'], ['nariz', '👃']], 'na ne ni no nu'], d: ['de', [['dado', '🎲'], ['dedo', '👆'], ['delfín', '🐬']], 'da de di do du'], b: ['be', [['bota', '👢'], ['ballena', '🐳'], ['bicicleta', '🚲']], 'ba be bi bo bu'], f: ['efe', [['flor', '🌸'], ['fuego', '🔥'], ['foto', '📷']], 'fa fe fi fo fu'], c: ['ce', [['casa', '🏠'], ['conejo', '🐰'], ['camión', '🚚']], 'ca co cu'], r: ['erre', [['ratón', '🐭'], ['rosa', '🌹'], ['reloj', '⌚']], 'ra re ri ro ru'], g: ['ge', [['gato', '🐱'], ['gallina', '🐔'], ['gota', '💧']], 'ga go gu'], v: ['ve', [['vaca', '🐄'], ['volcán', '🌋'], ['vela', '🕯️']], 'va ve vi vo vu']},
 // [sílabas, dibujo, sílaba de más]
 pal: [['o-so', '🐻', 'mi'], ['u-va', '🍇', 'pe'], ['lu-na', '🌙', 'so'], ['pa-to', '🦆', 'me'], ['ma-no', '✋', 'lu'], ['so-pa', '🍲', 'ti'], ['ma-pa', '🗺️', 'no'], ['ca-sa', '🏠', 'mu'], ['ca-ma', '🛏️', 'pi'], ['ga-to', '🐱', 'le'], ['bo-ta', '👢', 'si'], ['nu-be', '☁️', 'da'], ['va-ca', '🐄', 'to'], ['ra-na', '🐸', 'fo'], ['pe-lo-ta', '⚽', 'mi'], ['to-ma-te', '🍅', 'su']],
 fra: [['El oso come uva.', '🐻🍇', '🐻🍲', '🐱🍇'], ['El gato mira la luna.', '🐱🌙', '🐱☁️', '🐻🌙'], ['La rana va a la cama.', '🐸🛏️', '🐸🏠', '🐄🛏️'], ['La vaca usa una bota.', '🐄👢', '🐄🗺️', '🦆👢'], ['El pato tiene una pelota.', '🦆⚽', '🦆🍅', '🐱⚽'], ['Mamá toma sopa.', '👩🍲', '👩🍇', '👶🍲'], ['El sol sale en la casa.', '☀️🏠', '🌙🏠', '☀️☁️'], ['La mano toca el tomate.', '✋🍅', '✋⚽', '👢🍅']]
};
// Etapa Brote: lo que dice la voz y el dibujo de cada concepto.
window.BROTE = {
 len: ['🐱👞', 'Escucha: gato… zapato. ¡Suenan parecido! Eso es una rima.'], mat: ['🍎🍎🍎', 'Cuenta conmigo: uno, dos, tres, cuatro, cinco.'], bio: ['🌱🐕🌳', 'El árbol crece. El perro crece. ¡Tú también creces! Están vivos.'], fis: ['🚗💨', '¡Empuja el auto! Así se mueve. Si empujas fuerte, va más rápido.'], qui: ['🥛🥄', 'Ponemos azúcar en el agua, revolvemos… ¡y ya no se ve! Pero sigue ahí.'], his: ['👩‍👦❤️', 'Hay familias grandes y familias chiquitas. Todas se pueden querer mucho.'], art: ['🔴🟡🔵', 'Rojo, amarillo y azul. Si los mezclas, ¡aparecen colores nuevos!'], mus: ['🐢🎵🐎', 'La tortuga va lento… El caballo va rápido. ¡La música también!'], ing: ['👋😊', 'Hello! Así se dice hola en inglés.'], tec: ['🧼👐💧', 'Para lavarte las manos: primero agua, después jabón, y a frotar.'], fil: ['🤔❓', '¿Por qué? Esa es una pregunta muy buena. ¡Pregunta mucho!'], cue: ['😀😢😡', 'A veces estoy contento. A veces tengo pena. A veces tengo rabia. Todo eso se puede sentir.']};
window.DIBUJOS = {Zapato: '👞', Perro: '🐶', Luna: '🌙', León: '🦁', Auto: '🚗', Casa: '🏠', Cinco: '🍎🍎🍎🍎🍎', Dos: '🍎🍎', Tres: '🍎🍎🍎', 'El árbol': '🌳', 'La piedra': '🪨', 'La silla': '🪑', 'Agua y luz': '💧☀️', Zapatos: '👞', Juguetes: '🧸', Tirar: '✊', Soplar: '🌬️', Cantar: '🎤', 'Va más rápido': '🏎️', 'Se duerme': '😴', 'Cambia de color': '🎨', 'El azúcar': '🍬', 'Una piedra': '🪨', 'Una cuchara': '🥄', Verde: '🟢', Rojo: '🔴', Blanco: '⚪', 'Se cuida y se quiere': '🤗', Vuela: '🕊️', 'Vive en la Luna': '🌙', 'No, hay muchas distintas': '👩‍👦👴👧', 'Sí, todas iguales': '👤👤👤', 'Solo las grandes son familias': '👨‍👩‍👧‍👦', Naranjo: '🟠', Azul: '🔵', Negro: '⚫', Morada: '🟣', 'Una lenta y suave': '🐢', 'Una muy rápida': '🐎', 'Una muy fuerte': '📢', 'Con las palmas': '👏', 'Con una nube': '☁️', 'Con la sombra': '👤', Hello: '👋', Bye: '🚪', Cat: '🐈', Gato: '🐱', 'Ponerse el calcetín': '🧦', 'Ponerse el zapato': '👟', 'Amarrar el cordón': '🎀', 'Sigue instrucciones': '🤖', 'Come pan': '🍞', 'Tiene sueño': '😴', Preguntar: '🙋', Esconderte: '🙈', 'Enojarte con la silla': '😡', 'Lo escucho': '👂', 'Me tapo los oídos': '🙉', 'Le quito su juguete': '🧸', 'Respirar lento': '😌', Pegar: '👊', 'Romper algo': '💥', 'Sí, y puedo contarlo': '💬', 'No, nunca': '❌', 'Solo los lunes': '📅',
 'La hago de nuevo': '🧱', 'Pido ayuda': '🙋', 'Me da rabia': '😡', 'Juego a otra cosa': '🧸', 'Lo invito a jugar': '🤝', 'Lo miro primero': '👀', 'Sigo jugando solo': '🚗', 'Busco a mi mamá': '👩', Pintar: '🎨', Correr: '🏃', 'Escuchar un cuento': '📖', 'Construir algo': '🧱', Contento: '😀', Cansado: '😴', Triste: '😢', Enojado: '😡'};
