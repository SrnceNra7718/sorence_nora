import Magnetic from "@/app/components/effects/Magnetic";
import Link from "next/link";
import ProfileRig from "./ProfileRig";
import Reveal from "@/app/components/effects/Reveal";
import styles from "./about.module.css";

export default function IdentityHero() {
  return (
    <section
      id="identity"
      className={`${styles.section} ${styles.hero}`}
      aria-labelledby="identity-title"
    >
      <div className={styles.heroCopy}>
        <Reveal>
          <p className={styles.eyebrow}>&lt;ABOUT/&gt; · 001</p>
        </Reveal>
        <Reveal>
          <h1 id="identity-title">
            Beyond the Code.<br />
            <span>Building Experiences.</span>
          </h1>
        </Reveal>
        <Reveal>
          <p className={styles.hello}>I&apos;m Sorence Nora.</p>
        </Reveal>
        <Reveal>
          <p className={styles.lead}>
            Frontend Web Developer based in the <strong>Philippines</strong>,
            specializing in modern, responsive web applications and full-stack
            development.
          </p>
        </Reveal>
        <Reveal>
          <p className={styles.lead}>
            I turn ideas into functional digital experiences through thoughtful
            design and clean engineering.
          </p>
        </Reveal>
        <Reveal>
          <dl className={styles.status}>
            <div>
              <dt>AVAILABILITY</dt>
              <dd>
                <span className={styles.pulseDot} aria-hidden="true" />
                Open to freelance work and frontend roles
              </dd>
            </div>
            <div>
              <dt>STATUS</dt>
              <dd>Frontend Web Developer</dd>
            </div>
            <div>
              <dt>LOCATION</dt>
              <dd>Philippines</dd>
            </div>
            <div>
              <dt>CURRENT FOCUS</dt>
              <dd>React · Next.js · Supabase</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal>
          <div className={styles.actions}>
            <Magnetic className={`${styles.btn} ${styles.btnPrimary}`}>
              <a href="#journey">Explore My Journey</a>
            </Magnetic>
            <Magnetic className={`${styles.btn} ${styles.btnGhost}`}>
              <a href="#toolkit">Explore My Stack</a>
            </Magnetic>
            <Link href="/#contact" className={`${styles.btn} ${styles.btnLink}`}>
              Let&apos;s Work Together →
            </Link>
          </div>
        </Reveal>
      </div>
      <Reveal className={styles.profileReveal}>
        <ProfileRig />
      </Reveal>
      <a className={styles.scrollCue} href="#journey">
        <span aria-hidden="true" />
        SCROLL TO EXPLORE
      </a>
    </section>
  );
}
