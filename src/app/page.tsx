"use client";

import { useMemo, useState } from "react";
import styles from "./page.module.css";

type WorkItem = {
  title: string;
  type: string;
  year: string;
};

const ITEMS_PER_PAGE = 6;

const workItems: WorkItem[] = [
  { title: "Dockside CLI Monitor", type: "Retro UX Build", year: "2025" },
  { title: "Steelworks Dashboard", type: "Frontend System", year: "2025" },
  { title: "Night Shift Planner", type: "Internal Tool", year: "2024" },
  { title: "Tape Archive Index", type: "Data Design", year: "2024" },
  { title: "Loader Game HUD", type: "Interface Concept", year: "2024" },
  { title: "Factory Ops Site", type: "Web Platform", year: "2023" },
  { title: "Signal Tower Log", type: "Product UI", year: "2023" },
  { title: "ASCII Studio", type: "Creative Coding", year: "2023" },
  { title: "Blue Screen Journal", type: "Visual Identity", year: "2022" },
  { title: "Courier Console", type: "App Redesign", year: "2022" },
  { title: "Debug Storybook", type: "Design System", year: "2022" },
  { title: "Module 8 Portfolio", type: "Personal Site", year: "2021" },
];

function PixelArtScene() {
  return (
    <svg
      viewBox="0 0 320 220"
      role="img"
      aria-label="Pixel art scene with a crane and a person working at a computer"
      className={styles.pixelArt}
      shapeRendering="crispEdges"
    >
      <rect x="0" y="0" width="320" height="220" fill="#06123c" />

      <rect x="10" y="22" width="4" height="4" fill="#d7e4ff" />
      <rect x="26" y="36" width="4" height="4" fill="#d7e4ff" />
      <rect x="46" y="18" width="4" height="4" fill="#d7e4ff" />
      <rect x="84" y="32" width="4" height="4" fill="#d7e4ff" />
      <rect x="114" y="20" width="4" height="4" fill="#d7e4ff" />
      <rect x="136" y="34" width="4" height="4" fill="#d7e4ff" />
      <rect x="282" y="16" width="4" height="4" fill="#d7e4ff" />
      <rect x="294" y="38" width="4" height="4" fill="#d7e4ff" />

      <rect x="0" y="186" width="320" height="34" fill="#0f2b66" />
      <rect x="0" y="176" width="320" height="10" fill="#11377d" />

      <rect x="34" y="50" width="24" height="136" fill="#ffc84b" />
      <rect x="34" y="50" width="24" height="6" fill="#17245f" />
      <rect x="34" y="74" width="24" height="6" fill="#17245f" />
      <rect x="34" y="98" width="24" height="6" fill="#17245f" />
      <rect x="34" y="122" width="24" height="6" fill="#17245f" />
      <rect x="34" y="146" width="24" height="6" fill="#17245f" />
      <rect x="34" y="170" width="24" height="6" fill="#17245f" />

      <rect x="58" y="56" width="154" height="20" fill="#ffc84b" />
      <rect x="58" y="70" width="154" height="6" fill="#17245f" />
      <rect x="182" y="76" width="14" height="64" fill="#ffc84b" />
      <rect x="186" y="140" width="6" height="20" fill="#d74e4e" />
      <rect x="180" y="160" width="18" height="12" fill="#d74e4e" />

      <rect x="224" y="150" width="48" height="16" fill="#9cb6ff" />
      <rect x="220" y="166" width="56" height="10" fill="#243979" />
      <rect x="224" y="144" width="18" height="6" fill="#6ee8ff" />
      <rect x="256" y="144" width="8" height="6" fill="#6ee8ff" />

      <rect x="246" y="172" width="4" height="14" fill="#6a83d8" />
      <rect x="266" y="172" width="4" height="14" fill="#6a83d8" />
      <rect x="216" y="186" width="76" height="6" fill="#17245f" />

      <rect x="194" y="160" width="18" height="14" fill="#4a67bc" />
      <rect x="198" y="146" width="10" height="14" fill="#e9b586" />
      <rect x="196" y="156" width="14" height="6" fill="#1b2d5e" />
      <rect x="188" y="174" width="28" height="14" fill="#2e4fa9" />
      <rect x="188" y="188" width="10" height="18" fill="#1b2d5e" />
      <rect x="206" y="188" width="10" height="18" fill="#1b2d5e" />

      <rect x="280" y="158" width="16" height="28" fill="#243979" />
      <rect x="284" y="148" width="8" height="10" fill="#6a83d8" />
      <rect x="0" y="208" width="320" height="12" fill="#06123c" />
    </svg>
  );
}

