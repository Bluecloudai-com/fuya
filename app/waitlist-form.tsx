"use client";

import { FormEvent, useState } from "react";

type SubmissionState = "idle" | "submitting" | "success" | "error";

export default function WaitlistForm() {
  const [state, setState] = useState<SubmissionState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: formData.get("first_name"),
          last_name: formData.get("last_name"),
          email_address: formData.get("email_address"),
        }),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        setState("error");
        setMessage(result.message ?? "We couldn't add you just now. Please try again.");
        return;
      }

      form.reset();
      setState("success");
      setMessage("You're on the list. We'll be in touch soon.");
    } catch {
      setState("error");
      setMessage("We couldn't connect just now. Please try again.");
    }
  }

  return (
    <form className="waitlist-form" onSubmit={handleSubmit}>
      <div className="name-fields">
        <label>
          <span>First name</span>
          <input
            autoComplete="given-name"
            name="first_name"
            placeholder="e.g. Thandi"
            maxLength={80}
            required
          />
        </label>
        <label>
          <span>Last name</span>
          <input
            autoComplete="family-name"
            name="last_name"
            placeholder="e.g. Mokoena"
            maxLength={80}
            required
          />
        </label>
      </div>
      <label>
        <span>Email address</span>
        <input
          autoComplete="email"
          name="email_address"
          type="email"
          placeholder="you@example.com"
          maxLength={254}
          required
        />
      </label>
      <button className="submit-button" type="submit" disabled={state === "submitting"}>
        <span>{state === "submitting" ? "Joining..." : "Join the waiting list"}</span>
        <span className="button-arrow" aria-hidden="true">↗</span>
      </button>
      <p
        className={`form-message ${state === "error" ? "form-error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </form>
  );
}