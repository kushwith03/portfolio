"use client";

import React, { useState } from "react";
import { Send, CheckCircle, Mail, MapPin, Copy, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "./ToastContext";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 3500);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("kushwith03@gmail.com");
    setCopied(true);
    showToast("Copied kushwith03@gmail.com");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#F9F8F5] dark:bg-[#0B0C0E] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-10">
          <span className="text-xs font-mono font-semibold tracking-widest uppercase text-emerald-600 dark:text-emerald-400">
            06 / Contact
          </span>
          <div className="h-px flex-1 bg-zinc-200 dark:bg-white/[0.08]" />
        </div>

        <motion.div
          className="grid lg:grid-cols-12 gap-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-[-0.02em]">
                Let&apos;s build together.
              </h2>
              <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Open to discussing backend engineering, Java/Spring Boot microservices, full-stack systems, and software engineering opportunities.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-[#FDFCF9] dark:bg-[#121417] rounded-xl border border-[#E5E0D5] dark:border-white/[0.08]">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 bg-zinc-100 dark:bg-[#181B20] border border-zinc-200 dark:border-white/[0.06] text-emerald-600 dark:text-emerald-400 rounded-lg">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Direct Email</p>
                    <a
                      href="mailto:kushwith03@gmail.com"
                      className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:text-emerald-600 dark:hover:text-emerald-400 font-mono transition-colors"
                    >
                      kushwith03@gmail.com
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="p-2 rounded-lg bg-zinc-100 dark:bg-[#181B20] hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 transition-colors text-xs"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <div className="flex items-center gap-3.5 p-4 bg-[#FDFCF9] dark:bg-[#121417] rounded-xl border border-[#E5E0D5] dark:border-white/[0.08]">
                <div className="p-2.5 bg-zinc-100 dark:bg-[#181B20] border border-zinc-200 dark:border-white/[0.06] text-emerald-600 dark:text-emerald-400 rounded-lg">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Location</p>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 font-mono">
                    Bengaluru, Karnataka, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7 bg-[#FDFCF9] dark:bg-[#121417] rounded-2xl border border-[#E5E0D5] dark:border-white/[0.08] p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAFAF8] dark:bg-[#0B0C0E] border border-zinc-200 dark:border-white/[0.08] focus:border-emerald-500 focus:outline-none text-zinc-900 dark:text-zinc-100 text-sm transition-colors"
                  placeholder="e.g. Alex Morgan"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAFAF8] dark:bg-[#0B0C0E] border border-zinc-200 dark:border-white/[0.08] focus:border-emerald-500 focus:outline-none text-zinc-900 dark:text-zinc-100 text-sm transition-colors"
                  placeholder="alex@company.com"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAFAF8] dark:bg-[#0B0C0E] border border-zinc-200 dark:border-white/[0.08] focus:border-emerald-500 focus:outline-none text-zinc-900 dark:text-zinc-100 text-sm transition-colors resize-none"
                  placeholder="Hi Khushwith, I came across your portfolio and would love to connect regarding..."
                />
              </div>

              {status === "error" && (
                <p role="alert" className="text-xs font-mono text-rose-500 dark:text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3.5 py-2.5">
                  Failed to send message. Please check your details or email kushwith03@gmail.com directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className={`w-full py-3 px-6 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 ${
                  status === "success"
                    ? "bg-emerald-600 text-white"
                    : "bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-950"
                } disabled:opacity-70 disabled:cursor-not-allowed`}
              >
                {status === "loading" ? (
                  <span className="flex items-center gap-2 font-mono">
                    <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Sending Message...
                  </span>
                ) : status === "success" ? (
                  <span className="flex items-center gap-2 font-mono">
                    <CheckCircle className="h-4 w-4" />
                    Message Sent Successfully!
                  </span>
                ) : (
                  <span className="flex items-center gap-2 font-mono">
                    <Send className="h-4 w-4" /> Send Direct Message
                  </span>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
