export interface LandingSceneConfig {
  era: string;
  title: string;
  image: string;
  alt: string;
  caption: string;
  quote: string;
}

export interface LandingPageConfig {
  eyebrow: string;
  hero_quote: string;
  hero_summary: string;
  hero_image: string;
  hero_image_alt: string;
  hero_caption: string;
  hero_badge: string;
  hero_video_url: string;
  scenes_eyebrow: string;
  scenes_title: string;
  scenes_intro: string;
  scenes: [LandingSceneConfig, LandingSceneConfig, LandingSceneConfig];
  prologue_eyebrow: string;
  prologue_p1: string;
  prologue_p2: string;
  prologue_quote: string;
  prologue_p3: string;
  prologue_cta_label: string;
  prologue_meta: string;
  author_note: string;
}

export const DEFAULT_LANDING_CONFIG: LandingPageConfig = {
  eyebrow: "Novela por entregas semanales · Moris Polanco",
  hero_quote:
    "«Hay preguntas que llegan a la hora exacta en que a uno ya se le acabaron las ganas de mentir.»",
  hero_summary:
    "Baudilio es la primera novela de La libreta de Baudilio: la historia de un muchacho que salió de Asunción Mita a los trece años con un morral remendado y volvió dueño de medio pueblo —contada sin adornos, dos capítulos nuevos cada martes a las ocho de la mañana.",
  hero_image: "/images/hero-corredor.jpg",
  hero_image_alt:
    "El corredor de Asunción Mita al atardecer con hamaca, libreta, café y el volcán Suchitán al fondo",
  hero_caption:
    "El corredor de Asunción Mita al caer la tarde · Volcán Suchitán al fondo.",
  hero_badge: "Lectura gratuita · 14 capítulos (2 cada martes) · Volumen I de 5",
  hero_video_url: "https://youtu.be/cxwL-QXH0r8",
  scenes_eyebrow: "El viaje de Baudilio Barrera",
  scenes_title: "Una vida contada en tres estaciones: el camino, la caída y el regreso",
  scenes_intro:
    "Más que una fábula sobre el éxito, Baudilio desmonta el mito del hombre que se hizo solo: aquí la verdadera riqueza se mide en mesas que se estiran, palabras que pesan más que un sello y cuentas que se dan a tiempo.",
  scenes: [
    {
      era: "1975 · Asunción Mita",
      title: "La salida al amanecer",
      image: "/images/escena-salida.jpg",
      alt: "Doña Vicenta despidiendo el bus en la carretera de Asunción Mita al amanecer de 1975",
      caption:
        "Un niño de trece años, un morral remendado con hilo doble, una estampa de la Virgen cosida en la pretina y una madre quieta en la parada con la mano en visera.",
      quote: "«Pórtese bien. Y regrese cuando pueda.»",
    },
    {
      era: "1996 · Ciudad de Guatemala",
      title: "La esquina de la carreta",
      image: "/images/escena-carreta.jpg",
      alt: "La carreta de shucos en una esquina capitalina al anochecer con un taxi estacionado",
      caption:
        "Después del trueno de la ferretería y tres años en la oscuridad, volver a empezar desde una carreta de shucos bajo un foco tibio —donde llega la mujer que no compra discursos.",
      quote: "«El chocolate se da después de la cuenta.»",
    },
    {
      era: "2007–2027 · Papel y promesa",
      title: "La libreta que no miente",
      image: "/images/escena-libreta.jpg",
      alt: "La libreta de cuentas abierta junto a la estampa doblada de la Virgen de la Asunción, una llave de hotel y un lápiz",
      caption:
        "El regreso al pedregal de oriente, los hoteles levantados sobre piedras del volcán Suchitán y la cuenta honesta de toda una vida cuando un nieto de doce años pregunta de frente.",
      quote: "«El papel rinde. La palabra rinde más.»",
    },
  ],
  prologue_eyebrow: "Prólogo · Asunción Mita, 2027",
  prologue_p1:
    "La tarde caía despacio sobre el pueblo, con ese calor de oriente que no se va ni de noche, y yo estaba en el corredor, en la hamaca vieja, fingiendo que descansaba.",
  prologue_p2:
    "Diego llegó de la escuela con el morral arrastrando y se sentó en el pretil, frente a mí. Tiene doce años y la costumbre de preguntar de frente:",
  prologue_quote:
    "—Abuelo, ¿cómo hiciste todo esto? … ¿Y tu mamá, abuelo? ¿Ella qué te dijo cuando te fuiste?",
  prologue_p3:
    "Ahí se me acabaron los refranes. Cuando el pueblo se apagó del todo, me vine a sentar aquí, al corredor, e hice lo que no hago nunca: contar en orden, como se cuentan los billetes, uno por uno, mojándose el dedo.",
  prologue_cta_label: "Seguir leyendo la Entrega 1",
  prologue_meta: "Lectura de 4 minutos · Gratis y sin registro",
  author_note:
    "Esta novela nació de la vida de un hombre real de oriente, pero es una obra de ficción literaria: busca la verdad del personaje, no la fidelidad del expediente.",
};

export function mergeLandingConfig(raw?: Partial<LandingPageConfig> | null): LandingPageConfig {
  const baseScenes = DEFAULT_LANDING_CONFIG.scenes;
  const incomingScenes = Array.isArray(raw?.scenes) ? raw.scenes : [];
  const mergedScenes: [LandingSceneConfig, LandingSceneConfig, LandingSceneConfig] = [
    { ...baseScenes[0], ...(incomingScenes[0] || {}) },
    { ...baseScenes[1], ...(incomingScenes[1] || {}) },
    { ...baseScenes[2], ...(incomingScenes[2] || {}) },
  ];
  return {
    ...DEFAULT_LANDING_CONFIG,
    ...(raw || {}),
    scenes: mergedScenes,
  };
}
