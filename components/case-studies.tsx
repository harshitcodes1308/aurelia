import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cases } from "@/lib/cases";

export function CaseStudies({ onBook }: { onBook: () => void }) {
  return (
    <section id="results" className="section section-tint" aria-labelledby="results-title">
      <div className="container center">
        <h2 id="results-title" className="section-title">Hair Transplant Photo Gallery</h2>
        <div className="case-grid">
          {cases.map((item) => (
            <article className="case-card" key={item.src}>
              <div className="case-media">
                <Image src={item.src} alt={item.alt} fill sizes="(max-width: 860px) 46vw, 25vw" style={{ objectPosition: item.position }} />
              </div>
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
        <p className="results-note">Results may vary from person to person.</p>
        <button className="btn" type="button" onClick={onBook}>Talk With Hair Transplant Doctor <ArrowRight aria-hidden="true" /></button>
      </div>
    </section>
  );
}
