"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

type FormState = {
  name: string;
  phone: string;
  details: string;
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({ name: "", phone: "", details: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, "");
    if (!form.name.trim() || digits.length < 10 || form.details.trim().length < 10) {
      setError("Please enter a valid name, 10-digit phone, and event details.");
      setSent(false);
      return;
    }
    setError("");
    
    // Save to Supabase
    try {
      const { error: dbError } = await supabase
        .from("inquiries")
        .insert([{ name: form.name, phone: form.phone, details: form.details }]);

      if (dbError) throw dbError;
      
      setSent(true);
      setForm({ name: "", phone: "", details: "" }); // reset form
    } catch (err: any) {
      console.error(err);
      setError("Failed to send inquiry. Please try again or call us directly.");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-primary/10 bg-white p-5">
      <input
        className="w-full rounded-lg border p-3"
        placeholder="Your Name"
        value={form.name}
        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
        aria-label="Your Name"
      />
      <input
        className="w-full rounded-lg border p-3"
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
        aria-label="Phone Number"
      />
      <textarea
        className="w-full rounded-lg border p-3"
        rows={4}
        placeholder="Event details"
        value={form.details}
        onChange={(e) => setForm((prev) => ({ ...prev, details: e.target.value }))}
        aria-label="Event Details"
      />
      {error ? <p className="text-sm text-rose">{error}</p> : null}
      {sent ? <p className="text-sm text-green-700">Thanks! We will contact you soon.</p> : null}
      <Button type="submit">Send Inquiry</Button>
    </form>
  );
}
