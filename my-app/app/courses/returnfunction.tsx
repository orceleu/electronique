import React from "react";
import Link from "next/link";
import {
  common_collector_amplifier,
  common_emitter_amplifier,
  notFoundData,
  passive_low_pass_filter,
} from "./dataAiContext";
type ContentData = {
  img: string;
  text: string;
};
const returnSubFormula = (pre: string, sub: string) => {
  return (
    <>
      <span className="italic">{pre}</span>
      <sub className="text-xs align-baseline">{sub}</sub>
    </>
  );
};

// Définition du type pour un élément de la liste
type LearnItem = {
  id: string; // L'ancre HTML (ex: "intro-react")
  text: string; // Le texte à afficher
};

// Définition des props du composant
interface WhatYouWillLearnProps {
  items: LearnItem[];
  title?: string; // Titre optionnel (par défaut "Ce que vous apprendrez")
}

const WhatYouWillLearn: React.FC<WhatYouWillLearnProps> = ({
  items,
  title = "What you'll learn",
}) => {
  return (
    <div className="border border-gray-200 rounded-lg p-6 bg-gray-50 my-8 shadow-sm">
      <h2 className="text-xl font-bold mb-4 text-gray-900">{title}</h2>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item, index) => (
          <li
            key={`${item.id}-${index}`}
            className="flex items-start space-x-2"
          >
            {/* Icône Checkmark SVG */}
            <svg
              className="w-5 h-5 text-gray-600 mt-1 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>

            {/* Lien d'ancrage */}
            <Link
              href={`#${item.id}`}
              className="text-gray-700 hover:text-emerald-600 hover:underline transition-colors duration-200"
            >
              {item.text}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

const getJsonByPath = (path: string): ContentData => {
  // Nettoyage: on enlève le slash final s'il existe pour éviter les erreurs
  const normalizedPath = path.endsWith("/") ? path.slice(0, -1) : path;
  console.log(`affichage du path: ${normalizedPath}`);
  switch (normalizedPath) {
    case "/courses/common-emitter-amplifier":
      return common_emitter_amplifier;
    case "/courses/common-collector-amplifier":
      return common_collector_amplifier;
    case "/courses/passive-low-pass-filter":
      return passive_low_pass_filter;
    default:
      return notFoundData;
  }
};
export { returnSubFormula, WhatYouWillLearn, getJsonByPath };
