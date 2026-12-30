"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Activity,
  Cpu,
  HelpCircle,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Loader2,
  Crown,
} from "lucide-react";
import { useAuth } from "@/app/auth/context/AuthContext";

const ANALOG_URL = "https://circuit-skill-simulator.vercel.app/";
const MCU_URL = "https://velxio.vercel.app/editor";

type Mode = "analog" | "mcu";

// ---------------------------------------------------------------
// CONTENU DE L'AIDE
// ---------------------------------------------------------------
const FAQ: { q: string; a: string }[] = [
  {
    q: "What is the difference between Circuit and Microcontroller modes?",
    a: "Circuit mode lets you simulate electronic circuits (resistors, capacitors, diodes, transistors, and op-amps) and observe voltages, currents, and signals. Microcontroller mode lets you simulate Arduino projects: write code, wire components, and run the simulation.",
  },
  {
    q: "Will I lose my work when switching modes?",
    a: "No. Both simulators remain loaded in the background, so you can switch between them without losing your circuit. However, remember to save or export your work before refreshing the page.",
  },
  {
    q: "How do I add a component to the circuit simulator?",
    a: "Open the component palette, choose a component, and place it in the workspace. Then connect its terminals by clicking from one terminal to another.",
  },
  {
    q: "How do I run my Arduino code?",
    a: "Switch to Microcontroller mode, write or paste your sketch into the editor, wire the components to the board, then start the simulation.",
  },
  {
    q: "The simulator is slow or does not load. What should I do?",
    a: "Check your internet connection and reload the page. Use an up-to-date version of Chrome or Edge, and close resource-heavy tabs. Very complex circuits may also slow down the simulation.",
  },
];

const TUTORIAL: { title: string; body: string }[] = [
  {
    title: "1. Choose a mode",
    body: "Use the icons in the top-left corner: the waveform icon for circuit simulation and the chip icon for microcontroller simulation. You can switch modes at any time.",
  },
  {
    title: "2. Build your first circuit",
    body: "In Circuit mode, place a voltage source, a resistor, and an LED, then connect them in a closed loop. Always start with a simple circuit.",
  },
  {
    title: "3. Run the simulation",
    body: "Start the simulation and observe the values: voltage across components, branch current, and signal waveform. Change a value to see its effect immediately.",
  },
  {
    title: "4. Switch to Arduino",
    body: "In Microcontroller mode, write a small program (for example, one that makes an LED blink), connect the LED and a resistor to a pin, then run the simulation.",
  },
  {
    title: "5. Explore and learn",
    body: "Compare your work with schematics from the library, change components, deliberately break the circuit, and analyze why it behaves that way. That is how you build real understanding.",
  },
];

