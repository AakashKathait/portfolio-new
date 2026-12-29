"use client";
import React, { useState } from "react";
import ExternalArrow from "./ExternalArrow";
import Tile from "./Tile";

const fieldClass =
  "rounded-[14px] border border-transparent bg-inverse-field px-4 text-base font-normal text-inverse-ink outline-none transition-colors placeholder:text-inverse-ink-2/60 focus:border-accent";

export const ContactTile = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [validationError, setValidationError] = useState<string | null>(null);

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setValidationError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.email.trim() || !form.message.trim()) {
      setValidationError("Email and message are required.");
      return;
    }
    if (!validateEmail(form.email)) {
      setValidationError("Please enter a valid email address.");
      return;
    }
    setStatus("sending");
    setValidationError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Tile
      as="section"
      id="contact"
      lift={false}
      className="flex flex-[2_1_620px] flex-wrap gap-8 bg-inverse p-6 text-inverse-ink sm:p-10"
    >
      <h2 className="flex-[1_1_200px] font-display text-[clamp(36px,4.5vw,60px)] font-extrabold leading-none tracking-[-0.04em]">
        Contact
      </h2>
      <form onSubmit={handleSubmit} noValidate className="grid flex-[2_1_380px] grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-inverse-ink-2">
          Name
          <input type="text" name="name" value={form.name} onChange={handleChange} autoComplete="name" className={`${fieldClass} h-[52px]`} />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-inverse-ink-2">
          <span>Email <span className="text-red-300">*</span></span>
          <input type="email" name="email" value={form.email} onChange={handleChange} required autoComplete="email" className={`${fieldClass} h-[52px]`} />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-inverse-ink-2 sm:col-span-2">
          <span>Message <span className="text-red-300">*</span></span>
          <textarea name="message" value={form.message} onChange={handleChange} required rows={4} className={`${fieldClass} resize-none py-3.5`} />
        </label>
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <button
            type="submit"
            disabled={status === "sending"}
            className="min-h-[52px] rounded-[14px] bg-accent px-7 text-[15px] font-bold text-on-accent transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
          <p role="status" className="text-sm font-medium">
            {validationError && <span className="text-red-300">{validationError}</span>}
            {!validationError && status === "success" && <span className="text-green-300">Message sent! I’ll get back to you soon.</span>}
            {!validationError && status === "error" && <span className="text-red-300">Something went wrong. Please try again.</span>}
          </p>
        </div>
      </form>
    </Tile>
  );
};

const linkClass =
  "group/link flex min-h-14 items-center justify-between gap-3 text-lg font-semibold text-on-accent";

export const LinksTile = () => (
  <Tile as="section" aria-label="Links" delay={0.1} className="flex min-h-[260px] flex-[1_1_300px] flex-col justify-between gap-8 bg-accent p-7">
    <svg className="spin-slow size-16 text-on-accent/80" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path strokeLinecap="round" d="M32 4v56M4 32h56M12.2 12.2l39.6 39.6M51.8 12.2L12.2 51.8" />
    </svg>
    <div className="flex flex-col">
    <a href="mailto:aakashkathait01@gmail.com" className={`${linkClass} border-b border-on-accent/30`}>
      <span className="flex items-center gap-3">
        <svg className="size-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 8V8a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>
        Email
      </span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"><ExternalArrow /></span>
    </a>
    <a href="https://github.com/AakashKathait" target="_blank" rel="noopener noreferrer" className={linkClass}>
      <span className="flex items-center gap-3">
        <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.157-1.11-1.465-1.11-1.465-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.221-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.847-2.337 4.695-4.566 4.944.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.744 0 .267.18.579.688.481C19.138 20.203 22 16.447 22 12.021 22 6.484 17.523 2 12 2z" /></svg>
        GitHub
      </span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"><ExternalArrow /></span>
    </a>
    </div>
  </Tile>
);
