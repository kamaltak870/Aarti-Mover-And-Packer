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

// ── Zod schema ──────────────────────────────────────────────────────────────
const quoteSchema = z.object({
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
      "Enter a valid 10-digit Indian mobile number"
    ),
  email: z
    .union([z.literal(""), z.string().trim().email("Enter a valid email")])
    .optional(),
  pickupLocation: z
    .string()
    .trim()
    .min(3, "Enter the pickup city or full address")
    .max(200, "Address is too long"),
  destination: z
    .string()
    .trim()
    .min(3, "Enter the destination city or full address")
    .max(200, "Address is too long"),
  moveDate: z.string().optional(),
  propertyType: z.string().min(1, "Select your property type"),
  numberOfRooms: z.string().min(1, "Select the size"),
  notes: z
    .string()
    .max(500, "Keep it under 500 characters")
    .optional(),
});

// ── Shared UI primitives ─────────────────────────────────────────────────────
const labelCls =
  "block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55 dark:text-paper/55";

const inputCls =
  "mt-1.5 w-full rounded-lg border border-ink/15 bg-paper px-3.5 py-2.5 text-[13.5px] text-ink " +
  "placeholder:text-ink/30 transition-colors duration-200 " +
  "focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/25 " +
  "dark:border-paper/15 dark:bg-ink dark:text-paper dark:placeholder:text-paper/25";

const selectCls = inputCls;

function FieldError({ message }) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.18 }}
          className="mt-1 text-[11.5px] text-red-500"
        >
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}

