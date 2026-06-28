"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, CheckCircle2, RotateCcw } from "lucide-react";
import clsx from "clsx";

import { siteConfig } from "@/config/site";

const easePremium = [0.16, 1, 0.3, 1];

const quoteSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(60, "That name looks too long"),
  phone: z
    .string()
    .trim()
    .min(10, "Enter a valid phone number")
    .regex(/^(\+91[-\s]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address")]).optional(),
  serviceType: z.string().min(1, "Select a service"),
  fromCity: z.string().trim().min(2, "Enter the pickup city"),
  toCity: z.string().trim().min(2, "Enter the destination city"),
  moveDate: z.string().optional(),
  message: z.string().max(500, "Keep it under 500 characters").optional(),
});

const inputClasses =
  "w-full rounded-lg border border-ink/15 bg-paper px-3.5 py-2.5 text-[13.5px] text-ink placeholder:text-ink/35 " +
  "transition-colors duration-200 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/25 " +
  "dark:border-paper/15 dark:bg-ink dark:text-paper dark:placeholder:text-paper/30";

const labelClasses = "block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55 dark:text-paper/55";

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

export default function QuickQuoteForm({ className }) {
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [referenceId, setReferenceId] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      serviceType: "",
      fromCity: "",
      toCity: "",
      moveDate: "",
      message: "",
    },
  });

  const onSubmit = async () => {
    setStatus("submitting");

    // This demo simulates a network round-trip on the client. Swap this
    // block for a real `fetch("/api/quote", { method: "POST", ... })`
    // once a backend endpoint exists — the form and validation above
    // don't need to change.
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const ref = `HLM-REQ-${Math.floor(10000 + Math.random() * 89999)}`;
    setReferenceId(ref);
    setStatus("success");
    reset();
  };

  const resetForm = () => {
    setStatus("idle");
    setReferenceId("");
  };

  if (status === "success") {
    return (
      <div className={clsx("flex flex-col items-center py-6 text-center", className)}>
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: easePremium }}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-route-soft text-route dark:bg-route/15"
        >
          <CheckCircle2 className="h-7 w-7" />
        </motion.span>
        <h3 className="mt-4 font-display text-lg font-semibold text-ink dark:text-paper">Quote request received</h3>
        <p className="mt-2 max-w-xs text-[13.5px] leading-relaxed text-ink/65 dark:text-paper/65">
          A move coordinator will call you within 2 hours with a written estimate. Save your reference ID below.
        </p>
        <span className="mt-4 rounded-lg border border-dashed border-ink/20 bg-ink/[0.03] px-4 py-2 font-mono text-[12px] text-ink dark:border-paper/20 dark:bg-paper/[0.05] dark:text-paper">
          {referenceId}
        </span>
        <button
          type="button"
          onClick={resetForm}
          className="mt-6 inline-flex items-center gap-1.5 font-body text-[13px] font-semibold text-ink/70 hover:text-ink dark:text-paper/70 dark:hover:text-paper"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={clsx("space-y-4", className)}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClasses}>
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Ananya Sharma"
            className={clsx(inputClasses, "mt-1.5")}
            {...register("fullName")}
          />
          <FieldError message={errors.fullName?.message} />
        </div>

        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="98100 23456"
            className={clsx(inputClasses, "mt-1.5")}
            {...register("phone")}
          />
          <FieldError message={errors.phone?.message} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email (optional)
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@email.com"
            className={clsx(inputClasses, "mt-1.5")}
            {...register("email")}
          />
          <FieldError message={errors.email?.message} />
        </div>

        <div>
          <label htmlFor="serviceType" className={labelClasses}>
            Service Needed *
          </label>
          <select id="serviceType" className={clsx(inputClasses, "mt-1.5")} defaultValue="" {...register("serviceType")}>
            <option value="" disabled>
              Select a service
            </option>
            {siteConfig.services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          <FieldError message={errors.serviceType?.message} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fromCity" className={labelClasses}>
            Moving From *
          </label>
          <input
            id="fromCity"
            type="text"
            placeholder="Gurugram"
            className={clsx(inputClasses, "mt-1.5")}
            {...register("fromCity")}
          />
          <FieldError message={errors.fromCity?.message} />
        </div>

        <div>
          <label htmlFor="toCity" className={labelClasses}>
            Moving To *
          </label>
          <input
            id="toCity"
            type="text"
            placeholder="Bengaluru"
            className={clsx(inputClasses, "mt-1.5")}
            {...register("toCity")}
          />
          <FieldError message={errors.toCity?.message} />
        </div>
      </div>

      <div>
        <label htmlFor="moveDate" className={labelClasses}>
          Preferred Move Date (optional)
        </label>
        <input id="moveDate" type="date" className={clsx(inputClasses, "mt-1.5")} {...register("moveDate")} />
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          Anything else? (optional)
        </label>
        <textarea
          id="message"
          rows={3}
          placeholder="e.g. 3BHK, second-floor, no lift"
          className={clsx(inputClasses, "mt-1.5 resize-none")}
          {...register("message")}
        />
        <FieldError message={errors.message?.message} />
      </div>

      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={isSubmitting ? {} : { y: -2 }}
        whileTap={isSubmitting ? {} : { scale: 0.98 }}
        transition={{ duration: 0.2, ease: easePremium }}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-3.5 font-body text-sm
          font-semibold text-ink shadow-amber-glow transition-colors duration-300 hover:bg-amber-400
          disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending request…
          </>
        ) : (
          <>
            Get My Free Quote
            <Send className="h-4 w-4" />
          </>
        )}
      </motion.button>

      <p className="text-center font-mono text-[10.5px] text-ink/45 dark:text-paper/45">
        No spam. A coordinator calls within 2 hours during business hours.
      </p>
    </form>
  );
}
