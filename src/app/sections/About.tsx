import React from "react";
import Image from "next/image";
import Link from "next/link";
import CertificationsSummary from "@/app/components/certificates/CertificationsSummary";

const About = () => {
  return (
    <section className="section-pad" id="about">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-[0.5fr_1fr] md:gap-[24px]">
          <div className="rounded-[2px] border border-line bg-bg-1 p-[clamp(24px,3vw,36px)]">
            <div
              className="eyebrow"
              data-circuit-node="about"
              style={{ marginBottom: "14px" }}
            >
              <span className="relative flex flex-row items-center gap-[6px]">
                <span className="absolute -left-3 top-0 hidden md:block">
                  &lt;
                </span>
                <span className="material-symbols-outlined block text-[14px]">
                  {"person"}
                </span>
                <span className="hidden md:inline">{"About"}</span>
                <span className="absolute -right-6 top-0 hidden md:block">
                  /&gt;
                </span>
              </span>
            </div>
            <h2 className="reveal reveal-d1 flex items-center gap-[18px] font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.01em] text-ink-0">
              <Image
                src="/sorence-nora-portfolio-logo.png"
                alt="Sorence Nora"
                width={90}
                height={90}
                className="h-[72px] w-[72px] shrink-0 md:h-[90px] md:w-[90px]"
              />
              <span>
                Sorence
                <br />
                Nora.
              </span>
            </h2>
          </div>
          <div className="rounded-[2px] border border-line bg-bg-1 p-[clamp(24px,3vw,36px)]">
            <div className="reveal reveal-d1 text-[1.05rem] leading-[1.85] text-ink-1">
              <p>
                I&apos;m a full-stack web developer based in the{" "}
                <strong className="font-medium text-ink-0">Philippines</strong>,
                building fast, responsive websites and web apps for businesses.
              </p>
              <p className="mt-[14px]">
                I care about the details that make an interface feel considered:
                clear hierarchy, consistent spacing, and interactions that
                respond the way people expect.
              </p>
            </div>
            <Link
              href="/about"
              className="mt-[18px] inline-flex items-center gap-[6px] font-mono text-[12.5px] text-accent"
            >
              Read more about me →
            </Link>
          </div>
        </div>

        <div className="mt-[56px]">
          <CertificationsSummary />
        </div>
      </div>
    </section>
  );
};

export default About;
