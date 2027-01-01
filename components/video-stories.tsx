"use client";

import { ArrowRight, ChevronDown, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { clinic } from "@/lib/site";

const videos = [
  { id: "5966", title: "A patient's transplant experience" },
  { id: "6253", title: "Hairline planning and treatment" },
  { id: "7452", title: "Post-transplant hair wash", poster: "aurelia-7452-care.jpg" },
  { id: "5967", title: "From consultation to treatment" },
  { id: "6018", title: "Hairline and crown views" },
  { id: "6062", title: "A patient shares his experience" },
  { id: "6284", title: "Hairline marking and procedure prep" },
  { id: "6379", title: "Talking through the transplant" },
  { id: "6643", title: "Hair transplant progress" },
  { id: "6672", title: "A patient's procedure-day update" },
  { id: "7466", title: "Patient follow-up interview" },
  { id: "7875", title: "Hairline and procedure-day footage" },
  { id: "7889", title: "Inside a patient's clinic visit" },
];

const featuredCount = 8;

export function VideoStories() {
  return (
    <section id="videos" className="section" aria-labelledby="videos-title">
      <div className="container center">
        <h2 id="videos-title" className="section-title">Patient Stories</h2>
        <div className="video-grid video-featured">
          {videos.slice(0, featuredCount).map((video) => <VideoCard key={video.id} {...video} />)}
        </div>
        <details className="video-more">
          <summary><span className="video-more-closed">See all {videos.length} videos</span><span className="video-more-open">Show featured videos</span><ChevronDown aria-hidden="true" /></summary>
          <div className="video-grid">
            {videos.slice(featuredCount).map((video) => <VideoCard key={video.id} {...video} />)}
          </div>
        </details>
        <a className="btn" href={clinic.youtube} target="_blank" rel="noopener noreferrer">Visit our YouTube channel <ArrowRight aria-hidden="true" /></a>
      </div>
    </section>
  );
}

function VideoCard({ id, title, poster = `aurelia-${id}.jpg` }: (typeof videos)[number]) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useRef(false);
  const pausedByVisitor = useRef(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    video.muted = true;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.intersectionRatio >= 0.5;
      if (!inView.current) {
        video.pause();
        video.muted = true;
      } else if (!reducedMotion.matches && !pausedByVisitor.current && !video.ended) {
        void video.play().catch(() => {});
      }
    }, { threshold: [0, 0.5] });

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const handleVolumeChange = (video: HTMLVideoElement) => {
    const silent = video.muted || video.volume === 0;
    setMuted(silent);

    if (!silent) {
      document.querySelectorAll<HTMLVideoElement>("#videos video").forEach((otherVideo) => {
        if (otherVideo !== video) otherVideo.muted = true;
      });
    }
  };

  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;

    if (video.muted || video.volume === 0) {
      video.muted = false;
      if (video.volume === 0) video.volume = 1;
      if (video.paused) void video.play().catch(() => {});
    } else {
      video.muted = true;
    }
  };

  const SoundIcon = muted ? VolumeX : Volume2;

  return (
    <article className="video-card">
      <div className="video-frame">
        <video
          ref={ref}
          src={`/videos/aurelia-${id}.mp4`}
          poster={`/images/patient-stories/${poster}`}
          aria-label={title}
          preload="none"
          playsInline
          muted
          controls
          onPlay={() => { pausedByVisitor.current = false; }}
          onPause={(event) => {
            if (inView.current && !event.currentTarget.ended) pausedByVisitor.current = true;
          }}
          onVolumeChange={(event) => handleVolumeChange(event.currentTarget)}
        />
        <button className="video-sound" type="button" onClick={toggleSound} aria-label={`${muted ? "Unmute" : "Mute"} ${title}`}>
          <SoundIcon aria-hidden="true" />
          <span>{muted ? "Unmute" : "Mute"}</span>
        </button>
      </div>
      <h3 className="video-title">{title}</h3>
    </article>
  );
}
