import {
  doc,
  onSnapshot,
  runTransaction,
  Unsubscribe,
} from "firebase/firestore";
import { db } from "@/app/auth/firebase/config";

export const AI_REPLY_CREDIT_COST = 10;

export class AiCreditError extends Error {
  constructor(
    public readonly code: "not-pro" | "insufficient-credits",
  ) {
    super(code);
    this.name = "AiCreditError";
  }
}

function readCredits(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string" && value.trim() !== "") {
    const credits = Number(value);
    if (Number.isFinite(credits)) {
      return credits;
    }
  }

  return 0;
}

export function subscribeToAiCredits(
  email: string,
  onCredits: (credits: number) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  return onSnapshot(
    doc(db, "users", email),
    (snapshot) => {
      onCredits(readCredits(snapshot.data()?.credits));
    },
    onError,
  );
}

export function consumeAiCredits(email: string): Promise<number> {
  return runTransaction(db, async (transaction) => {
    const userRef = doc(db, "users", email);
    const snapshot = await transaction.get(userRef);
    const data = snapshot.data();

    if (
      !snapshot.exists() ||
      (data?.ispro !== true && data?.ispro !== "pro")
    ) {
      throw new AiCreditError("not-pro");
    }

    const credits = readCredits(data.credits);
    if (credits < AI_REPLY_CREDIT_COST) {
      throw new AiCreditError("insufficient-credits");
    }

    const remaining = credits - AI_REPLY_CREDIT_COST;
    transaction.update(userRef, { credits: remaining });
    return remaining;
  });
}

export function refundAiCredits(email: string): Promise<void> {
  return runTransaction(db, async (transaction) => {
    const userRef = doc(db, "users", email);
    const snapshot = await transaction.get(userRef);
    if (!snapshot.exists()) {
      throw new Error("Cannot refund AI credits: user document does not exist.");
    }

    transaction.update(userRef, {
      credits: readCredits(snapshot.data().credits) + AI_REPLY_CREDIT_COST,
    });
  });
}
