// Paradas de la audioguía esotérica de Tenerife.
// Coordenadas aproximadas (±50-150 m): se pueden corregir desde la web con «Fijar aquí».
// etiqueta: "doc" documentado · "trad" tradición · "simb" lectura simbólica.
// leccion: números de la web del curso (#/leccion/N).
window.RUTAS = [
  {
    id: "puerto",
    pueblo: "Puerto de la Cruz",
    nombre: "Puerto de la Cruz",
    lema: "El puerto de la colonia británica y de la ciencia ilustrada. La masonería documentada está en La Orotava, a diez minutos.",
    centro: [28.4150, -16.5500], zoom: 15,
    paradas: [
      {
        id: "pc-charco", nombre: "Plaza del Charco", lat: 28.41708, lon: -16.55084, etiqueta: "doc",
        historia: "Es el corazón del Puerto, junto al antiguo muelle de pescadores. Desde aquí salía el vino de malvasía del valle de La Orotava hacia Inglaterra y América. Ese comercio trajo a los comerciantes británicos, y con ellos sus logias, su iglesia y su cementerio.",
        mirar: "Los laureles de Indias y el muelle viejo, al norte.",
        curso: "Un puerto es una puerta: por aquí entraron las ideas ilustradas y la masonería en el norte de Tenerife. Es buen momento para recordar la lección 1: la masonería moderna es un invento británico de 1717.",
        leccion: [1]
      },
      {
        id: "pc-aduana", nombre: "Casa de la Real Aduana", lat: 28.41775, lon: -16.55015, etiqueta: "doc",
        historia: "Es una de las casas más antiguas del Puerto, de 1620, y fue la aduana por la que pasaba el comercio con Europa y América.",
        mirar: "El balcón y el escudo real de la fachada.",
        curso: "El escudo es un lenguaje de símbolos con reglas fijas, igual que las cartas del tarot. Practica el método de la lección 5: describe primero qué ves, y solo después qué significa.",
        leccion: [5]
      },
      {
        id: "pc-santelmo", nombre: "Ermita de San Telmo", lat: 28.41755, lon: -16.54562, etiqueta: "trad",
        historia: "Es una pequeña ermita blanca frente al mar, dedicada a San Telmo, el patrón de los marineros, con una batería de defensa a su lado. La reconstruyeron en el siglo dieciocho.",
        mirar: "La posición sobre las rocas: es la última iglesia que veían los marineros al zarpar.",
        curso: "El fuego de San Telmo es la luz eléctrica que aparece en los mástiles durante las tormentas, y los marinos la leían como señal de protección. Es una imagen de la luz que desciende, el Ain Soph Aur de la lección 2.",
        leccion: [2]
      },
      {
        id: "pc-pena", nombre: "Iglesia de la Peña de Francia", lat: 28.41693, lon: -16.54842, etiqueta: "doc",
        historia: "Es la parroquia del Puerto, del siglo diecisiete, con una torre añadida a principios del veinte. Está en la plaza de la Iglesia, junto a un jardín con una fuente.",
        mirar: "El retablo mayor dorado y la orientación de la nave.",
        curso: "Las iglesias antiguas se orientaban al este, hacia la luz que nace. Es el mismo este al que miras en la Cruz Cabalística de la lección 2.",
        leccion: [2]
      },
      {
        id: "pc-iriarte", nombre: "Casa Iriarte", lat: 28.417, lon: -16.5492, etiqueta: "doc", aprox: true,
        historia: "Es la casa natal de Tomás de Iriarte, el fabulista nacido aquí en 1750, ilustrado y hombre de la corte de Madrid, que tuvo un proceso con la Inquisición por sus lecturas.",
        mirar: "El patio de madera canario.",
        curso: "Iriarte es el tipo de ilustrado que leía a los enciclopedistas cuando la Inquisición perseguía esos libros. Es el ambiente en el que nace la masonería española, que verás en la lección 1.",
        leccion: [1]
      },
      {
        id: "pc-museo", nombre: "Museo Arqueológico (calle El Lomo)", lat: 28.4169, lon: -16.5508, etiqueta: "doc", aprox: true,
        historia: "Es un museo municipal pequeño con objetos guanches: cerámica, pintaderas, que son sellos de barro con dibujos geométricos, y restos de enterramientos.",
        mirar: "Las pintaderas y sus dibujos de triángulos, espirales y retículas.",
        curso: "Son la geometría sagrada aborigen: triángulos y espirales como las de la lección 3. Compáralas con las momias guanches y pregúntate qué se ha comprobado y qué se supone cuando alguien habla de un Egipto canario.",
        leccion: [3]
      },
      {
        id: "pc-taoro", nombre: "Gran Hotel Taoro", lat: 28.4106, lon: -16.5501, etiqueta: "doc", aprox: true,
        historia: "Se inauguró en 1890 como el gran hotel de la colonia británica, y reabrió en marzo de 2026 tras su rehabilitación. Lo diseñó Adolphe Coquet, el mismo arquitecto del cenotafio del marqués masón en los Jardines Victoria de La Orotava.",
        mirar: "Los jardines y el mirador del parque Taoro, sobre todo el Puerto.",
        curso: "El mismo arquitecto firma un hotel de lujo y una tumba masónica: la élite que lo encargó era la misma que llenaba las logias.",
        leccion: [1]
      },
      {
        id: "pc-allsaints", nombre: "Iglesia anglicana All Saints", lat: 28.40944, lon: -16.54833, etiqueta: "doc",
        historia: "Se levantó en terrenos que cedió la compañía del Hotel Taoro en 1888, y se consagró en 1893. Es neogótica, de estilo inglés primitivo. La gestiona la Asociación Anglicana y hoy tiene servicio los sábados.",
        mirar: "Las vidrieras y las placas de los colonos ingleses.",
        curso: "La Iglesia anglicana y la masonería inglesa compartían fieles y obispos, al contrario que en la España católica. Es el contraste de la lección 1 entre la masonería británica y la latina.",
        leccion: [1]
      },
      {
        id: "pc-cementerio", nombre: "Cementerio inglés", lat: 28.4103, lon: -16.5470, etiqueta: "doc", aprox: true,
        historia: "Según su portada, data de 1757, y podría ser el cementerio no católico en uso más antiguo de España. Aquí se enterraba a los protestantes, a quienes no se permitía descansar en suelo católico. Según la Asociación Anglicana está en el centro del Puerto, junto a la comisaría de la Policía Nacional y rodeado de hoteles. La ubicación del mapa es aproximada: confírmala allí y corrígela con «Fijar aquí».",
        mirar: "Las lápidas del siglo diecinueve, que a veces llevan escuadra y compás.",
        curso: "Es la otra cara del marqués de la Quinta Roja: a él también le negaron el cementerio católico. Une esta ruta con la de La Orotava.",
        leccion: [1]
      },
      {
        id: "pc-sanfelipe", nombre: "Castillo de San Felipe", lat: 28.4144, lon: -16.55833, etiqueta: "doc",
        historia: "Es un fuerte del siglo diecisiete, a unos novecientos metros del casco, en la desembocadura del barranco de San Felipe. Hoy es un centro cultural.",
        mirar: "La planta cuadrada y la puerta hacia el mar.",
        curso: "Un fuerte cuadrado es un templo de los cuatro elementos y las cuatro direcciones: el Tetragrámaton de la lección 4, las cuatro letras del Nombre.",
        leccion: [4]
      },
      {
        id: "pc-botanico", nombre: "Jardín Botánico", lat: 28.4113, lon: -16.5358, etiqueta: "doc", aprox: true,
        historia: "Lo fundó una real orden de Carlos III en 1788 para aclimatar plantas tropicales antes de llevarlas a la Península. Humboldt lo visitó en 1799. El botánico Hermann Wildpret, que trabajó aquí, fue cofundador de la logia Taoro.",
        mirar: "El gran ficus del centro y los dragos.",
        curso: "La ciencia ilustrada y la masonería compartían a sus hombres. Mira el jardín como un Árbol de la Vida: raíces en la tierra, tronco y copa hacia la luz, que son los tres pilares de la lección 3.",
        leccion: [3]
      },
      {
        id: "pc-martianez", tipo: "tur", nombre: "Lago Martiánez", lat: 28.41927, lon: -16.54359, etiqueta: "doc",
        historia: "Es el complejo de piscinas de agua de mar que diseñó el artista lanzaroteño César Manrique y que se inauguró en 1977. Mezcla lagos, roca volcánica, palmeras y esculturas del propio Manrique.",
        mirar: "El gran lago central y las esculturas de piedra volcánica junto al mar.",
        curso: "Manrique une los cuatro elementos en un solo lugar: el agua del mar, la tierra volcánica, el aire de los jardines y el fuego del volcán que hizo esa piedra. Son las cuatro letras del Nombre de la lección 4.",
        leccion: [4]
      },
      {
        id: "pc-europa", tipo: "tur", aprox: true, nombre: "Plaza de Europa y Ayuntamiento", lat: 28.4179, lon: -16.5511, etiqueta: "doc",
        historia: "Es un gran balcón sobre el mar, con cañones antiguos, junto al Ayuntamiento y a la plaza del Charco. Desde aquí se domina el muelle viejo.",
        mirar: "Los cañones y la vista del muelle y la costa hacia Punta Brava.",
        curso: "Lugar para orientarse: el mar al norte, el Teide al sur. Es la misma orientación por puntos cardinales que usas en la Cruz Cabalística de la lección 2.",
        leccion: [2]
      },
      {
        id: "pc-playajardin", tipo: "tur", aprox: true, nombre: "Playa Jardín", lat: 28.413, lon: -16.562, etiqueta: "doc",
        historia: "Es una playa de arena negra volcánica rodeada de jardines, que se diseñó siguiendo las ideas de César Manrique y se terminó en los años noventa.",
        mirar: "La arena negra y los jardines de flores sobre ella.",
        curso: "La arena negra es la nigredo, la primera fase de la Obra alquímica: la materia oscura de la que nace todo lo demás. Aquí la tienes como paisaje.",
        leccion: []
      },
      {
        id: "pc-puntabrava", tipo: "tur", nombre: "Punta Brava y Loro Parque", lat: 28.41122, lon: -16.56513, etiqueta: "doc",
        historia: "Punta Brava es el antiguo barrio de pescadores del extremo oeste del Puerto. Allí está el Loro Parque, el zoológico más conocido de Canarias, abierto en 1972 con una colección de loros que sigue siendo una de las mayores del mundo.",
        mirar: "Las casas de pescadores y, si entras al parque, los loros y el acuario.",
        curso: "Para la lectura simbólica, las aves son mensajeras entre cielo y tierra en casi todas las tradiciones, desde Thot con cabeza de ibis hasta el Espíritu como paloma.",
        leccion: []
      },
      {
        id: "pc-mirador", tipo: "tur", aprox: true, nombre: "Mirador de La Paz", lat: 28.416, lon: -16.542, etiqueta: "doc",
        historia: "Es el mirador clásico sobre la playa de Martiánez y la costa, en lo alto del barrio de La Paz.",
        mirar: "La vista de Martiánez con el Teide detrás en los días claros.",
        curso: "Desde lo alto se ve el camino entero: un buen sitio para repasar la ruta y apuntar en el diario lo que has visto.",
        leccion: []
      }
    ]
  },
  {
    id: "orotava",
    pueblo: "La Orotava",
    nombre: "La Orotava masónica",
    lema: "Sigue la autoguía oficial «La masonería en La Orotava» y la ruta turística del Ayuntamiento por el casco histórico (números oficiales entre corchetes).",
    oficial: { texto: "Autoguía oficial del Ayuntamiento (PDF)", url: "https://laorotava.es/sites/default/files/documentos/esp_guia_de_la_masoneria_la_orotava.pdf" },
    centro: [28.3907, -16.5226], zoom: 17,
    paradas: [
      {
        id: "lo-concepcion", oficial: "04", nombre: "Iglesia de la Concepción", lat: 28.3907, lon: -16.5237, etiqueta: "doc", aprox: true,
        historia: "Es la gran iglesia barroca de La Orotava, empezada en 1768. La guía municipal señala en ella tres paneles con simbología masónica: un delta luminoso, y un sol y una luna junto a una platanera. Que aparezcan en un templo católico dice mucho de la Orotava del siglo diecinueve, donde convivían la parroquia y la logia.",
        mirar: "Busca el triángulo con el ojo o con rayos, que es el delta. Después busca el sol y la luna juntos.",
        curso: "El sol y la luna son las dos columnas, Jakín y Boaz, en otro lenguaje: lo activo y lo receptivo, que viste en la lección 1 con La Sacerdotisa. El delta es el triángulo de la primera tríada del Árbol de la Vida: Kéter, Jojmá y Biná, de la lección 3.",
        leccion: [1, 3]
      },
      {
        id: "lo-quintaroja", nombre: "Jardines de la Quinta Roja (Jardines Victoria)", lat: 28.3903, lon: -16.5222, etiqueta: "doc", aprox: true,
        historia: "Diego Ponte del Castillo, marqués de la Quinta Roja, era masón de la logia Taoro, y la Iglesia le negó la sepultura cristiana. Su madre, Sebastiana del Castillo, mandó hacer estos jardines en terrazas, con un cenotafio de mármol en lo alto obra del arquitecto Adolphe Coquet. El marqués nunca descansó en él. Son Bien de Interés Cultural, y la entrada está en la calle León.",
        mirar: "La guía oficial señala aquí las columnas Jakín y Boaz, el delta, la escuadra y el compás, el águila bicéfala, la cruz templaria, el Árbol de la Vida, la omega, la cruz celta, las flores y un cruce de caminos. Sube las terrazas de abajo arriba, como quien sube grados.",
        curso: "Es el lugar más cabalístico de la ruta. El águila bicéfala es el emblema del grado 33 del Rito Escocés, de la lección 1. El Árbol de la Vida es el mapa de la lección 3. Una subida hacia una tumba vacía recuerda la leyenda de Hiram, la muerte y el renacimiento simbólicos del grado de Maestro. Esta última es una lectura del curso, no del arquitecto.",
        leccion: [1, 3]
      },
      {
        id: "lo-hijuela", oficial: "45", nombre: "Hijuela del Botánico y plaza del Ayuntamiento", lat: 28.3898, lon: -16.5230, etiqueta: "doc", aprox: true,
        historia: "Detrás del Ayuntamiento está la Hijuela del Botánico, un pequeño jardín que depende del Jardín de Aclimatación del Puerto de la Cruz. Ocupa, con la plaza y las Casas Consistoriales, el solar del antiguo convento de San José.",
        mirar: "Busca el gran drago del jardín.",
        curso: "La resina del drago se vuelve roja al aire: es la sangre de drago, que se usaba en farmacias y talleres europeos. Un árbol que sangra rojo y vive siglos es una imagen de la rubedo, la fase roja de la Obra alquímica, que verás en la lección de alquimia.",
        leccion: []
      },
      {
        id: "lo-casamarqueses", nombre: "Casa de los Marqueses de la Quinta Roja", lat: 28.3912, lon: -16.5232, etiqueta: "doc", aprox: true,
        historia: "Está en la calle San Agustín, número 9. Es una casa mudéjar del siglo diecisiete que fue el Hotel Victoria, y en 1980 el Ayuntamiento la compró para centro de mayores. Era la casa de la familia del marqués masón.",
        mirar: "Fíjate en el patio y en la madera tallada de los balcones.",
        curso: "Aquí se cruzan las dos vidas del marqués: la nobleza católica de su familia y la logia. Es el mismo choque entre Iglesia y masonería del siglo diecinueve que estudiaste en la lección 1, con el caso de Taxil.",
        leccion: [1]
      },
      {
        id: "lo-wildpret", nombre: "Casa de Hermann Wildpret", lat: 28.3921, lon: -16.5240, etiqueta: "doc", aprox: true,
        historia: "Está en la calle Tomás Pérez, número 20. Hermann Wildpret, botánico suizo y jardinero del Jardín de Aclimatación, fue cofundador de la logia Taoro número 90. Esta logia pidió su carta constitutiva al Gran Oriente Lusitano Unido a principios de 1874.",
        mirar: "La fachada reformada en 1897.",
        curso: "Muchos masones canarios eran científicos e ilustrados: botánicos, médicos y maestros. Es la masonería especulativa de las Constituciones de Anderson de 1723, la de la razón y el estudio de la naturaleza, que viste en la lección 1.",
        leccion: [1]
      },
      {
        id: "lo-balcones", oficial: "10-12", nombre: "Casa de los Balcones", lat: 28.3917, lon: -16.5218, etiqueta: "doc", aprox: true,
        historia: "Es la casa canaria más famosa, del siglo diecisiete, en la calle San Francisco. No es masónica, pero queda en el camino y muestra el oficio de los carpinteros de la villa.",
        mirar: "Los balcones de tea, la madera resinosa del pino canario.",
        curso: "El oficio de la madera y la piedra es el origen de la masonería operativa: los gremios de constructores que la lección 1 sitúa antes de 1717.",
        leccion: [1]
      },
      {
        id: "lo-cementerio", nombre: "Cementerio de La Orotava", lat: 28.3934, lon: -16.5203, etiqueta: "doc", aprox: true,
        historia: "Está en la calle San Francisco, número 6, y se inauguró en 1823 con trazas del escultor Fernando Estévez, el mismo que talló la Virgen de Candelaria actual. Frente a la capilla está el panteón de la familia Ponte. El relojero José Nicolás Hernández, masón, fue enterrado en una fosa apartada que hoy ha desaparecido.",
        mirar: "El panteón de los Ponte y los símbolos de las lápidas del siglo diecinueve: relojes de arena, antorchas invertidas y ouróboros.",
        curso: "El ouróboros, la serpiente que se muerde la cola, es un símbolo hermético de la eternidad y del ciclo, el Todo es Uno de la lección 2. La antorcha invertida es la vida que se apaga en este plano.",
        leccion: [2]
      },
      {
        id: "lo-calvario", oficial: "42", nombre: "Ermita del Calvario", lat: 28.3944, lon: -16.5177, etiqueta: "doc", aprox: true,
        historia: "Es la última parada de la autoguía. La ermita actual es un proyecto de Mariano Estanga de 1917, y la Hermandad del Calvario se fundó en 1864. Desde aquí se ve el valle y, al fondo, el mar.",
        mirar: "La vista del valle de La Orotava, que Humboldt elogió en 1799.",
        curso: "Un calvario es un monte de la muerte que lleva a la resurrección. Une el final de la ruta con el principio, la tumba vacía de los Jardines Victoria.",
        leccion: []
      },
      {
        id: "lo-ayuntamiento", tipo: "tur", oficial: "01", aprox: true, nombre: "Palacio Municipal (Ayuntamiento)", lat: 28.3899, lon: -16.5229, etiqueta: "doc",
        historia: "Es el punto 01 de la ruta oficial del Ayuntamiento. Edificio neoclásico, reformado entre 2001 y 2005. En la plaza que tiene delante se hacen las famosas alfombras de tierras volcánicas del Corpus.",
        mirar: "La fachada y, en junio, el tapiz de tierras de colores en la plaza.",
        curso: "El tapiz del Corpus es un mandala efímero: una imagen sagrada hecha con tierras de colores que se destruye al pasar la procesión.",
        leccion: []
      },
      {
        id: "lo-constitucion", tipo: "tur", oficial: "13", aprox: true, nombre: "Plaza de la Constitución", lat: 28.3919, lon: -16.5245, etiqueta: "doc",
        historia: "Es el punto 13 de la ruta oficial, el antiguo Llano de San Roque. Tiene un quiosco neomudéjar y vistas al Liceo de Taoro y al valle.",
        mirar: "El quiosco y la vista del valle hasta el mar.",
        curso: "",
        leccion: []
      },
      {
        id: "lo-sanagustin", tipo: "tur", aprox: true, nombre: "Iglesia de San Agustín", lat: 28.3916, lon: -16.524, etiqueta: "doc",
        historia: "Es la siguiente parada de la ruta oficial tras la plaza de la Constitución: la iglesia del antiguo convento agustino.",
        mirar: "La portada y los retablos.",
        curso: "",
        leccion: []
      },
      {
        id: "lo-liceo", tipo: "tur", oficial: "22", aprox: true, nombre: "Liceo de Taoro", lat: 28.3922, lon: -16.5252, etiqueta: "doc",
        historia: "Es el punto 22 de la ruta oficial: un palacio de 1928, sede de la Sociedad Cultural Liceo de Taoro desde 1975, con jardines sobre el valle.",
        mirar: "El edificio y su jardín.",
        curso: "El nombre Taoro es el del antiguo menceyato guanche del valle, el mismo que tomaron la logia Taoro n.º 90 y el hotel del Puerto.",
        leccion: [1]
      },
      {
        id: "lo-santodomingo", tipo: "tur", oficial: "34-35", aprox: true, nombre: "Santo Domingo y Museo de Artesanía Iberoamericana", lat: 28.3927, lon: -16.5228, etiqueta: "doc",
        historia: "Son los puntos 34 y 35 de la ruta oficial: el antiguo convento dominico, con su iglesia y el Museo de Artesanía Iberoamericana (MAIT).",
        mirar: "El claustro del convento y las salas del museo.",
        curso: "",
        leccion: []
      },
      {
        id: "lo-torrehermosa", tipo: "tur", oficial: "36", aprox: true, nombre: "Casa Torre Hermosa", lat: 28.3912, lon: -16.5219, etiqueta: "doc",
        historia: "Es el punto 36 de la ruta oficial: una casa tradicional restaurada en los años noventa, hoy tienda de artesanía.",
        mirar: "El patio y la torre que da nombre a la casa.",
        curso: "",
        leccion: []
      },
      {
        id: "lo-sanjuan", tipo: "tur", oficial: "17", aprox: true, nombre: "Iglesia de San Juan Bautista (El Farrobo)", lat: 28.388, lon: -16.5195, etiqueta: "doc",
        historia: "Es el punto 17 de la ruta oficial: una iglesia de nave única con origen en una ermita de 1608.",
        mirar: "El artesonado de madera.",
        curso: "San Juan Bautista era el patrón de la masonería antigua: el 24 de junio, día de San Juan de verano, se celebraban las asambleas de las logias, como la de 1717 en Londres que fundó la primera Gran Logia.",
        leccion: [1]
      }
    ]
  }
];
