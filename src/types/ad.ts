export interface SponsoredAdConfig {
  enabled: boolean;
  badge: string;
  headline: string;
  body: string;
  image_url: string;
  cta_label: string;
  cta_url: string;
}

export const DEFAULT_SPONSORED_AD: SponsoredAdConfig = {
  enabled: true,
  badge: "Anuncio · Editorial Arjé",
  headline: "¿Le gustó lo que leyó?",
  body: [
    "Si quiere un libro con la vida de sus padres o de sus abuelos, contada con las palabras de ellos, hablemos.",
    "La idea es sencilla: una conversación larga, grabada sin prisa y sin preguntas incómodas, de la que sale un libro para la familia. Y en eso estoy: trabajando en una aplicación que hace esa conversación sola.",
    "Escríbame y lo vemos.",
  ].join("\n\n"),
  image_url: "",
  cta_label: "Escríbame y lo vemos",
  cta_url: "",
};

export function mergeSponsoredAd(raw?: Partial<SponsoredAdConfig> | null): SponsoredAdConfig {
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_SPONSORED_AD };
  }
  return {
    enabled: typeof raw.enabled === "boolean" ? raw.enabled : DEFAULT_SPONSORED_AD.enabled,
    badge: typeof raw.badge === "string" && raw.badge.trim() ? raw.badge : DEFAULT_SPONSORED_AD.badge,
    headline: typeof raw.headline === "string" && raw.headline.trim() ? raw.headline : DEFAULT_SPONSORED_AD.headline,
    body: typeof raw.body === "string" && raw.body.trim() ? raw.body : DEFAULT_SPONSORED_AD.body,
    image_url: typeof raw.image_url === "string" ? raw.image_url : DEFAULT_SPONSORED_AD.image_url,
    cta_label: typeof raw.cta_label === "string" && raw.cta_label.trim() ? raw.cta_label : DEFAULT_SPONSORED_AD.cta_label,
    cta_url: typeof raw.cta_url === "string" ? raw.cta_url : DEFAULT_SPONSORED_AD.cta_url,
  };
}
