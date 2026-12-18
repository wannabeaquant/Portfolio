"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  mp4: string;
  poster: string;
  alt: string;
  fit?: "cover" | "contain";
  caption: string;
};

/** Product footage. Black and white until you hover it, plays while in view or hovered. */
export default function Reel({ mp4, poster, alt, fit = "cover", caption }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [hot, setHot] = useState(false);
  const [touch, setTouch] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setTouch(window.matchMedia("(hover: none)").matches);
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const v = vid.current;
    if (!v || reduced) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && touch) {
          v.play().catch(() => {});
          setHot(true);
        } else if (!e.isIntersecting) {
          v.pause();
          if (touch) setHot(false);
        }
      },
      { threshold: 0.6 }
    );
    if (box.current) obs.observe(box.current);
    return () => obs.disconnect();
  }, [touch, reduced]);

  const enter = () => {
    if (touch || reduced) return;
    setHot(true);
    vid.current?.play().catch(() => {});
  };
  const leave = () => {
    if (touch) return;
    setHot(false);
    vid.current?.pause();
  };

  return (
    <figure className="m-0">
      <div
        ref={box}
        onMouseEnter={enter}
        onMouseLeave={leave}
        className="relative aspect-[16/10] bg-ink overflow-hidden border-b border-rule"
        data-hover
      >
        <video
          ref={vid}
          poster={poster}
          src={mp4}
          muted
          loop
          playsInline
          preload="none"
          aria-label={alt}
          className={`absolute inset-0 w-full h-full transition-[filter] duration-500 ${
            fit === "contain" ? "object-contain" : "object-cover"
          } ${hot ? "grayscale-0" : "grayscale"}`}
        />
      </div>
      <figcaption className="label px-6 pt-3">&ldquo;{caption}&rdquo;</figcaption>
    </figure>
  );
}
