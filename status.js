window.STATUS = {
 "project": "Proyecto Botín",
 "tagline": "Juego de policías y ladrones en Rosario: humanos y bots con las mismas reglas. Proyecto personal, no comercial.",
 "updated": "2026-12-11",
 "progressNote": "El porcentaje pondera tareas por esfuerzo: hecho cuenta entero, en desarrollo la mitad. El 11/12 el alcance creció: entra todo el original (estado de 7 días, distritos, tierras, clanes). Por eso bajó aunque no se perdió nada. La fidelidad con el original se mide aparte, sistema por sistema, leyendo el código: 76 % hoy, meta 90 %.",
 "latest": {
  "title": "M33 · Arte de Rosario (primera pasada)",
  "date": "2026-12-11",
  "image": "media/m33_esquina.jpg",
  "points": [
   "Imagen limpia: sin parpadeo en veredas, pisos y techos; MSAA ×4 + SMAA y sombras en cascadas",
   "Calles de Rosario: cordón de 18 cm con chaflán, esquinas redondeadas con rampa y cordón amarillo, bocas de tormenta, sendas a los dos lados",
   "Plátanos de hojas recortadas en cazuela, postes de luz torneados con cesto, chapas verdes con nombres de calles de Rosario y paradas de colectivo",
   "Fachadas con alféizares, cornisas, balcones con baranda de hierro, aires, medianeras ciegas, parapetos, tanques y antenas",
   "Carteles de los locales con letras con espesor iluminadas (fuentes libres DejaVu, mallas de Blender), nada de fuente pegada",
   "El Campo: alambrados de postes e hilos, ranchos de chapa con galería y un molino con su tanque australiano",
   "Falta: props de robos e interiores, semáforos, autos estacionados y arte propio del motel, penal, abasto y loteo"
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
     "state": "done",
     "weight": 8,
     "date": "2026-12-11",
     "image": "media/m9_09_apunta.jpg"
    },
    {
     "name": "M10 · Ciudad compacta, salidas, vigilantes que llaman a la policía y círculo de búsqueda",
     "state": "done",
     "weight": 10
    },
    {
     "name": "M11 · Robos con interior: locales, trastienda, puertas, oficina con llave, vigilantes y armario con ventana (cerrado con M20)",
     "state": "done",
     "weight": 10,
     "image": "media/puertas_romper.jpg",
     "date": "2026-12-11"
    },
    {
     "name": "M12 · Combate completo: retroceso, granadas, golpe, agua",
     "state": "done",
     "weight": 3,
     "date": "2026-12-11",
     "image": "media/m12_03_derribo.jpg"
    },
    {
     "name": "M13 · Coches con tracción, derrape, sonido y sirena",
     "state": "done",
     "weight": 3,
     "date": "2026-12-11",
     "image": "media/m13_09_choque.jpg"
    },
    {
     "name": "M14 · Interfaz como el original: teclas, ajustes, menú, HUD, inventario con arrastrar y dividir, marcadores con la tecla en el mundo",
     "state": "done",
     "weight": 6,
     "image": "media/interfaz_hud.jpg",
     "date": "2026-12-11"
    },
    {
     "name": "M15 · Bucle de la visita: motel de Tito, guardado y acusación (hecho); el inicio guiado pasa a M17 y los envíos a M19",
     "state": "doing",
     "weight": 8
    }
   ]
  },
  {
   "id": "f5",
   "name": "Fase 5 · Todo ROB RUN (plan maestro)",
   "summary": "Desde el 11/12 entra todo el original: estado de 7 días con redada, mapa con 10 distritos, El Campo, envíos, tierras y bases, clanes y conquista. Pocos jugadores; los bots llenan todos los roles. Plan en docs/23; fidelidad medida en docs/24.",
   "items": [
    {
     "name": "Plan maestro y tabla de fidelidad (73 sistemas)",
     "state": "done",
     "weight": 1,
     "date": "2026-12-11"
    },
    {
     "name": "M16 · Estado de 7 días: reloj, redada federal y guardado en dos capas",
     "state": "done",
     "weight": 7,
     "date": "2026-12-11"
    },
    {
     "name": "M17 · Primera vez: intro, personaje, penal de inicio, tatuador y Autoridad",
     "state": "done",
     "weight": 4,
     "date": "2026-12-11"
    },
    {
     "name": "M18 · Mapa del estado, lugares, viajes y El Campo",
     "state": "done",
     "weight": 5,
     "date": "2026-12-11",
     "image": "media/m18_mapa.jpg"
    },
    {
     "name": "M19 · Envíos de El Mago y catálogo completo (armas a la venta)",
     "state": "done",
     "weight": 5,
     "date": "2026-12-11",
     "image": "media/m19_arbol.jpg"
    },
    {
     "name": "M20 · Robos completos: armario, herramientas, acumulativos, trueque, reducidores",
     "state": "done",
     "weight": 5,
     "date": "2026-12-11",
     "image": "media/m20_armario_ventana.jpg"
    },
    {
     "name": "M21 · Golpes grandes y eventos de carga",
     "state": "done",
     "weight": 2,
     "date": "2026-12-11",
     "image": "media/m21_05_golpe_anunciado.jpg"
    },
    {
     "name": "M22 · Carrera de policía: sirena, refuerzos, kits, rangos",
     "state": "done",
     "weight": 2,
     "date": "2026-12-11",
     "image": "media/m22_kit_mejorado.jpg"
    },
    {
     "name": "M23 · Party de 3 y bandas con bots",
     "state": "done",
     "weight": 2,
     "date": "2026-12-11",
     "image": "media/m23_10_rescate.jpg"
    },
    {
     "name": "M24 · Lote, inquilino, tráiler y base",
     "state": "done",
     "weight": 5,
     "date": "2026-12-11",
     "image": "media/m24_13_casa_chica.jpg"
    },
    {
     "name": "M25 · Muebles y mesas de la base, garaje y colecciones",
     "state": "done",
     "weight": 4,
     "date": "2026-12-11",
     "image": "media/m25_06_mansion.jpg"
    },
    {
     "name": "M26 · Producción en la base",
     "state": "done",
     "weight": 1,
     "date": "2026-12-11",
     "image": "media/m26_09_humo_del_alambique.jpg"
    },
    {
     "name": "M27 · Dueños de loteo, alquileres e impuestos",
     "state": "done",
     "weight": 3,
     "date": "2026-12-11",
     "image": "media/m27_03_dos_dias_cobrando.jpg"
    },
    {
     "name": "M28 · Defensa de la base y asaltos",
     "state": "todo",
     "weight": 2
    },
    {
     "name": "M29 · Clanes, pujas y conquista de los 22 locales",
     "state": "done",
     "weight": 4,
     "date": "2026-12-11",
     "image": "media/m29_08_victoria.jpg"
    },
    {
     "name": "M30 · Distritos, edificios y El Patrón de las Islas",
     "state": "done",
     "weight": 4,
     "date": "2026-12-11",
     "image": "media/m30_01_mapa_patron.jpg"
    },
    {
     "name": "M31 · Flota completa, helicópteros y mejoras",
     "state": "todo",
     "weight": 2
    },
    {
     "name": "M32 · Ocio y meta: ruleta, lotería, pase, logros, códice, skins, correo",
     "state": "todo",
     "weight": 3
    },
    {
     "name": "M33 · Arte de Rosario y de los lugares",
     "state": "doing",
     "weight": 4,
     "date": "2026-12-11"
    },
    {
     "name": "M34 · Sonido completo",
     "state": "todo",
     "weight": 3
    }
   ]
  },
  {
   "id": "f3",
   "name": "Fase 3 · Multijugador (M35–M36)",
   "summary": "Pocos humanos por sala con bots en el resto; el estado y los lugares en un servidor sin gráficos.",
   "items": [
    {
     "name": "Servidor dedicado sin gráficos con la misma simulación",
     "state": "todo",
     "weight": 1
    },
    {
     "name": "Transporte UDP y salas",
     "state": "todo",
     "weight": 1
    },
    {
     "name": "Snapshots y deltas a 20 Hz",
     "state": "todo",
     "weight": 1
    },
    {
     "name": "Predicción y reconciliación del jugador",
     "state": "todo",
     "weight": 1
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
   "src": "media/m33_antes_despues.jpg",
   "caption": "M33 · Antes y después en las mismas vistas: fachada, calle, joyería, interior, motel, El Campo, penal y loteo"
  },
  {
   "src": "media/m33_esquina.jpg",
   "caption": "M33 · Una esquina de Rosario: cordón con rampa y pintura, boca de tormenta, chapas de calle y plátanos"
  },
  {
   "src": "media/m33_campo.jpg",
   "caption": "M33 · El Campo con los alambrados nuevos"
  },
  {
   "src": "media/m26_03_talleres.jpg",
   "caption": "M26 · Los dos galpones: el taller de estampado y la fraccionadora de perfumes"
  },
  {
   "src": "media/m26_05_tandas_listas.jpg",
   "caption": "M26 · Las seis mesas de estampado con sus matrices"
  },
  {
   "src": "media/m26_06_cosechando.jpg",
   "caption": "M26 · Cosechando una tanda: 5 s parado en la mesa"
  },
  {
   "src": "media/m26_08_alambique.jpg",
   "caption": "M26 · El alambique III con las chances de rareza"
  },
  {
   "src": "media/m26_09_humo_del_alambique.jpg",
   "caption": "M26 · El alambique trabaja: humo sobre el techo"
  },
  {
   "src": "media/m26_11_mesa_de_envasado.jpg",
   "caption": "M26 · La mesa de envasado: 30 frascos de perfume réplica"
  },
  {
   "src": "media/m26_02_inquilino_produce.jpg",
   "caption": "M26 · El taller de estampado de un inquilino bot"
  },
  {
   "src": "media/m26_13_insumo_en_el_campo.jpg",
   "caption": "M26 · Una matriz junto a un rancho de El Campo"
  },
  {
   "src": "media/m30_01_mapa_patron.jpg",
   "caption": "M30 · El mapa del estado: el Patrón de las Islas, la corona y los seis edificios de Las Islas con su efecto"
  },
  {
   "src": "media/m30_03_mapa_edificios_que_sirven.jpg",
   "caption": "M30 · El distrito donde vivís: la fábrica de armas te sirve y el clan dueño ya cobró su 8 %"
  },
  {
   "src": "media/m30_04_terrenos_edificios_e_impuesto.jpg",
   "caption": "M30 · Terrenos: los edificios que te sirven y el impuesto de distrito que pagaste como dueño"
  },
  {
   "src": "media/m30_07_mago_descuentos.jpg",
   "caption": "M30 · El Mago con los descuentos de las fábricas del distrito"
  },
  {
   "src": "media/m30_09_campo_puesto_abandonado.jpg",
   "caption": "M30 · El Campo camino a un distrito con control abandonado: la garita y la barrera"
  },
  {
   "src": "media/m27_02_loteo_comprado.jpg",
   "caption": "M27 · El loteo comprado: «Tu loteo», el alquiler por día con − y +"
  },
  {
   "src": "media/m27_03_dos_dias_cobrando.jpg",
   "caption": "M27 · Dos días después: alquiler, 5 % del blanqueo, compra y bono cobrados"
  },
  {
   "src": "media/m27_04_loteo_de_un_bot.jpg",
   "caption": "M27 · El loteo de un dueño bot: cada lote libre cuesta la parcela más el 5 %"
  },
  {
   "src": "media/m27_05_mapa_duenos.jpg",
   "caption": "M27 · El mapa del estado: los loteos con dueño y tu escalón de la pirámide"
  },
  {
   "src": "media/m27_08_alquiler_alto_se_mudan.jpg",
   "caption": "M27 · Alquiler al máximo: el inquilino bot se mudó"
  },
  {
   "src": "media/m29_02_clan_miembros.jpg",
   "caption": "M29 · El clan recién fundado: dos bots invitados, la bandera y el banco del clan"
  },
  {
   "src": "media/m29_04_batalla_esta_noche.jpg",
   "caption": "M29 · A las 20 la puja por la Farmacia Centro es nuestra: «Entrar a la batalla»"
  },
  {
   "src": "media/m29_05_preparacion.jpg",
   "caption": "M29 · La preparación: cada equipo en su zona, con el panel de la batalla arriba"
  },
  {
   "src": "media/m29_07_bandera.jpg",
   "caption": "M29 · Los tres atacantes en la bandera la calientan: 240 de 1 200"
  },
  {
   "src": "media/m29_08_victoria.jpg",
   "caption": "M29 · Ganamos: no quedó nadie en pie del otro equipo"
  },
  {
   "src": "media/m29_10_mapa_duenos.jpg",
   "caption": "M29 · El mapa del estado: Capitán Bermúdez ya tiene dueño y bandera"
  },
  {
   "src": "media/m25_02_trailer_amueblado.jpg",
   "caption": "M25 · El tráiler amueblado: mesa de blanqueo, mesa de carga, botiquín, cómoda y cerco"
  },
  {
   "src": "media/m25_04_blanqueo_de_noche.jpg",
   "caption": "M25 · Blanqueo de noche: 6 h del estado después, los 100 000 están limpios"
  },
  {
   "src": "media/m25_05_vecino_amueblado.jpg",
   "caption": "M25 · La base amueblada de un inquilino bot"
  },
  {
   "src": "media/m25_06_mansion.jpg",
   "caption": "M25 · La mansión en Las Islas del Paraná"
  },
  {
   "src": "media/m25_07_patio_muebles.jpg",
   "caption": "M25 · El patio: cajas fuertes, rack, gabinete y mesas"
  },
  {
   "src": "media/m25_09_carga_lista.jpg",
   "caption": "M25 · La mesa de apertura de carga terminó: retirar 100 000"
  },
  {
   "src": "media/m25_12_cochera.jpg",
   "caption": "M25 · La cochera guarda el coche con su maletero"
  },
  {
   "src": "media/m25_15_base_mansion.jpg",
   "caption": "M25 · «Muebles y anexos» con la mansión"
  },
  {
   "src": "media/m24_03_loteo_con_vecinos.jpg",
   "caption": "M24 · Un loteo de Granadero Baigorria con los tráileres de los inquilinos bot"
  },
  {
   "src": "media/m24_04_alquilado_trailer.jpg",
   "caption": "M24 · Terrenos: alquilado el Lote 3, con el tráiler gratis"
  },
  {
   "src": "media/m24_06_portatil_base.jpg",
   "caption": "M24 · El portátil de El Mago junto al tráiler de tu base"
  },
  {
   "src": "media/m24_09_mudanza_funes.jpg",
   "caption": "M24 · Mudanza a Funes: el portátil pasa a nivel II"
  },
  {
   "src": "media/m24_11_obra.jpg",
   "caption": "M24 · La obra de la casa chica"
  },
  {
   "src": "media/m24_13_casa_chica.jpg",
   "caption": "M24 · La casa chica terminada, con su correo"
  },
  {
   "src": "media/m24_14_mapa_casa.jpg",
   "caption": "M24 · «Casa» en el mapa del estado, con viaje rápido"
  },
  {
   "src": "media/m22_kit_mejorado.jpg",
   "caption": "M22 · El kit Patrullero II después de 30 min de turno"
  },
  {
   "src": "media/m22_refuerzos.jpg",
   "caption": "M22 · Sirena y refuerzos en la fila de buffs"
  },
  {
   "src": "media/m22_escolta.jpg",
   "caption": "M22 · El esposado, llevado del brazo"
  },
  {
   "src": "media/m22_patrullero_atras.jpg",
   "caption": "M22 · El esposado atrás del patrullero"
  },
  {
   "src": "media/m23_04_party_completa.jpg",
   "caption": "M23 · La pantalla de party: los tres lugares, invitar y expulsar"
  },
  {
   "src": "media/m23_06_rosario_juntos.jpg",
   "caption": "M23 · La party entra a Rosario junta, con sus nombres en color"
  },
  {
   "src": "media/m23_07_coche_juntos.jpg",
   "caption": "M23 · Los dos bots de la party suben a tu coche de acompañantes"
  },
  {
   "src": "media/m23_10_rescate.jpg",
   "caption": "M23 · Esposaron a uno: el otro bot de la party lo libera"
  },
  {
   "src": "media/m23_11_liberado.jpg",
   "caption": "M23 · Liberado: la party sigue junta"
  },
  {
   "src": "media/m21_05_golpe_anunciado.jpg",
   "caption": "M21 · La bóveda del oro abierta con la credencial: golpe grande anunciado"
  },
  {
   "src": "media/m21_08_lingote.jpg",
   "caption": "M21 · El taladro abrió la bóveda: el lingote de oro"
  },
  {
   "src": "media/m21_13_galante_inhibido.jpg",
   "caption": "M21 · El Galante Tormenta, robado con el inhibidor"
  },
  {
   "src": "media/m21_17_estatua.jpg",
   "caption": "M21 · La vitrina especial cortada y la estatua de oro"
  },
  {
   "src": "media/m21_22_evento_contenedor.jpg",
   "caption": "M21 · Evento de carga en el puerto: el contenedor abierto"
  },
  {
   "src": "media/m20_armario_ventana.jpg",
   "caption": "M20 · La ventana del armario y «tomar todo»"
  },
  {
   "src": "media/m20_vecinos_manos_arriba.jpg",
   "caption": "M20 · Los vecinos de la casa con las manos arriba"
  },
  {
   "src": "media/m20_reducidor_pila.jpg",
   "caption": "M20 · El reducidor paga con una pila en el suelo"
  },
  {
   "src": "media/m20_trueque_taladro.jpg",
   "caption": "M20 · Trueque del taladro con El Mago"
  },
  {
   "src": "media/m13_03_puerta.jpg",
   "caption": "M13 · Subir al Pulga: la puerta se abre"
  },
  {
   "src": "media/m13_04_sentados.jpg",
   "caption": "M13 · Conductor con las manos en el volante y acompañante"
  },
  {
   "src": "media/m13_05_semaforo.jpg",
   "caption": "M13 · Semáforo derribado a 40 km/h"
  },
  {
   "src": "media/m13_07_derrape.jpg",
   "caption": "M13 · Freno de mano: la cola se va y deja marcas"
  },
  {
   "src": "media/m13_09_choque.jpg",
   "caption": "M13 · Choque de costado contra el furgón estacionado"
  },
  {
   "src": "media/m13_12_sirena.jpg",
   "caption": "M13 · Patrullero con sirena y balizas"
  },
  {
   "src": "media/m13_14_agua.jpg",
   "caption": "M13 · El patrullero flota en la dársena antes de hundirse"
  },
  {
   "src": "media/m13_17_bot.jpg",
   "caption": "M13 · Un policía bot va en patrullero a una llamada"
  },
  {
   "src": "media/m12_03_derribo.jpg",
   "caption": "M12 · Ráfaga al maniquí: derribo en el registro de bajas"
  },
  {
   "src": "media/m12_07_aviso_granada.jpg",
   "caption": "M12 · Aviso de una granada cerca"
  },
  {
   "src": "media/m12_15_caida.jpg",
   "caption": "M12 · Caída de la torre de 10 m: derribado"
  },
  {
   "src": "media/m12_19_resistencia.jpg",
   "caption": "M12 · Nadando con poca resistencia"
  },
  {
   "src": "media/m12_22_escalera.jpg",
   "caption": "M12 · Fuera del Paraná por una escalera de la costanera"
  },
  {
   "src": "media/m19_arbol.jpg",
   "caption": "M19 · Árbol de envíos de El Mago (H)"
  },
  {
   "src": "media/m19_drm14_950.jpg",
   "caption": "M19 · El DRM-14 pide 950 años"
  },
  {
   "src": "media/m19_compra.jpg",
   "caption": "M19 · El portátil vende lo investigado"
  },
  {
   "src": "media/m19_el_mago.jpg",
   "caption": "M19 · El Mago en el motel"
  },
  {
   "src": "media/m19_tras_redada.jpg",
   "caption": "M19 · Después de la redada, sigue investigado"
  },
  {
   "src": "media/m18_mapa.jpg",
   "caption": "M18 · Mapa del estado con los 10 distritos"
  },
  {
   "src": "media/m18_mapa_carga.jpg",
   "caption": "M18 · Con carga, solo viaje lento"
  },
  {
   "src": "media/m18_campo.jpg",
   "caption": "M18 · El Campo al volante con la carga"
  },
  {
   "src": "media/m18_abasto.jpg",
   "caption": "M18 · Abasto de San Lorenzo (+20 %)"
  },
  {
   "src": "media/m18_motel.jpg",
   "caption": "M18 · Motel de Tito, zona segura"
  },
  {
   "src": "media/m9_03_trota.jpg",
   "caption": "M9 · Trote con ciclo de piernas"
  },
  {
   "src": "media/m9_09_apunta.jpg",
   "caption": "M9 · Apuntando con pistola"
  },
  {
   "src": "media/m9_13_rendido.jpg",
   "caption": "M9 · Manos arriba"
  },
  {
   "src": "media/m9_18_escalinata.jpg",
   "caption": "M9 · La escalinata del Monumento"
  },
  {
   "src": "media/m9_20_gente.jpg",
   "caption": "M9 · Gente de la ciudad: cuerpo, piel y ropa por persona y rol"
  },
  {
   "src": "media/m17_02_intro.jpg",
   "caption": "M17 · La intro sobre el Penal de la Isla"
  },
  {
   "src": "media/m17_06_personaje.jpg",
   "caption": "M17 · El editor de personaje"
  },
  {
   "src": "media/m17_08_primera_condena.jpg",
   "caption": "M17 · Primera condena: 1 año"
  },
  {
   "src": "media/m17_09_celda.jpg",
   "caption": "M17 · La celda, con el inodoro y el póster"
  },
  {
   "src": "media/m17_12_tatuador.jpg",
   "caption": "M17 · El Tatuador"
  },
  {
   "src": "media/m17_14_reputacion.jpg",
   "caption": "M17 · Reputación: las 23 recompensas"
  },
  {
   "src": "media/m17_16_elegir_estado.jpg",
   "caption": "M17 · Tras la fuga, «Elegir estado»"
  },
  {
   "src": "media/m17_19_acusacion.jpg",
   "caption": "M17 · La acusación con sus cargos"
  },
  {
   "src": "media/m17_20_apelacion.jpg",
   "caption": "M17 · Apelación rechazada"
  },
  {
   "src": "media/m16_reloj.jpg",
   "caption": "M16 · El reloj del estado en el HUD"
  },
  {
   "src": "media/m16_aviso.jpg",
   "caption": "M16 · «Salí de Rosario» antes de la redada"
  },
  {
   "src": "media/m16_redada.jpg",
   "caption": "M16 · Redada federal: 3 años por 1,2 M"
  },
  {
   "src": "media/m16_elegir.jpg",
   "caption": "M16 · Elegir estado"
  },
  {
   "src": "media/m16_menu.jpg",
   "caption": "M16 · El menú con la cuenta atrás"
  },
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
   "title": "M33: arte de Rosario, primera pasada",
   "text": "El juego dejó de parecer un greybox. Se limpió la imagen (capas del suelo separadas, sin parpadeo; antialias MSAA ×4 + SMAA; sombras en cascadas), las calles tienen cordón de verdad con rampas, cordón pintado, bocas de tormenta, plátanos, postes y chapas con nombres de calles de Rosario, los edificios tienen alféizares, cornisas, balcones, medianeras y techos con tanques, y los carteles usan letras con espesor iluminadas. El Campo suma alambrados, ranchos y un molino. Rinde casi igual (−1 a −9 % con los mismos ajustes, todo muy arriba de 60 fps). Falta el arte propio de los interiores y de cada lugar."
  },
  {
   "date": "2026-12-11",
   "title": "M26: producción en la base",
   "text": "La base ya produce. Para no tener drogas en el juego (decisión A6), el cuarto de cultivo del original es un taller de estampado de camisetas truchas y el laboratorio es una fraccionadora de perfumes réplica; los pasos, tiempos y números son los del original. Las 19 piezas se investigan con El Mago y se compran en Terrenos, y en el lote aparecen dos galpones de chapa. En el taller se ponen matrices en hasta 6 mesas; cada tanda se cosecha en 5 s y da fardos para el reducidor. En la fraccionadora, el alambique echa humo mientras convierte bidones de esencia en perfume base, la cámara lo estaciona y la mesa de envasado lo pasa a frascos. Los edificios del distrito ayudan (represa y laboratorio), llega un correo cuando hay algo listo y los inquilinos bot montan su taller y cosechan. En la prueba del build armamos los dos galpones en Las Islas, cosechamos 4 fardos y sacamos 30 frascos premium. Fidelidad con el original: 74 % (junto con M27)."
  },
  {
   "date": "2026-12-11",
   "title": "M30: distritos, edificios y el Patrón de las Islas",
   "text": "Los distritos ahora se gobiernan. El clan con más locales de un distrito cobra el impuesto de distrito (8, 12 o 16 % según el nivel) de todo lo que cobran los dueños de loteo de ahí, y el clan que tiene Las Islas del Paraná es el Patrón de las Islas: se lleva el 10 % de los impuestos de todos los demás distritos. Cada distrito tiene sus edificios, que sirven a quien vive ahí y a los miembros del clan dueño: fábricas de armas y de equipo con descuento en El Mago y la tienda, un laboratorio que acorta el reempaque, un mercado negro que paga más por reempacar y un control abandonado que espanta a la mitad de los bandidos de El Campo. Todo se ve en el mapa, en Terrenos, en el clan, en El Mago y en el abasto. Los clanes de bots apuntan a Las Islas y uno llega a Patrón en la semana. En la prueba del build, después de cinco días Los del Oeste era el Patrón; nuestro clan gobernaba Capitán Bermúdez y pagamos el 8 % de nuestro loteo en Granadero Baigorria. Fidelidad con el original: 75 %."
  },
  {
   "date": "2026-12-11",
   "title": "M27: dueños de loteo, alquileres e impuestos",
   "text": "Ahora los loteos tienen dueño. Con el título de asentamiento investigado con El Mago, en Terrenos se compra un loteo entero (200 000, 2 000 000 o 6 000 000 según el nivel del distrito, hasta 5). El dueño fija el alquiler por día y lo cobra cada 24 h del estado a sus inquilinos, humanos o bots; el que no paga queda debiendo y no se puede mudar. Además cobra el 5 % de cada lote que se alquila en su loteo, el 5 % de lo que sus inquilinos blanquean en la mesa de su base y un bonus diario. Los dueños bot compran los loteos con vecinos y suben el alquiler mientras nadie se vaya; los inquilinos bot se mudan si sube demasiado. La pirámide de poder ya muestra los cinco escalones en Terrenos, en el mapa y en Reputación. En la prueba del build compramos el Loteo 1 de Soldini, cobramos dos días y, con el alquiler al máximo, el inquilino bot se mudó. Fidelidad con el original: 73 %."
  },
  {
   "date": "2026-12-11",
   "title": "M29: clanes, pujas y conquista de los 22 locales",
   "text": "Llegaron los clanes. Con L se funda uno con 5 000 del banco, con nombre y bandera propia, y se invitan bots del estado; el clan tiene banco, rangos y hasta 50 miembros. Los 22 locales de Rosario se pujan de 6 a 20 con la plata del clan, y la batalla por cada uno se pelea de noche en su propia sala: la manzana del local, cerrada, con la bandera adentro. 3v3, 6v6 o 12v12, con los equipos completados con bots; gana el que calienta la bandera hasta 1 200 o deja al otro sin nadie en pie. El premio va al banco del clan y el distrito es del clan con más locales, con su bandera en el mapa. Los clanes de bots también pujan y conquistan. En la prueba del build fundamos Los Pibes de Pichincha, invitamos dos bots, pujamos por la Farmacia Centro y ganamos el 3v3. Fidelidad con el original: 68 % (junto con M24)."
  },
  {
   "date": "2026-12-11",
   "title": "M25: muebles y mesas de la base, garaje y colecciones",
   "text": "La base ya sirve para algo. En Terrenos → «Muebles y anexos» se compran las piezas investigadas con El Mago y aparecen en el lote. La mesa de blanqueo sigue con el reloj del estado aunque el juego esté cerrado: se dejan 100 000 a la noche y a la mañana están limpios, para pasar al banco de a 20 000. La mesa de apertura de carga abre cajas fuertes y bolsas, la de colección cambia sets por cajas, el botiquín cura, los muebles guardan lo que dejes y la cochera guarda el coche. En un lote de nivel III se construye la mansión. Los inquilinos bot amueblan con las mismas reglas. Fidelidad con el original: 68 %."
  },
  {
   "date": "2026-12-11",
   "title": "M24: lote, inquilino, tráiler y base",
   "text": "Ya se puede tener tierra. Con el título investigado con El Mago se alquila un lote en un loteo de cualquier distrito, y el primero trae el tráiler. Cada base tiene el portátil de El Mago con el nivel del distrito, así que mudarse a Funes sube el árbol a nivel II. En un lote de nivel II se construye la casa chica en 6 horas del estado. La pantalla Terrenos muestra la base y los lotes libres y ocupados; el viaje rápido «Casa» lleva a tu loteo. Los inquilinos bot alquilan con las mismas reglas y viven ahí. Fidelidad con el original: 65 %."
  },
  {
   "date": "2026-12-11",
   "title": "M22: carrera de policía",
   "text": "El policía tiene carrera. Entrar de servicio empieza un turno: el kit gratis mejora a los 30 y a los 90 minutos, y con placas se compran los equipos de sargento, teniente y capitán. La sirena y la orden de rendición dan +20 %, y los refuerzos que se piden por radio dan +25 % durante 15 minutos a quien llega; los bonus se multiplican y se ven debajo del minimapa. El arresto se reparte entre los policías que están cerca. Al esposado se lo lleva del brazo hasta el asiento de atrás del patrullero. El policía repara los paneles de alarma y cobra. Los policías bot piden refuerzos y van a ayudar. Fidelidad con el original: 58 %."
  },
  {
   "date": "2026-12-11",
   "title": "M23: party de 3 y bandas con bots",
   "text": "Llegó la party del original, con bots. En la mesa de party del motel se invita hasta dos ladrones bot del estado; la party viaja junta, entra a Rosario a tu lado y sube a tu coche. La notoriedad depende del tamaño: nivel 4 solo, 2 de a dos y 1 de a tres. El HUD muestra a tus compañeros con su vida, su chaleco y si están esposados o derribados, y en el minimapa y la brújula van en su color. Entre compañeros no hay fuego amigo. Los bots de tu party liberan al esposado, reaniman al derribado, te defienden, roban tu local y te siguen, y la mitad de los ladrones bot del estado anda en bandas. Con P se abre la pantalla de party. Fidelidad con el original: 61 %."
  },
  {
   "date": "2026-12-11",
   "title": "M21: golpes grandes y eventos de carga",
   "text": "Llegaron los cuatro golpes grandes del original. La bóveda del oro del banco abre con su credencial y se taladra; la armería de la Jefatura es un anexo con su tarjeta; el Galante Tormenta está en exhibición en el Shopping y se roba con el inhibidor para entregárselo a El Mago; la vitrina especial de la galería se corta y sale la estatua de oro. Cada golpe se anuncia a todos, la policía sigue el botín con un círculo y manda refuerzos. También hay eventos de carga en el puerto y las estaciones, con preparación, contenedores y un pago mayor en el contrabandista. Los ladrones bot hacen los golpes y van a los eventos. Fidelidad con el original: 59 %."
  },
  {
   "date": "2026-12-11",
   "title": "M20: robos completos",
   "text": "Los robos quedaron como en el original. El armario de la oficina abre una ventana con lo que tiene y cuánto vale, y se puede tomar todo de una; saquearlo avisa a la policía con un círculo de búsqueda. Llegaron el cortavidrios, el USB para hackear PCs, la tablet, el inhibidor y los acumulativos, que se cambian con El Mago por el taladro, el cortavidrios o las credenciales. Hay tres reducidores que pagan con una pila de plata en el suelo, 13 cajeros repartidos, 130 escondites y 8 detectores de metales. Las casas tienen panel afuera y vecinos que llaman si dejás de apuntarles. Los ladrones bot ahora salen de la ciudad, compran y blanquean. Fidelidad con el original: 56 %."
  },
  {
   "date": "2026-12-11",
   "title": "M13: coches de verdad",
   "text": "Los coches dejaron de ser cajas que se deslizan. Ahora tienen física propia: tracción, peso, agarre y derrape con el freno de mano, con las velocidades, aceleraciones, frenadas y giros medidos en el original. Los choques rebotan y hacen girar, y los semáforos, vallas y bolardos se rompen y dan puntos de detención. Si un ladrón con botín choca fuerte, sale en la radio de la policía. El patrullero tiene sirena y balizas, hay bocina, las puertas se abren y se ven el conductor con las manos en el volante y el acompañante, en modelos propios con marcas inventadas. Suenan el motor por marchas, el derrape, los choques y las puertas. Un coche en el agua flota, se hunde y se sale nadando. Los policías bot manejan con sirena. Fidelidad con el original: 54 %."
  },
  {
   "date": "2026-12-11",
   "title": "M12: combate completo",
   "text": "El combate tiene todo lo que le faltaba. El retroceso de cada arma ahora es parte de las reglas, así que los bots también lo sufren. Hay cuatro granadas que se tiran desde los bolsillos rápidos: de fragmentación, cegadora, de humo (tapa la vista de bots y cámaras) y de gas. Con la V se pega una piña. Caer de más de 5 m duele. El Paraná es agua profunda: se nada, se cansa uno y se puede ahogar, y se sale por las escaleras de la costanera. En pantalla aparecen la dirección del daño, los números de daño, el registro de bajas y el aviso de granada. Las armas de ladrones y policías se gastan al morir. Fidelidad con el original: 54 %."
  },
  {
   "date": "2026-12-11",
   "title": "M19: los envíos de El Mago",
   "text": "El Mago llegó al motel con su portátil. Con la H se abre el árbol de envíos: 8 ramas y 172 nodos, en columnas Base y tier I a III. Cada nodo se investiga una vez con plata, si tenés el anterior, los años de condena que pide y un portátil del tier necesario, y queda en tu cuenta aunque te caiga la redada. Lo investigado se compra todas las veces que quieras, a precio base en el portátil o el mercado negro y ×3 en la tienda. Ya se venden todas las armas Mk1–Mk3 y el equipo. Los bots del estado también investigan y compran, y salen a Rosario armados. Fidelidad con el original: 53 %."
  },
  {
   "date": "2026-12-11",
   "title": "M18: el mapa del estado y los lugares",
   "text": "El estado ahora tiene lugares separados: el Motel de Tito, Rosario, el Penal de la Isla, El Campo y un abasto por cada distrito. Salir de un lugar abre el mapa del estado con los 10 distritos en hexágonos. Desde ahí se viaja rápido o, si llevás carga, manejando por El Campo, que no tiene ley y donde te pueden emboscar. En el motel y en los abastos no sale ningún arma. Cada abasto paga el bonus de su distrito. Desde el mapa también te podés entregar a la Federal para cambiar de estado. Fidelidad con el original: 49 %."
  },
  {
   "date": "2026-12-11",
   "title": "M9: personaje vivo",
   "text": "Las personas ahora son figuras humanas propias, hechas en Blender por script, con 47 animaciones: caminar, trotar, correr y agacharse en 8 direcciones, apuntar y recargar pistola y rifle, rendirse, quedar esposado, caer derribado, llevar botín y robar. Se mueven con una cápsula que sube escalones y rampas, como la escalinata del Monumento, y ya no se atraviesan. Fidelidad con el original: 45 %."
  },
  {
   "date": "2026-12-11",
   "title": "M17: la primera vez",
   "text": "Una cuenta nueva ahora empieza como en el original: intro, nombre, personaje y una celda del Penal de la Isla. Ahí está el Tatuador con los tatuajes de la Autoridad, y la fuga por el inodoro o el póster lleva a elegir estado. La acusación muestra el documento con los cargos, la apelación rechazada y la condena. Fidelidad con el original: 44 %."
  },
  {
   "date": "2026-12-11",
   "title": "M16: estado de 7 días y redada federal",
   "text": "La partida ahora vive en un estado de 7 días con reloj propio (acelerado ×24 por defecto), avisos por correo y en el HUD, y la redada de los Federales al final, que convierte lo que tenés en años de condena. El guardado se separa en cuenta y estado. Fidelidad con el original: 41 %."
  },
  {
   "date": "2026-12-11",
   "title": "Plan maestro: todo ROB RUN",
   "text": "Se reabrió el alcance: entra el estado de 7 días con la redada de los Federales, el mapa con 10 distritos del Gran Rosario, El Campo, los envíos de El Mago, los lotes y las bases, los clanes y la conquista. Sigue siendo para pocos jugadores, con bots en todos los roles. Hay un plan con 21 hitos nuevos (M16–M36) y una tabla de fidelidad de 73 sistemas que da 35 % hoy; la meta es 90 %."
  },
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
  "overall": 77,
  "image": "media/fidelidad.jpg",
  "note": "Medida el 11/12 (después de M30, M26 y la primera pasada de M33) con docs/24 y src/tools/fidelity.py: 73 sistemas de la investigación de punta a punta más la presentación, cada uno con peso 1–10 y nota 0–5 leída del código. Las tierras cuentan con lotes, muebles y dueños de loteo que cobran alquiler e impuestos, y producción; faltan los asaltos. Los clanes ya pujan, pelean y conquistan locales y distritos. Meta: ≥ 90 %, que se cruza al cerrar M30.",
  "areas": [
   {
    "name": "Extras y meta",
    "pct": 44,
    "gap": "Ruleta europea, Pase de temporada (gratis), Códice"
   },
   {
    "name": "Vehículos",
    "pct": 55,
    "gap": "Flota: 8 civiles, 3 policiales, 2 helicópteros, Mejoras de coche y garaje, Conducción"
   },
   {
    "name": "Presentación, bots y red",
    "pct": 62,
    "gap": "Arte del mundo, Personaje y animación, Multijugador de pocos jugadores"
   },
   {
    "name": "Tierras y bases",
    "pct": 69,
    "gap": "Defensa de la base y asaltos, Producción en la base, Casas y base"
   },
   {
    "name": "Party, clanes y distritos",
    "pct": 77,
    "gap": "Conquista de los 22 locales, Party de hasta 3, Clanes"
   },
   {
    "name": "Dinero",
    "pct": 80,
    "gap": "Reducidor, contrabandista y cargas, B-Coin y exchange (versión ganable), Sumideros de dinero"
   },
   {
    "name": "Menú y primera vez",
    "pct": 81,
    "gap": "Personaje y apariencia, Menú principal, Menú lateral (Esc) con 8 secciones"
   },
   {
    "name": "Árbol de envíos",
    "pct": 83,
    "gap": "Árbol de 172 envíos, Portátil y tiers por distrito"
   },
   {
    "name": "Robos",
    "pct": 83,
    "gap": "28 objetivos con interior, Puertas, cerraduras y herramientas, Golpes grandes anunciados"
   },
   {
    "name": "Ley y policía",
    "pct": 88,
    "gap": "Carrera de policía, Rendición, esposas, rescate y coima, Buscado y Más Buscado"
   },
   {
    "name": "Estado de 7 días, mapa y viajes",
    "pct": 88,
    "gap": "Estado (servidor) de 7 días, Persistencia: cuenta y estado, Elegir estado"
   },
   {
    "name": "Motel de Tito (hub)",
    "pct": 90,
    "gap": "Motel de Tito como hub"
   },
   {
    "name": "Prisión, condena y Autoridad",
    "pct": 93,
    "gap": "Condena, años y Autoridad, Acusación antes de la celda, Penal, celda y fuga"
   },
   {
    "name": "Ciudad y roles",
    "pct": 96,
    "gap": "La ciudad (Rosario compacta), Roles por lugar, Salir de la ciudad"
   }
  ]
 }
};
