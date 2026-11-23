"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function AboutSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    void video.play().catch(() => setIsPlaying(false));
  };

  return (
    <section className="about-apps px-4 py-6 sm:px-6 md:py-8 lg:px-8">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        .about-apps, .about-apps * { font-family: 'Poppins', sans-serif; }
      `}</style>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-950 shadow-xl shadow-slate-900/10">
          <video
            ref={videoRef}
            src="/videos/About.mp4"
            aria-label="About Netcradus video"
            controls
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
          />
          {!isPlaying && (
            <button
              type="button"
              onClick={playVideo}
              aria-label="Play About Netcradus video"
              className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white/90 bg-white/15 text-white backdrop-blur-sm transition hover:scale-105 hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Play className="ml-1 size-5 fill-current" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mx-auto max-w-xl text-sm leading-7 text-slate-600 md:mx-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange">
            About Netcradus
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Cybersecurity built for what comes next.
          </h2>
          <div className="mt-4 h-[3px] w-24 rounded-full bg-gradient-to-r from-brand-orange to-[#FFD1A8]" />
          <p className="mt-7">
            Netcradus builds product-led cybersecurity systems to help organizations
            protect critical digital infrastructure.
          </p>
          <p className="mt-4">
            From autonomous defense to real-time intelligence, our platform brings
            practical protection and clear visibility to complex environments.
          </p>
          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-3 font-medium text-white transition hover:-translate-y-0.5 hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
          >
            <span>Read more</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
