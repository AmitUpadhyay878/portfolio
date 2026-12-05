"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const timeline = [
  {
    title: "Web Development Foundations",
    status: "completed",
    desc: "Started with HTML, CSS and JavaScript: building pages, breaking layouts, learning how the browser thinks.",
    tags: ["HTML", "CSS", "JavaScript"],
    className: "done",
  },
  {
    title: "MERN Stack Applications",
    status: "completed",
    desc: "Went end-to-end: React on the front, Node and Express on the back, MongoDB underneath, wired together with REST APIs and auth.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    className: "done",
  },
  {
    title: "14+ Products From Scratch",
    status: "shipped",
    desc: "Moved from \"it works locally\" to \"it works for users\", including four live sites for companies, academies and job platforms.",
    tags: ["JWT", "Redux", "Vercel", "Render"],
    className: "done",
  },
  {
    title: "Leveling Up the Stack",
    status: "in progress",
    desc: "Adding TypeScript, Next.js and SQL to the toolkit, and tightening testing, architecture and performance habits.",
    tags: ["TypeScript", "Next.js", "PostgreSQL"],
    className: "now",
  },
  {
    title: "Product Engineering &amp; Scale",
    status: "next",
    desc: "The destination: owning complex products end-to-end, from architecture decisions to production reliability.",
    tags: ["System Design", "Docker", "CI/CD"],
    className: "",
  },
];

export default function Journey() {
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

      const stElements = sectionRef.current?.querySelectorAll(".st");
      if (stElements) {
        gsap.from(stElements, {
          opacity: 0,
          x: -30,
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
    <section id="journey">
      <div className="wrap rv" ref={sectionRef}>
        <span className="eyebrow">04 — The Journey</span>
        <h2>Building in public, <span>one commit at a time.</span></h2>
        <p className="lead">
          No inflated titles. A clear trajectory, and every step backed by something that actually shipped or got learned.
        </p>
        <div className="tl">
          {timeline.map((item, i) => (
            <div key={i} className={`st ${item.className}`}>
              <h3>
                {item.title}
                <span className="pill">{item.status}</span>
              </h3>
              <p>{item.desc}</p>
              <div className="tags">
                {item.tags.map((tag, j) => (
                  <span key={j} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}