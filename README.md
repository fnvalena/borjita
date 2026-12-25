<p align="center"><img src="logo.svg" alt="Borjita" width="420"></p>

# Borjita

**Aplicación creada para el aprendizaje de Borjita, desde sus primeros años hasta su etapa adulta en el liceo.**

![Portada de Borjita: siete araucarias que crecen, desde un brote hasta un árbol grande, bajo un sol amarillo](portada.png)

Borjita es una enciclopedia interactiva que crece junto a un niño, de los 3 a los 17 años. Enseña un poco de todo, hace preguntas, escucha lo que le gusta y siempre termina en lo mismo: una misión para hacer lejos de la pantalla.

## Las siete etapas

| Etapa | Edad | Curso |
| --- | --- | --- |
| Brote | 3 a 5 años | Prekínder y kínder |
| Raíces | 6 y 7 años | 1° y 2° básico |
| Ramas | 8 y 9 años | 3° y 4° básico |
| Sol | 10 y 11 años | 5° y 6° básico |
| Viento | 12 y 13 años | 7° y 8° básico |
| Altura | 14 y 15 años | 1° y 2° medio |
| Cumbre | 16 y 17 años | 3° y 4° medio |

Cada etapa recorre doce materias: Lenguaje, Matemática, Biología, Física, Química, Historia y geografía, Arte, Música, Inglés, Tecnología, Pensar, y Cuerpo y emociones. Son **84 conceptos para empezar y más de 1.200 temas** que se abren como lecciones completas, y desde cada lección salen más caminos.

## Qué trae

- **Lecciones completas** sobre cualquier tema: explicación por partes, ejemplo, palabras clave, un juego de ordenar, preguntas y un jilguero al que se le puede preguntar.
- **Preguntas libres**: escribe lo que quieras saber y se abre como lección.
- **Línea de tiempo** con 53 hechos, desde el origen del ser humano hasta hoy.
- **Jugar**, para quien todavía no lee: la voz pide «muéstrame el círculo», y si se equivoca le da una pista. También se dibujan el viento, la lluvia y el mar mientras suenan.
- **Conceptos** con explicación breve, lectura en voz alta, dos preguntas y una misión sin pantalla.
- **Voz neutra a elección**: usa las voces en español de cada equipo, con prioridad a las latinoamericanas.
- **Leer**: un camino en cinco pasos (escuchar, vocales, letras, palabras y frases), con voz, dibujos y trazado con el dedo.
- **Primera etapa sin necesidad de leer**: la voz da las instrucciones y las respuestas son dibujos.
- **Talleres**: piano, pintura, péndulo, átomos, fracciones y ondas.
- **Una abejita** en el logo y **un jilguero animado** que acompaña, da ánimo y celebra los aciertos.
- **Pestañas con dibujos, brillitos y colores suaves**, pensados para quien todavía no lee. Se pueden apagar con el modo tranquilo.
- **Conversar**: preguntas sin respuesta correcta, para conocerlo mejor. Siempre puede elegir no contestar.
- **Intereses**: dinosaurios, mar, espacio, cocina y más, con proyectos y enlaces para explorar.
- **Límite diario de pantalla**, sugerido por etapa y ajustable.
- **Espacio de mamá**, con clave: reportes, observaciones, ajustes y respaldo.

## Los reportes

Muestran qué materias elige, cuánto acierta al primer intento, qué hace después de equivocarse, a qué hora le va mejor, cómo dijo que se sintió y cómo cambian las observaciones de su mamá con el tiempo.

**No son un diagnóstico ni miden inteligencia.** Son un punto de partida para conversar con él, con su educadora o con su pediatra.

## Privacidad

| Dónde se abre | Dónde se guardan los datos |
| --- | --- |
| Publicada en Claude | En el espacio privado de la cuenta que la está usando |
| Este repositorio, en un navegador o en un hosting | Solo en ese navegador (`localStorage`) |

- La clave evita miradas en un dispositivo compartido. No cifra los datos.
- Los respaldos contienen información privada: **no deben subirse a este repositorio**. El `.gitignore` ya excluye los archivos `borjita-respaldo-*.json` y `borjita-reporte-*.txt`.

## Cómo usarla

No necesita instalación. Descarga el repositorio y abre `index.html`, o levanta un servidor local:

```bash
git clone https://github.com/fnvalena/borjita.git
cd borjita
python3 -m http.server 8000
```

Luego entra a `http://localhost:8000`. También funciona en cualquier hosting de archivos estáticos.

## Cómo está hecha

HTML, CSS y JavaScript, sin dependencias ni compilación, para que se pueda abrir y entender dentro de muchos años.

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura y estilos |
| `app.js` | Navegación, preguntas, talleres, guardado y reportes |
| `temas.js` | Mapa de temas por materia y etapa, y línea de tiempo |
| `jugar.js` | Juegos con voz y sonidos |
| `leer.js` | Contenidos para aprender a leer, voz y dibujos de la primera etapa |
| `conceptos-1.js` | Conceptos de 3 a 9 años |
| `conceptos-2.js` | Conceptos de 10 a 17 años |

### Lecciones escritas con Claude

Las lecciones de los temas y las respuestas del jilguero se escriben en el momento y solo funcionan al abrir Borjita **dentro de Claude**. Pueden tener errores, y la aplicación lo avisa. En este repositorio, sin Claude, funcionan los 84 conceptos, los talleres, Jugar y Leer.

### Agregar o corregir un concepto

Cada concepto es una lista con este orden:

```js
mat: ["Título", "Explicación", "Misión sin pantalla",
  ["Pregunta 1", "Correcta", "Incorrecta", "Incorrecta", "Por qué"],
  ["Pregunta 2", "Correcta", "Incorrecta", "Incorrecta", "Por qué"]]
```

La aplicación mezcla las alternativas, así que la correcta siempre se escribe primero.

## El compromiso

**Cada concepto se irá actualizando.** El mundo va a cambiar mientras Borjita crece, y esta aplicación tiene que cambiar con él: se corrige lo que envejezca, se suman temas nuevos y se anota qué cambió.

| Versión | Fecha | Cambios |
| --- | --- | --- |
| 2.0 | Diciembre de 2026 | Más de 1.200 temas con lecciones completas, preguntas libres, línea de tiempo, Jugar, Leer y primera etapa con voz |
| 1.0 | Diciembre de 2026 | Primera versión: 84 conceptos, 5 talleres y reportes |

---

<p align="center"><sub><em>No te conozco, pero te sueño.</em></sub></p>

<p align="center"><a href="https://github.com/fnvalena"><img src="logo_vfacode.svg" alt="vfacode, convirtiendo ideas en realidad" width="110"></a></p>
