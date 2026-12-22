# Sala de Juegos

Juegos de recreativa en JavaScript puro, cada uno en un solo archivo HTML (canvas, sin dependencias externas; las librerías que hacen falta van incluidas en la carpeta del juego).

Juega en línea: https://arkangeldigital-maker.github.io/pacman/

| Juego | Carpeta | Qué es |
| --- | --- | --- |
| Ajedrez de la Telaraña | [`ajedrez/`](ajedrez/) | Ajedrez contra otra persona en el mismo dispositivo o contra la CPU, con colores rojo y azul y telarañas |
| Cenicienta: ¡Una amiga para Marian! | [`cenicienta/`](cenicienta/) | Cuento para jugar con niños pequeños: Marian busca una amiga (Carlita, 2 años más chica), juegan al ula ula, encuentran una estrella mágica y eligen un vestido para el baile |
| Guardianes del Espacio: ¡Viaje por el Sistema Solar! | [`espacio/`](espacio/) | Juego en 3D para aprender con niños pequeños: el Sol, los 8 planetas y las estrellas, con voz en español |
| La Sirenita: ¡Vengan, pececitos! | [`sirenita/`](sirenita/) | Juego en 3D para niños pequeños con Ariel y Flounder: pececitos, sus papás, el Príncipe Eric, la mochila y el barco |
| Paw Patrol: ¡Misión al Mar! | [`pawpatrol/`](pawpatrol/) | Juego en 3D para niños pequeños con Skye, Marshall y Zuma: casa, juguetes, playa y barco |
| La Casita de Gabby: ¡Fiesta con los gatitos! | [`gabby/`](gabby/) | Juego en 3D para niños pequeños con Gabby y los gatitos: conos, corazones y hula hula |
| Villa Rosquilla: Choca y Corre | [`villarosquilla/`](villarosquilla/) | Ciudad de caricatura en 3D para recorrer a pie y en coche, con misiones y persecuciones de la policía |
| Hello Kitty: El Jardín Mágico | [`hellokitty/`](hellokitty/) | Juego en 3D para niños pequeños con Hello Kitty, My Melody y Kuromi |
| Toy Story: La Gran Aventura | [`toystory/`](toystory/) | Aventura en 3D para niños pequeños con Woody, Buzz y Jessie |
| Godzilla: Choque de Titanes | [`godzilla/`](godzilla/) | Peleas de kaijus 2 contra 2 al estilo Marvel vs Capcom |
| Angry Kaijus | [`birds/`](birds/) | Al estilo Angry Birds: tirachinas y física contra las fortalezas de los Mechas |
| Godzilla Pac-Man | [`pacman/`](pacman/) | Pac-Man con Godzilla como protagonista y kaijus como enemigos |

El `index.html` de la raíz es el índice. Para añadir un juego, crea su carpeta con un `index.html` y suma una entrada a la lista `GAMES` del índice.

## Ajedrez de la Telaraña

Ajedrez con colores rojo y azul y telarañas. Al empezar eliges **Dos jugadores** (por turnos en el mismo teléfono, tableta o computadora) o **Contra la CPU**, con tu equipo y el nivel: **Fácil**, **Normal** o **Difícil**.

- **Equipo Rojo** (rojo y azul con telarañas) sale primero contra el **Equipo Negro**
- Toca una pieza para ver sus jugadas: los puntos son casillas libres y los círculos rojos son capturas
- Todas las reglas: enroque, captura al paso, coronación (eliges reina, torre, alfil o caballo), jaque, jaque mate, rey ahogado y tablas por material insuficiente, triple repetición y regla de 50 jugadas
- La CPU busca jugadas con alfa-beta y tablas de posición; en fácil se equivoca a propósito y en difícil piensa hasta 1.6 s
- **↶ Deshacer** (o Ctrl+Z; contra la CPU deshace tu jugada y la de la CPU) · **⇅ Girar** voltea el tablero · **Girar cada turno** lo voltea solo para que cada quien juegue desde su lado · 🔊 sonidos · **Nueva** partida
- La partida se guarda sola en el navegador
- Canvas 2D sin librerías; las piezas se dibujan con formas y los sonidos son de Web Audio

## Cenicienta: ¡Una amiga para Marian!

Para niñas y niños de unos 5 años: no se puede perder, todo se juega tocando la pantalla y la voz del navegador lee en español lo que dicen los personajes (narradora con voz de mujer y voces agudas de niña para Marian y Carlita; en iPhone la voz se activa con el primer toque).

