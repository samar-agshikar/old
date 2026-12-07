import React from "react";
import { ArrowLeft } from "lucide-react";

interface NotFoundPageProps {
  onReturnHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onReturnHome }) => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#050507] px-6 text-center">
      <p className="text-xs font-mono-tech uppercase tracking-[0.24em] text-[#38BDF8]">
        ERROR // 404 — ROUTE UNDEFINED
      </p>
      <h1 className="mt-4 text-7xl font-black tracking-[-0.05em] text-[#F5F5F7] sm:text-9xl">
        OFF TRACK.
      </h1>
      <p className="mt-4 max-w-md text-base text-[#A1A1AA]">
        The requested coordinate does not exist in this archive. Return to the main
        experience.
      </p>
      <button
        type="button"
        onClick={onReturnHome}
        className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#F5F5F7] px-6 py-3.5 text-sm font-semibold text-[#050507] transition hover:bg-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Samar Agshikar</span>
      </button>
    </main>
  );
};
