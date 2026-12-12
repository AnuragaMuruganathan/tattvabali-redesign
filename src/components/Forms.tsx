"use client";

import { useState } from "react";
import { wa } from "@/data/site";

/** Booking request: builds a WhatsApp message with the stay details (the reservations channel the original site uses). */
export function BookingForm({ initial = "Tattva Ubud" }: { initial?: string }) {
  const [error, setError] = useState("");
  return (
    <form
      className="form form--wide"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const inD = String(f.get("checkin") || "");
        const outD = String(f.get("checkout") || "");
        const el = e.currentTarget.elements;
        const focus = (n: string) => (el.namedItem(n) as HTMLElement | null)?.focus();
        if (!inD) return setError("Choose your check-in date."), focus("checkin");
        if (!outD) return setError("Choose your check-out date."), focus("checkout");
        if (outD <= inD) return setError("Pick a check-out date after your check-in date."), focus("checkout");
        setError("");
        const msg = `Hello Tattva Bali, I would like to book ${f.get("property")}.\nCheck in: ${inD}\nCheck out: ${outD}\nAdults: ${f.get("adults")}, children: ${f.get("children")}${f.get("promo") ? `\nPromo code: ${f.get("promo")}` : ""}`;
        window.open(wa(msg), "_blank", "noopener");
      }}
    >
      <label className="field">
        <span>Property</span>
        <select name="property" defaultValue={initial}>
          <option>Tattva Ubud</option>
          <option>Tattva Uluwatu</option>
        </select>
      </label>
      <label className="field">
        <span>Check in</span>
        <input type="date" name="checkin" required aria-describedby="booking-error" />
      </label>
      <label className="field">
        <span>Check out</span>
        <input type="date" name="checkout" required aria-describedby="booking-error" />
      </label>
      <label className="field">
        <span>Adults</span>
        <select name="adults" defaultValue="2">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Children, 2 to 16</span>
        <select name="children" defaultValue="0">
          {[0, 1, 2, 3, 4].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Promo code</span>
        <input type="text" name="promo" autoComplete="off" spellCheck={false} />
      </label>
      <p id="booking-error" className="form__error" role="alert">
        {error}
      </p>
      <button type="submit" className="btn btn--gold field--full">
        Check availability on WhatsApp
      </button>
    </form>
  );
}

/** Contact form: sends the message through WhatsApp, the channel the team answers fastest. */
export function ContactForm() {
  const [error, setError] = useState("");
  return (
    <form
      className="form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const name = String(f.get("name") || "").trim();
        const message = String(f.get("message") || "").trim();
        const email = String(f.get("email") || "").trim();
        const el = e.currentTarget.elements;
        const focus = (n: string) => (el.namedItem(n) as HTMLElement | null)?.focus();
        if (!name) return setError("Add your name so we know who to reply to."), focus("name");
        if (email && !/^\S+@\S+\.\S+$/.test(email)) return setError("Check your email address, for example name@example.com."), focus("email");
        if (!message) return setError("Add a short message about your stay."), focus("message");
        setError("");
        const msg = `Hello Tattva Bali, my name is ${name}.${email ? ` Email: ${email}.` : ""}${f.get("phone") ? ` Phone: ${f.get("phone")}.` : ""}\n${message}`;
        window.open(wa(msg), "_blank", "noopener");
      }}
    >
      <label className="field">
        <span>Name</span>
        <input type="text" name="name" autoComplete="name" required aria-describedby="contact-error" />
      </label>
      <label className="field">
        <span>Phone</span>
        <input type="tel" name="phone" autoComplete="tel" />
      </label>
      <label className="field field--full">
        <span>Email</span>
        <input type="email" name="email" autoComplete="email" spellCheck={false} aria-describedby="contact-error" />
      </label>
      <label className="field field--full">
        <span>Message</span>
        <textarea name="message" rows={3} required aria-describedby="contact-error" />
      </label>
      <p id="contact-error" className="form__error" role="alert">
        {error}
      </p>
      <button type="submit" className="btn btn--gold field--full">
        Send message
      </button>
    </form>
  );
}
