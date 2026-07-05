import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { SectionHeading } from "./SectionHeading.jsx";
import { HERO } from "../data/content.js";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    // Guard: without EmailJS config, fail loudly rather than silently.
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });
      setStatus("sent");
      formRef.current.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="container-edge py-24 md:py-36">
      <SectionHeading index="09 — Contact" title="Let's build." kicker="Say hello" />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="max-w-md text-lg text-paper/70">
            Got a brief, a wild idea, or a collab in mind? Drop it below. I read
            every message.
          </p>
          <a
            href={HERO.siteUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block font-display text-2xl tracking-crush underline decoration-acid decoration-2 underline-offset-8"
          >
            sleepsensei.in
          </a>
        </div>

        <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-10">
          <Field label="Name" name="from_name" type="text" autoComplete="name" />
          <Field label="Email" name="reply_to" type="email" autoComplete="email" />
          <Field label="Message" name="message" textarea />

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="submit"
              disabled={status === "sending"}
              data-cursor="send"
              className="btn btn-primary disabled:opacity-50"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>

            {status === "sent" && (
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-acid">
                ✦ Sent — talk soon.
              </span>
            )}
            {status === "error" && (
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-blaze">
                ✦ Couldn&apos;t send. Check EmailJS config.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", textarea = false, ...rest }) {
  const shared =
    "w-full bg-transparent pb-3 pt-2 font-display text-2xl tracking-crush text-paper placeholder:text-paper/20 focus:outline-none border-b-2 border-paper/25 focus:border-acid transition-colors";
  return (
    <label className="block">
      <span className="mb-3 block font-mono text-xs uppercase tracking-[0.25em] text-smoke">
        {label}
      </span>
      {textarea ? (
        <textarea
          name={name}
          rows={3}
          required
          placeholder="Tell me everything…"
          className={`${shared} resize-none`}
          {...rest}
        />
      ) : (
        <input
          name={name}
          type={type}
          required
          placeholder={label === "Email" ? "you@domain.com" : "Your name"}
          className={shared}
          {...rest}
        />
      )}
    </label>
  );
}
