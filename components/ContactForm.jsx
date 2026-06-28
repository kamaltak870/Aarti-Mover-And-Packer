"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Loader2,
  CheckCircle2,
  RotateCcw,
  MessageCircle,
  Phone,
} from "lucide-react";
import clsx from "clsx";

import { siteConfig } from "@/config/site";

const easePremium = [0.16, 1, 0.3, 1];

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(60, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(
      /^(\+91[-\s]?)?[6-9]\d{9}$/,
      "Enter a valid 10-digit Indian mobile number",
    ),
  email: z
    .union([z.literal(""), z.string().trim().email("Enter a valid email")])
    .optional(),
  subject: z.string().min(1, "Select a subject"),
  message: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters")
    .max(1000, "Keep it under 1000 characters"),
});

const labelCls =
  "block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55 dark:text-paper/55";

const inputCls =
  "mt-1.5 w-full rounded-lg border border-ink/15 bg-paper px-3.5 py-2.5 text-[13.5px] text-ink " +
  "placeholder:text-ink/30 transition-colors duration-200 " +
  "focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/25 " +
  "dark:border-paper/15 dark:bg-ink dark:text-paper dark:placeholder:text-paper/25";

function FieldError({ message }) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.18 }}
          className="mt-1 text-[11.5px] text-red-500">
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}

function buildWhatsAppUrl(data) {
  const lines = [
    `Hi Aarti Movers and Packers! I have a message for you.`,
    ``,
    `*Name:* ${data.fullName}`,
    `*Phone:* ${data.phone}`,
    data.email ? `*Email:* ${data.email}` : null,
    `*Subject:* ${data.subject}`,
    `*Message:* ${data.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${siteConfig.company.whatsapp}?text=${encodeURIComponent(lines)}`;
}

function SuccessCard({ whatsAppUrl, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easePremium }}
      className="flex flex-col items-center py-10 text-center">
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: easePremium }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-route-soft text-route dark:bg-route/15">
        <CheckCircle2 className="h-8 w-8" />
      </motion.span>

      <h3 className="mt-5 font-display text-xl font-semibold text-ink dark:text-paper">
        Message sent — thank you
      </h3>
      <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-ink/65 dark:text-paper/65">
        Our team will respond within one business day. For urgent queries, reach
        us directly via phone or WhatsApp.
      </p>

      <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-body text-sm font-semibold
            text-white shadow-premium-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1fba5a]">
          <MessageCircle className="h-4 w-4" />
          Continue on WhatsApp
        </a>

        <a
          href={`tel:${siteConfig.company.phone.replace(/\s+/g, "")}`}
          className="inline-flex items-center gap-2 rounded-xl border border-ink/15 px-5 py-3 font-body text-sm
            font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink/[0.03]
            dark:border-paper/20 dark:text-paper dark:hover:bg-paper/[0.05]">
          <Phone className="h-4 w-4" />
          {siteConfig.company.phoneDisplay}
        </a>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-1.5 font-body text-[13px] font-medium text-ink/50
          hover:text-ink dark:text-paper/50 dark:hover:text-paper">
        <RotateCcw className="h-3.5 w-3.5" />
        Send another message
      </button>
    </motion.div>
  );
}

