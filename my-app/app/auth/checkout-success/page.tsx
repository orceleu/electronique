"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircleIcon } from "lucide-react";
import logo from "@/public/logo/circuit_skills_logo.jpg";
import Image from "next/image";
import { sendEmail } from "../function/sendEmail";
import { emailPremiumConfirmation } from "@/app/constKey/constKey";
import { useAuth } from "../context/AuthContext";
import Purchase from "@/app/clientComponent/pixel/pixelPurchase";
import { trackMetaEvent } from "@/app/lib/meta-tracking";
export default function ThankYouPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [secondsLeft, setSecondsLeft] = useState(10);

  useEffect(() => {
    if (secondsLeft <= 0) {
      router.push("/overview");
      return;
    }
    const timer = setTimeout(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft, router]);
  useEffect(() => {
    /*if (user?.email) {
      sendEmail(
        user.email,
        emailPremiumConfirmation,
        "circuitskill premium access confirmation.",
      );
    }*/
    trackMetaEvent("Purchase", { value: 9.0, currency: "USD" });
  }, [user]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 text-center">
      {/* Logo */}
      <Purchase />
      <div className="mb-8">
        <Image src={logo} alt="Logo" className="size-12 rounded-full" />
      </div>

      {/* Success Icon */}
      <div className="bg-emerald-100 p-4 rounded-full mb-4">
        <CheckCircleIcon className="text-emerald-600 h-12 w-12" />
      </div>

      {/* Message */}
      <h1 className="text-2xl font-semibold text-emerald-600 mb-2">
        Thank you for your purchase!
      </h1>
      <p className="text-gray-600 mb-4">
        You will be redirected in{" "}
        <span className="font-bold">{secondsLeft}</span> seconds...
      </p>

      {/* Progress bar */}
      <div className="w-full max-w-xs h-2 bg-emerald-100 rounded-full overflow-hidden mt-2">
        <div
          className="bg-emerald-600 h-full transition-all duration-1000"
          style={{ width: `${(5 - secondsLeft) * 20}%` }}
        />
      </div>
    </div>
  );
}
