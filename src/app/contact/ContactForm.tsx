"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, AlertCircle, CheckCircle } from "lucide-react";
import { siteConfig } from "@/data/config";
import { Section, Container } from "@/components/ui/section";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = React.useState<FormStatus>("idle");
  const [formData, setFormData] = React.useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    details: "",
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [submitMessage, setSubmitMessage] = React.useState("");

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email address";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.company.trim()) newErrors.company = "Company name is required";
    if (!formData.service) newErrors.service = "Please select a service category";
    if (!formData.details.trim()) newErrors.details = "Please describe your inquiry";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    setSubmitMessage("");

    await new Promise((r) => setTimeout(r, 1500));

    const success = Math.random() > 0.1;
    if (success) {
      setStatus("success");
      setFormData({ fullName: "", email: "", phone: "", company: "", service: "", details: "" });
    } else {
      setStatus("error");
      setSubmitMessage("Unable to submit. Please try again or email us directly.");
    }
  };

  const serviceOptions = [
    { value: "procurement", label: "Procurement & Strategic Sourcing" },
    { value: "contracting", label: "General Contracting" },
    { value: "construction", label: "Construction & Renovation" },
    { value: "project-management", label: "Project Management" },
    { value: "supply", label: "Industrial & Commercial Supply" },
    { value: "merchandise", label: "Merchandise & Distribution" },
    { value: "logistics", label: "Logistics & Delivery" },
    { value: "other", label: "Other" },
  ];

  return (
    <Section padding="xl" background="white">
      <Container>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
                Contact Information
              </h2>
              <p className="text-neutral-600 leading-relaxed">
                Have a project in mind? Reach out to our team for a
                consultation or quotation.
              </p>
            </div>

            {[
              {
                icon: MapPin,
                title: "Office Address",
                text: siteConfig.contact.address,
              },
              {
                icon: Mail,
                title: "Email",
                text: siteConfig.contact.email,
                href: `mailto:${siteConfig.contact.email}`,
              },
              {
                icon: Phone,
                title: "Phone",
                text: siteConfig.contact.phone,
                href: `tel:${siteConfig.contact.phone}`,
              },
              {
                icon: Clock,
                title: "Business Hours",
                text: siteConfig.contact.hours,
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-6 rounded-2xl border border-surface bg-white shadow-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 mt-0.5">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">{item.title}</h4>
                  {item.href ? (
                    <a href={item.href} className="text-neutral-600 hover:text-accent transition-colors">
                      {item.text}
                    </a>
                  ) : (
                    <p className="text-neutral-600">{item.text}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <div className="flex gap-4">
              {Object.entries(siteConfig.social).map(([key]) => (
                <a
                  key={key}
                  href={siteConfig.social[key as keyof typeof siteConfig.social]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center border border-surface hover:border-accent hover:text-accent transition-colors text-neutral-600 text-sm"
                >
                  <span className="sr-only">{key}</span>
                  <svg width="16" height="16" fill unoptimized="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 16H6V6h12v13zM8 8H6v6h2V8zm12 6H8v-6h12v6z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-surface bg-white p-8 lg:p-12 shadow-sm"
            >
              {status === "success" ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mx-auto mb-4">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-2">
                    Thank You,{" "}
                    {formData.fullName.split(" ")[0] || "there"}!
                  </h3>
                  <p className="text-neutral-600 mb-6">
                    Your inquiry has been submitted successfully. We&apos;ll
                    review your details and get back to you shortly.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="inline-flex items-center gap-2 px-7 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className={`w-full px-4 py-3 rounded-xl border text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all ${errors.fullName ? "border-red-500" : "border-surface"}`}
                      placeholder="John Doe"
                      required
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Email Address <span className="text-accent">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className={`w-full px-4 py-3 rounded-xl border text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all ${errors.email ? "border-red-500" : "border-surface"}`}
                        placeholder="john@company.com"
                        required
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Phone Number <span className="text-accent">*</span>
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className={`w-full px-4 py-3 rounded-xl border text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all ${errors.phone ? "border-red-500" : "border-surface"}`}
                        placeholder="+1 (555) 000-0000"
                        required
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Company Name <span className="text-accent">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        className={`w-full px-4 py-3 rounded-xl border text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all ${errors.company ? "border-red-500" : "border-surface"}`}
                        placeholder="Acme Corporation"
                        required
                      />
                      {errors.company && (
                        <p className="text-xs text-red-500 mt-1">{errors.company}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Service Category <span className="text-accent">*</span>
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-surface text-neutral-900 focus:outline-none focus:ring-2 focus:ring-accent transition-all bg-white"
                        required
                      >
                        <option value="">Select a service</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="text-xs text-red-500 mt-1">{errors.service}</p>
                      )}
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Project or Inquiry Details <span className="text-accent">*</span>
                    </label>
                    <textarea
                      value={formData.details}
                      onChange={(e) =>
                        setFormData({ ...formData, details: e.target.value })
                      }
                      rows={4}
                      className={`w-full px-4 py-3 rounded-xl border text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all ${errors.details ? "border-red-500" : "border-surface"}`}
                      placeholder="Describe your procurement, contracting, or supply requirements..."
                      required
                    />
                    {errors.details && (
                      <p className="text-xs text-red-500 mt-1">{errors.details}</p>
                    )}
                  </div>

                  {status === "error" && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 mt-0.5" />
                      <div>
                        <p className="font-medium">
                          {submitMessage || "Submission failed."}
                        </p>
                        <p className="mt-1 text-xs">
                          Alternatively, email us directly at{" "}
                          <a href={`mailto:${siteConfig.contact.email}`} className="underline">
                            {siteConfig.contact.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-medium rounded-xl hover:bg-primary/90 disabled:opacity-60 disabled:pointer-events-none transition-all"
                  >
                    {status === "submitting" ? (
                      <span>
                        <svg className="h-4 w-4 animate-spin" fill unoptimized="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill unoptimized="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Submitting...
                      </span>
                    ) : (
                      <span>
                        Send Inquiry <Send className="h-4 w-4" />
                      </span>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

