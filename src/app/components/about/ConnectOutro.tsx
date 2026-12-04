import Link from "next/link";
import Magnetic from "@/app/components/effects/Magnetic";
import Reveal from "@/app/components/effects/Reveal";
import styles from "./about.module.css";

export default function ConnectOutro() {
  return (
    <section id="connect" className={`${styles.section} ${styles.connect}`} aria-labelledby="connect-title">
      <Reveal className={styles.leadInReveal}>
        <svg className={styles.leadIn} viewBox="0 0 600 120" aria-hidden="true">
          <path pathLength="1" d="M20 0V40L80 70H270L300 100V120" />
          <path pathLength="1" d="M580 0V40L520 70H330L300 100" />
          <circle cx="300" cy="100" r="5" />
        </svg>
      </Reveal>
      <Reveal>
        <p className={styles.eyebrow}>&lt;CONNECT/&gt; · 007</p>
      </Reveal>
      <Reveal>
        <h2 id="connect-title">
          That&apos;s a little about me.<br />
          <span>Now let&apos;s build something meaningful.</span>
        </h2>
      </Reveal>
      <Reveal>
        <div className={styles.actions}>
          <Magnetic className={`${styles.btn} ${styles.btnPrimary}`}>
            <Link href="/#contact">Let&apos;s Work Together</Link>
          </Magnetic>
          <Magnetic className={`${styles.btn} ${styles.btnGhost}`}>
            <Link href="/projects">View My Projects</Link>
          </Magnetic>
        </div>
      </Reveal>
      <Reveal>
        <ul className={styles.contact}>
          <li>
            <a href="mailto:nora.sorence@gmail.com">nora.sorence@gmail.com</a>
          </li>
          <li>
            <a href="/Resume_Nora_Sorence.pdf" target="_blank" rel="noopener noreferrer">
              Résumé (PDF)
            </a>
          </li>
          <li>
            <a href="#identity">Back to top ↑</a>
          </li>
        </ul>
      </Reveal>
      <span className={styles.exit} aria-hidden="true" />
    </section>
  );
}
