import { hospitalCopy, vaccineCopy } from "@/lib/demo.mjs";

type Lang = "hassaniya" | "ar" | "fr" | "en";

function directions(lat: number, lng: number): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
}

export function HospitalCard({ lang }: { lang: Lang }) {
  const card = hospitalCopy(lang);
  return (
    <article className="care-card">
      <p className="care-kicker">{card.kicker}</p>
      <p className="care-lead">{card.lead}</p>
      <ul>
        {card.places.map((place) => (
          <li key={place.name}>
            <a className="care-name" href={place.href} rel="noreferrer" target="_blank">
              {place.name}
            </a>
            <span>{place.place}</span>
            <span>{place.note}</span>
            <div className="care-actions">
              <a
                className="care-route"
                href={directions(place.lat, place.lng)}
                rel="noreferrer"
                target="_blank"
                aria-label={`${card.route} ${place.name}`}
              >
                <MapPin />
                {card.route}
              </a>
              <a className="care-call" href={`tel:${place.tel}`} aria-label={`${card.call} ${place.name} ${place.phone}`}>
                <PhoneIcon />
                {card.call}
                <small>{place.phone}</small>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

function MapPin() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
      <path d="M12 21s6-5.1 6-10a6 6 0 1 0-12 0c0 4.9 6 10 6 10Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="1.7" fill="currentColor" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
      <path
        d="M8.4 5h1.8l1 2.6-1.3.8a10.5 10.5 0 0 0 4.7 4.7l.8-1.3 2.6 1v1.8c0 .6-.5 1.1-1.1 1.1A12.4 12.4 0 0 1 4.3 6.1c0-.6.5-1.1 1.1-1.1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VaccineCard({ lang }: { lang: Lang }) {
  const card = vaccineCopy(lang);
  return (
    <article className="care-card">
      <p className="care-kicker">{card.kicker}</p>
      <h3>{card.name}</h3>
      <p className="care-lead">{card.plain}</p>
      <ul>
        {card.covers.map(([name, does]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{does}</span>
          </li>
        ))}
      </ul>
      <p className="care-kicker">{card.earlierKicker}</p>
      <ul>
        {card.earlier.map(([name, does]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{does}</span>
          </li>
        ))}
      </ul>
      <p className="care-foot">{card.foot}</p>
    </article>
  );
}
