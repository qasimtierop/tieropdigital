"use client";
import { useEffect, useRef, useState } from "react";

const words = ["save time", "cut costs", "reply faster", "fix bottlenecks", "grow sales"];

/**
 * Hero line: "We help businesses ___ with AI." The word changes every couple of
 * seconds, and tapping it jumps to the next one straight away.
 */
export function HeroRotator() {
  const [index, setIndex] = useState(0);
  const timer = useRef<number>(0);
  const start = () => {
    window.clearInterval(timer.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = window.setInterval(() => setIndex(current => (current + 1) % words.length), 2200);
  };
  useEffect(() => { start(); return () => window.clearInterval(timer.current); }, []);
  const next = () => { setIndex(current => (current + 1) % words.length); start(); };
  return <p className="hero-rotator">
    <span className="sr-only">We help businesses save time, cut costs, reply faster, fix bottlenecks and grow sales with AI.</span>
    <span aria-hidden="true">We help businesses <button type="button" tabIndex={-1} className="hero-rotator-slot" onClick={next}><span key={index} className="hero-rotator-word">{words[index]}</span></button> with AI.</span>
  </p>;
}
