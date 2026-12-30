"use client";

import { useEffect } from "react";
import { sendEmail } from "@/app/auth/function/sendEmail";

export default function DownloadPage() {
  useEffect(() => {
    const link = document.createElement("a");
    link.href =
      "/pdf/Electronics Projects for Dummies by Earl Boysen and Nancy Muir.pdf";
    link.download =
      "Electronics Projects for Dummies by Earl Boysen and Nancy Muir.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    sendEmail(
      "orceleu@gmail.com",
      "you have a download by email",
      "donwload event",
    );
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <h1 className="text-3xl font-bold mb-4">🎉 Thank you!</h1>

      <p className="text-lg text-gray-600 mb-6">
        Your ebook is downloading automatically. If it doesn’t start, refresh
        the page.
      </p>

      <a
        href="/schematics"
        className="bg-emerald-600 text-white px-6 py-3 rounded-xl text-lg font-semibold hover:bg-emerald-700 transition"
      >
        Want to go further? 🚀
      </a>
      <p className="text-sm text-gray-500 mt-3">
        Learn 10x faster with: 200+ schematics ,Professional-grade tools , AI
        tutor, ebooks, and video courses.
      </p>
    </div>
  );
}
