"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Check, ChevronDown, Mail, Phone } from "lucide-react";
import { services } from "@/data/services";

type FormStatus = "idle" | "sending" | "success" | "error";

interface ContactFormProps {
  variant?: "page" | "hero";
}

const fieldClass =
  "w-full rounded-lg border border-white/10 bg-black/25 px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none backdrop-blur-sm transition hover:border-white/20 focus:border-[#f40009]/70 focus:bg-black/35 focus:ring-2 focus:ring-[#f40009]/20";

const labelClass = "mb-2.5 block text-xs font-medium text-zinc-300";

/* ------------------------------------------------------------------ */
/* Custom glass dropdown (accessible listbox, keyboard + mouse + touch) */
/* ------------------------------------------------------------------ */
interface SelectProps {
  id: string;
  label: string;
  placeholder: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
}

function GlassSelect({
  id,
  label,
  placeholder,
  options,
  value,
  onChange,
  invalid,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const listId = `${id}-listbox`;
  const labelId = `${id}-label`;
  const valueId = `${id}-value`;
  const optionId = (i: number) => `${id}-option-${i}`;

  const openList = () => {
    setOpen(true);
    setActive(Math.max(options.indexOf(value), 0));
  };

  const choose = (i: number) => {
    onChange(options[i]);
    setOpen(false);
    buttonRef.current?.focus();
  };

  // Close when clicking / tapping outside
  useEffect(() => {
    if (!open) return;
    const handler = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, [open]);

  // Keep the highlighted option visible while using the keyboard
  useEffect(() => {
    if (open && active >= 0) {
      document
        .getElementById(optionId(active))
        ?.scrollIntoView({ block: "nearest" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openList();
        else setActive((a) => Math.min(a + 1, options.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openList();
        else setActive((a) => Math.max(a - 1, 0));
        break;
      case "Home":
        if (open) {
          e.preventDefault();
          setActive(0);
        }
        break;
      case "End":
        if (open) {
          e.preventDefault();
          setActive(options.length - 1);
        }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (!open) openList();
        else if (active >= 0) choose(active);
        break;
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
        }
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <label id={labelId} htmlFor={id} className={labelClass}>
        {label}
      </label>

      {/* Value submitted with the form */}
      <input type="hidden" name="project_type" value={value} />

      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${valueId}`}
        aria-activedescendant={
          open && active >= 0 ? optionId(active) : undefined
        }
        aria-invalid={invalid || undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        onKeyUp={(e) => e.key === " " && e.preventDefault()}
        className={`${fieldClass} flex items-center justify-between gap-3 text-left ${
          open ? "border-[#f40009]/70 bg-black/35 ring-2 ring-[#f40009]/20" : ""
        } ${invalid ? "border-red-400/60" : ""}`}
      >
        <span
          id={valueId}
          className={`truncate ${value ? "text-white" : "text-zinc-500"}`}
        >
          {value || placeholder}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`size-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
            open ? "rotate-180 text-white" : ""
          }`}
        />
      </button>

      {/* Dropdown panel */}
      <ul
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        tabIndex={-1}
        className={`absolute inset-x-0 top-full z-30 mt-2 max-h-60 origin-top overflow-y-auto overscroll-contain rounded-xl border border-white/10 bg-[#0f0b0c]/85 p-1.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl backdrop-saturate-150 transition-[opacity,transform,visibility] duration-150 ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-1 scale-95 opacity-0"
        }`}
      >
        {options.map((option, i) => {
          const selected = option === value;
          const highlighted = i === active;
          return (
            <li
              key={option}
              id={optionId(i)}
              role="option"
              aria-selected={selected}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()} // keep focus on the trigger
              onClick={() => choose(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                highlighted ? "bg-white/8 text-white" : "text-zinc-300"
              } ${selected ? "font-medium text-white" : ""}`}
            >
              <span>{option}</span>
              {selected && (
                <Check
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#f40009]"
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Contact form                                                        */
/* ------------------------------------------------------------------ */
export default function ContactForm({ variant = "page" }: ContactFormProps) {
  const compact = variant === "hero";
  const uid = useId();
  const selectId = `project_type-${uid.replace(/:/g, "")}`;
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [projectType, setProjectType] = useState("");
  const [selectError, setSelectError] = useState(false);

  const projectOptions = [...services.map((s) => s.title), "Something else"];

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formRef.current) return;

    // Custom select can't use the browser's `required`, so validate here
    if (!projectType) {
      setSelectError(true);
      document.getElementById(selectId)?.focus();
      return;
    }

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
      const message = String(formData.get("message") ?? "");

      await emailjs.send(
        serviceId,
        templateId,
        {
          formName: String(formData.get("user_name") ?? ""),
          formEmail: String(formData.get("user_email") ?? ""),
          message: `Project type: ${projectType}\n\n${message}`,
          source: "VS Works",
        },
        publicKey,
      );
      setStatus("success");
      setFeedback("Thanks for reaching out. Your inquiry has been sent.");
      formRef.current.reset();
      setProjectType("");
    } catch {
      setStatus("error");
      setFeedback(
        "We couldn't send your inquiry. Please try again or email vatsalsaxena22@gmail.com.",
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
        <div
          className={
            compact ? "" : "grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
          }
        >
          {!compact && (
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f40009]">
                Project inquiry
              </p>
              <h2
                id="project-form-heading"
                className="mt-4 text-3xl font-semibold leading-tight tracking-tighter text-white sm:text-4xl md:text-5xl"
              >
                Let's work through your idea.
              </h2>
              <p className="mt-5 text-base leading-7 text-zinc-400">
                A few details will help us understand what you have in mind and
                how VSW can help move it forward.
              </p>
              <div className="flex flex-col">
                <a
                  href="mailto:vatsalsaxena22@gmail.com"
                  className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-[#f40009]" />
                  vatsalsaxena22@gmail.com
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="tel:+919956304705"
                  className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-[#f40009]" />
                  +91 9956304705
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          )}

          {/* Glass card */}
          <div className="relative isolate">
            {/* Soft ambient glow so the glass has something to blur */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_30%_20%,rgba(244,0,9,0.3),transparent_60%),radial-gradient(ellipse_at_80%_90%,rgba(244,0,9,0.12),transparent_55%)] blur-2xl"
            />

            {/* Gradient hairline border */}
            <div className="rounded-2xl bg-white/5 p-px shadow-[0_25px_80px_-30px_rgba(0,0,0,0.9)]">
              <form
                ref={formRef}
                onSubmit={sendEmail}
                className="relative rounded-[15px] bg-black/40 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl backdrop-brightness-75 backdrop-saturate-150 sm:p-7"
              >
                {/* Sheen (clipped separately so the dropdown can overflow the card) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-[15px]"
                >
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,transparent_40%)]" />
                </div>

                <div className="relative z-10 space-y-4">
                  {compact && (
                    <div className="mb-5 border-b border-white/10 pb-5">
                      <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f40009]">
                        Tell us what you need
                      </p>
                      <h2
                        id="project-form-heading"
                        className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                      >
                        Start a project
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-zinc-400">
                        A few details. We'll take it from there.
                      </p>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="user_name" className={labelClass}>
                        Your name
                      </label>
                      <input
                        id="user_name"
                        type="text"
                        name="user_name"
                        autoComplete="name"
                        required
                        placeholder="Name"
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="user_email" className={labelClass}>
                        Email address
                      </label>
                      <input
                        id="user_email"
                        type="email"
                        name="user_email"
                        autoComplete="email"
                        required
                        placeholder="you@example.com"
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div>
                    <GlassSelect
                      id={selectId}
                      label="What are you looking to build?"
                      placeholder="Choose a starting point"
                      options={projectOptions}
                      value={projectType}
                      invalid={selectError}
                      onChange={(v) => {
                        setProjectType(v);
                        setSelectError(false);
                      }}
                    />
                    {selectError && (
                      <p role="alert" className="mt-2 text-xs text-red-300">
                        Please choose a starting point.
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Project details
                    </label>
                    <textarea
                      id="message"
                      rows={compact ? 3 : 5}
                      name="message"
                      minLength={compact ? 8 : 12}
                      required
                      placeholder={
                        compact
                          ? "A quick note about your project or challenge..."
                          : "What problem are you trying to solve? What would a good outcome look like?"
                      }
                      className={`${fieldClass} resize-y leading-6`}
                    />
                  </div>

                  <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#f40009] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(244,0,9,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] transition hover:bg-[#d90008] hover:shadow-[0_0_35px_rgba(244,0,9,0.4),inset_0_1px_0_rgba(255,255,255,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009] disabled:cursor-wait disabled:opacity-60 sm:w-auto"
                    >
                      {status === "sending"
                        ? "Sending inquiry…"
                        : "Send inquiry"}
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
                        status === "success" ? "text-white" : "text-red-300"
                      }`}
                    >
                      {feedback}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