// ── WhatsApp message builder ──────────────────────────────────────────────────
function buildWhatsAppUrl(data, refId) {
  const lines = [
    `Hi Hauloom! I'd like a quote. Reference: *${refId}*`,
    ``,
    `*Name:* ${data.fullName}`,
    `*Phone:* ${data.phone}`,
    data.email ? `*Email:* ${data.email}` : null,
    `*Service:* ${data.propertyType} — ${data.numberOfRooms}`,
    `*From:* ${data.pickupLocation}`,
    `*To:* ${data.destination}`,
    data.moveDate ? `*Move Date:* ${data.moveDate}` : null,
    data.notes ? `*Notes:* ${data.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${siteConfig.company.whatsapp}?text=${encodeURIComponent(lines)}`;
}

// ── Success state ─────────────────────────────────────────────────────────────
function SuccessCard({ refId, whatsAppUrl, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easePremium }}
      className="flex flex-col items-center py-10 text-center"
    >
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: easePremium }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-route-soft text-route dark:bg-route/15"
      >
        <CheckCircle2 className="h-8 w-8" />
      </motion.span>

      <h3 className="mt-5 font-display text-xl font-semibold text-ink dark:text-paper">
        Quote request received
      </h3>
      <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-ink/65 dark:text-paper/65">
        A move coordinator will call you within 2 hours during business hours
        with a binding written estimate. Save your reference below.
      </p>

      <div className="mt-5 flex items-center gap-3 rounded-xl border border-dashed border-ink/20 bg-ink/[0.02] px-5 py-3 dark:border-paper/20 dark:bg-paper/[0.04]">
        <span className="font-mono text-[11px] uppercase tracking-wide text-ink/45 dark:text-paper/45">
          Ref
        </span>
        <span className="font-mono text-sm font-semibold text-ink dark:text-paper">
          {refId}
        </span>
      </div>

      <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-body text-sm font-semibold
            text-white shadow-premium-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1fba5a]"
        >
          <MessageCircle className="h-4 w-4" />
          Follow up on WhatsApp
        </a>

        <a
          href={`tel:${siteConfig.company.phone.replace(/\s+/g, "")}`}
          className="inline-flex items-center gap-2 rounded-xl border border-ink/15 px-5 py-3 font-body text-sm
            font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink/[0.03]
            dark:border-paper/20 dark:text-paper dark:hover:bg-paper/[0.05]"
        >
          <Phone className="h-4 w-4" />
          {siteConfig.company.phoneDisplay}
        </a>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-1.5 font-body text-[13px] font-medium text-ink/50
          hover:text-ink dark:text-paper/50 dark:hover:text-paper"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Submit another request
      </button>
    </motion.div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function QuoteForm({ className }) {
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [refId, setRefId] = useState("");
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      pickupLocation: "",
      destination: "",
      moveDate: "",
      propertyType: "",
      numberOfRooms: "",
      notes: "",
    },
  });

  const onSubmit = async (data) => {
    setStatus("submitting");
    // Simulate a network round-trip.
    // Replace with: await fetch("/api/quote", { method: "POST", body: JSON.stringify(data) })
    await new Promise((r) => setTimeout(r, 1200));

    const id = `HLM-${Math.floor(10000 + Math.random() * 89999)}`;
    setRefId(id);
    setWhatsAppUrl(buildWhatsAppUrl(data, id));
    setStatus("success");
    reset();
  };

  if (status === "success") {
    return (
      <SuccessCard
        refId={refId}
        whatsAppUrl={whatsAppUrl}
        onReset={() => {
          setStatus("idle");
          setRefId("");
          setWhatsAppUrl("");
        }}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={clsx("space-y-5", className)}
    >
      {/* Row 1 — Name + Phone */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-fullName" className={labelCls}>
            Full Name *
          </label>
          <input
            id="qf-fullName"
            type="text"
            autoComplete="name"
            placeholder="Ananya Sharma"
            className={inputCls}
            {...register("fullName")}
          />
          <FieldError message={errors.fullName?.message} />
        </div>

        <div>
          <label htmlFor="qf-phone" className={labelCls}>
            Phone Number *
          </label>
          <input
            id="qf-phone"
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
        <label htmlFor="qf-email" className={labelCls}>
          Email Address (optional)
        </label>
        <input
          id="qf-email"
          type="email"
          autoComplete="email"
          placeholder="you@email.com"
          className={inputCls}
          {...register("email")}
        />
        <FieldError message={errors.email?.message} />
      </div>

      {/* Row 3 — Pickup + Destination */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-pickup" className={labelCls}>
            Pickup Location *
          </label>
          <input
            id="qf-pickup"
            type="text"
            placeholder="City or full address"
            className={inputCls}
            {...register("pickupLocation")}
          />
          <FieldError message={errors.pickupLocation?.message} />
        </div>

        <div>
          <label htmlFor="qf-destination" className={labelCls}>
            Destination *
          </label>
          <input
            id="qf-destination"
            type="text"
            placeholder="City or full address"
            className={inputCls}
            {...register("destination")}
          />
          <FieldError message={errors.destination?.message} />
        </div>
      </div>

      {/* Row 4 — Move Date */}
      <div>
        <label htmlFor="qf-moveDate" className={labelCls}>
          Preferred Move Date (optional)
        </label>
        <input
          id="qf-moveDate"
          type="date"
          className={inputCls}
          {...register("moveDate")}
        />
      </div>

      {/* Row 5 — Property Type + Number of Rooms */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-propertyType" className={labelCls}>
            Property Type *
          </label>
          <select
            id="qf-propertyType"
            defaultValue=""
            className={selectCls}
            {...register("propertyType")}
          >
            <option value="" disabled>
              Select property type
            </option>
            <option value="Apartment">Apartment / Flat</option>
            <option value="Independent House / Villa">
              Independent House / Villa
            </option>
            <option value="Studio">Studio / Bachelor Pad</option>
            <option value="PG / Hostel">PG / Hostel Room</option>
            <option value="Office Space">Office Space</option>
            <option value="Warehouse / Factory">Warehouse / Factory</option>
            <option value="Shop / Commercial">Shop / Commercial Space</option>
          </select>
          <FieldError message={errors.propertyType?.message} />
        </div>

        <div>
          <label htmlFor="qf-numberOfRooms" className={labelCls}>
            Size / No. of Rooms *
          </label>
          <select
            id="qf-numberOfRooms"
            defaultValue=""
            className={selectCls}
            {...register("numberOfRooms")}
          >
            <option value="" disabled>
              Select size
            </option>
            <option value="Studio / 1 Room">Studio / 1 Room</option>
            <option value="1 BHK">1 BHK</option>
            <option value="2 BHK">2 BHK</option>
            <option value="3 BHK">3 BHK</option>
            <option value="4 BHK">4 BHK</option>
            <option value="5 BHK+">5 BHK +</option>
            <option value="Small Office (up to 20 seats)">
              Small Office (up to 20 seats)
            </option>
            <option value="Medium Office (21–60 seats)">
              Medium Office (21–60 seats)
            </option>
            <option value="Large Office (60+ seats)">
              Large Office (60+ seats)
            </option>
            <option value="Commercial / Warehouse">
              Commercial / Warehouse
            </option>
          </select>
          <FieldError message={errors.numberOfRooms?.message} />
        </div>
      </div>

      {/* Row 6 — Notes */}
      <div>
        <label htmlFor="qf-notes" className={labelCls}>
          Additional Notes (optional)
        </label>
        <textarea
          id="qf-notes"
          rows={3}
          placeholder="e.g. fragile items, lift access, vehicle transport needed, specific delivery window…"
          className={clsx(inputCls, "resize-none")}
          {...register("notes")}
        />
        <FieldError message={errors.notes?.message} />
      </div>

      {/* Submit */}
      <motion.button
        type="submit"
        disabled={status === "submitting"}
        whileHover={status === "submitting" ? {} : { y: -2 }}
        whileTap={status === "submitting" ? {} : { scale: 0.98 }}
        transition={{ duration: 0.2, ease: easePremium }}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-4 font-body
          text-sm font-semibold text-ink shadow-amber-glow transition-colors duration-300 hover:bg-amber-400
          disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending your request…
          </>
        ) : (
          <>
            Get My Free Quote
            <Send className="h-4 w-4" />
          </>
        )}
      </motion.button>

      {/* WhatsApp shortcut */}
      <div className="waybill-divider pt-4">
        <p className="text-center font-mono text-[10.5px] text-ink/45 dark:text-paper/45">
          Prefer instant messaging?
        </p>
        <a
          href={`https://wa.me/${siteConfig.company.whatsapp}?text=${encodeURIComponent(
            "Hi Hauloom! I'd like to get a moving quote."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#25D366]/30
            bg-[#25D366]/8 py-3 font-body text-[13px] font-semibold text-[#1a9e4e] transition-colors
            duration-300 hover:bg-[#25D366]/15 dark:text-[#25D366]"
        >
          <MessageCircle className="h-4 w-4" />
          Chat on WhatsApp instead
        </a>
        <p className="mt-3 text-center font-mono text-[10px] text-ink/35 dark:text-paper/35">
          No spam · Coordinator calls within 2 hrs · Written quote guaranteed
        </p>
      </div>
    </form>
  );
}
