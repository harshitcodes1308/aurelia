import { ClinicWordmark } from "@/components/clinic-wordmark";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { clinic, whatsAppLink } from "@/lib/site";

export function Header({ onBook }: { onBook: () => void }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="wordmark" href="#top" aria-label={`${clinic.name}, home`}>
          <ClinicWordmark eager />
        </a>
        <div className="header-actions">
          <a className="icon-circle" href={clinic.phoneHref} aria-label={`Call AHT Aurelia Clinic on ${clinic.phoneDisplay}`}>
            <Phone aria-hidden="true" />
          </a>
          <a className="icon-circle" href={whatsAppLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with AHT Aurelia Clinic on WhatsApp">
            <WhatsAppIcon />
          </a>
          <button className="btn btn-small" type="button" onClick={onBook}>Talk to Our Experts</button>
        </div>
      </div>
    </header>
  );
}
