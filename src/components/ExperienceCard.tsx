import Link from "next/link";
import type { Experience } from "@/data/experiences";
import styles from "./ExperienceCard.module.css";

export default function ExperienceCard({ exp }: { exp: Experience }) {
  return (
    <article
      className={styles.card}
      style={{ ["--card-accent" as string]: exp.accent }}
    >
      <Link
        href={`/experience/${exp.slug}`}
        className={styles.media}
        aria-label={`View ${exp.title}`}
        tabIndex={-1}
      >
        {/* Frames are captured from the experiences themselves by tools/shoot-thumbs.js */}
        <img
          className={styles.shot}
          src={exp.thumb}
          alt={`A frame from ${exp.title}`}
          loading="lazy"
          decoding="async"
          width={1280}
          height={720}
        />
        <span className={styles.scrim} />
        <span className={styles.index}>{exp.index}</span>
        <span className={styles.kicker}>
          <i className={styles.dot} />
          {exp.kicker}
        </span>
        <span className={styles.mediaFoot}>
          <h3 className={styles.title}>{exp.title}</h3>
          <span className={styles.meta}>
            {exp.year} · {exp.weight}
          </span>
        </span>
      </Link>

      <div className={styles.body}>
        <p className={styles.tagline}>{exp.tagline}</p>
        <p className={styles.desc}>{exp.description}</p>

        <ul className={styles.tags}>
          {exp.stack.map((s) => (
            <li key={s} className={styles.tag}>
              {s}
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Link className={styles.view} href={`/experience/${exp.slug}`}>
            View experience
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <a
            className={styles.raw}
            href={exp.file}
            target="_blank"
            rel="noreferrer"
            title="Open the standalone HTML file in a new tab"
          >
            Open raw HTML
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3h7v7M13 3 4 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}
