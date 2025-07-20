"use client";

import { useEffect, useState } from "react";

const OFFER_DURATION = 1440 * 60 * 1000; // 5 minutes
const START_KEY = "offerStartTime";
const LAST_CHECK_KEY = "offerLastChecked";

export default function TimerClient() {
  const [timeLeft, setTimeLeft] = useState<number>(OFFER_DURATION);

  useEffect(() => {
    const now = Date.now();

    let startTime = localStorage.getItem(START_KEY);
    let start: number;

    if (startTime) {
      start = parseInt(startTime);
    } else {
      start = now;
      localStorage.setItem(START_KEY, start.toString());
    }

    // Calcule du temps restant en fonction du temps écoulé réel 22:43:00
    const calculateTimeLeft = () => {
      const elapsed = Date.now() - start;
      const remaining = OFFER_DURATION - elapsed;
      return remaining > 0 ? remaining : 0;
    };

    // Initialisation
    setTimeLeft(calculateTimeLeft());
    localStorage.setItem(LAST_CHECK_KEY, now.toString());

    // Mise à jour du timer toutes les secondes
    const interval = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);

      // Toutes les 10s, on met à jour l'heure de dernière vérif
      if ((Date.now() - start) % 10000 < 1000) {
        localStorage.setItem(LAST_CHECK_KEY, Date.now().toString());
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const format = (ms: number) => {
    const totalSec = Math.floor(ms / 1000);
    const hours = Math.floor(totalSec / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  const reset = () => {
    localStorage.removeItem(START_KEY);
    localStorage.removeItem(LAST_CHECK_KEY);
    location.reload();
  };
  return (
    <div>
      {timeLeft > 0 ? (
        <>
          <p className="text-center font-bold text-white">
            expire in: {format(timeLeft)}
          </p>
        </>
      ) : (
        <div className="text-center text-gray-300">----</div>
      )}
    </div>
  );
}
