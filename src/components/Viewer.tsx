"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Experience } from "@/data/experiences";
import styles from "./Viewer.module.css";

export default function Viewer({ exp }: { exp: Experience }) {
  const [loaded, setLoaded] = useState(false);
  const [chrome, setChrome] = useState(true);
  const [pop, setPop] = useState(false);
  const [overBar, setOverBar] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const timer = useRef<number | null>(null);
  const reveal = useRef<(y?: number) => void>(() => {});

  // Fade the chrome out while the experience plays; any pointer move brings it
  // back. While the pointer sits in the top strip the bar stays put, so it can
  // never fade out from under a click you were about to make.
  useEffect(() => {
    const BAR_ZONE = 96;
    const schedule = () => {
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setChrome(false), 2600);
    };
    reveal.current = (y?: number) => {
      setChrome(true);
      if (y !== undefined && y <= BAR_ZONE) {
        if (timer.current) window.clearTimeout(timer.current);
        return;
      }
      schedule();
    };
    schedule();

    const onMove = (e: PointerEvent) => reveal.current(e.clientY);
    const onKey = () => reveal.current();
    window.addEventListener("pointermove", onMove);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", onKey);
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  // The iframe covers the window, so it — not this document — receives every
  // pointer move once the bar is out of the way. Without listening inside it
  // the chrome would hide and never come back. The experiences are served from
  // /public, so same-origin access is guaranteed; the guard is for safety only.
  useEffect(() => {
    if (!loaded) return;
    let doc: Document | null = null;
    try {
      doc = frameRef.current?.contentDocument ?? null;
    } catch {
      return; // cross-origin — the window listeners above still cover the bar
    }
    if (!doc) return;

    const onMove = (e: PointerEvent) => reveal.current(e.clientY);
    const onKey = () => reveal.current();
    doc.addEventListener("pointermove", onMove, true);
    doc.addEventListener("keydown", onKey, true);
    return () => {
      doc.removeEventListener("pointermove", onMove, true);
      doc.removeEventListener("keydown", onKey, true);
    };
  }, [loaded]);

  const visible = chrome || pop || overBar;

  const toggleFullscreen = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.().catch(() => {});
  }, []);

  // Escape closes the popover first, so it never fights the experience's own
  // Escape handler unless the popover is shut.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && pop) setPop(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pop]);

  return (
    <div
      className={styles.stage}
      ref={stageRef}
      style={{ ["--v-accent" as string]: exp.accent }}
    >
      <iframe
        ref={frameRef}
        className={styles.frame}
        src={exp.file}
        title={exp.title}
        onLoad={() => setLoaded(true)}
        allow="fullscreen; autoplay; microphone; xr-spatial-tracking"
        allowFullScreen
      />

      <div className={`${styles.loader} ${loaded ? styles.loaderGone : ""}`}>
        <span className={styles.ring} />
        <span className={styles.loaderText}>Loading {exp.title}</span>
      </div>

      <div
        className={`${styles.bar} ${visible ? "" : styles.hidden}`}
        onPointerEnter={() => setOverBar(true)}
        onPointerLeave={() => setOverBar(false)}
      >
        <div className={styles.left}>
          <Link className={styles.back} href="/#gallery">
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M13 8H3M7 4 3 8l4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className={styles.label}>Gallery</span>
          </Link>
          <span className={styles.name}>
            <i className={styles.dot} />
            <span className={styles.nameText}>{exp.title}</span>
          </span>
        </div>

        <div className={styles.right}>
          <div className={styles.popWrap}>
            <button
              className={styles.action}
              onClick={() => setPop((v) => !v)}
              aria-expanded={pop}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect
                  x="1.5"
                  y="3.5"
                  width="13"
                  height="9"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M4.5 6.5h.01M7 6.5h.01M9.5 6.5h.01M4.5 9.5h5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <span className={styles.label}>Controls</span>
            </button>

            {pop && (
              <div className={styles.pop}>
                <p className={styles.popTitle}>Controls</p>
                <ul className={styles.popList}>
                  {exp.controls.map((c) => (
                    <li key={c.keys} className={styles.popRow}>
                      <span>{c.action}</span>
                      <kbd className={styles.keys}>{c.keys}</kbd>
                    </li>
                  ))}
                </ul>
                <p className={styles.popFoot}>
                  Click inside the frame first so it receives your keystrokes.
                </p>
              </div>
            )}
          </div>

          <button className={styles.action} onClick={toggleFullscreen}>
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className={styles.label}>Fullscreen</span>
          </button>

          <a className={styles.action} href={exp.file} target="_blank" rel="noreferrer">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3h7v7M13 3 4 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className={styles.label}>Raw</span>
          </a>
        </div>
      </div>
    </div>
  );
}
