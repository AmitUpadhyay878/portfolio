"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const nextItems = [
  {
    label: "core focus",
    title: "TypeScript",
    desc: "Type-safe code across frontend and backend for fewer bugs and safer refactors.",
  },
  {
    label: "exploring",
    title: "Next.js",
    desc: "Server rendering and the app router for faster, SEO-friendly products.",
  },
  {
    label: "exploring",
    title: "System Design",
    desc: "Caching, queues and scalable API patterns behind growing products.",
  },
  {
    label: "destination",
    title: "Scalable Products",
    desc: "Shipping reliable, well-tested products that handle real traffic.",
  },
];

export default function NextSection() {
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
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
      }

      const cardElements = sectionRef.current?.querySelectorAll(".ngrid .card");
      if (cardElements) {
        gsap.from(cardElements, {
          opacity: 0,
          y: 30,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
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
    <section id="next">
      <div className="wrap rv" ref={sectionRef}>
        <span className="eyebrow">05 — What's Next</span>
        <h2>From building software<br />to <span>building better systems.</span></h2>
        <p className="lead">
          MERN taught me how to turn ideas into products. The next multiplier is a
          stronger type system, smarter architecture and faster delivery, with the
          same philosophy as always: learn it by building something with it.
        </p>
        <div className="ngrid">
          {nextItems.map((item, i) => (
            <div key={i} className="card">
              <small>{item.label}</small>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}