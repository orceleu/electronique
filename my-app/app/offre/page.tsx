// app/offre/page.tsx

import TimerClient from "./timerClient";

export default function OffrePage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Offre spéciale limitée !</h1>
      <TimerClient />
    </div>
  );
}