// ---------------------------------------------------------------
// PAGE
// ---------------------------------------------------------------
export default function SimulatorPage() {
  const [mode, setMode] = useState<Mode>("analog");
  const [helpOpen, setHelpOpen] = useState(false);
  const { isPro } = useAuth();
  // Scroll automatique et bouton retour en haut
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Descendre automatiquement en bas à l'ouverture
    const frame = requestAnimationFrame(() => {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth",
      });

      setShowScrollTop(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  // Retour en haut
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setShowScrollTop(false);
  };

  // Le simulateur MCU n'est chargé qu'à la première visite
  const [mcuVisited, setMcuVisited] = useState(false);
  const [analogLoaded, setAnalogLoaded] = useState(false);
  const [mcuLoaded, setMcuLoaded] = useState(false);

  const switchMode = (m: Mode) => {
    setMode(m);
    if (m === "mcu") setMcuVisited(true);
  };

  return (
    <div className="flex h-screen w-full flex-col bg-slate-950">
      {/* --- BARRE D'OUTILS --- */}
      <div className="flex h-12 shrink-0 items-center gap-1 border-b border-slate-800 bg-slate-900 px-2">
        <ToolButton
          label="Circuit Simulator"
          active={mode === "analog"}
          onClick={() => switchMode("analog")}
        >
          <Activity className="h-5 w-5" />
        </ToolButton>

        <ToolButton
          label="Microcontroller Simulator"
          active={mode === "mcu"}
          onClick={() => switchMode("mcu")}
        >
          <Cpu className="h-5 w-5" />
        </ToolButton>

        <div className="mx-1 h-6 w-px bg-slate-700" />

        <ToolButton
          label="Help"
          active={helpOpen}
          onClick={() => setHelpOpen(true)}
        >
          <HelpCircle className="h-5 w-5" />
        </ToolButton>

        <span className="ml-3 hidden text-sm font-medium text-slate-400 sm:block">
          {mode === "analog"
            ? "Circuit Simulator"
            : "Microcontroller Simulator"}
        </span>
      </div>

      {/* --- ZONE DES IFRAMES --- */}
      <div className="relative flex-1">
        {/* Analogique */}
        <div
          className={`absolute inset-0 ${
            mode === "analog" ? "block" : "hidden"
          }`}
        >
          {!analogLoaded && <Loader label="Loading circuit simulator…" />}

          <iframe
            src={ANALOG_URL}
            title="Circuit simulator"
            className={`h-full w-full border-0 bg-white transition-all duration-300 ${!isPro ? "scale-[1.02] blur-md" : ""}`}
            allow="clipboard-read; clipboard-write; fullscreen"
            onLoad={() => setAnalogLoaded(true)}
          />
          {!isPro && <ProOverlay />}
        </div>

        {/* Microcontrôleur */}
        {mcuVisited && (
          <div
            className={`absolute inset-0 ${
              mode === "mcu" ? "block" : "hidden"
            }`}
          >
            {!mcuLoaded && (
              <Loader label="Loading microcontroller simulator…" />
            )}

            <iframe
              src={MCU_URL}
              title="Microcontroller simulator"
              className={`h-full w-full border-0 bg-white transition-all duration-300 ${!isPro ? "scale-[1.02] blur-md" : ""}`}
              allow="clipboard-read; clipboard-write; fullscreen"
              onLoad={() => setMcuLoaded(true)}
            />
            {!isPro && <ProOverlay />}
          </div>
        )}
      </div>

      {/* --- POPUP D'AIDE --- */}
      {helpOpen && <HelpModal onClose={() => setHelpOpen(false)} />}

      {/* --- BOUTON FLOTTANT RETOUR EN HAUT --- */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="fixed bottom-14 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-slate-700 bg-emerald-600 text-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-emerald-500 active:scale-95"
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------
// COMPOSANTS
// ---------------------------------------------------------------
function ToolButton({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      aria-pressed={active}
      className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
        active
          ? "bg-emerald-600 text-white"
          : "text-slate-400 hover:bg-slate-800 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

function Loader({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-slate-950 text-slate-400">
      <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

function ProOverlay() {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/55 p-6 backdrop-blur-sm">
      <div className="flex max-w-md flex-col items-center rounded-2xl border border-amber-400/30 bg-slate-900/95 px-8 py-7 text-center shadow-2xl">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-400">
          <Crown className="h-9 w-9" />
        </div>
        <span className="mb-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-bold tracking-[0.2em] text-amber-300">
          PRO FEATURE
        </span>
        <h3 className="mb-2 text-xl font-bold text-white">
          Unlock the simulators
        </h3>
        <p className="text-sm leading-relaxed text-slate-300">
          Circuit and microcontroller simulators are available to Pro members.
          Upgrade your plan to access both tools.
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------
// HELP MODAL
// ---------------------------------------------------------------
function HelpModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<"faq" | "tuto">("tuto");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [step, setStep] = useState(0);

  // Fermer avec Échap
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Help"
    >
      <div
        className="flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* En-tête */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-bold text-slate-900">Help</h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Onglets */}
        <div className="flex gap-1 border-b border-slate-200 px-5 pt-3">
          <TabButton active={tab === "tuto"} onClick={() => setTab("tuto")}>
            Guided tutorial
          </TabButton>

          <TabButton active={tab === "faq"} onClick={() => setTab("faq")}>
            Frequently asked questions
          </TabButton>
        </div>

        {/* Contenu */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {tab === "tuto" ? (
            <div className="space-y-5">
              {/* Barre de progression */}
              <div className="flex gap-1.5">
                {TUTORIAL.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setStep(i)}
                    aria-label={`Step ${i + 1}`}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      i <= step ? "bg-emerald-500" : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-emerald-600">
                  Step {step + 1} of {TUTORIAL.length}
                </p>

                <h3 className="mb-2 text-xl font-bold text-slate-900">
                  {TUTORIAL[step].title}
                </h3>

                <p className="leading-relaxed text-slate-600">
                  {TUTORIAL[step].body}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                {step < TUTORIAL.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s + 1)}
                    className="flex items-center gap-1 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500"
                  >
                    Start simulating
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {FAQ.map((item, i) => {
                const open = openIndex === i;

                return (
                  <div
                    key={i}
                    className="overflow-hidden rounded-xl border border-slate-200"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      <span>{item.q}</span>

                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {open && (
                      <p className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-600">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------
// BOUTON DES ONGLETS
// ---------------------------------------------------------------
function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`-mb-px border-b-2 px-3 py-2 text-sm font-semibold transition-colors ${
        active
          ? "border-emerald-600 text-emerald-700"
          : "border-transparent text-slate-500 hover:text-slate-800"
      }`}
    >
      {children}
    </button>
  );
}
