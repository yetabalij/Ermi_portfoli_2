"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Honeypot field
  });
  const [startedAt] = useState(() => Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", text: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          startedAt,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus({
          type: "success",
          text: "Message sent successfully. Thank you for reaching out — I will respond shortly.",
        });
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          website: "",
        });
      } else {
        setStatus({
          type: "error",
          text:
            data.error ||
            "Unable to send message right now. Please try emailing directly.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending your message. Please try again or email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0e1126]/65 p-6 sm:p-8">
      <h2 className="text-lg font-bold text-white mb-6">Send a Message</h2>

      {status.type === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{status.text}</p>
        </div>
      )}

      {status.type === "error" && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{status.text}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Honeypot anti-spam trap */}
        <div className="sr-only" aria-hidden="true">
          <Label htmlFor="website">Website</Label>
          <Input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website}
            onChange={handleChange}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-white text-sm font-medium">
              Full Name
            </Label>
            <Input
              id="name"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
              minLength={2}
              maxLength={120}
              className="bg-[#1c203a]/70 border-white/15 text-white placeholder:text-muted-foreground h-11"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-white text-sm font-medium">
              Email Address
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              maxLength={160}
              className="bg-[#1c203a]/70 border-white/15 text-white placeholder:text-muted-foreground h-11"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject" className="text-white text-sm font-medium">
            Topic (Optional)
          </Label>
          <Input
            id="subject"
            name="subject"
            placeholder="Data & AI leadership, Architecture advisory, Speaking..."
            value={formData.subject}
            onChange={handleChange}
            maxLength={160}
            className="bg-[#1c203a]/70 border-white/15 text-white placeholder:text-muted-foreground h-11"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="message" className="text-white text-sm font-medium">
            Your Message
          </Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Share a brief overview of what you'd like to discuss..."
            rows={5}
            value={formData.message}
            onChange={handleChange}
            required
            minLength={10}
            maxLength={4000}
            className="bg-[#1c203a]/70 border-white/15 text-white placeholder:text-muted-foreground resize-y"
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#6387f2] hover:bg-[#5070d0] text-white font-semibold h-12 rounded-xl"
        >
          {isSubmitting ? "Sending Message..." : (
            <span className="inline-flex items-center gap-2">
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Message
            </span>
          )}
        </Button>
      </form>
    </div>
  );
}
