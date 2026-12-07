"use client";

import { useState } from "react";

// Donation form on Zeffy (the platform SIYS already uses). CONFIRM WITH SIYS before launch.
export const ZEFFY_URL = "https://www.zeffy.com/en-CA/donation-form/donate-to-change-lives-17642";

const AMOUNTS = [10, 25, 50, 100, 250, 500];

// What a gift helps cover. Kept general on purpose: SIYS hasn't published per-dollar costs.
function impactLine(amount) {
  if (amount < 100) return "goes toward materials, supplies and food for youth in our programs.";
  return "helps run the 5-week program, from facilitation to the graduation ceremony.";
}

export function GiveWidget() {
  const [amount, setAmount] = useState(50);

  return (
    <div className="rounded-[28px] bg-white p-6 text-ink shadow-[0_30px_60px_-30px_rgba(35,18,18,0.5)] md:p-8">
      <p className="text-xs font-bold uppercase tracking-wider text-purple-deep">Choose your gift</p>

      {/* Amounts */}
      <div role="radiogroup" aria-label="Amount" className="mt-4 grid grid-cols-3 gap-2">
        {AMOUNTS.map((a) => (
          <button
            key={a}
            type="button"
            role="radio"
            aria-checked={amount === a}
            onClick={() => setAmount(a)}
            className={`rounded-2xl border-2 py-3 text-lg font-black transition-colors ${
              amount === a ? "border-purple bg-purple text-white" : "border-ink/10 hover:border-purple"
            }`}
          >
            ${a}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-5 rounded-2xl bg-lilac p-4 text-sm leading-relaxed">
        <strong className="text-lg font-black">${amount}</strong> {impactLine(amount)}
      </p>

      <a
        href={ZEFFY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex items-center justify-center gap-2 rounded-full bg-spark py-4 font-bold text-ink transition-colors hover:bg-purple hover:text-white"
      >
        Give ${amount} →
      </a>
      <p className="mt-3 text-center text-xs text-ink-soft">
        Opens our secure donation form on Zeffy. You can change the amount there.
      </p>
    </div>
  );
}
