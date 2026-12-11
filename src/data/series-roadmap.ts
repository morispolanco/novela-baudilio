import { SeriesBook, SiteSettings } from "@/types";

export const DEFAULT_SETTINGS: SiteSettings = {
  site_title: "La libreta de Baudilio",
  author_name: "Moris Polanco",
  schedule_banner: "Dos capítulos nuevos cada martes a las 8:00 a.m. · Desde el 8 de diciembre",
  whatsapp_number: "",
  whatsapp_group_url: "",
  ga4_id: "",
  store_enabled: true,
  store_title: "Edición completa y catálogo de Editorial Arjé",
  store_description:
    "Explora las obras de Moris Polanco y reserva la edición completa de Baudilio (Volumen I) cuando concluya la temporada en el blog.",
  store_url: "https://payhip.com/EditorialArje",
  store_price: "US$4.99",
  promo_enabled: false,
  promo_text: "Estreno de temporada: dos capítulos nuevos cada martes a las 8:00 a.m.",
  admin_pin: "1962",
};

export const SERIES_ROADMAP: SeriesBook[] = [
  {
    num: 1,
    title: "Baudilio (Novela fundacional)",
    period: "1962–2027",
    setting: "Asunción Mita y Ciudad de Guatemala",
    summary:
      "El origen, la formación en la parada de buses, la casa de los padrinos, el terremoto del 76, la quiebra de la ferretería, los shucos, Aura y el regreso al pueblo.",
    status: "En publicación",
  },
  {
    num: 2,
    title: "La carpeta azul",
    period: "2007–2008 · 45–46 años",
    setting: "Asunción Mita, Hotel La Asunción",
    summary:
      "Los papeles: la mafia de linderos de Castañeda contra el primer hotel y, ya abierto, el maletín sellado de un huésped que se esfuma del cuarto doce.",
    status: "Próximamente",
  },
  {
    num: 3,
    title: "La cuenta del viernes",
    period: "2009–2011 · 47–49 años",
    setting: "Segundo hotel, Asunción Mita y Capital",
    summary:
      "Las deudas: un crédito congelado en semana crítica de planilla mientras doña Vicenta agoniza, y la clausura fabricada contra uno de los «cinco Baudilios» en la capital.",
    status: "Próximamente",
  },
  {
    num: 4,
    title: "La frontera del compadre",
    period: "2012–2013 · 50–51 años",
    setting: "Carretera, San Cristóbal y Asunción Mita",
    summary:
      "Los favores: un furgón retenido en aduana con contrabando ajeno y el condominio del compadre René que vende lotes sin agua ni escrituras.",
    status: "Próximamente",
  },
  {
    num: 5,
    title: "La acera del aeropuerto",
    period: "2015–2017 · 53–55 años · Epílogo 2027",
    setting: "Asunción Mita y Aeropuerto",
    summary:
      "La palabra dada y el precio de cumplirla: el asedio político al centro comercial, el embargo, el relevo del hijo menor y la despedida del hijo mayor hacia el Norte.",
    status: "Próximamente",
  },
];