export default function ContactForm({ className }) {
  const [status, setStatus] = useState("idle");
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  // const onSubmit = async (data) => {
  //   setStatus("submitting");
  //   // Swap the timeout below for your real API call:
  //   // await fetch("/api/contact", { method: "POST", body: JSON.stringify(data) })
  //   await new Promise((r) => setTimeout(r, 1100));
  //   setWhatsAppUrl(buildWhatsAppUrl(data));
  //   setStatus("success");
  //   reset();
  // };
  const onSubmit = (data) => {
    const whatsappUrl = buildWhatsAppUrl(data);

    window.location.href = whatsappUrl;
  };
  if (status === "success") {
    return (
      <SuccessCard
        whatsAppUrl={whatsAppUrl}
        onReset={() => {
          setStatus("idle");
          setWhatsAppUrl("");
        }}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={clsx("space-y-5", className)}>
      {/* Row 1 — Name + Phone */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-fullName" className={labelCls}>
            Full Name *
          </label>
          <input
            id="cf-fullName"
            type="text"
            autoComplete="name"
            placeholder="Rohan Mehta"
            className={inputCls}
            {...register("fullName")}
          />
          <FieldError message={errors.fullName?.message} />
        </div>

        <div>
          <label htmlFor="cf-phone" className={labelCls}>
            Phone Number *
          </label>
          <input
            id="cf-phone"
            type="tel"
            autoComplete="tel"
            placeholder="98100 23456"
            className={inputCls}
            {...register("phone")}
          />
          <FieldError message={errors.phone?.message} />
        </div>
      </div>

      {/* Row 2 — Email */}
      <div>
        <label htmlFor="cf-email" className={labelCls}>
          Email Address (optional)
        </label>
        <input
          id="cf-email"
          type="email"
          autoComplete="email"
          placeholder="you@email.com"
          className={inputCls}
          {...register("email")}
        />
        <FieldError message={errors.email?.message} />
      </div>

      {/* Row 3 — Subject */}
      <div>
        <label htmlFor="cf-subject" className={labelCls}>
          Subject *
        </label>
        <select
          id="cf-subject"
          defaultValue=""
          className={inputCls}
          {...register("subject")}>
          <option value="" disabled>
            Select a subject
          </option>
          <option value="General Enquiry">General Enquiry</option>
          <option value="Service Information">Service Information</option>
          <option value="Pricing & Quote">Pricing & Quote</option>
          <option value="Existing Booking">Existing Booking</option>
          <option value="Complaint or Feedback">Complaint or Feedback</option>
          <option value="Partnership or B2B">Partnership / B2B Enquiry</option>
          <option value="Career Opportunity">Career Opportunity</option>
          <option value="Media or Press">Media / Press</option>
        </select>
        <FieldError message={errors.subject?.message} />
      </div>

      {/* Row 4 — Message */}
      <div>
        <label htmlFor="cf-message" className={labelCls}>
          Message *
        </label>
        <textarea
          id="cf-message"
          rows={5}
          placeholder="Tell us what you need or what's on your mind…"
          className={clsx(inputCls, "resize-none")}
          {...register("message")}
        />
        <FieldError message={errors.message?.message} />
      </div>

      {/* Submit */}
      <motion.button
        type="submit"
        disabled={status === "submitting"}
        whileHover={status === "submitting" ? {} : { y: -2 }}
        whileTap={status === "submitting" ? {} : { scale: 0.98 }}
        transition={{ duration: 0.2, ease: easePremium }}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-4 font-body text-sm
          font-semibold text-paper shadow-premium-sm transition-colors duration-300 hover:bg-ink/90
          disabled:cursor-not-allowed disabled:opacity-70
          dark:bg-amber-500 dark:text-ink dark:hover:bg-amber-400">
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send Message
            <Send className="h-4 w-4" />
          </>
        )}
      </motion.button>

      {/* WhatsApp shortcut */}
      <div className="waybill-divider pt-4">
        <p className="text-center font-mono text-[10.5px] text-ink/45 dark:text-paper/45">
          Need a faster reply?
        </p>
        <a
          href={`https://wa.me/${siteConfig.company.whatsapp}?text=${encodeURIComponent(
            "Hi Hauloom! I have a question.",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#25D366]/30
            bg-[#25D366]/8 py-3 font-body text-[13px] font-semibold text-[#1a9e4e] transition-colors
            duration-300 hover:bg-[#25D366]/15 dark:text-[#25D366]">
          <MessageCircle className="h-4 w-4" />
          Message us on WhatsApp
        </a>
        <p className="mt-3 text-center font-mono text-[10px] text-ink/35 dark:text-paper/35">
          Typically replies within 30 minutes during business hours
        </p>
      </div>
    </form>
  );
}
