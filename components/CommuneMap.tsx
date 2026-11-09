"use client";

import { copy } from "@/lib/copy.mjs";
import { useLang } from "@/components/Language";

const MAP =
  "https://www.openstreetmap.org/export/embed.html?bbox=-16.100%2C18.055%2C-15.940%2C18.155&layer=mapnik&marker=18.098%2C-16.020";

const OPEN = "https://www.openstreetmap.org/?mlat=18.098&mlon=-16.020#map=13/18.098/-16.020";

export function CommuneMap() {
  const { lang } = useLang();
  const text = copy[lang];

  return (
    <figure className="map">
      <iframe title={text.communeTitle} src={MAP} loading="lazy" />
      <figcaption>
        {text.mapNote}{" "}
        <a href={OPEN} rel="noreferrer">
          {text.mapOpen}
        </a>
      </figcaption>
    </figure>
  );
}
