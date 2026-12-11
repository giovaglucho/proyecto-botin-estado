window.STATUS = {
 "project": "Proyecto Botín",
 "tagline": "Juego de policías y ladrones en Rosario: humanos y bots con las mismas reglas. Proyecto personal, no comercial.",
 "updated": "2026-12-11",
 "progressNote": "El porcentaje pondera tareas por esfuerzo: hecho cuenta entero, en desarrollo la mitad. Aviso honesto: hasta el 11/12 marcaba 47 % con un juego que no se podía jugar. Las reglas funcionaban en la simulación y en las pruebas, pero la ciudad era un llano vacío de 17 km y los robos no tenían interior. Ese día se re-pesaron las tareas que hacen que se juegue como el original (ciudad, interiores, personaje, bucle), y bajó aunque se avanzó.",
 "latest": {
  "title": "El bucle de la partida: motel, guardado, inventario y acusación",
  "date": "2026-12-11",
  "image": "media/bucle_acusado.jpg",
  "video": "media/bucle_video.mp4",
  "poster": "media/bucle_video.jpg",
  "points": [
   "La partida arranca en el motel de Tito y salir de la ciudad te devuelve ahí, no al inicio",
   "Se guarda entre partidas: el cofre de la habitación, el efectivo, el banco y lo desbloqueado",
   "Al ser arrestado aparece la acusación: 30 s para elegir entre huir al penal o entregarse a la federal",
   "Huir: te confiscan la bolsa, vas al Penal de la Isla y te fugás por el inodoro hasta el río",
   "La federal se lleva todo lo que tenés encima, cumplís en el acto y salís libre en el motel",
   "Vigilantes en los locales: si te ven robar llaman a la policía y aparece el círculo de búsqueda",
   "Inventario: arrastrar, girar con R y dividir pilas con Alt; cada objeto ocupa sus casillas reales",
   "Marcadores con la tecla encima de lo que se puede usar",
   "Los 482 objetos del juego muestran su nombre adaptado a Rosario"
  ]
 },
 "phases": [
  {
   "id": "f1",
   "name": "Fase 1 · Análisis y diseño",
   "summary": "Especificaciones, reglas, datos públicos con fuente y ambientación propia en Rosario.",
   "items": [
    {
     "name": "Arquitectura y máquinas de estado",
     "state": "done",
     "weight": 1
    },
    {
     "name": "Economía y sistemas",
     "state": "done",
     "weight": 1
    },
    {
     "name": "Pipeline de assets y UI",
     "state": "done",
     "weight": 1
    },
    {
     "name": "Datos de balance con fuente por dato",
     "state": "done",
     "weight": 1
    },
    {
     "name": "Catálogo de objetos, armas y objetivos de robo",
     "state": "done",
     "weight": 1
    },
    {
     "name": "Ambientación en Rosario con nombres propios",
     "state": "done",
     "weight": 1
    }
   ]
  },
  {
   "id": "f15",
   "name": "Fase 1.5 · Huecos de datos",
   "summary": "Cerrar lo que no está publicado o documentar la elección.",
   "items": [
    {
     "name": "Fuentes públicas cruzadas y conflictos documentados",
     "state": "done",
     "weight": 1
    },
    {
     "name": "Valores de diseño propio con estado (tuning)",
     "state": "done",
     "weight": 1
    },
    {
     "name": "Mediciones dentro del juego (velocidades, tiempos de alarma)",
     "state": "doing",
     "weight": 1
    }
   ]
  },
  {
   "id": "f2",
   "name": "Fase 2 · Reglas y simulación (M0–M7)",
   "summary": "Simulación a 20 Hz separada de la vista, en Unity 6, con tests en cada hito. Las reglas funcionan; solas no alcanzaban para jugar.",
   "items": [
    {
     "name": "M0 · Proyecto, módulos y carga de datos validada",
     "state": "done",
     "weight": 1,
     "date": "2026-12-10"
    },
    {
     "name": "M1 · Personaje en 3.ª persona e inventario en celdas",
     "state": "done",
     "weight": 2,
     "date": "2026-12-10",
     "image": "media/m1_greybox.jpg"
    },
    {
     "name": "M2 · Combate, armadura por segmentos y curación",
     "state": "done",
     "weight": 2,
     "date": "2026-12-10",
     "image": "media/m2_playtest.jpg"
    },
    {
     "name": "M3 · Roles, búsqueda, arresto, coima y prisión",
     "state": "done",
     "weight": 2,
     "date": "2026-12-10",
     "image": "media/m3_playtest.jpg"
    },
    {
     "name": "M4 · Robos, herramientas, reducidor, banco y blanqueo",
     "state": "done",
     "weight": 3,
     "date": "2026-12-10",
     "image": "media/m4_playtest.jpg"
    },
    {
     "name": "M5 · Vehículos, maletero y cargas",
     "state": "done",
     "weight": 2,
     "date": "2026-12-10",
     "image": "media/m5_playtest.jpg"
    },
    {
     "name": "M6 · Bots de civil, policía y ladrón",
     "state": "done",
     "weight": 3,
     "date": "2026-12-10",
     "image": "media/m6_playtest.jpg"
    },
    {
     "name": "M7 · HUD, tienda, prisión y menú",
     "state": "done",
     "weight": 2,
     "date": "2026-12-10",
     "image": "media/m7_playtest.jpg"
    }
   ]
  },
  {
   "id": "seg",
   "name": "Seguimiento del proyecto",
   "summary": "Repositorio, esta página y pruebas visuales en cada hito.",
   "items": [
    {
     "name": "Repositorio en GitHub y página de estado",
     "state": "done",
     "weight": 1
    },
    {
     "name": "Video explicativo por hito",
     "state": "done",
     "weight": 1
    }
   ]
  },
  {
   "id": "f4",
   "name": "Fase 4 · Fidelidad",
   "summary": "Que se juegue como el juego de referencia: ciudad, interiores, personaje, sensación y bucle, con assets propios o libres.",
   "items": [
    {
     "name": "Comparativa por área con el original (6 informes)",
     "state": "done",
     "weight": 1,
     "date": "2026-12-10"
    },
    {
     "name": "Lectura de especificaciones de los archivos del juego",
     "state": "doing",
     "weight": 1
    },
    {
     "name": "M8 · Sensación rápida: velocidades, post-proceso y primeros sonidos",
     "state": "done",
     "weight": 3,
     "date": "2026-12-10",
     "image": "media/m8_playtest.jpg"
    },
    {
     "name": "Basura: contenedores, papeleras y fuentes medidos en 44 tomas",
     "state": "done",
     "weight": 2,
     "date": "2026-12-11",
     "image": "media/basura_playtest.jpg"
    },
    {
     "name": "M9 · Personaje vivo: cápsula, malla real y animaciones",
     "state": "todo",
     "weight": 10
    },
    {
     "name": "M10 · Ciudad compacta, salidas, vigilantes que llaman a la policía y círculo de búsqueda",
     "state": "done",
     "weight": 10
    },
    {
     "name": "M11 · Robos con interior: locales, trastienda, puertas (romper o ganzúa), oficina con llave y vigilantes (hecho); falta el armario con ventana",
     "state": "doing",
     "weight": 10,
     "image": "media/puertas_romper.jpg"
    },
    {
     "name": "M12 · Combate completo: retroceso, granadas, golpe, agua",
     "state": "todo",
     "weight": 5
    },
    {
     "name": "M13 · Coches con tracción, derrape, sonido y sirena",
     "state": "todo",
     "weight": 5
    },
    {
     "name": "M14 · Interfaz como el original: teclas, ajustes, menú, HUD, inventario con arrastrar y dividir, marcadores con la tecla en el mundo",
     "state": "done",
     "weight": 6,
     "image": "media/interfaz_hud.jpg",
     "date": "2026-12-11"
    },
    {
     "name": "M15 · Bucle completo: motel de Tito, guardado entre partidas y acusación (hecho); faltan inicio guiado y envíos dentro del juego",
     "state": "doing",
     "weight": 8
    }
   ]
  },
  {
   "id": "f3",
   "name": "Fase 3 · Multijugador",
   "summary": "Partidas cortas con pocos jugadores y la misma simulación en un servidor.",
   "items": [
    {
     "name": "Servidor dedicado sin gráficos con la misma simulación",
     "state": "todo",
     "weight": 2
    },
    {
     "name": "Transporte UDP y salas",
     "state": "todo",
     "weight": 2
    },
    {
     "name": "Snapshots y deltas a 20 Hz",
     "state": "todo",
     "weight": 2
    },
    {
     "name": "Predicción y reconciliación del jugador",
     "state": "todo",
     "weight": 2
    },
    {
     "name": "Humanos que reemplazan bots al entrar",
     "state": "todo",
     "weight": 1
    },
    {
     "name": "Partida de prueba con amigos",
     "state": "todo",
     "weight": 1
    }
   ]
  }
 ],
 "gallery": [
  {
   "src": "media/bucle_acusado.jpg",
   "caption": "Bucle · Acusación: huir o entregarse a la federal"
  },
  {
   "src": "media/bucle_inventario.jpg",
   "caption": "Bucle · Inventario: la pila dividida con Alt"
  },
  {
   "src": "media/bucle_inodoro.jpg",
   "caption": "Bucle · Fuga por el inodoro del penal"
  },
  {
   "src": "media/bucle_motel.jpg",
   "caption": "Bucle · De vuelta en el motel de Tito"
  },
  {
   "src": "media/interfaz_menu.jpg",
   "caption": "Interfaz · Menú principal sobre Rosario"
  },
  {
   "src": "media/interfaz_hud.jpg",
   "caption": "Interfaz · HUD nuevo, como civil"
  },
  {
   "src": "media/interfaz_inventario.jpg",
   "caption": "Interfaz · Inventario con la ficha del objeto"
  },
  {
   "src": "media/puertas_romper.jpg",
   "caption": "Puertas · Trastienda rota: la alarma suena en 10 s"
  },
  {
   "src": "media/puertas_oficina.jpg",
   "caption": "Puertas · La oficina, abierta con su llave"
  },
  {
   "src": "media/puertas_ganzua.jpg",
   "caption": "Puertas · Trastienda abierta con ganzúa, sin ruido"
  },
  {
   "src": "media/ciudad_robo.jpg",
   "caption": "Ciudad · Robo dentro de la Joyería Peatonal Córdoba"
  },
  {
   "src": "media/ciudad_calle.jpg",
   "caption": "Ciudad · Vereda frente a la plaza"
  },
  {
   "src": "media/m8_playtest.jpg",
   "caption": "M8 · Ráfaga con dispersión, patada y sonido propio"
  },
  {
   "src": "media/fidelidad.jpg",
   "caption": "Comparativa · fidelidad estimada por área"
  },
  {
   "src": "media/m7_playtest.jpg",
   "caption": "M7 · Tienda civil sobre el HUD nuevo"
  },
  {
   "src": "media/m6_playtest.jpg",
   "caption": "M6 · Un policía bot esposa al jugador"
  },
  {
   "src": "media/m6_bot_label.jpg",
   "caption": "M6 · Bots con su rol y lo que están haciendo"
  },
  {
   "src": "media/m5_playtest.jpg",
   "caption": "M5 · La Pampa Pulga en la terminal de parking"
  },
  {
   "src": "media/m5_trunk.jpg",
   "caption": "M5 · Maletero en celdas con cargas"
  },
  {
   "src": "media/m4_playtest.jpg",
   "caption": "M4 · Robo con puntos de botín"
  },
  {
   "src": "media/m3_playtest.jpg",
   "caption": "M3 · Policía arrestando a un ladrón"
  },
  {
   "src": "media/m2_playtest.jpg",
   "caption": "M2 · Maniquíes con cada tipo de chaleco"
  },
  {
   "src": "media/m2_combat.jpg",
   "caption": "M2 · Patio de combate"
  },
  {
   "src": "media/m1_greybox.jpg",
   "caption": "M1 · Primer greybox con el personaje"
  }
 ],
 "log": [
  {
   "date": "2026-12-11",
   "title": "El bucle de la partida",
   "text": "Ahora se empieza y se vuelve al motel de Tito, la partida se guarda, el arresto pasa por la acusación (huir o la federal) y hay vigilantes que llaman a la policía. El inventario permite arrastrar, girar y dividir pilas, el mundo marca con su tecla lo que se puede usar y los objetos tienen nombres adaptados. Se corrigió un error que dejaba el mouse trabado en el fallo del tribunal después de elegir huir."
  },
  {
   "date": "2026-12-11",
   "title": "Teclas, ajustes y HUD como el original",
   "text": "Las teclas ahora son las del original y se pueden cambiar; los ajustes tienen sus cinco pestañas con todas las opciones; el inicio es un menú principal y no un cartel; el HUD y el inventario siguen sus medidas. Se agregó un objetivo en pantalla con el paso siguiente de la partida y se separó el modo desarrollador del normal. Faltan los marcadores en el mundo, arrastrar objetos en el inventario y el resto del ciclo (motel, acusación, vigilantes)."
  },
  {
   "date": "2026-12-11",
   "title": "Puertas, trastienda y oficina",
   "text": "Los locales ya tienen puertas como el original: la trastienda y la puerta trasera están cerradas con llave; se rompen (suena la alarma a los 10 s) o se abren con ganzúa en silencio. 15 locales tienen una oficina con llave o tarjeta, con las cajas fuertes adentro. Falta el armario de la oficina con su ventana y los vigilantes, así que M11 sigue en desarrollo."
  },
  {
   "date": "2026-12-11",
   "title": "La ciudad, rehecha para poder jugar",
   "text": "El juego no se podía jugar: la ciudad era un llano de 17 km con cajas y los robos no tenían interior. Se rehízo: Rosario compacta 1:10 con calles, veredas, callejones, plazas, río, puente y autopista; los 28 robos son locales con interior; hay dos salidas que sacan al ladrón con el botín. Se corrigió el porcentaje de esta página, que pesaba poco lo que hace jugable al juego."
  },
  {
   "date": "2026-12-11",
   "title": "Basura: medida y en el juego",
   "text": "Se estudiaron 44 tomas grabadas buscando en la basura: barra de búsqueda, pasos, qué sale, cómo entra a la bolsa y los avisos. Ya está en el juego con contenedores, papeleras, fuentes, raspadita y billetera, y se probó en el build."
  },
  {
   "date": "2026-12-10",
   "title": "Mediciones del juego de referencia",
   "text": "Sonidos propios reajustados a métricas medidas (distancia media 1,01 → 0,45; nuevos: acierto a la cabeza y sirena). Jugando se verificó el encuadre de la cámara y se corrigieron el salto (0,7 s en el aire) y la aceleración. Teclas de hombro, enfundar y agacharse alineadas."
  },
  {
   "date": "2026-12-10",
   "title": "M8 · Sensación rápida",
   "text": "Velocidades, cámara y sensación de arma con los datos del original; post-proceso arreglado; 28 sonidos propios; coches con sus km/h por modelo. 222 tests en verde."
  },
  {
   "date": "2026-12-10",
   "title": "Comparativa con el juego de referencia",
   "text": "Seis análisis por área: fidelidad global estimada 26 %. Nueva Fase 4 con los hitos M8–M15 para cerrar la brecha."
  },
  {
   "date": "2026-12-10",
   "title": "Página de estado y repositorio",
   "text": "Código en un repo privado, esta página pública y un video por hito."
  },
  {
   "date": "2026-12-10",
   "title": "M7 terminado",
   "text": "HUD, minimapa, tienda, fallo del tribunal, entregarse a la federal, menús y ajustes."
  },
  {
   "date": "2026-12-10",
   "title": "M6 terminado",
   "text": "Bots de los tres roles que juegan con las mismas acciones que un humano."
  },
  {
   "date": "2026-12-10",
   "title": "M5 terminado",
   "text": "Coches con física por anclas de velocidad, maletero, ganzúa e incautación."
  },
  {
   "date": "2026-12-10",
   "title": "M4 terminado",
   "text": "28 objetivos de robo, herramientas, reducidor, notoriedad, banco y blanqueo."
  },
  {
   "date": "2026-12-10",
   "title": "M3 terminado",
   "text": "Roles, búsqueda, arresto, coima, prisión y fuga."
  },
  {
   "date": "2026-12-10",
   "title": "M0–M2 terminados",
   "text": "Proyecto Unity, personaje, inventario en celdas y combate."
  }
 ],
 "fidelity": {
  "overall": 38,
  "image": "media/fidelidad.jpg",
  "note": "Estimación por área a partir de la documentación, el código y fuentes públicas; notas y pesos son criterio propio. Actualizada el 11/12 con el bucle de la partida (motel, guardado, acusación, vigilantes) y el inventario completo.",
  "areas": [
   {
    "name": "Mecánicas y bucle",
    "pct": 58,
    "gap": "Armario de oficina con ventana, envíos y mejoras de base dentro del juego, inicio guiado"
   },
   {
    "name": "Movimiento, físicas y combate",
    "pct": 42,
    "gap": "Controlador con cápsula, coches con tracción y derrape, granadas"
   },
   {
    "name": "HUD, interfaz y menús",
    "pct": 52,
    "gap": "Desenfoque detrás de los menús, feedback de combate"
   },
   {
    "name": "Online, IA y contenido",
    "pct": 24,
    "gap": "Red, más armas y envíos jugables, primera partida guiada"
   },
   {
    "name": "Animación, arte y mundo",
    "pct": 28,
    "gap": "Personaje real con animaciones, interiores falsos en ventanas, materiales y props"
   },
   {
    "name": "Sonido",
    "pct": 26,
    "gap": "Ambiente, motor con marchas, voces, mezcla y sonidos medidos de referencia"
   }
  ]
 }
};
