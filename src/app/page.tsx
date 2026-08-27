import ExperienceCard from "@/components/ExperienceCard";
import Starfield from "@/components/Starfield";
import { experiences } from "@/data/experiences";
import styles from "./page.module.css";

const GITHUB = "https://github.com/Ramprasanth7119/cinematic-web-experiences";

const stats = [
  { value: "4", label: "Experiences" },
  { value: "741 KB", label: "Total payload" },
  { value: "0", label: "Image assets" },
  { value: "100%", label: "Procedural" },
];

const notes = [
  {
    num: "01",
    title: "Seeded, not authored",
    body: "Every tree, gem and set is generated at runtime from a single seeded PRNG. The same seed gives the same universe on every machine — nothing was modelled by hand.",
  },
  {
    num: "02",
    title: "Time baked into geometry",
    body: "Growth times live in vertex attributes, so scrubbing, rewinding and pausing are pure shader work. Scrolling through four minutes of film costs the CPU nothing.",
  },
  {
    num: "03",
    title: "Quality that adapts",
    body: "Each 3D piece picks a HIGH, MEDIUM or LOW tier from the device, then downgrades itself if frames start slipping. Shaders are pre-compiled so nothing hitches on first use.",
  },
  {
    num: "04",
    title: "Always something to show",
    body: "If WebGL is missing or the CDN never answers, a Canvas-2D engine takes over within nine seconds. The portfolio also ships a plain, accessible page with the same content.",
  },
  {
    num: "05",
    title: "Sound without files",
    body: "Drones, ticks, chimes and the sacred chord are synthesised in Web Audio. No audio assets are downloaded, and everything stays muted until you ask for it.",
  },
  {
    num: "06",
    title: "One file each",
    body: "Every experience is a single self-contained HTML document. Open it from a folder, drop it on any host, or view it here — it behaves the same way.",
  },
];

export default function Home() {
  return (
    <>
      <div className="grain" />

      {/* ---------------------------------------------------------- hero */}
      <header className={styles.hero}>
        <Starfield />
        <div className={styles.aurora} />
        <div className={styles.vignette} />

        <div className={`shell ${styles.heroInner}`}>
          <p className={`mono ${styles.eyebrow}`}>
            <span className={styles.pulse} />
            Ramprasanth Sakthivel · Built 2026
          </p>

          <h1 className={styles.title}>
            Cinematic
            <br />
            <em>Web Experiences</em>
          </h1>

          <p className={styles.lede}>
            Four things a browser is not supposed to be able to do on its own: an{" "}
            <strong>interactive film</strong>, a <strong>3D portfolio</strong> you talk to, a{" "}
            <strong>universe grown from one seed</strong>, and an{" "}
            <strong>AI console</strong> that shows you its own thinking. No engines, no asset
            packs, no video — every frame is generated live from code.
          </p>

          <div className={styles.cta}>
            <a className={styles.primary} href="#gallery">
              Enter the gallery
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M8 3v10M4 9l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a className={styles.secondary} href={GITHUB} target="_blank" rel="noreferrer">
              Source on GitHub
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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

          <ul className={styles.stats}>
            {stats.map((s) => (
              <li key={s.label} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.scrollCue} aria-hidden="true">
          <span className={styles.scrollLine} />
          <span className="mono">Scroll</span>
        </div>
      </header>

      {/* ------------------------------------------------------- gallery */}
      <main>
        <section id="gallery" className={styles.section}>
          <div className="shell">
            <div className={styles.sectionHead}>
              <div>
                <p className="mono">The collection</p>
                <h2 className={styles.sectionTitle}>Four experiences</h2>
              </div>
              <p className={styles.sectionNote}>
                Open one in the viewer, or grab the raw HTML file — each is standalone and runs
                straight from disk.
              </p>
            </div>

            <div className={styles.grid}>
              {experiences.map((exp) => (
                <ExperienceCard key={exp.slug} exp={exp} />
              ))}
            </div>
          </div>
        </section>

        {/* --------------------------------------------------- craft */}
        <section className={`${styles.section} ${styles.craft}`}>
          <div className="shell">
            <div className={styles.sectionHead}>
              <div>
                <p className="mono">Under the hood</p>
                <h2 className={styles.sectionTitle}>How they hold together</h2>
              </div>
              <p className={styles.sectionNote}>
                The same handful of ideas carries all four pieces — and keeps them running on a
                laptop with integrated graphics.
              </p>
            </div>

            <div className={styles.notes}>
              {notes.map((n) => (
                <article key={n.num} className={styles.note}>
                  <span className={styles.noteNum}>{n.num}</span>
                  <h3 className={styles.noteTitle}>{n.title}</h3>
                  <p className={styles.noteBody}>{n.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* -------------------------------------------------------- footer */}
      <footer className={styles.footer}>
        <div className={`shell ${styles.footerInner}`}>
          <p className="mono">Ramprasanth Sakthivel — Cinematic Web Experiences</p>
          <nav className={styles.footerLinks}>
            <a href="#gallery">Gallery</a>
            <a href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://github.com/Ramprasanth7119" target="_blank" rel="noreferrer">
              @Ramprasanth7119
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