- Marian, la hija de Cenicienta, está triste porque no tiene con quién jugar · **M** música · 🏠 vuelve al inicio · **Espacio** sigue la historia
- **Busca una amiga**: toca el arbusto, la calabaza, la fuente, el árbol o las flores; salen un conejito, un pajarito, un ratoncito, una mariposa… y al final aparece Carlita
- **Ula ula**: toca rápido el botón **¡GIRA!** (o la pantalla, o **Espacio**) para que el ula ula de Marian no se caiga y contar 20 vueltas con Carlita
- **La estrella mágica**: de noche, toquen las 7 lucecitas del camino; se juntan y forman la Estrella Mágica, que les cumple un deseo
- **El vestido hermoso**: elige el color, los adornos (estrellas, corazones, flores o brillitos) y algo para la cabeza (corona, tiara, flor o moño); cada cosa aparece con magia. Luego eliges igual el vestido de Carlita (con las pestañas Marian / Carlita, o tocando a cada niña)
- **El baile**: Cenicienta, Marian y Carlita bailan en el castillo con confeti y fuegos artificiales; puedes volver a jugar o probar otro vestido
- Se ve a pantalla completa en el celular, en vertical o en horizontal: cada escena se acomoda a la pantalla. El sonido se reanuda al volver al juego
- Dibujado con canvas 2D, sin librerías. Los personajes son diseños propios hechos con formas, y la música es un vals original hecho con Web Audio

## Guardianes del Espacio: ¡Viaje por el Sistema Solar!

Para aprender con niñas y niños de kínder, con el mismo estilo que los otros juegos para pequeños: no se puede perder y la voz del navegador lee en español todo lo que pasa.

- Elige al **Capitán Cometa** o a la **Capitana Luna**; el otro guardián vuela contigo · **M** música · 🏠 vuelve al inicio
- **Toca el botón 🚀 ¡VOLAR!** (o **Espacio**, o toca el planeta) para volar al siguiente; también puedes tocar el espacio o usar **flechas** / **WASD**. Una flecha amarilla señala a dónde ir
- En cada parada la voz dice algo sencillo y curioso, y hay un mini reto: tocar el Sol 5 veces, atrapar estrellitas en Mercurio, soplar las nubes de Venus, encontrar la Luna de la Tierra, juntar piedritas rojas en Marte, tocar las 4 lunas grandes de Júpiter (Ío, Europa, Ganímedes y Calisto), atrapar cristales de hielo en los anillos de Saturno, hacer rodar a Urano y contar 8 estrellas en Neptuno. Cada reto da la estampa del planeta. Al pasar el cinturón de asteroides también te lo cuentan
- Al final: **repaso** (¿cuál es Marte, Saturno, la Tierra?; si te equivocas te dice cuál tocaste y vuelves a intentar) y **une las estrellas** del Cucharón (Osa Mayor), y una fiesta con fuegos artificiales y el álbum de estampas
- Three.js r160 (MIT) incluido en `espacio/three.module.min.js`. Los guardianes y los planetas con carita (en `espacio/personajes.js`) son diseños propios hechos con formas 3D y canvas, y la música es original, hecha con Web Audio. Los planetas no están a escala

## La Sirenita: ¡Vengan, pececitos!

Para niñas y niños de unos 5 años, con el mismo estilo que Paw Patrol y Gabby: no se puede perder y la voz del navegador lee cada misión y cuenta en español.

- Juegas con Ariel; Flounder la sigue siempre · **M** música · 🏠 vuelve al inicio
- **Toca el agua** (o haz clic) para nadar · **flechas** o **WASD**. Una flecha rosa señala a dónde ir
- **Nivel 1, llama a los pececitos**: nada cerca de cada pececito y toca el botón **¡VENGAN!** (o **Espacio**, o toca al pececito); Ariel dice "¡Vengan, pececitos!" y te siguen en fila
- **Nivel 2, busca a sus papás**: nada hasta Papá Naranja, Mamá Morada y Mamá Azul y diles ¡VENGAN!; cada pececito se pone detrás de su papá
- **Nivel 3, el Príncipe Eric**: está en la playa; al llegar te saluda, salta al agua y nada con todos
- **Nivel 4, la mochila**: Eric le da una mochila a Ariel; junta el tenedor, la concha, la corona, la manzana, la estrella de mar y el mapa del tesoro
- **Nivel 5, al barco**: nada hasta la escalera del barco de Eric; Ariel y Eric suben, los peces nadan junto al barco y saltan como delfines mientras se van de paseo
- Three.js r160 (MIT) incluido en `sirenita/three.module.min.js`. Los personajes (en `sirenita/personajes.js`) son versiones propias modeladas con formas 3D, parecidas a las de la película pero sin usar sus imágenes ni modelos, y la música es un calipso original hecho con Web Audio

