"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { cases } from "@/lib/cases";

export function ResultSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((step: number) => setIndex((value) => (value + step + cases.length) % cases.length), []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => go(1), 4000);
    return () => window.clearInterval(timer);
  }, [go, paused]);

  return (
    <div
      className="result-slider"
      aria-roledescription="carousel"
      aria-label="Patient gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="result-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {cases.map((item, i) => (
          <div className="result-slide" key={item.src} aria-hidden={i !== index} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${cases.length}`}>
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 520px) 92vw, 460px"
              style={{ objectPosition: item.position }}
              preload={i === 0}
            />
          </div>
        ))}
      </div>
      <button className="slider-arrow prev" type="button" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft aria-hidden="true" /></button>
      <button className="slider-arrow next" type="button" onClick={() => go(1)} aria-label="Next photo"><ChevronRight aria-hidden="true" /></button>
      <div className="slider-dots">
        {cases.map((item, i) => (
          <button key={item.src} type="button" className={i === index ? "active" : ""} onClick={() => setIndex(i)} aria-label={`Show photo ${i + 1}`} aria-current={i === index} />
        ))}
      </div>
    </div>
  );
}
