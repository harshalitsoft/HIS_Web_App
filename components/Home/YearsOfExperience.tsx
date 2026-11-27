"use client";

import { useEffect, useRef, useState } from "react";

function getExperienceYears() {
  const currentDate = new Date();
  const targetDate = new Date(currentDate.getFullYear(), 7, 14);
  return currentDate < targetDate
    ? currentDate.getFullYear() - 2011
    : currentDate.getFullYear() - 2010;
}

export default function YearsOfExperience() {
  const targetYears = getExperienceYears();
  const [displayYears, setDisplayYears] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (hasAnimated) return;

    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setDisplayYears(targetYears);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setHasAnimated(true);

        const duration = 1400;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          // Ease-out so it settles nicely on the final number
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayYears(Math.round(eased * targetYears));
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [hasAnimated, targetYears]);

  return (
    <section ref={sectionRef}>
      <div className="container hm-experience animate-on-load">
        <div className="row hm-experience-row d-flex justify-content-center align-items-center">
          <div className="col-sm-6 hm-experience-count d-flex align-items-center justify-content-center">
            <p id="experienceYearCount" className="hm-year-count m-0">
              {displayYears}
            </p>
          </div>
          <div className="col-sm-6 hm-experience-content d-flex flex-column justify-content-between">
            <h2 className="m-0 hm-text-style-4">Years of Experience</h2>
            <p className="m-0 hm-text-style-3">
              Harshal IT Soft, with extensive experience in developing feature-rich and efficient custom apps, takes
              pride in its highly competitive team. We aim at transforming our customers’ business through innovation
              and intelligent solutions.
            </p>
            <button
              className="hm-get-in-touch-btn"
              data-bs-toggle="modal"
              data-bs-target="#enquireModalMobile"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
