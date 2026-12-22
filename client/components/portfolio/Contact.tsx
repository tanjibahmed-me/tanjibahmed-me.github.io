import { useState } from "react";
import { siteConfig } from "@/data/config";

const { inquiryEmail, whatsappUrl, socialLinks } = siteConfig;

const vcard = `BEGIN:VCARD
VERSION:3.0
FN:Tanjib Ahmed
N:Ahmed;Tanjib;;;
EMAIL;TYPE=INTERNET:${inquiryEmail}
TEL;TYPE=CELL:+8801815782269
URL:https://tanjibahmed.me
END:VCARD`;

const saveContact = () => {
  const url = URL.createObjectURL(new Blob([vcard], { type: "text/vcard" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "Tanjib_Ahmed.vcf";
  link.click();
  URL.revokeObjectURL(url);
};

export const Contact = () => {
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(inquiryEmail);
      setMessage("Email copied.");
    } catch {
      setMessage(
        "Your browser blocked copying. Select the address above instead.",
      );
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="wrap">
        <div className="rounded-[2rem] bg-card px-6 py-14 text-center sm:rounded-[3rem] sm:px-12 sm:py-20">
          <h2 className="section-title">Got something to make?</h2>
          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            Tell me what you need and when you need it. Saying hi is fine too.
          </p>
          <a
            href={`mailto:${inquiryEmail}`}
            className="mt-8 inline-flex min-h-11 items-center break-all font-display text-xl font-medium text-link underline decoration-2 underline-offset-8 hover:decoration-4 sm:text-3xl"
          >
            {inquiryEmail}
          </a>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Message me on WhatsApp
            </a>
            <button type="button" onClick={copyEmail} className="btn btn-quiet">
              Copy email
            </button>
            <button
              type="button"
              onClick={saveContact}
              className="btn btn-quiet"
            >
              Save contact
            </button>
          </div>
          <p
            role="status"
            className="mt-4 min-h-6 text-sm text-muted-foreground"
          >
            {message}
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-2 gap-y-1 sm:gap-x-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2 rounded-full px-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon aria-hidden className="size-5" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
