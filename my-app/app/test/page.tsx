"use client";

import { useState } from "react";

export default function IndexNowButton() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async () => {
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/indexnow", {
        method: "POST",
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({ success: false, error: "Request failed" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-md border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800">
        IndexNow Submission
      </h2>

      <p className="text-sm text-gray-500 mt-1">
        Submit all CircuitSkill URLs to Bing & search engines instantly.
      </p>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className={`mt-5 w-full flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-white font-medium transition
        ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading ? (
          <>
            <svg
              className="w-5 h-5 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              />
            </svg>
            Sending...
          </>
        ) : (
          "Submit URLs"
        )}
      </button>

      {result && (
        <div
          className={`mt-4 p-3 rounded-lg text-sm font-mono whitespace-pre-wrap ${
            result.success
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {JSON.stringify(result, null, 2)}
        </div>
      )}
    </div>
  );
}
