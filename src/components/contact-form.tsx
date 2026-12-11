"use client";

import { useState } from "react";
import { Icon } from "./icons";

const topics = [
  "Home or business system",
  "Health or institutional project",
  "Partnership",
  "General enquiry",
] as const;

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    organisation: "",
    email: "",
    phone: "",
    topic: "Home or business system",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const update = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Record<string, string> = {};

    if (!form.name.trim()) nextErrors.name = "Please add your name.";

    if (!form.email.trim()) {
      nextErrors.email = "Please add your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please check the email address.";
    }

    if (!form.message.trim()) nextErrors.message = "Please add a short message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`Greentev enquiry — ${form.topic}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
        `Organisation: ${form.organisation || "—"}\n` +
        `Email: ${form.email}\n` +
        `Phone: ${form.phone || "—"}\n` +
        `Topic: ${form.topic}\n\n` +
        `${form.message}`,
    );

    window.location.href = `mailto:abdullahianuoluwapo@yahoo.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-ink/15 bg-cream/50 p-6 md:p-8"
    >
      {sent && (
        <div className="mb-5 border border-moss/30 bg-moss/10 p-4 text-sm leading-6">
          <p className="font-bold">Your email app should be open.</p>
          <p className="mt-1 text-muted">
            If it did not open, write to{" "}
            <a
              href="mailto:abdullahianuoluwapo@yahoo.com"
              className="font-semibold underline"
            >
              abdullahianuoluwapo@yahoo.com
            </a>{" "}
            with your details.
          </p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={update}
            aria-invalid={Boolean(errors.name)}
            placeholder="Your name"
            className="mt-2 w-full border border-ink/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-moss"
          />
          {errors.name && (
            <p className="mt-1 text-xs font-semibold text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="organisation"
            className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted"
          >
            Organisation (optional)
          </label>
          <input
            id="organisation"
            name="organisation"
            value={form.organisation}
            onChange={update}
            placeholder="Clinic, farm, school, business"
            className="mt-2 w-full border border-ink/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-moss"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={update}
            aria-invalid={Boolean(errors.email)}
            placeholder="you@example.com"
            className="mt-2 w-full border border-ink/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-moss"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-semibold text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted"
          >
            Phone (optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={update}
            placeholder="+234..."
            className="mt-2 w-full border border-ink/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-moss"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="topic"
            className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted"
          >
            Topic
          </label>
          <select
            id="topic"
            name="topic"
            value={form.topic}
            onChange={update}
            className="mt-2 w-full border border-ink/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-moss"
          >
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={form.message}
            onChange={update}
            aria-invalid={Boolean(errors.message)}
            placeholder="What needs power, and what should stay on?"
            className="mt-2 w-full border border-ink/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-moss"
          />
          {errors.message && (
            <p className="mt-1 text-xs font-semibold text-red-700">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-6 w-full text-base">
        Send enquiry
        <Icon name="arrow" className="h-4 w-4" />
      </button>

      <p className="mt-4 text-xs leading-5 text-muted">
        This form opens your email app with your details ready to send. We will
        reply to the address you provide.
      </p>
    </form>
  );
}