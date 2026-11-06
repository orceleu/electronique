"use client";

import { useRouter } from "next/navigation";
import { XCircleIcon } from "lucide-react";
import logo from "@/public/logo/circuit_skills_logo.jpg";
import Image from "next/image";
export default function CancelPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 text-center">
      {/* Logo */}
      <div className="mb-8">
        <Image src={logo} alt="Logo" className="size-12 rounded-full" />
      </div>

      {/* Cancel Icon */}
      <div className="bg-red-100 p-4 rounded-full mb-4">
        <XCircleIcon className="text-red-500 h-12 w-12" />
      </div>

      {/* Message */}
      <h1 className="text-2xl font-semibold text-red-600 mb-2">
        Payment Canceled
      </h1>
      <p className="text-gray-600 mb-6">
        The payment process has been interrupted. You can try again or return to
        the home page.
      </p>

      {/* Actions */}
      <div className="flex gap-4">
        <button
          onClick={() => router.push("/overview")}
          className="px-4 py-2 rounded-lg bg-gray-100 text-gray-800 hover:bg-gray-200 transition"
        >
          Return to home
        </button>
        <button
          onClick={() => router.push("/auth/user")}
          className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
