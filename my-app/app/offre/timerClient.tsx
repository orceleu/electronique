"use client";

import { useEffect, useState } from "react";

const OFFER_DURATION = 1440 * 60 * 1000; // 5 minutes en ms
const STORAGE_KEY = "offerStartTime";

export default function TimerClient() {
  const [timeLeft, setTimeLeft] = useState<number>(OFFER_DURATION);

  useEffect(() => {
    const now = Date.now();
    const stored = localStorage.getItem(STORAGE_KEY);
    let startTime: number;

    if (stored) {
      startTime = parseInt(stored);
    } else {
      startTime = now;
      localStorage.setItem(STORAGE_KEY, startTime.toString());
    }

    const expiresAt = startTime + OFFER_DURATION;

    // Initialise le timer
    const update = () => {
      const remaining = expiresAt - Date.now();
      setTimeLeft(remaining > 0 ? remaining : 0);
    };

    update(); // Appelle une fois immédiatement

    const interval = setInterval(() => {
      update();

      // Sauvegarde dans localStorage toutes les 10 secondes
      if (
        expiresAt - Date.now() > 0 &&
        (Date.now() - startTime) % 10000 < 1000
      ) {
        localStorage.setItem(STORAGE_KEY, startTime.toString());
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
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  };

  return (
    <div>
      {timeLeft > 0 ? (
        <>
          <p className="text-center text-gray-300">
            expire in: {format(timeLeft)}
          </p>
        </>
      ) : (
        <div className="text-center text-gray-300">----</div>
      )}
    </div>
  );
}
