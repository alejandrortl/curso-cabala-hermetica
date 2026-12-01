// Paradas de la audioguía esotérica de Tenerife.
// Coordenadas aproximadas (±50-150 m): se pueden corregir desde la web con «Fijar aquí».
// etiqueta: "doc" documentado · "trad" tradición · "simb" lectura simbólica.
// leccion: números de la web del curso (#/leccion/N).
window.RUTAS = [
  {
    id: "puerto",
    nombre: "Puerto de la Cruz",
    lema: "El puerto de la colonia británica y de la ciencia ilustrada. La masonería documentada está en La Orotava, a diez minutos.",
    centro: [28.4150, -16.5500], zoom: 15,
    paradas: [
      {
        id: "pc-charco", nombre: "Plaza del Charco", lat: 28.4166, lon: -16.5517, etiqueta: "doc",
        historia: "Es el corazón del Puerto, junto al antiguo muelle de pescadores. Desde aquí salía el vino de malvasía del valle de La Orotava hacia Inglaterra y América. Ese comercio trajo a los comerciantes británicos, y con ellos sus logias, su iglesia y su cementerio.",
        mirar: "Los laureles de Indias y el muelle viejo, al norte.",
        curso: "Un puerto es una puerta: por aquí entraron las ideas ilustradas y la masonería en el norte de Tenerife. Es buen momento para recordar la lección 1: la masonería moderna es un invento británico de 1717.",
        leccion: [1]
      },
      {
        id: "pc-aduana", nombre: "Casa de la Real Aduana", lat: 28.4174, lon: -16.5507, etiqueta: "doc",
        historia: "Es una de las casas más antiguas del Puerto, de 1620, y fue la aduana por la que pasaba el comercio con Europa y América.",
        mirar: "El balcón y el escudo real de la fachada.",
        curso: "El escudo es un lenguaje de símbolos con reglas fijas, igual que las cartas del tarot. Practica el método de la lección 5: describe primero qué ves, y solo después qué significa.",
        leccion: [5]
      },
      {
        id: "pc-santelmo", nombre: "Ermita de San Telmo", lat: 28.4179, lon: -16.5463, etiqueta: "trad",
        historia: "Es una pequeña ermita blanca frente al mar, dedicada a San Telmo, el patrón de los marineros, con una batería de defensa a su lado. La reconstruyeron en el siglo dieciocho.",
        mirar: "La posición sobre las rocas: es la última iglesia que veían los marineros al zarpar.",
        curso: "El fuego de San Telmo es la luz eléctrica que aparece en los mástiles durante las tormentas, y los marinos la leían como señal de protección. Es una imagen de la luz que desciende, el Ain Soph Aur de la lección 2.",
        leccion: [2]
      },
      {
        id: "pc-pena", nombre: "Iglesia de la Peña de Francia", lat: 28.4157, lon: -16.5492, etiqueta: "doc",
        historia: "Es la parroquia del Puerto, del siglo diecisiete, con una torre añadida a principios del veinte. Está en la plaza de la Iglesia, junto a un jardín con una fuente.",
        mirar: "El retablo mayor dorado y la orientación de la nave.",
        curso: "Las iglesias antiguas se orientaban al este, hacia la luz que nace. Es el mismo este al que miras en la Cruz Cabalística de la lección 2.",
        leccion: [2]
      },
      {
        id: "pc-iriarte", nombre: "Casa Iriarte", lat: 28.4161, lon: -16.5505, etiqueta: "doc",
        historia: "Es la casa natal de Tomás de Iriarte, el fabulista nacido aquí en 1750, ilustrado y hombre de la corte de Madrid, que tuvo un proceso con la Inquisición por sus lecturas.",
        mirar: "El patio de madera canario.",
        curso: "Iriarte es el tipo de ilustrado que leía a los enciclopedistas cuando la Inquisición perseguía esos libros. Es el ambiente en el que nace la masonería española, que verás en la lección 1.",
        leccion: [1]
      },
      {
        id: "pc-museo", nombre: "Museo Arqueológico (calle El Lomo)", lat: 28.4146, lon: -16.5521, etiqueta: "doc",
        historia: "Es un museo municipal pequeño con objetos guanches: cerámica, pintaderas, que son sellos de barro con dibujos geométricos, y restos de enterramientos.",
        mirar: "Las pintaderas y sus dibujos de triángulos, espirales y retículas.",
        curso: "Son la geometría sagrada aborigen: triángulos y espirales como las de la lección 3. Compáralas con las momias guanches y pregúntate qué se ha comprobado y qué se supone cuando alguien habla de un Egipto canario.",
        leccion: [3]
      },
      {
        id: "pc-taoro", nombre: "Gran Hotel Taoro", lat: 28.4130, lon: -16.5530, etiqueta: "doc",
        historia: "Se inauguró en 1890 como el gran hotel de la colonia británica, y reabrió en marzo de 2026 tras su rehabilitación. Lo diseñó Adolphe Coquet, el mismo arquitecto del cenotafio del marqués masón en los Jardines Victoria de La Orotava.",
        mirar: "Los jardines y el mirador del parque Taoro, sobre todo el Puerto.",
        curso: "El mismo arquitecto firma un hotel de lujo y una tumba masónica: la élite que lo encargó era la misma que llenaba las logias.",
        leccion: [1]
      },
      {
        id: "pc-allsaints", nombre: "Iglesia anglicana All Saints", lat: 28.4122, lon: -16.5506, etiqueta: "doc",
        historia: "Se levantó en terrenos que cedió la compañía del Hotel Taoro en 1888, y se consagró en 1893. Es neogótica, de estilo inglés primitivo. La gestiona la Asociación Anglicana y hoy tiene servicio los sábados.",
        mirar: "Las vidrieras y las placas de los colonos ingleses.",
        curso: "La Iglesia anglicana y la masonería inglesa compartían fieles y obispos, al contrario que en la España católica. Es el contraste de la lección 1 entre la masonería británica y la latina.",
        leccion: [1]
      },
      {
        id: "pc-cementerio", nombre: "Cementerio inglés", lat: 28.4103, lon: -16.5470, etiqueta: "doc", aprox: true,
        historia: "Según su portada, data de 1757, y podría ser el cementerio no católico en uso más antiguo de España. Aquí se enterraba a los protestantes, a quienes no se permitía descansar en suelo católico. La ubicación del mapa es aproximada: confírmala allí y corrígela con «Fijar aquí».",
        mirar: "Las lápidas del siglo diecinueve, que a veces llevan escuadra y compás.",
        curso: "Es la otra cara del marqués de la Quinta Roja: a él también le negaron el cementerio católico. Une esta ruta con la de La Orotava.",
        leccion: [1]
      },
      {
        id: "pc-sanfelipe", nombre: "Castillo de San Felipe", lat: 28.4130, lon: -16.5653, etiqueta: "doc",
        historia: "Es un fuerte del siglo diecisiete, a unos novecientos metros del casco, en la desembocadura del barranco de San Felipe. Hoy es un centro cultural.",
        mirar: "La planta cuadrada y la puerta hacia el mar.",
        curso: "Un fuerte cuadrado es un templo de los cuatro elementos y las cuatro direcciones: el Tetragrámaton de la lección 4, las cuatro letras del Nombre.",
        leccion: [4]
      },
      {
        id: "pc-botanico", nombre: "Jardín Botánico", lat: 28.4113, lon: -16.5358, etiqueta: "doc",
        historia: "Lo fundó una real orden de Carlos III en 1788 para aclimatar plantas tropicales antes de llevarlas a la Península. Humboldt lo visitó en 1799. El botánico Hermann Wildpret, que trabajó aquí, fue cofundador de la logia Taoro.",
        mirar: "El gran ficus del centro y los dragos.",
        curso: "La ciencia ilustrada y la masonería compartían a sus hombres. Mira el jardín como un Árbol de la Vida: raíces en la tierra, tronco y copa hacia la luz, que son los tres pilares de la lección 3.",
        leccion: [3]
      }
    ]
  },
  {
    id: "orotava",
    nombre: "La Orotava masónica",
    lema: "Sigue la autoguía oficial «La masonería en La Orotava» del Ayuntamiento y le añade la lectura del curso.",
    oficial: { texto: "Autoguía oficial del Ayuntamiento (PDF)", url: "https://laorotava.es/sites/default/files/documentos/esp_guia_de_la_masoneria_la_orotava.pdf" },
    centro: [28.3907, -16.5226], zoom: 17,
    paradas: [
      {
        id: "lo-concepcion", nombre: "Iglesia de la Concepción", lat: 28.3907, lon: -16.5237, etiqueta: "doc",
        historia: "Es la gran iglesia barroca de La Orotava, empezada en 1768. La guía municipal señala en ella tres paneles con simbología masónica: un delta luminoso, y un sol y una luna junto a una platanera. Que aparezcan en un templo católico dice mucho de la Orotava del siglo diecinueve, donde convivían la parroquia y la logia.",
        mirar: "Busca el triángulo con el ojo o con rayos, que es el delta. Después busca el sol y la luna juntos.",
        curso: "El sol y la luna son las dos columnas, Jakín y Boaz, en otro lenguaje: lo activo y lo receptivo, que viste en la lección 1 con La Sacerdotisa. El delta es el triángulo de la primera tríada del Árbol de la Vida: Kéter, Jojmá y Biná, de la lección 3.",
        leccion: [1, 3]
      },
      {
        id: "lo-quintaroja", nombre: "Jardines de la Quinta Roja (Jardines Victoria)", lat: 28.3903, lon: -16.5222, etiqueta: "doc",
        historia: "Diego Ponte del Castillo, marqués de la Quinta Roja, era masón de la logia Taoro, y la Iglesia le negó la sepultura cristiana. Su madre, Sebastiana del Castillo, mandó hacer estos jardines en terrazas, con un cenotafio de mármol en lo alto obra del arquitecto Adolphe Coquet. El marqués nunca descansó en él. Son Bien de Interés Cultural, y la entrada está en la calle León.",
        mirar: "La guía oficial señala aquí las columnas Jakín y Boaz, el delta, la escuadra y el compás, el águila bicéfala, la cruz templaria, el Árbol de la Vida, la omega, la cruz celta, las flores y un cruce de caminos. Sube las terrazas de abajo arriba, como quien sube grados.",
        curso: "Es el lugar más cabalístico de la ruta. El águila bicéfala es el emblema del grado 33 del Rito Escocés, de la lección 1. El Árbol de la Vida es el mapa de la lección 3. Una subida hacia una tumba vacía recuerda la leyenda de Hiram, la muerte y el renacimiento simbólicos del grado de Maestro. Esta última es una lectura del curso, no del arquitecto.",
        leccion: [1, 3]
      },
      {
        id: "lo-hijuela", nombre: "Hijuela del Botánico y plaza del Ayuntamiento", lat: 28.3898, lon: -16.5230, etiqueta: "doc",
        historia: "Detrás del Ayuntamiento está la Hijuela del Botánico, un pequeño jardín que depende del Jardín de Aclimatación del Puerto de la Cruz. Ocupa, con la plaza y las Casas Consistoriales, el solar del antiguo convento de San José.",
        mirar: "Busca el gran drago del jardín.",
        curso: "La resina del drago se vuelve roja al aire: es la sangre de drago, que se usaba en farmacias y talleres europeos. Un árbol que sangra rojo y vive siglos es una imagen de la rubedo, la fase roja de la Obra alquímica, que verás en la lección de alquimia.",
        leccion: []
      },
      {
        id: "lo-casamarqueses", nombre: "Casa de los Marqueses de la Quinta Roja", lat: 28.3912, lon: -16.5232, etiqueta: "doc",
        historia: "Está en la calle San Agustín, número 9. Es una casa mudéjar del siglo diecisiete que fue el Hotel Victoria, y en 1980 el Ayuntamiento la compró para centro de mayores. Era la casa de la familia del marqués masón.",
        mirar: "Fíjate en el patio y en la madera tallada de los balcones.",
        curso: "Aquí se cruzan las dos vidas del marqués: la nobleza católica de su familia y la logia. Es el mismo choque entre Iglesia y masonería del siglo diecinueve que estudiaste en la lección 1, con el caso de Taxil.",
        leccion: [1]
      },
      {
        id: "lo-wildpret", nombre: "Casa de Hermann Wildpret", lat: 28.3921, lon: -16.5240, etiqueta: "doc",
        historia: "Está en la calle Tomás Pérez, número 20. Hermann Wildpret, botánico suizo y jardinero del Jardín de Aclimatación, fue cofundador de la logia Taoro número 90. Esta logia pidió su carta constitutiva al Gran Oriente Lusitano Unido a principios de 1874.",
        mirar: "La fachada reformada en 1897.",
        curso: "Muchos masones canarios eran científicos e ilustrados: botánicos, médicos y maestros. Es la masonería especulativa de las Constituciones de Anderson de 1723, la de la razón y el estudio de la naturaleza, que viste en la lección 1.",
        leccion: [1]
      },
      {
        id: "lo-balcones", nombre: "Casa de los Balcones", lat: 28.3917, lon: -16.5218, etiqueta: "doc",
        historia: "Es la casa canaria más famosa, del siglo diecisiete, en la calle San Francisco. No es masónica, pero queda en el camino y muestra el oficio de los carpinteros de la villa.",
        mirar: "Los balcones de tea, la madera resinosa del pino canario.",
        curso: "El oficio de la madera y la piedra es el origen de la masonería operativa: los gremios de constructores que la lección 1 sitúa antes de 1717.",
        leccion: [1]
      },
      {
        id: "lo-cementerio", nombre: "Cementerio de La Orotava", lat: 28.3934, lon: -16.5203, etiqueta: "doc",
        historia: "Está en la calle San Francisco, número 6, y se inauguró en 1823 con trazas del escultor Fernando Estévez, el mismo que talló la Virgen de Candelaria actual. Frente a la capilla está el panteón de la familia Ponte. El relojero José Nicolás Hernández, masón, fue enterrado en una fosa apartada que hoy ha desaparecido.",
        mirar: "El panteón de los Ponte y los símbolos de las lápidas del siglo diecinueve: relojes de arena, antorchas invertidas y ouróboros.",
        curso: "El ouróboros, la serpiente que se muerde la cola, es un símbolo hermético de la eternidad y del ciclo, el Todo es Uno de la lección 2. La antorcha invertida es la vida que se apaga en este plano.",
        leccion: [2]
      },
      {
        id: "lo-calvario", nombre: "Ermita del Calvario", lat: 28.3944, lon: -16.5177, etiqueta: "doc",
        historia: "Es la última parada de la autoguía. La ermita actual es un proyecto de Mariano Estanga de 1917, y la Hermandad del Calvario se fundó en 1864. Desde aquí se ve el valle y, al fondo, el mar.",
        mirar: "La vista del valle de La Orotava, que Humboldt elogió en 1799.",
        curso: "Un calvario es un monte de la muerte que lleva a la resurrección. Une el final de la ruta con el principio, la tumba vacía de los Jardines Victoria.",
        leccion: []
      }
    ]
  }
];
