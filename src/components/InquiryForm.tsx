"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function InquiryForm({ dark = false }: { dark?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "Ejectors",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className={`rounded-2xl p-8 border text-center space-y-3 ${
          dark
            ? "bg-white/5 border-white/15 text-white"
            : "bg-[#f7f9fc] border-[#e5eaf0] text-[#0a1628]"
        }`}
      >
        <CheckCircle2 className="w-12 h-12 text-[#ff5e14] mx-auto" />
        <h3 className="text-xl font-bold">Thank You for Your Inquiry</h3>
        <p className={`text-sm ${dark ? "text-slate-300" : "text-[#687187]"}`}>
          Our engineering team will review your process requirements and get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: "",
              company: "",
              email: "",
              phone: "",
              product: "Ejectors",
              message: "",
            });
          }}
          className="mt-2 inline-flex items-center px-4 py-2 rounded-lg text-xs font-semibold bg-[#ff5e14] text-white hover:bg-[#e04700] transition-colors"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  const inputCls = dark
    ? "w-full rounded-lg bg-white/10 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#ff5e14]"
    : "w-full rounded-lg bg-white border border-[#d7dfe8] px-4 py-2.5 text-sm text-[#0a1628] placeholder:text-slate-400 focus:outline-none focus:border-[#ff5e14]";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          required
          placeholder="Your Name *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={inputCls}
        />
        <input
          type="text"
          placeholder="Company Name"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          className={inputCls}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="email"
          required
          placeholder="Email Address *"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={inputCls}
        />
        <input
          type="tel"
          required
          placeholder="Phone Number *"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className={inputCls}
        />
      </div>
      <div>
        <select
          value={form.product}
          onChange={(e) => setForm({ ...form, product: e.target.value })}
          className={inputCls}
        >
          <option value="Ejectors" className="text-[#0a1628]">
            Ejectors &amp; Eductors
          </option>
          <option value="Jet Mixers" className="text-[#0a1628]">
            Jet Mixers / Tank Mixing Nozzles
          </option>
          <option value="Loop Reactors" className="text-[#0a1628]">
            Venturi Loop Reactors
          </option>
          <option value="Spray Nozzles" className="text-[#0a1628]">
            Spray Nozzles
          </option>
          <option value="Venturi-Meters" className="text-[#0a1628]">
            Venturi-Meters
          </option>
        </select>
      </div>
      <textarea
        rows={3}
        required
        placeholder="Tell us about your application, flow rates, or process query *"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className={inputCls}
      />
      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#ff5e14] hover:bg-[#e04700] text-white font-semibold px-7 py-3 rounded-lg shadow-md shadow-[#ff5e14]/25 transition-all cursor-pointer"
      >
        Submit Now
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