## Paw Patrol: ¡Misión al Mar!

Para niñas y niños de unos 5 años, con el mismo estilo que Gabby y Hello Kitty: no se puede perder y la voz del navegador lee cada misión y cuenta en español.

- Elige a Skye, Marshall o Zuma; los otros dos cachorros te siguen en fila · **M** música · **B** ladrar · 🏠 vuelve al inicio
- **Toca el suelo** (o haz clic) para caminar · **flechas** o **WASD** · **Espacio** o el botón rojo para saltar. Una flecha roja señala a dónde ir
- Misiones: entrar a la casa por la puerta roja, llevar 6 juguetes al baúl azul (pelota, osito, camión de bomberos, avión, patito y cubos), salir por la puerta de atrás a la playa, caminar por el muelle y subirse al barco de Zuma
- En el barco, toca la pantalla (o **Espacio**) para darle a cada cachorro pizza, helado, galletas de hueso, sandía, hot dog, dona y cupcake hasta 10; un delfín salta alrededor. Al final, fiesta en el barco
- Three.js r160 (MIT) incluido en `pawpatrol/three.module.min.js`. Los cachorros (en `pawpatrol/personajes.js`) son versiones propias modeladas con formas 3D, parecidas a las de la serie pero sin usar sus imágenes ni modelos, y la música es una marcha original hecha con Web Audio

## La Casita de Gabby: ¡Fiesta con los gatitos!

Para niñas y niños de unos 5 años, con el mismo estilo que Hello Kitty y Toy Story: no se puede perder y la voz del navegador lee cada misión y cuenta en español.

- Elige a Gabby, Pandy o Cakey · **M** música · 🏠 vuelve al inicio
- **Nivel 1, esquiva los conos**: corre por el camino hacia la casita y cambia de carril para no chocar con los conos amarillos y naranjas. Toca a un lado de la pantalla, desliza el dedo o usa **◀ ▶** / flechas; **Espacio** o el botón rosa salta. Si chocas, el cono sale volando y sigues corriendo
- **Nivel 2, corazones con amigos**: camina hasta MerCat, la Gatita Hada, DJ Gatito, la Gatita Almohada y Bebé Caja. Cada uno levanta la mano con medio corazón, tú con la otra mitad; toca la pantalla para juntarlas y formar un corazón. Los amigos te siguen en fila
- **Nivel 3, hula hula**: toca rápido (o **Espacio**) para que el aro gire y suba a la cintura; cada cuatro vueltas ganas una estrella. Al final, fiesta en la casita con todos
- Three.js r160 (MIT) incluido en `gabby/three.module.min.js`. Los personajes (en `gabby/personajes.js`) son versiones propias modeladas con formas 3D, parecidas a las de la serie pero sin usar sus imágenes ni modelos, y la música es original, hecha con Web Audio

## Villa Rosquilla: Choca y Corre

Juego de mundo abierto inspirado en los juegos de ciudad como *The Simpsons: Hit and Run*, pero con personajes, ciudad y música propios.

- Elige a Papá Toño, Mamá Lupe, Beto o Lili y recorre Villa Rosquilla a pie o en cualquier coche (también los del tráfico)
- **A pie:** WASD o flechas · Shift correr · Espacio saltar · F patada · E subir al coche o hablar
- **En coche:** W acelerar · S frenar y reversa · A/D girar · Espacio freno de mano · H claxon · E bajar · R enderezar
- Arrastra el ratón para girar la cámara · M música · Esc pausa · en el móvil aparecen palanca y botones
- 6 misiones de historia (el ! amarillo marca quién te da la siguiente): entrega con tiempo, recoger piezas, embestir un camión, carrera contra Rayo Ramírez, cazar drones espía y una huida final con la policía
- Medidor **Choca y Corre**: si chocas coches, atropellas cosas o empujas peatones se llena y llega la policía; si te atrapan pagas multa
- Monedas por la ciudad, 20 cartas escondidas y cabinas de teléfono ☎ para pedir los coches que vas desbloqueando. El progreso se guarda en el navegador
- Three.js r160 (MIT) incluido en `villarosquilla/three.module.min.js`. Personajes, coches y ciudad están hechos con formas 3D en `villarosquilla/modelos.js` (estilo caricatura con contorno negro) y la música es original, hecha con Web Audio

