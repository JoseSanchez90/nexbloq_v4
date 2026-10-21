"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { Check, ChevronDown, CircleAlert, X } from "lucide-react";
import { Hourglass } from "ldrs/react";
import "ldrs/react/Hourglass.css";
import {
  AR,
  BO,
  BR,
  CA,
  CL,
  CO,
  EC,
  GY,
  MX,
  PE,
  PY,
  SR,
  US,
  UY,
  VE,
} from "country-flag-icons/react/3x2";
import {
  getCountryCallingCode,
  getExampleNumber,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js/max";
import mobileExamples from "libphonenumber-js/mobile/examples";
import { cn } from "@/lib/utils";
import type { Plan } from "../data/plans";

const countryNames = new Intl.DisplayNames(["es"], { type: "region" });
const countries = [
  { code: "PE", Flag: PE },
  { code: "AR", Flag: AR },
  { code: "BO", Flag: BO },
  { code: "BR", Flag: BR },
  { code: "CA", Flag: CA },
  { code: "CL", Flag: CL },
  { code: "CO", Flag: CO },
  { code: "EC", Flag: EC },
  { code: "GY", Flag: GY },
  { code: "MX", Flag: MX },
  { code: "PY", Flag: PY },
  { code: "SR", Flag: SR },
  { code: "US", Flag: US },
  { code: "UY", Flag: UY },
  { code: "VE", Flag: VE },
] as const;

type ContactModalTriggerProps = {
  plan?: Plan;
  className?: string;
};

export function ContactModalTrigger({
  plan,
  className,
}: ContactModalTriggerProps) {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [country, setCountry] = useState<CountryCode>("PE");
  const [countryOpen, setCountryOpen] = useState(false);
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const sendingRef = useRef(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const countryPickerRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const reduceMotion = useReducedMotion();
  const example = getExampleNumber(country, mobileExamples);
  const SelectedFlag =
    countries.find((item) => item.code === country)?.Flag ?? PE;
  const phone = whatsapp
    ? parsePhoneNumberFromString(whatsapp, country)
    : undefined;
  const validWhatsapp = Boolean(phone?.isValid() && phone.country === country);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const canSubmit = Boolean(
    name.trim() && validWhatsapp && validEmail && message.trim(),
  );

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    const focusFrame = requestAnimationFrame(() => nameRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (!sendingRef.current) setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])",
        ),
      );
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [open, lenis]);

  useEffect(() => {
    if (!feedback) return;
    const timeout = setTimeout(() => setFeedback(null), 6000);
    return () => clearTimeout(timeout);
  }, [feedback]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit || !phone || sendingRef.current) return;
    sendingRef.current = true;
    setSending(true);
    setFeedback(null);
    const minimumDelay = new Promise<void>((resolve) =>
      setTimeout(resolve, 2000),
    );

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          country,
          whatsapp,
          email: email.trim(),
          message: message.trim(),
          ...(plan ? { plan: plan.name } : {}),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
      };
      await minimumDelay;
      if (!response.ok || !result.ok) {
        throw new Error(result.message || "No fue posible enviar el mensaje.");
      }
      setOpen(false);
      setName("");
      setCountry("PE");
      setWhatsapp("");
      setEmail("");
      setMessage("");
      setFeedback({
        type: "success",
        message: plan
          ? "¡Solicitud enviada! Te responderé en un máximo de 48 horas."
          : "¡Mensaje enviado! Te responderé lo antes posible.",
      });
    } catch (error) {
      await minimumDelay;
      setFeedback({
        type: "error",
        message:
          error instanceof Error && error.message !== "Failed to fetch"
            ? error.message
            : "No fue posible enviar el mensaje. Inténtalo de nuevo.",
      });
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "inline-flex w-full cursor-pointer items-center justify-center rounded-xl px-4 py-2.5 text-base leading-tight font-semibold transition-colors duration-300",
          plan
            ? "bg-[#111] text-white hover:bg-gray-800"
            : "bg-white text-[#111] shadow-[0_0_25px_#ffffff35] hover:bg-neutral-200",
          className,
        )}
      >
        {plan ? "Solicitar propuesta" : "Cuéntame tu idea!"}
      </button>
      {mounted &&
        createPortal(
          <AnimatePresence onExitComplete={() => triggerRef.current?.focus()}>
            {open && (
              <motion.div
                className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto p-4 sm:p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.25 }}
              >
                <div
                  className="absolute inset-0 bg-black/55 backdrop-blur-sm"
                  onClick={() => {
                    if (!sendingRef.current) setOpen(false);
                  }}
                  aria-hidden="true"
                />
                <motion.div
                  ref={dialogRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="contact-modal-title"
                  aria-describedby="contact-modal-description"
                  data-lenis-prevent
                  className="relative z-10 my-auto max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-[20px] bg-white p-5 text-[#111] shadow-2xl sm:p-8"
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 24,
                    scale: reduceMotion ? 1 : 0.97,
                  }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 16,
                    scale: reduceMotion ? 1 : 0.98,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                    ease: "easeOut",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (!sendingRef.current) setOpen(false);
                    }}
                    disabled={sending}
                    aria-label="Cerrar formulario"
                    className="absolute right-4 top-4 grid size-9 cursor-pointer place-items-center rounded-full text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-black"
                  >
                    <X className="size-5" aria-hidden="true" />
                  </button>
                  <header className="mb-6 px-8 text-center">
                    <h2
                      id="contact-modal-title"
                      className="text-2xl leading-tight font-semibold tracking-[-.06em] sm:text-3xl"
                    >
                      {plan
                        ? "Solicita tu propuesta"
                        : "Hablemos de tu proyecto"}
                    </h2>
                    <p
                      id="contact-modal-description"
                      className="text-sm leading-relaxed text-neutral-600 sm:text-base"
                    >
                      {plan
                        ? "Cuéntame lo esencial de tu proyecto y prepararé una propuesta a tu medida."
                        : "Estoy aquí para ayudarte. Cuéntame tu idea o escríbeme tus dudas."}
                    </p>
                  </header>
                  {plan && (
                    <div className="mb-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5">
                      <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                        Plan elegido
                      </p>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight">
                        {plan.name}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-600">
                        {plan.subtitle}
                      </p>
                      <ul className="mt-4 grid gap-x-4 gap-y-1 sm:grid-cols-2">
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm leading-snug"
                          >
                            <Check
                              className="mt-0.5 size-4 shrink-0"
                              aria-hidden="true"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-3 rounded-2xl bg-[#101010] p-3 sm:p-4"
                  >
                    <label className="sr-only" htmlFor="contact-name">
                      Nombre completo
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Nombre completo"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      required
                      className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3.5 text-base text-[#111] outline-none placeholder:text-neutral-400 focus-visible:border-neutral-600 focus-visible:ring-2 focus-visible:ring-neutral-300"
                    />
                    <div className="grid grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] gap-3">
                      <div
                        ref={countryPickerRef}
                        className="relative min-w-0"
                        onBlur={(event) => {
                          if (
                            !event.currentTarget.contains(event.relatedTarget)
                          ) {
                            setCountryOpen(false);
                          }
                        }}
                      >
                        <button
                          id="contact-country"
                          type="button"
                          aria-label={`País y prefijo de WhatsApp: ${countryNames.of(country) ?? country}, +${getCountryCallingCode(country)}`}
                          aria-expanded={countryOpen}
                          aria-controls="contact-country-options"
                          onClick={() => setCountryOpen((value) => !value)}
                          className="flex h-full w-full cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-3.5 text-sm text-[#111] outline-none focus-visible:border-neutral-600 focus-visible:ring-2 focus-visible:ring-neutral-300 sm:text-base"
                        >
                          <SelectedFlag
                            className="h-4 w-6 shrink-0 rounded-xs"
                            aria-hidden="true"
                          />
                          <span className="whitespace-nowrap">
                            +{getCountryCallingCode(country)}
                          </span>
                          <ChevronDown
                            className="ml-auto size-4 shrink-0 text-neutral-500"
                            aria-hidden="true"
                          />
                        </button>
                        {countryOpen && (
                          <div
                            id="contact-country-options"
                            className="absolute top-full left-0 z-30 mt-1 max-h-52 w-full min-w-28 overflow-y-auto rounded-xl border border-neutral-200 bg-white p-1 shadow-xl"
                          >
                            {countries.map(({ code, Flag }) => (
                              <button
                                key={code}
                                type="button"
                                aria-label={`${countryNames.of(code) ?? code}, +${getCountryCallingCode(code)}`}
                                aria-current={
                                  country === code ? "true" : undefined
                                }
                                onClick={() => {
                                  setCountry(code);
                                  setWhatsapp("");
                                  setCountryOpen(false);
                                  countryPickerRef.current
                                    ?.querySelector<HTMLButtonElement>(
                                      "#contact-country",
                                    )
                                    ?.focus();
                                }}
                                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-left text-sm text-[#111] hover:bg-neutral-100 focus-visible:bg-neutral-100 focus-visible:outline-none aria-current:bg-neutral-100"
                              >
                                <Flag
                                  className="h-4 w-6 shrink-0 rounded-xs"
                                  aria-hidden="true"
                                />
                                <span>+{getCountryCallingCode(code)}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <label className="sr-only" htmlFor="contact-whatsapp">
                          Número de WhatsApp
                        </label>
                        <input
                          id="contact-whatsapp"
                          name="whatsapp"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel-national"
                          placeholder={
                            example?.formatNational() ?? "Número de WhatsApp"
                          }
                          value={whatsapp}
                          onChange={(event) =>
                            setWhatsapp(
                              event.target.value
                                .replace(/\D/g, "")
                                .slice(0, 15),
                            )
                          }
                          aria-invalid={whatsapp.length > 0 && !validWhatsapp}
                          aria-describedby="contact-whatsapp-help"
                          required
                          className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3.5 text-base text-[#111] outline-none placeholder:text-neutral-400 focus-visible:border-neutral-600 focus-visible:ring-2 focus-visible:ring-neutral-300"
                        />
                      </div>
                    </div>
                    <p
                      id="contact-whatsapp-help"
                      className={`px-1 text-xs ${whatsapp && !validWhatsapp ? "text-red-300" : "text-neutral-300"}`}
                    >
                      {whatsapp
                        ? validWhatsapp
                          ? "Número de WhatsApp válido."
                          : `Introduce un número válido para ${countryNames.of(country) ?? country}.`
                        : `WhatsApp de ${countryNames.of(country) ?? country}${example ? ` · Ejemplo: ${example.formatNational()}` : ""}.`}
                    </p>
                    <label className="sr-only" htmlFor="contact-email">
                      Correo electrónico
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="Correo electrónico"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                      className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3.5 text-base text-[#111] outline-none placeholder:text-neutral-400 focus-visible:border-neutral-600 focus-visible:ring-2 focus-visible:ring-neutral-300"
                    />
                    <label className="sr-only" htmlFor="contact-message">
                      Mensaje
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder={
                        plan
                          ? "Cuéntame qué necesitas para tu proyecto..."
                          : "Cuéntame sobre tu proyecto..."
                      }
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      required
                      className="min-h-32 w-full resize-none overflow-y-auto rounded-xl border border-neutral-200 bg-white px-4 py-3.5 text-base text-[#111] outline-none placeholder:text-neutral-400 focus-visible:border-neutral-600 focus-visible:ring-2 focus-visible:ring-neutral-300"
                    />
                    <button
                      type="submit"
                      disabled={!canSubmit || sending}
                      className={`w-full rounded-xl px-4 py-3 text-base font-medium transition-colors ${canSubmit ? "cursor-pointer bg-blue-500 hover:bg-blue-700 text-white" : "cursor-not-allowed bg-neutral-500 text-white/50"}`}
                    >
                      {plan ? "Enviar solicitud" : "Enviar mensaje"}
                    </button>
                  </form>
                </motion.div>
                <AnimatePresence>
                  {sending && (
                    <motion.div
                      className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      aria-live="polite"
                    >
                      <div className="flex min-w-52 flex-col items-center gap-3 rounded-2xl bg-white px-8 py-7 text-[#111] shadow-2xl">
                        <Hourglass
                          size="52"
                          bgOpacity="0.1"
                          speed="1.75"
                          color="black"
                        />
                        <span className="text-sm font-medium">
                          {plan
                            ? "Enviando solicitud..."
                            : "Enviando mensaje..."}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {feedback && (
              <motion.div
                className="pointer-events-none fixed inset-x-0 top-4 z-200 flex justify-center px-4 sm:top-6"
                initial={{ opacity: 0, y: -24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
              >
                <div
                  role={feedback.type === "error" ? "alert" : "status"}
                  aria-live={feedback.type === "error" ? "assertive" : "polite"}
                  className="relative w-full max-w-md overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 text-[#111] shadow-[0_18px_60px_rgba(0,0,0,0.22)] sm:p-5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "grid size-11 shrink-0 place-items-center rounded-full",
                        feedback.type === "success"
                          ? "bg-lime-300"
                          : "bg-red-100 text-red-700",
                      )}
                    >
                      {feedback.type === "success" ? (
                        <Check className="size-6" aria-hidden="true" />
                      ) : (
                        <CircleAlert className="size-6" aria-hidden="true" />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">
                        {feedback.type === "success"
                          ? "¡Todo listo!"
                          : "No se pudo enviar"}
                      </p>
                      <p className="text-sm leading-snug text-neutral-600">
                        {feedback.message}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-1 origin-left",
                      feedback.type === "success"
                        ? "bg-lime-400"
                        : "bg-red-400",
                    )}
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 6,
                      ease: "linear",
                    }}
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
