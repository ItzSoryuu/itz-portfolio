import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useToast } from "@/hooks/use-toast";

export const ContactSection = () => {
  const { toast } = useToast();
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formRef.current || status === "submitting") return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      await emailjs.sendForm(
        "service_lxat4b6",
        "template_yv8jjs6",
        formRef.current,
        "piipbIfxrDKo3yKGq"
      );

      formRef.current.reset();
      setStatus("success");
      toast({
        title: "Message sent",
        description: "Thanks for reaching out. I will reply as soon as I can.",
      });
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        "The message could not be delivered right now. Please try again or email hanifbaihaqi135@gmail.com directly."
      );
      toast({
        variant: "destructive",
        title: "Delivery failed",
        description: "Could not send your message. Try emailing directly.",
      });
      console.error("EmailJS send failed:", err);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact details */}
          <div className="lg:col-span-5">
            <p className="section-eyebrow mb-3">07 / Contact</p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.015em] leading-[1.15] text-foreground mb-4">
              Get in touch
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-8 max-w-[44ch]">
              Open to web project collaborations, school or community programs,
              and academic inquiries.
            </p>

            <dl className="divide-y divide-border border-t border-b border-border">
              <div className="py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground mb-1">
                  Email
                </dt>
                <dd>
                  <a
                    href="mailto:hanifbaihaqi135@gmail.com"
                    className="editorial-link text-sm sm:text-base break-all min-h-11 inline-flex items-center"
                  >
                    hanifbaihaqi135@gmail.com
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground mb-1">
                  Phone / WhatsApp
                </dt>
                <dd>
                  <a
                    href="tel:+6281212025134"
                    className="editorial-link text-sm sm:text-base font-mono tabular-nums min-h-11 inline-flex items-center"
                  >
                    +62 812-1202-5134
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground mb-1">
                  Location
                </dt>
                <dd className="text-sm sm:text-base text-foreground">
                  Bogor, West Java, Indonesia
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/hanif.q9/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile @hanif.q9 (opens in new tab)"
                className="btn-secondary"
              >
                Instagram (@hanif.q9)
              </a>
              <a
                href="https://wa.me/6281212025134"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp (opens in new tab)"
                className="btn-secondary"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="rounded-sm border border-border bg-card p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  Send a message
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  All fields are required. Messages are sent through EmailJS.
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="user_name"
                  required
                  autoComplete="name"
                  placeholder="Your Name"
                  disabled={status === "submitting"}
                  className="w-full min-h-11 px-3.5 py-2.5 rounded-md border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground/80 disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="user_email"
                  required
                  autoComplete="email"
                  placeholder="email@example.com"
                  disabled={status === "submitting"}
                  className="w-full min-h-11 px-3.5 py-2.5 rounded-md border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground/80 disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="user_message"
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  disabled={status === "submitting"}
                  className="w-full px-3.5 py-2.5 rounded-md border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground/80 resize-y min-h-32 disabled:opacity-60"
                />
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="rounded-sm border border-[var(--color-grade-good)]/40 bg-[var(--color-grade-good)]/10 px-4 py-3 text-sm text-foreground"
                >
                  Your message has been sent. Thank you for reaching out.
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="rounded-sm border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-foreground"
                >
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary w-full sm:w-auto min-w-[10rem]"
              >
                {status === "submitting" ? "Sending message..." : "Send message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
