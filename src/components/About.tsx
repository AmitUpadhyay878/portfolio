"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const cards = [
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M6 6l-4 4 4 4M14 6l4 4-4 4M11 3l-2 14" />
      </svg>
    ),
    title: "Full-Stack Development",
    desc: "End-to-end web apps, from database schema to deployed, polished frontends.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <ellipse cx="10" cy="5" rx="7" ry="3" />
        <path d="M3 5v10c0 1.7 3 3 7 3s7-1.3 7-3V5" />
      </svg>
    ),
    title: "APIs & Data",
    desc: "Clean REST APIs, secure auth and MongoDB models that scale with the product.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M10 2l2.5 5.5L18 8l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
      </svg>
    ),
    title: "Real-World Products",
    desc: "Not tutorials: live products for companies, academies and job platforms.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3 17V7l7-4 7 4v10M8 17v-5h4v5" />
      </svg>
    ),
    title: "Learning by Building",
    desc: "Every skill on this site was earned by shipping something with it.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = sectionRef.current?.querySelectorAll(".rv");
      if (elements) {
        gsap.from(elements, {
          opacity: 0,
          y: 24,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about">
      <div className="wrap rv" ref={sectionRef}>
        <span className="eyebrow">01 — About</span>
        <h2>I build things that ship <span>and keep shipping.</span></h2>
        <p className="lead">
          I'm Amit, a MERN stack developer who cares about working software over
          tutorial trophies. I have built more than ten products completely from
          scratch, and four of them are live on the web today for real businesses
          and learners.
        </p>
        <p className="b">
          I work end-to-end: database schema, REST APIs, authentication, a
          polished React frontend, and the deployment that puts it in front of
          real users.
        </p>
        <div className="cards">
          {cards.map((card, i) => (
            <div key={i} className="card">
              <div className="ico">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}