"use client";

import { useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send, Check, AlertTriangle } from "lucide-react";

// Get your free access key at https://web3forms.com/ (just enter your email, no signup/password)
// The key lives in .env.local (and in Vercel's Environment Variables when deployed),
// not hardcoded here. See .env.example for the variable name.
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY!;

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const isReducedMotion = useReducedMotion();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [formErrors, setFormErrors] = useState<{ email?: string }>({});
  const [status, setStatus] = useState<{ type: "idle" | "sending" | "ok" | "error"; text?: string }>({
    type: "idle",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "email" && formErrors.email) {
      setFormErrors({});
    }
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    //validate email
    if (!validateEmail(form.email)) {
      setFormErrors({ email: "Please enter a valid email address" });
      return;
    }

    setStatus({ type: "sending", text: "Sending..." });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setForm({ name: "", email: "", phone: "", message: "" });
        setFormErrors({});
        setStatus({ type: "ok", text: "Message sent, thank you!" });
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (err) {
      console.error("Web3Forms error:", err);
      setStatus({ type: "error", text: "Failed to send. Please try again later." });
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
      {/* Name Field */}
      <motion.input
        name="name"
        value={form.name}
        onChange={handleChange}
        required
        placeholder="Full Name"
        whileFocus={isReducedMotion ? {} : { scale: 1.01 }}
        transition={{ duration: 0.2 }}
        className="w-full border border-border bg-background/30 rounded p-3 placeholder:text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
      />

      {/* Email and Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <motion.input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Email"
            whileFocus={isReducedMotion ? {} : { scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className={`w-full border border-border bg-background/30 rounded p-3 placeholder:text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 ${formErrors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""
              }`}
          />
          {formErrors.email && (
            <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>
          )}
        </div>

        <motion.input
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone number (Optional)"
          whileFocus={isReducedMotion ? {} : { scale: 1.01 }}
          transition={{ duration: 0.2 }}
          className="w-full border border-border bg-background/30 rounded p-3 placeholder:text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
        />
      </div>

      {/* Message */}
      <motion.textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        required
        rows={5}
        placeholder="Message"
        whileFocus={isReducedMotion ? {} : { scale: 1.01 }}
        transition={{ duration: 0.2 }}
        className="w-full border border-border bg-background/30 rounded p-3 placeholder:text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
      />

      {/* Submit/status button */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full">
        <motion.button
          type="submit"
          disabled={status.type === "sending"}
          whileHover={isReducedMotion ? {} : { scale: 1.03 }}
          whileTap={isReducedMotion ? {} : { scale: 0.97 }}
          className="relative overflow-hidden bg-primary text-primary-foreground px-6 py-2.5 rounded font-medium disabled:opacity-60 transition-colors shadow-lg hover:shadow-primary/20 w-full sm:w-auto"
        >
          {/* Shine Sweep Overlay */}
          {!isReducedMotion && (
            <motion.div
              className="absolute top-0 bottom-0 w-12 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 pointer-events-none"
              initial={{ left: "-100%" }}
              whileHover={{ left: "200%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          )}

          <div className="flex items-center justify-center gap-2">
            <span>
              {status.type === "sending" ? "Sending…" : status.type === "ok" ? "Sent!" : "Send Message"}
            </span>
            <motion.div
              animate={
                status.type === "sending"
                  ? { rotate: 360 }
                  : status.type === "ok"
                    ? { rotate: 360, scale: 1.15 }
                    : {}
              }
              transition={status.type === "sending" ? { repeat: Infinity, duration: 1, ease: "linear" } : { duration: 0.5 }}
            >
              {status.type === "ok" ? (
                <Check className="h-4 w-4 text-green-400" />
              ) : status.type === "error" ? (
                <AlertTriangle className="h-4 w-4 text-red-400" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </motion.div>
          </div>
        </motion.button>

        {status.type !== "idle" && (
          <motion.p
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`text-sm font-medium ${status.type === "error" ? "text-red-500" : status.type === "ok" ? "text-green-500 animate-pulse" : "text-muted-foreground"
              }`}
          >
            {status.text}
          </motion.p>
        )}
      </div>
    </form>
  );
}
