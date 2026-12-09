"use client";

import React from "react";
import { ArrowUpRight, Info, MessageCircle } from "lucide-react";
import { normalizeExternalImageUrl } from "@/lib/image-url";
import { SponsoredAdConfig, mergeSponsoredAd } from "@/types/ad";

interface SponsoredAdBoxProps {
  adConfig?: Partial<SponsoredAdConfig> | null;
  whatsappNumber?: string;
  authorName?: string;
  theme?: "papel" | "sepia" | "noche";
  placement?: "portada" | "lector";
  onAdClick?: () => void;
}

export default function SponsoredAdBox({
  adConfig,
  whatsappNumber = "",
  authorName = "Moris Polanco",
  theme = "papel",
  placement = "lector",
  onAdClick,
}: SponsoredAdBoxProps) {
  const ad = mergeSponsoredAd(adConfig);
  if (!ad.enabled) return null;

  const imgSrc = normalizeExternalImageUrl(ad.image_url);
  const cleanPhone = (whatsappNumber || "").replace(/[^0-9]/g, "");
  const defaultWaMessage = encodeURIComponent(
    `Hola ${authorName}, leí La libreta de Baudilio y me interesa conversar sobre un libro con la historia de mis padres o abuelos.`
  );

  const resolvedHref = ad.cta_url.trim()
    ? ad.cta_url.trim()
    : cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${defaultWaMessage}`
      : "https://payhip.com/EditorialArje";

  const isWhatsApp =
    resolvedHref.includes("wa.me") || resolvedHref.includes("whatsapp.com");

  const palette =
    theme === "noche"
      ? {
          outer: "bg-[#1A1A1D] border-[#313138] text-[#EFECE6]",
          header: "bg-[#222227] border-[#313138] text-[#A4A19B]",
          pill: "bg-[#2C2C33] text-[#D7D2C8] border-[#3D3D46]",
          body: "text-[#D4D0C8]",
          cta: "bg-[#3B82F6] hover:bg-[#2563EB] text-white",
          domain: "text-[#8FA8C8]",
        }
      : theme === "sepia"
        ? {
            outer: "bg-[#F4EBDC] border-[#D8C7AF] text-[#2F2419]",
            header: "bg-[#ECE0CC] border-[#D8C7AF] text-[#6E5C49]",
            pill: "bg-[#E4D5BC] text-[#4E3E2E] border-[#CBB698]",
            body: "text-[#463728]",
            cta: "bg-[#8B4513] hover:bg-[#73380F] text-white",
            domain: "text-[#7A5230]",
          }
        : {
            outer: "bg-white border-[#DADCE0] text-[#202124] shadow-sm",
            header: "bg-[#F8F9FA] border-[#E8EAED] text-[#5F6368]",
            pill: "bg-white text-[#3C4043] border-[#DADCE0]",
            body: "text-[#3C4043]",
            cta: "bg-[#1A73E8] hover:bg-[#1557B0] text-white",
            domain: "text-[#188038]",
          };

  const paragraphs = ad.body
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <aside
      aria-label="Espacio patrocinado"
      data-ad-placement={placement}
      className={`rounded-xl border overflow-hidden transition-colors ${palette.outer}`}
    >
      <div
        className={`px-4 py-2 border-b flex items-center justify-between gap-2 text-[11px] ${palette.header}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded font-bold tracking-wide uppercase text-[10px] border ${palette.pill}`}
          >
            Patrocinado
          </span>
          <span className="truncate font-medium">{ad.badge}</span>
        </div>
        <span
          className="inline-flex items-center gap-1 opacity-75 shrink-0"
          title="Espacio editorial del autor"
        >
          <Info className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Anuncio</span>
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div
          className={
            imgSrc
              ? "grid grid-cols-1 sm:grid-cols-[1fr_210px] gap-4 sm:gap-5 items-center"
              : "space-y-3"
          }
        >
          <div className="space-y-2.5">
            <p className={`text-[11px] font-medium truncate ${palette.domain}`}>
              {isWhatsApp
                ? "Contacto directo · Conversación sin compromiso"
                : resolvedHref.replace(/^https?:\/\//, "").split("/")[0]}
            </p>

            <h3 className="font-serif text-lg sm:text-xl font-bold leading-snug">
              {ad.headline}
            </h3>

            <div className={`space-y-2 text-sm leading-relaxed ${palette.body}`}>
              {paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-2">
              <a
                href={resolvedHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onAdClick}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition shadow-xs ${palette.cta}`}
              >
                {isWhatsApp ? (
                  <MessageCircle className="w-4 h-4" />
                ) : (
                  <ArrowUpRight className="w-4 h-4" />
                )}
                <span>{ad.cta_label || "Escríbame y lo vemos"}</span>
              </a>
            </div>
          </div>

          {imgSrc && (
            <a
              href={resolvedHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onAdClick}
              className="block rounded-lg overflow-hidden border border-black/10 aspect-[4/3] bg-black/5 shrink-0 group"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc}
                alt={ad.headline}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                loading="lazy"
              />
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
