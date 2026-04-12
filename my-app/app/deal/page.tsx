"use client";

import { useState } from "react";
import GetFullAccess from "../clientComponent/getFullaccess";

/* ─── DATA ─────────────────────────────────────────────────────── */

const COURSE_MODULES = [
  { id: 1, title: "Introduction à l'électronique", lessons: 4, icon: "⚡" },
  { id: 2, title: "Courant, tension & résistance", lessons: 6, icon: "🔋" },
  { id: 3, title: "Loi d'Ohm en pratique", lessons: 5, icon: "🧮" },
  { id: 4, title: "Circuits série & parallèle", lessons: 5, icon: "🔗" },
  { id: 5, title: "Condensateurs & capacité", lessons: 6, icon: "💡" },
  { id: 6, title: "Bobines & inductance", lessons: 4, icon: "🌀" },
  { id: 7, title: "Diodes & redressement", lessons: 5, icon: "➡️" },
  { id: 8, title: "Transistors BJT", lessons: 7, icon: "📡" },
  { id: 9, title: "Transistors MOSFET", lessons: 5, icon: "🔌" },
  { id: 10, title: "Amplificateurs opérationnels", lessons: 6, icon: "📈" },
  { id: 11, title: "Filtres RC, RL & RLC", lessons: 5, icon: "〰️" },
  { id: 12, title: "Oscillateurs & signaux", lessons: 4, icon: "🎵" },
  { id: 13, title: "Alimentation & régulateurs", lessons: 6, icon: "🔧" },
  { id: 14, title: "Électronique numérique — bases", lessons: 5, icon: "0️⃣" },
  { id: 15, title: "Portes logiques & combinatoire", lessons: 6, icon: "🧠" },
  { id: 16, title: "Bascules & mémoire", lessons: 5, icon: "💾" },
  { id: 17, title: "Compteurs & registres à décalage", lessons: 4, icon: "🔢" },
  { id: 18, title: "Microcontrôleurs — introduction", lessons: 5, icon: "🤖" },
  { id: 19, title: "Arduino — premiers programmes", lessons: 7, icon: "🟢" },
  { id: 20, title: "Capteurs & actuateurs", lessons: 6, icon: "📡" },
  { id: 21, title: "Communication I2C & SPI", lessons: 5, icon: "🔄" },
  { id: 22, title: "Communication UART & série", lessons: 4, icon: "📟" },
  { id: 23, title: "Conception de schémas (EDA)", lessons: 5, icon: "📐" },
  { id: 24, title: "Lecture de datasheets", lessons: 4, icon: "📄" },
  {
    id: 25,
    title: "Sécurité & protection des circuits",
    lessons: 4,
    icon: "🛡️",
  },
  { id: 26, title: "Mesures & instrumentation", lessons: 5, icon: "📏" },
  { id: 27, title: "CMS & intégration PCB", lessons: 4, icon: "🔩" },
  { id: 28, title: "Dépannage & debugging", lessons: 5, icon: "🔍" },
  { id: 29, title: "Projets pratiques guidés", lessons: 8, icon: "🏗️" },
  { id: 30, title: "Projets avancés & autonomie", lessons: 6, icon: "🚀" },
];

const TOTAL_LESSONS = COURSE_MODULES.reduce((s, m) => s + m.lessons, 0);

/* ─── PAGE ──────────────────────────────────────────────────────── */

