"use client";

import Link from "next/link";
import { useEffect } from "react";

const steps = [
  {
    title: "Une mère écrit, ou elle parle",
    body: "Happy répond par écrit et à voix haute, en hassaniya, en arabe, en français et en anglais. La mère ne paie pas.",
  },
  {
    title: "La réponse vient d'un dossier relu",
    body: "Grossesse, naissance, alimentation, vaccins, signes qui demandent de partir tout de suite. Happy ne nomme ni un médicament, ni une dose, ni un centre que la commune n'a pas confirmé.",
  },
  {
    title: "Le centre de santé reste l'endroit",
    body: "Si quelque chose ne va pas, Happy dit d'y aller maintenant. Elle ne diagnostique pas et elle ne prend pas de rendez-vous.",
  },
];

export function SaraHome() {
  useEffect(() => {
    document.documentElement.lang = "fr";
    document.documentElement.dir = "ltr";
  }, []);

  return (
    <article className="sara" lang="fr" dir="ltr">
      <header className="sara-top">
        <p className="sara-mark">SARA</p>
        <p className="sara-place">Nouakchott · Tevragh Zeina</p>
      </header>
      <h1>Les mille premiers jours, dans une commune.</h1>
      <p className="sara-hassaniya" lang="ar" dir="rtl">
        الألف يوم اللولين. هابي مع الأم، والأم ما تخلّص.
      </p>
      <p className="sara-lead">
        SARA prépare un accompagnement gratuit pour les mères, de la grossesse jusqu'aux deux ans de l'enfant. L'assistante s'appelle Happy. Elle oriente. Elle ne soigne pas.
      </p>
      <ol>
        {steps.map((step, index) => (
          <li key={step.title}>
            <span>{index + 1}</span>
            <div>
              <h2>{step.title}</h2>
              <p>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="sara-go">
        <Link href="/">Ouvrir Happy</Link>
      </p>
    </article>
  );
}