export default function Home() {
  const totalPages = Math.ceil(workItems.length / ITEMS_PER_PAGE);
  const [page, setPage] = useState(0);

  const visibleItems = useMemo(() => {
    const start = page * ITEMS_PER_PAGE;
    return workItems.slice(start, start + ITEMS_PER_PAGE);
  }, [page]);

  const nextPage = () => {
    setPage((current) => (current + 1) % totalPages);
  };

  const previousPage = () => {
    setPage((current) => (current - 1 + totalPages) % totalPages);
  };

  return (
    <div className={styles.page}>
      <nav className={styles.floatingMenu} aria-label="Section menu">
        <p className={styles.menuHeader}>HANELAB.EXE</p>
        <a className={styles.menuLink} href="#hero">
          01 HERO
        </a>
        <a className={styles.menuLink} href="#about">
          02 ABOUT
        </a>
        <a className={styles.menuLink} href="#portfolio">
          03 WORK
        </a>
        <a className={styles.menuLink} href="#contact">
          04 CONTACT
        </a>
      </nav>

      <header id="hero" className={`${styles.section} ${styles.heroSection}`}>
        <div className={styles.hudLine}>SYS://BOOTING HANELAB PORTFOLIO . . . OK</div>
        <div className={styles.heroLayout}>
          <div className={styles.heroText}>
            <p className={styles.kicker}>NORTON MODE / ACTIVE</p>
            <h1>HANELAB</h1>
            <p className={styles.tagline}>building practical web systems with retro soul</p>
            <p>
              Personal portfolio rendered in an 80s game interface style. T602 structure, old text game mood, and
              sharp neon highlights over a dark terminal field.
            </p>
            <p className={styles.commandLine}>
              C:\HANELAB&gt; run portfolio.exe <span className={styles.cursor}>_</span>
            </p>
          </div>
          <div className={styles.artPanel}>
            <PixelArtScene />
          </div>
        </div>
      </header>

      <section id="about" className={`${styles.section} ${styles.aboutSection}`}>
        <div className={styles.sectionTopRow}>
          <h2>ABOUT</h2>
          <p>PROFILE.DAT</p>
        </div>
        <p className={styles.aboutCopy}>
          I am Hanelab. I design and build reliable frontends for tools, products, and web platforms. The goal is
          always clean structure, clear interactions, and identity-rich visuals that still stay practical.
        </p>
        <div className={styles.statGrid}>
          <article>
            <h3>Focus</h3>
            <p>React, Next.js, scalable UI architecture</p>
          </article>
          <article>
            <h3>Approach</h3>
            <p>Fast iteration loops, measurable outcomes</p>
          </article>
          <article>
            <h3>Style</h3>
            <p>Dark terminal themes, 8-bit visual language</p>
          </article>
        </div>
      </section>

      <section id="portfolio" className={`${styles.section} ${styles.portfolioSection}`}>
        <div className={styles.titleBar}>
          <span>PORTFOLIO / ARCHIVE</span>
          <span>[ ]</span>
        </div>
        <div className={styles.contentBlock}>
          <div className={styles.portfolioTopBar}>
            <p>
              Catalog page {page + 1}/{totalPages}
            </p>
            <div className={styles.controls}>
              <button type="button" onClick={previousPage} aria-label="Previous portfolio page">
                &lt;
              </button>
              <button type="button" onClick={nextPage} aria-label="Next portfolio page">
                &gt;
              </button>
            </div>
          </div>
          <div className={styles.galleryGrid}>
            {visibleItems.map((item) => (
              <article key={`${item.title}-${item.year}`} className={styles.card}>
                <p className={styles.cardYear}>{item.year}</p>
                <h3>{item.title}</h3>
                <p>{item.type}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className={`${styles.section} ${styles.footerSection}`}>
        <div className={styles.titleBar}>
          <span>CONTACT / END.TXT</span>
          <span>[x]</span>
        </div>
        <div className={styles.footerContent}>
          <p>Open for freelance and product collaboration.</p>
          <p>
            Email: <a href="mailto:hello@hanelab.dev">hello@hanelab.dev</a>
          </p>
          <p>
            GitHub: <a href="https://github.com/hanelab">github.com/hanelab</a>
          </p>
          <p>
            LinkedIn: <a href="https://www.linkedin.com">linkedin.com/in/hanelab</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
