window.STATUS = {
 "project": "Proyecto Botín",
 "tagline": "Juego de policías y ladrones en Rosario: humanos y bots con las mismas reglas. Proyecto personal, no comercial.",
 "updated": "2026-12-11",
 "progressNote": "El porcentaje pondera cada tarea por un peso estimado de esfuerzo: hecho cuenta entero, en desarrollo la mitad. Bajó al sumar la Fase 4.",
 "latest": {
  "title": "Basura · Buscar en contenedores",
  "date": "2026-12-11",
  "image": "media/basura_playtest.jpg",
  "video": "media/basura_video.mp4",
  "poster": "media/basura_video.jpg",
  "points": [
   "Medido jugando en 44 tomas grabadas, con detección automática de la barra de búsqueda y lectura de los avisos",
   "Contenedores de basura: se busca manteniendo E, en 9 pasos de 0,75 s; soltar solo pierde el paso en curso",
   "Cada objeto entra a la bolsa 0,25 s después del paso, con su aviso: en fila cada 0,55 s, tres a la vista, 3,5 s cada uno",
   "Qué sale: unas 15 de basura por contenedor, efectivo de $117 a $396 y objetos rotos o perdidos, con probabilidades sacadas de 14 contenedores vaciados",
   "Al vaciarlo llega un aviso con corona +1 y el contenedor queda sin cartel hasta reponerse",
   "Papeleras con un solo objeto y fuentes con monedas en las plazas",
   "Raspadita que se comprueba y billetera que se busca desde la bolsa"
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
   "name": "Fase 2 · Prototipo jugable (M0–M7)",
   "summary": "Simulación a 20 Hz separada de la vista, en Unity 6, con tests en cada hito.",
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
   "summary": "Acercar presentación, sensación y bucle al juego de referencia, con assets propios o libres.",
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
     "weight": 5
    },
    {
     "name": "M10 · Ciudad comprimida, salidas, vigilantes y círculo de búsqueda",
     "state": "todo",
     "weight": 5
    },
    {
     "name": "M11 · Robos con interior: puertas, trastiendas, salas",
     "state": "todo",
     "weight": 5
    },
    {
     "name": "M12 · Combate completo: retroceso, granadas, golpe, agua",
     "state": "todo",
     "weight": 3
    },
    {
     "name": "M13 · Coches con tracción, derrape, sonido y sirena",
     "state": "todo",
     "weight": 3
    },
    {
     "name": "M14 · Interfaz final: inventario, marcadores, teclas",
     "state": "todo",
     "weight": 3
    },
    {
     "name": "M15 · Bucle completo: inicio guiado, armas, envíos, guardado",
     "state": "todo",
     "weight": 3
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
  "overall": 31,
  "image": "media/fidelidad.jpg",
  "note": "Estimación por área a partir de la documentación, el código y fuentes públicas; notas y pesos son criterio propio. Actualizada tras M8 y las mediciones de sonido y movimiento.",
  "areas": [
   {
    "name": "Mecánicas y bucle",
    "pct": 41,
    "gap": "Salir de la ciudad, robos con interior, vigilantes, círculo de búsqueda"
   },
   {
    "name": "Movimiento, físicas y combate",
    "pct": 42,
    "gap": "Controlador con cápsula, coches con tracción y derrape, granadas"
   },
   {
    "name": "HUD, interfaz y menús",
    "pct": 33,
    "gap": "Inventario con arrastrar, marcadores en el mundo, feedback de combate"
   },
   {
    "name": "Online, IA y contenido",
    "pct": 20,
    "gap": "Red, más armas y envíos jugables, primera partida guiada"
   },
   {
    "name": "Animación, arte y mundo",
    "pct": 17,
    "gap": "Personaje real con animaciones, ciudad comprimida, materiales"
   },
   {
    "name": "Sonido",
    "pct": 26,
    "gap": "Ambiente, motor con marchas, voces, mezcla y sonidos medidos de referencia"
   }
  ]
 }
};
