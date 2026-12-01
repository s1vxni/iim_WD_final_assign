import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { BUSINESS_INFO } from "../data/business";

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#0F0B09]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs sm:text-sm font-medium text-[#C89B6E] mb-2">
            Location & Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5EFE6] text-balance">
            Visit Mud Cups DLF Newtown
          </h2>
          <p className="text-sm sm:text-base text-[#B8ADA2] mt-2 max-w-2xl">
            Stop by on Nyanapahalli Main Road, call ahead for takeaway, or open directions on
            Google Maps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Verified Business Details & Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 rounded-2xl bg-[#181310] border border-[#D4A373]/15 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C89B6E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F5EFE6] mb-1">Address</h3>
                  <p className="text-sm text-[#C2B7AB] leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#D4A373]/10">
                <Phone className="w-5 h-5 text-[#C89B6E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F5EFE6] mb-1">Phone</h3>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-base font-semibold text-[#E2B887] hover:underline tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#D4A373]/10">
                <Clock className="w-5 h-5 text-[#C89B6E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F5EFE6] mb-1">Opening Hours</h3>
                  <p className="text-sm text-[#D6CBC0] tabular-nums">
                    Monday: {BUSINESS_INFO.hours.mondayOpen} · Closes{" "}
                    {BUSINESS_INFO.hours.closingTime}
                  </p>
                  <p className="text-xs text-[#9A8E82] mt-1 leading-relaxed">
                    {BUSINESS_INFO.hours.ownerNote}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#D4A373]/10 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#C89B6E] hover:bg-[#D8AE82] text-[#140F0C] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#D4A373]/30 bg-[#221B17] hover:border-[#C89B6E] text-[#F5EFE6] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 text-[#C89B6E]" aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Google Maps Embed Frame */}
            <div className="rounded-2xl overflow-hidden border border-[#D4A373]/15 bg-[#181310]">
              <div className="px-5 py-3 border-b border-[#D4A373]/12 flex items-center justify-between">
                <span className="text-xs font-medium text-[#C89B6E]">
                  Google Maps · DLF Newtown, Akshayanagar
                </span>
                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#E2B887] hover:underline inline-flex items-center gap-1"
                >
                  Open in Maps <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
              <div className="aspect-[16/10] w-full bg-[#14100D]">
                <iframe
                  title="Mud Cups DLF Newtown Google Maps Location"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0 grayscale-[25%] contrast-[1.05]"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#181310] border border-[#D4A373]/15">
            <h3 className="font-display text-2xl font-semibold text-[#F5EFE6] mb-1.5">
              Send a Message
            </h3>
            <p className="text-sm text-[#B8ADA2] mb-6">
              Have a question about seating, group orders, or feedback? Reach out below or call the
              café directly.
            </p>

            {submitted ? (
              <div className="py-8 px-6 rounded-xl bg-[#1E1813] border border-[#C89B6E]/35 text-center space-y-4">
                <CheckCircle2
                  className="w-10 h-10 text-[#C89B6E] mx-auto"
                  aria-hidden="true"
                />
                <h4 className="font-display text-xl font-semibold text-[#F5EFE6]">
                  Message Validated (Demo Preview)
                </h4>
                <p className="text-sm text-[#C2B7AB] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#F5EFE6]">{name}</strong>. This contact form
                  demonstrates validation and preview submission; no live message has been
                  transmitted to Mud Cups yet. For immediate inquiries, please call{" "}
                  <a href={BUSINESS_INFO.phoneHref} className="text-[#E2B887] underline">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2.5 min-h-[42px] rounded-lg border border-[#D4A373]/30 bg-[#241D18] hover:border-[#C89B6E] text-sm font-semibold text-[#F5EFE6] transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#E5DDD3] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full h-11 px-3.5 rounded-lg bg-[#120D0B] border border-[#D4A373]/20 text-sm text-[#F5EFE6] placeholder:text-[#7E7267] focus:border-[#C89B6E] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="text-xs text-[#F29C8B] mt-1.5">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-[#E5DDD3] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full h-11 px-3.5 rounded-lg bg-[#120D0B] border border-[#D4A373]/20 text-sm text-[#F5EFE6] placeholder:text-[#7E7267] focus:border-[#C89B6E] focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs text-[#F29C8B] mt-1.5">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#E5DDD3] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full h-11 px-3.5 rounded-lg bg-[#120D0B] border border-[#D4A373]/20 text-sm text-[#F5EFE6] placeholder:text-[#7E7267] focus:border-[#C89B6E] focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="text-xs text-[#F29C8B] mt-1.5">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#E5DDD3] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about opening hours, takeaway, or group seating..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full p-3.5 rounded-lg bg-[#120D0B] border border-[#D4A373]/20 text-sm text-[#F5EFE6] placeholder:text-[#7E7267] focus:border-[#C89B6E] focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs text-[#F29C8B] mt-1.5">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-lg bg-[#C89B6E] hover:bg-[#D8AE82] text-[#140F0C] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                  <span className="text-xs text-[#9A8E82]">
                    Form preview · Direct calls reach the café
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
