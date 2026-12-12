"use client";

import React, { useEffect, useRef, useState } from "react";

interface TypewriterTextProps {
  words: readonly string[];
  loop?: boolean;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  hideCursorOnDone?: boolean;
  className?: string;
  cursorClassName?: string;
}

/**
 * Keyboard-style character-by-character typewriter with blinking cursor.
 * Supports multi-phrase cycling (loop=true) or scroll-triggered one-shot typing (loop=false).
 */
export function TypewriterText({
  words,
  loop = true,
  typingSpeed = 55,
  deletingSpeed = 30,
  pauseMs = 1700,
  hideCursorOnDone = false,
  className,
  cursorClassName,
}: TypewriterTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(loop);
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(words[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);
  const [done, setDone] = useState(false);

  // Trigger one-shot typing on scroll into view and reset to 0 cleanly on mount when animating
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const el = ref.current;
    if (!el) return;

    if (loop) {
      const id = window.requestAnimationFrame(() => {
        setCharCount(0);
        setStarted(true);
      });
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCharCount(0);
            setStarted(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [loop]);

  useEffect(() => {
    if (!started || done || words.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const currentWord = words[wordIndex % words.length];

    if (!deleting && charCount < currentWord.length) {
      const timer = window.setTimeout(() => {
        setCharCount((c) => c + 1);
      }, typingSpeed);
      return () => window.clearTimeout(timer);
    }

    if (!deleting && charCount >= currentWord.length) {
      if (!loop && wordIndex >= words.length - 1) {
        const timer = window.setTimeout(() => setDone(true), 500);
        return () => window.clearTimeout(timer);
      }
      const timer = window.setTimeout(() => {
        setDeleting(true);
      }, pauseMs);
      return () => window.clearTimeout(timer);
    }

    if (deleting && charCount > 0) {
      const timer = window.setTimeout(() => {
        setCharCount((c) => c - 1);
      }, deletingSpeed);
      return () => window.clearTimeout(timer);
    }

    if (deleting && charCount === 0) {
      const timer = window.setTimeout(() => {
        setDeleting(false);
        setWordIndex((idx) => (idx + 1) % words.length);
      }, 160);
      return () => window.clearTimeout(timer);
    }
  }, [started, done, words, wordIndex, charCount, deleting, typingSpeed, deletingSpeed, pauseMs, loop]);

  const currentWord = words[wordIndex % words.length] ?? "";
  const visibleText = started ? currentWord.slice(0, charCount) : currentWord;
  const showCursor = !(hideCursorOnDone && done);

  return (
    <span ref={ref} className={className} aria-label={currentWord}>
      <span aria-hidden="true">{visibleText}</span>
      {showCursor && (
        <span
          aria-hidden="true"
          className={`inline-block w-[2px] h-[1.05em] bg-primary ml-1 align-middle animate-caret-blink ${cursorClassName ?? ""}`}
        />
      )}
    </span>
  );
}
