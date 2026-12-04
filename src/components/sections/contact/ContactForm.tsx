"use client";

import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";

type FormStatus = "idle" | "sending" | "success" | "error";

interface ContactFormProps {
  variant?: "page" | "hero";
}

export default function ContactForm({ variant = "page" }: ContactFormProps) {
  const compact = variant === "hero";
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formRef.current) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setFeedback(
        "The inquiry form is not configured right now. Please email vatsalsaxena22@gmail.com instead.",
      );
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const formData = new FormData(formRef.current);
      const projectType = String(formData.get("project_type") ?? "Something else");
      const message = String(formData.get("message") ?? "");

      await emailjs.send(
        serviceId,
        templateId,
        {
          user_name: String(formData.get("user_name") ?? ""),
          user_email: String(formData.get("user_email") ?? ""),
          message: `Project type: ${projectType}\n\n${message}`,
        },
        publicKey,
      );
      setStatus("success");
      setFeedback("Thanks for reaching out. Your inquiry has been sent.");
      formRef.current.reset();
    } catch {
      setStatus("error");
      setFeedback(
        "We couldn’t send your inquiry. Please try again or email vatsalsaxena22@gmail.com.",
      );
    }
  };

  return (
    <section
      id="project-form"
      className={`scroll-mt-28 ${
        compact ? "" : "border-y border-white/10 bg-[#0d0d0d] py-20 sm:py-28"
      }`}
      aria-labelledby="project-form-heading"
    >
      <div className={compact ? "" : "mx-auto w-full max-w-7xl px-6 lg:px-10"}>
        <div className={compact ? "" : "grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"}>
          {!compact && (
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f40009]">
                Project inquiry
              </p>
              <h2
                id="project-form-heading"
                className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-4xl md:text-5xl"
              >
                Let’s work through your idea.
              </h2>
              <p className="mt-5 text-base leading-7 text-zinc-400">
                A few details will help us understand what you have in mind and
                how VSW can help move it forward.
              </p>
              <a
                href="mailto:vatsalsaxena22@gmail.com"
                className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                vatsalsaxena22@gmail.com
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          )}

          <form
            ref={formRef}
            onSubmit={sendEmail}
            className={`space-y-4 rounded-2xl border border-white/10 bg-[#111111] p-5 shadow-2xl shadow-black/30 sm:p-7 ${
              compact ? "relative" : ""
            }`}
          >
            {compact && (
              <div className="mb-5 border-b border-white/10 pb-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f40009]">
                  Tell us what you need
                </p>
                <h2
                  id="project-form-heading"
                  className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                >
                  Start a project
                </h2>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  A few details. We’ll take it from there.
                </p>
              </div>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="user_name" className="mb-2.5 block text-xs font-medium text-zinc-300">
                  Your name
                </label>
                <input
                  id="user_name"
                  type="text"
                  name="user_name"
                  autoComplete="name"
                  required
                  placeholder="Name"
                  className="w-full rounded-lg border border-white/10 bg-[#090909] px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-[#f40009]/70 focus:ring-2 focus:ring-[#f40009]/15"
                />
              </div>

              <div>
                <label htmlFor="user_email" className="mb-2.5 block text-xs font-medium text-zinc-300">
                  Email address
                </label>
                <input
                  id="user_email"
                  type="email"
                  name="user_email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-white/10 bg-[#090909] px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-[#f40009]/70 focus:ring-2 focus:ring-[#f40009]/15"
                />
              </div>
            </div>

            <div>
              <label htmlFor="project_type" className="mb-2.5 block text-xs font-medium text-zinc-300">
                What are you looking to build?
              </label>
              <select
                id="project_type"
                name="project_type"
                defaultValue=""
                required
                className="w-full rounded-lg border border-white/10 bg-[#090909] px-4 py-3 text-sm text-zinc-300 outline-none transition focus:border-[#f40009]/70 focus:ring-2 focus:ring-[#f40009]/15"
              >
                <option value="" disabled>
                  Choose a starting point
                </option>
                {services.map((service) => (
                  <option key={service.title} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Something else">Something else</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="mb-2.5 block text-xs font-medium text-zinc-300">
                Project details
              </label>
              <textarea
                id="message"
                rows={compact ? 3 : 5}
                name="message"
                minLength={compact ? 8 : 12}
                required
                placeholder={compact ? "A quick note about your project or challenge..." : "What problem are you trying to solve? What would a good outcome look like?"}
                className="w-full resize-y rounded-lg border border-white/10 bg-[#090909] px-4 py-3 text-sm leading-6 text-white placeholder:text-zinc-600 outline-none transition focus:border-[#f40009]/70 focus:ring-2 focus:ring-[#f40009]/15"
              />
            </div>

            <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex min-h-12 w-fit shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#f40009] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d90008] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009] disabled:cursor-wait disabled:opacity-60"
              >
                {status === "sending" ? "Sending inquiry…" : "Send inquiry"}
                {status !== "sending" && (
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                )}
              </button>
              <p className="text-xs leading-5 text-zinc-500">
                No pressure. Just a conversation.
              </p>
            </div>

            {feedback && (
              <p
                role={status === "error" ? "alert" : "status"}
                aria-live={status === "error" ? "assertive" : "polite"}
                className={`text-sm leading-6 ${
                  status === "success" ? "text-white" : "text-zinc-300"
                }`}
              >
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