## Hello Kitty: El Jardín Mágico

También pensado para niñas y niños de unos 5 años, con el mismo motor que el de Toy Story: no se puede perder y la voz del navegador lee las misiones y cuenta en español.

- Elige a Hello Kitty, My Melody o Kuromi
- **Toca el pasto** (o haz clic) para caminar · **flechas** o **WASD** · **Espacio** o el botón rojo para saltar · **M** música
- Misiones: recoger 10 corazones, encontrar a Keroppi, Pompompurin, Cinnamoroll y Pochacco (te siguen en fila) y hacer crecer 10 flores; al final, picnic con pastel
- Una flecha rosa en el pasto señala lo que falta; la pelota se puede patear
- Three.js r160 (MIT) incluido en `hellokitty/three.module.min.js`. Los personajes (en `hellokitty/personajes.js`) son versiones propias modeladas con formas 3D y la música es original, una melodía de cajita musical hecha con Web Audio

## Toy Story: La Gran Aventura

Pensado para niñas y niños de unos 5 años: no se puede perder y la voz del navegador lee en voz alta cada misión y cuenta en español.

- Elige a Woody, Buzz o Jessie
- **Toca el suelo** (o haz clic) para caminar · también **flechas** o **WASD** · **Espacio** o el botón rojo para saltar · **M** música
- Misiones: recoger 10 estrellas, encontrar a Rex, Hamm, Slinky, Forky y Lilypad (te siguen en fila) y explotar 10 globos; al final, fiesta con todos
- Una flecha amarilla en el suelo señala siempre lo que falta; la pelota se puede patear
- Gráficos 3D con [Three.js](https://threejs.org/) r160 (MIT), incluido en `toystory/three.module.min.js`. Los personajes (en `toystory/personajes.js`) son versiones propias modeladas con formas 3D, con las caras, proporciones y trajes de cada uno y la música es original, compuesta con Web Audio (no es la banda sonora de la película)

## Godzilla: Choque de Titanes

Elige dos kaijus entre Godzilla, King Ghidorah, Mechagodzilla, Rodan, Mothra y Anguirus, y pelea contra la CPU o contra otra persona en el mismo teclado.

- **J1**: `WASD` moverse · `J` golpe · `K` fuerte · `L` especial · `O` hipercombo · `U` asistente · `I` relevo
- **J2**: flechas · `,` `.` `/` golpe, fuerte, especial · `;` asistente · `'` relevo · `Shift` derecho hipercombo (o teclado numérico 1-6)
- `↓` + fuerte es el lanzador: si mantienes `↑` al conectar, saltas tras el rival para seguir el combo en el aire
- Cadenas de combo: golpe → fuerte → lanzador o especial → hipercombo
- La barra de hiper llega hasta nivel 3; cada hipercombo gasta un nivel
- El compañero en reserva recupera la vida roja; el asistente entra, lanza su especial y se va
- `Esc` pausa · `M` sonido · en el móvil aparecen botones táctiles

## Angry Kaijus

Arrastra el kaiju hacia atrás en el tirachinas y suéltalo. En pleno vuelo, toca la pantalla (o `Espacio`) para usar su poder:

- **Godzilla**: pulso nuclear que hace volar todo lo que tiene cerca
- **Rodan**: picada supersónica a doble velocidad
- **Ghidorah**: se divide en tres; rompe muy bien el cristal
- **Anguirus**: se hace bola de pinchos y cae a plomo; ideal contra la piedra

6 niveles con madera, cristal y piedra. Las estrellas dependen de los kaijus que te sobren y se guardan en el navegador. La física usa [Matter.js](https://brm.io/matter-js/) (MIT), incluido en `birds/matter.min.js`. `R` repite el nivel, `Esc` pausa, `M` sonido.

## Godzilla Pac-Man

- **Flechas** o **WASD**: moverse · **Espacio** / **Enter**: empezar · **P**: pausa · **M**: sonido
- En móvil: desliza el dedo sobre el tablero o usa la cruceta
- Laberinto clásico de 28 × 31, cuatro kaijus con la inteligencia de los fantasmas originales, píldoras de poder con aliento atómico, frutas, vidas y récord guardado
