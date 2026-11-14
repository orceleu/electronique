import Link from "next/link";
import { BrainCircuit } from "lucide-react";

export default function AiTutorFloatingButton() {
  return (
    <Link
      href="/tutor"
      aria-label="Open CircuitSkill Schematics analyzer"
      className="ai-tutor-floating-button fixed bottom-5 right-5 z-40 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
    >
      <BrainCircuit className="h-5 w-5" />
    </Link>
  );
}
