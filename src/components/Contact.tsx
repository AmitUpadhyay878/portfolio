"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rvElements = sectionRef.current?.querySelectorAll(".rv");
      if (rvElements) {
        gsap.from(rvElements, {
          opacity: 0,
          y: 24,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
      }

      const links2Elements = sectionRef.current?.querySelectorAll(".links2 > *");
      if (links2Elements && links2Elements.length > 0) {
        gsap.from(links2Elements, {
          opacity: 0,
          y: 20,
          stagger: 0.1,
          duration: 0.6,
          delay: 0.3,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className="contact">
      <div className="wrap rv" ref={sectionRef}>
        <span className="eyebrow">06 — Open to internships · freelance · collabs</span>
        <h2>Have an idea<br /><span>worth building?</span></h2>
        <p className="lead">
          I'm interested in building useful products, working on challenging software,
          and collaborating on interesting ideas. If it ships and matters, I want to hear about it.
        </p>
        <div className="link2">
          <Link href="mailto:amitupadhyay878@gmail.com" className="btn btn-primary">
            Email me
          </Link>
          <Link
            href="https://github.com/amitupadhyay878"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            GitHub
          </Link>
          <Link
            href="https://www.linkedin.com/in/amitupadhyayreactjs"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            LinkedIn
          </Link>
        </div>
        
        <a className="mail" href="mailto:amitupadhyay878@gmail.com">
          amitupadhyay878@gmail.com
        </a>
      </div>
    </section>
  );
}