export default function CircuitSkillLanding() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const handleLeadSubmit = async () => {
    if (!email || !email.includes("@")) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    setLoading(false);
  };

  const visibleModules = showAll ? COURSE_MODULES : COURSE_MODULES.slice(0, 10);

  return (
    <main className="min-h-screen bg-white font-sans">
      {/* ── NAV ── */}

      {/* ── HERO ── */}
      <section className="pt-28 pb-20 px-6 bg-gradient-to-b from-white via-emerald-50/40 to-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-8 tracking-wide uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Accès lifetime complet — paiement unique à 9 $
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
            Apprends l'électronique{" "}
            <span className="text-emerald-500">du débutant au confirmé.</span>{" "}
            Une seule fois.
          </h1>

          <p className="text-lg text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed">
            30 modules vidéo structurés, des calculateurs interactifs, 200+
            schémas annotés, une IA spécialisée et 7 eBooks — tout inclus pour 9
            $, sans abonnement.
          </p>

          <a
            href="https://circuitskill.com"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-base px-8 py-4 rounded-xl shadow-lg shadow-emerald-200 transition-all duration-150"
          >
            Accès lifetime à 9 $ →
          </a>
          <p className="mt-4 text-xs text-gray-400">
            Paiement unique · Pas d'abonnement · Satisfait ou remboursé 30 j
          </p>
        </div>
      </section>

      {/* ── SOCIAL PROOF BAR ── */}
      <section className="border-y border-gray-100 bg-gray-50 py-5 px-6">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
          <Stat number="1 200+" label="apprenants actifs" />
          <div className="h-4 w-px bg-gray-300 hidden sm:block" />
          <Stat number="30" label="modules vidéo" />
          <div className="h-4 w-px bg-gray-300 hidden sm:block" />
          <Stat number={`${TOTAL_LESSONS}+`} label="leçons" />
          <div className="h-4 w-px bg-gray-300 hidden sm:block" />
          <Stat number="200+" label="schémas" />
          <div className="h-4 w-px bg-gray-300 hidden sm:block" />
          <Stat number="30+" label="calculateurs" />
        </div>
      </section>

      {/* ── LEAD MAGNET ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-0.5 shadow-xl shadow-emerald-100">
            <div className="bg-white rounded-[14px] p-8 sm:p-10">
              {!submitted ? (
                <>
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mb-5">
                    <svg
                      className="w-6 h-6 text-emerald-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                      />
                    </svg>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-2 block">
                    Gratuit — Téléchargement instantané
                  </span>
                  <h2 className="text-2xl font-extrabold text-gray-900 mb-3 leading-tight">
                    Calculateur de résistances & formules essentielles
                  </h2>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                    Un PDF pratique avec les 12 calculs que tout électronicien
                    utilise chaque semaine — Ohm, diviseurs de tension, filtres,
                    charge de condensateur. Imprimable, utilisable hors ligne.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      placeholder="ton@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleLeadSubmit()}
                      className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
                    />
                    <button
                      onClick={handleLeadSubmit}
                      disabled={loading}
                      className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all active:scale-95 whitespace-nowrap"
                    >
                      {loading ? "Envoi…" : "Recevoir le PDF"}
                    </button>
                  </div>
                  <p className="mt-3 text-xs text-gray-400">
                    Aucun spam. Tu recevras aussi nos ressources et conseils
                    gratuits.
                  </p>
                </>
              ) : (
                <div className="text-center py-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-7 h-7 text-emerald-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Vérifie ta boîte mail !
                  </h3>
                  <p className="text-gray-500 text-sm mb-5">
                    Le PDF est en route. Prêt à aller plus loin ? Accède à 30
                    modules vidéo complets pour seulement 9 $.
                  </p>
                  <a
                    href="https://circuitskill.com"
                    className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all"
                  >
                    Voir l'accès lifetime à 9 $ →
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── COURS VIDÉO ── */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-500">
              Inclus dans l'accès lifetime
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-2">
            {COURSE_MODULES.length} modules vidéo structurés
          </h2>
          <p className="text-center text-gray-400 text-sm mb-3">
            Du premier composant aux projets autonomes — un parcours complet,
            progressif, conçu pour durer.
          </p>

          {/* Méta-stats */}
          <div className="flex justify-center gap-6 mb-10">
            <div className="text-center">
              <p className="text-2xl font-extrabold text-gray-900">
                {COURSE_MODULES.length}
              </p>
              <p className="text-xs text-gray-400">sections</p>
            </div>
            <div className="w-px bg-gray-200" />
            <div className="text-center">
              <p className="text-2xl font-extrabold text-gray-900">
                {TOTAL_LESSONS}+
              </p>
              <p className="text-xs text-gray-400">leçons vidéo</p>
            </div>
            <div className="w-px bg-gray-200" />
            <div className="text-center">
              <p className="text-2xl font-extrabold text-gray-900">∞</p>
              <p className="text-xs text-gray-400">accès à vie</p>
            </div>
          </div>

          {/* Accordion modules */}
          <div className="space-y-2">
            {visibleModules.map((mod) => (
              <div
                key={mod.id}
                className="bg-white border border-gray-100 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpanded(expanded === mod.id ? null : mod.id)
                  }
                  className="w-full flex items-center justify-between px-5 py-4 text-left gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-lg shrink-0">{mod.icon}</span>
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold text-gray-300 tracking-widest block">
                        MODULE {mod.id < 10 ? `0${mod.id}` : mod.id}
                      </span>
                      <span className="font-semibold text-gray-800 text-sm leading-tight block truncate">
                        {mod.title}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-gray-400 whitespace-nowrap hidden sm:block">
                      {mod.lessons} leçons
                    </span>
                    <span
                      className={`text-emerald-500 transition-transform duration-200 ${expanded === mod.id ? "rotate-180" : ""}`}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </div>
                </button>

                {expanded === mod.id && (
                  <div className="px-5 pb-4 border-t border-gray-50">
                    <ul className="mt-3 space-y-1.5">
                      {Array.from({ length: mod.lessons }, (_, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2.5 text-xs text-gray-500"
                        >
                          <svg
                            className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          Leçon {i + 1}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Show more / less */}
          {!showAll ? (
            <div className="relative mt-2">
              <div className="absolute bottom-full left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none" />
              <button
                onClick={() => setShowAll(true)}
                className="w-full mt-4 py-3 border border-emerald-200 text-emerald-600 font-bold text-sm rounded-xl hover:bg-emerald-50 transition-all"
              >
                Voir les {COURSE_MODULES.length - 10} autres modules →
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowAll(false)}
              className="w-full mt-4 py-3 border border-gray-200 text-gray-500 font-bold text-sm rounded-xl hover:bg-gray-100 transition-all"
            >
              Réduire ↑
            </button>
          )}

          {/* CTA inline */}
          <div className="mt-10 bg-emerald-500 rounded-2xl p-6 text-center shadow-lg shadow-emerald-100">
            <p className="text-white font-bold text-base mb-1">
              Tous ces modules sont inclus à 9 $
            </p>
            <p className="text-emerald-100 text-xs mb-4">
              Accès illimité, à vie. Regarde quand tu veux, autant de fois que
              tu veux.
            </p>
            <a
              href="https://circuitskill.com"
              className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-emerald-600 font-bold text-sm px-6 py-3 rounded-xl transition-all active:scale-95"
            >
              Commencer maintenant →
            </a>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-2">
            Bien plus que des vidéos
          </h2>
          <p className="text-center text-gray-400 text-sm mb-12">
            Chaque outil renforce ce que tu apprends dans les cours.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <FeatureCard
              icon="🎬"
              title="30 Modules vidéo"
              desc="Un parcours structuré du débutant au projet autonome, avec sous-sections progressives."
            />
            <FeatureCard
              icon="🧮"
              title="30+ Calculateurs"
              desc="Ohm, filtres, condensateurs, transistors — évite les erreurs de calcul pour de bon."
            />
            <FeatureCard
              icon="📐"
              title="200+ Schémas"
              desc="Une bibliothèque de circuits professionnels annotés, classés par catégorie."
            />
            <FeatureCard
              icon="🤖"
              title="IA Spécialisée"
              desc="Analyse tes schémas et répond à tes questions techniques avec 90–100 % de précision."
            />
            <FeatureCard
              icon="📚"
              title="7 eBooks inclus"
              desc="Ressources premium téléchargeables, accessibles hors ligne quand tu en as besoin."
            />
            <FeatureCard
              icon="⚡"
              title="9 $ — une seule fois"
              desc="Pas d'abonnement, pas d'upsell. Tu accèdes à tout, pour toujours."
              highlight
            />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-12">
            Ce qu'ils en disent
          </h2>
          <div className="grid sm:grid-cols-3 gap-5">
            <Testimonial
              name="James"
              role="Electrical Engineer"
              text="Brillant, sans défaut. L'IA tuteur m'aide énormément et les cours sont clairs dès le premier module."
            />
            <Testimonial
              name="Marco"
              role="Technicien Télécom"
              text="Interface ultra smooth, ça ressemble à une app native. Les vidéos sont courtes et directement applicables."
            />
            <Testimonial
              name="Carl"
              role="Electronic Engineer"
              text="La meilleure base de schémas combinée aux cours. Ce site donne un vrai avantage que les autres ne peuvent pas offrir."
            />
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-3">
            Un accès. Un prix. Pour toujours.
          </h2>
          <p className="text-gray-400 text-sm mb-10">
            Pas de niveaux, pas de piège. Tu paies une fois et tu accèdes à
            l'intégralité de la plateforme.
          </p>

          <div className="bg-white border-2 border-emerald-500 rounded-2xl p-8 text-left relative shadow-xl shadow-emerald-50">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[10px] font-bold px-4 py-1 rounded-full tracking-widest uppercase whitespace-nowrap">
              Tout inclus
            </div>
            <p className="text-5xl font-extrabold text-gray-900 mb-1">
              9 <span className="text-2xl">$</span>
            </p>
            <p className="text-xs text-gray-400 mb-7">
              paiement unique · accès à vie
            </p>
            <ul className="space-y-3 text-sm text-gray-600 mb-8">
              <Li>30 modules vidéo ({TOTAL_LESSONS}+ leçons)</Li>
              <Li>30+ calculateurs interactifs</Li>
              <Li>200+ schémas annotés</Li>
              <Li>IA spécialisée — 2 000 crédits inclus</Li>
              <Li>7 eBooks téléchargeables</Li>
              <Li>Base de composants complète</Li>
              <Li>Mises à jour incluses</Li>
            </ul>
            <a
              href="https://circuitskill.com"
              className="block text-center bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm py-4 rounded-xl transition-all active:scale-95 shadow-lg shadow-emerald-200"
            >
              Accès lifetime à 9 $ →
            </a>
            <p className="mt-3 text-center text-xs text-gray-400">
              Satisfait ou remboursé sous 30 jours
            </p>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
            Prêt à maîtriser l'électronique pour de bon ?
          </h2>
          <p className="text-gray-400 text-sm mb-8">
            Rejoins 1 200+ électroniciens qui progressent avec méthode.
          </p>
          <a
            href="https://circuitskill.com"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-base px-10 py-4 rounded-xl shadow-lg shadow-emerald-200 transition-all duration-150"
          >
            Commencer pour 9 $ →
          </a>
          <p className="mt-4 text-xs text-gray-400">
            Paiement sécurisé · Accès immédiat · Sans abonnement
          </p>
        </div>
      </section>
      <GetFullAccess />
      {/* ── FOOTER ── */}
      <footer className="border-t border-gray-100 py-8 px-6 text-center text-xs text-gray-400">
        <p>© 2026 CircuitSkill — Créé par Orcel Euler & Djovany Levasseur</p>
        <div className="flex justify-center gap-5 mt-3">
          <a
            href="https://circuitskill.com/privacy"
            className="hover:text-gray-600 transition-colors"
          >
            Politique de confidentialité
          </a>
          <a
            href="https://circuitskill.com/contact"
            className="hover:text-gray-600 transition-colors"
          >
            Contact
          </a>
          <a
            href="https://circuitskill.com/about"
            className="hover:text-gray-600 transition-colors"
          >
            À propos
          </a>
        </div>
      </footer>
    </main>
  );
}

/* ─── SUB-COMPONENTS ────────────────────────────────────────────── */

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-extrabold text-emerald-600 text-sm">{number}</span>
      <span className="text-gray-400 text-sm">{label}</span>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
  highlight,
}: {
  icon: string;
  title: string;
  desc: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl p-6 border transition-all ${highlight ? "bg-emerald-500 border-emerald-500 shadow-lg shadow-emerald-100" : "bg-white border-gray-100 hover:border-emerald-200 hover:shadow-sm"}`}
    >
      <span className="text-2xl mb-3 block">{icon}</span>
      <h3
        className={`font-bold text-sm mb-1.5 ${highlight ? "text-white" : "text-gray-900"}`}
      >
        {title}
      </h3>
      <p
        className={`text-xs leading-relaxed ${highlight ? "text-emerald-100" : "text-gray-400"}`}
      >
        {desc}
      </p>
    </div>
  );
}

function Testimonial({
  name,
  role,
  text,
}: {
  name: string;
  role: string;
  text: string;
}) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6">
      <div className="flex gap-0.5 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className="w-4 h-4 text-emerald-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed mb-4">"{text}"</p>
      <p className="font-bold text-gray-900 text-sm">{name}</p>
      <p className="text-gray-400 text-xs">{role}</p>
    </div>
  );
}

function Li({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <svg
        className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
      {children}
    </li>
  );
}
