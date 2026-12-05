"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const skills = [
  {
    num: "/01",
    title: "Frontend",
    desc: "Interfaces people enjoy using",
    tags: ["HTML", "CSS", "JavaScript", "React", "Redux", "Tailwind CSS"],
    status: "active",
    count: "6 tools",
  },
  {
    num: "/02",
    title: "Backend & Database",
    desc: "Systems that hold up in production",
    tags: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs", "JWT Auth"],
    status: "active",
    count: "6 tools",
  },
  {
    num: "/03",
    title: "Deployment & Tools",
    desc: "Ship early, ship often",
    tags: ["Git", "GitHub", "Postman", "Vercel", "Render"],
    status: "active",
    count: "5 tools",
  },
  {
    num: "/04",
    title: "Growing Into",
    desc: "What I'm adding next",
    tags: ["TypeScript", "Next.js", "PostgreSQL", "Docker"],
    status: "learning",
    count: "4 tools",
  },
];

export default function Skills() {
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

      const skElements = sectionRef.current?.querySelectorAll(".sk");
      if (skElements) {
        gsap.from(skElements, {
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
    <section id="skills">
      <div className="wrap rv" ref={sectionRef}>
        <span className="eyebrow">02 — Skills &amp; Tools</span>
        <h2>A stack built for <span>shipping products.</span></h2>
        <p className="lead">
          Every tool here was learned inside real codebases and real deadlines.
        </p>
        <div className="sgrid">
          {skills.map((skill, i) => (
            <div key={i} className="sk">
              <span className="n">{skill.num}</span>
              <h3>{skill.title}</h3>
              <p>{skill.desc}</p>
              <div className="tags">
                {skill.tags.map((tag, j) => (
                  <span key={j} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <footer>
                <span>{skill.count}</span>
                <em>{skill.status === "active" ? "● active" : "● learning"}</em>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}