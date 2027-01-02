"use client";

import React, { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export default function PuneEmiCalculator() {
  const [propertyPriceLakhs, setPropertyPriceLakhs] = useState(89);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);
  const [buyerGender, setBuyerGender] = useState<"male" | "female">("female");

  const stats = useMemo(() => {
    const agreementValue = propertyPriceLakhs * 100_000;
    const downPayment = (agreementValue * downPaymentPct) / 100;
    const loanAmount = Math.max(0, agreementValue - downPayment);
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;

    const emi =
      monthlyRate === 0
        ? loanAmount / months
        : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayable = emi * months;
    const totalInterest = Math.max(0, totalPayable - loanAmount);
    const stampDutyRate = buyerGender === "female" ? 0.06 : 0.07;
    const stampDuty = agreementValue * stampDutyRate;
    const registrationFee = Math.min(30_000, agreementValue * 0.01);

    return {
      agreementValue,
      downPayment,
      loanAmount,
      emi,
      totalInterest,
      stampDutyRatePct: buyerGender === "female" ? 6 : 7,
      stampDuty,
      registrationFee,
      totalUpfront: downPayment + stampDuty + registrationFee,
    };
  }, [propertyPriceLakhs, downPaymentPct, interestRate, tenureYears, buyerGender]);

  return (
    <section
      aria-label="Pune Home Loan EMI and Stamp Duty Calculator"
      className="bg-white rounded-3xl p-6 sm:p-8 border border-black/8 shadow-xs space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/8 pb-4">
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8232C] font-semibold flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5" />
            <span>Pune Buyer Financial Planner</span>
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#18181B]">
            Home Loan EMI &amp; Pune Stamp Duty Calculator
          </h2>
        </div>
        <div className="inline-flex rounded-xl bg-[#F4F1EA] p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setBuyerGender("female")}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              buyerGender === "female"
                ? "bg-[#C8232C] text-white"
                : "text-[#18181B]/70 hover:text-[#18181B]"
            }`}
          >
            Female Buyer (6% Stamp Duty)
          </button>
          <button
            type="button"
            onClick={() => setBuyerGender("male")}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              buyerGender === "male"
                ? "bg-[#C8232C] text-white"
                : "text-[#18181B]/70 hover:text-[#18181B]"
            }`}
          >
            Male / Joint (7% Stamp Duty)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <label className="block space-y-2 text-xs">
            <span className="flex justify-between font-semibold text-[#18181B]">
              <span>Property Value</span>
              <span className="text-[#C8232C]">₹{propertyPriceLakhs} Lakhs</span>
            </span>
            <input
              type="range"
              min={30}
              max={400}
              step={1}
              value={propertyPriceLakhs}
              onChange={(e) => setPropertyPriceLakhs(Number(e.target.value))}
              className="w-full accent-[#C8232C]"
            />
          </label>

          <label className="block space-y-2 text-xs">
            <span className="flex justify-between font-semibold text-[#18181B]">
              <span>Down Payment</span>
              <span className="text-[#C8232C]">{downPaymentPct}%</span>
            </span>
            <input
              type="range"
              min={10}
              max={50}
              step={5}
              value={downPaymentPct}
              onChange={(e) => setDownPaymentPct(Number(e.target.value))}
              className="w-full accent-[#C8232C]"
            />
          </label>

          <label className="block space-y-2 text-xs">
            <span className="flex justify-between font-semibold text-[#18181B]">
              <span>Interest Rate (p.a.)</span>
              <span className="text-[#C8232C]">{interestRate.toFixed(2)}%</span>
            </span>
            <input
              type="range"
              min={7.5}
              max={11}
              step={0.1}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-[#C8232C]"
            />
          </label>

          <label className="block space-y-2 text-xs">
            <span className="flex justify-between font-semibold text-[#18181B]">
              <span>Loan Tenure</span>
              <span className="text-[#C8232C]">{tenureYears} Years</span>
            </span>
            <input
              type="range"
              min={5}
              max={30}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-[#C8232C]"
            />
          </label>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-[#F4F1EA] p-5 space-y-3 border border-black/8">
          <div className="flex items-baseline justify-between border-b border-black/10 pb-3">
            <span className="text-xs uppercase tracking-wider text-[#18181B]/65 font-semibold">
              Estimated Monthly EMI
            </span>
            <span className="font-serif text-3xl text-[#C8232C] font-semibold">
              {formatInr(stats.emi)}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <p className="text-[#18181B]/60">Loan Principal</p>
              <p className="font-semibold text-[#18181B]">{formatInr(stats.loanAmount)}</p>
            </div>
            <div>
              <p className="text-[#18181B]/60">Total Interest</p>
              <p className="font-semibold text-[#18181B]">{formatInr(stats.totalInterest)}</p>
            </div>
            <div>
              <p className="text-[#18181B]/60">Pune Stamp Duty ({stats.stampDutyRatePct}%)</p>
              <p className="font-semibold text-[#18181B]">{formatInr(stats.stampDuty)}</p>
            </div>
            <div>
              <p className="text-[#18181B]/60">Registration Fee (Capped)</p>
              <p className="font-semibold text-[#18181B]">{formatInr(stats.registrationFee)}</p>
            </div>
          </div>
          <p className="text-[11px] text-[#18181B]/60 pt-2 border-t border-black/10">
            Indicative estimate including Maharashtra stamp duty ({stats.stampDutyRatePct}%) and registration. GST &amp; society charges vary by MahaRERA schedule.
          </p>
        </div>
      </div>
    </section>
  );
}
