"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    number: "PROJECT 01 · CORPORATE WEBSITE",
    name: "Rigved Infotech",
    desc: "Website for an IT consulting and software company with 15+ years of delivery: digital transformation, ERP support, cloud, staffing and its own TRU solution frameworks, all presented clearly for enterprise buyers.",
    tags: ["Next.js", "React", "Responsive UI", "Service pages"],
    url: "https://rigvedit.com",
    domain: "rigvedit.com",
    image: "https://rigvedit.com/images/ogimage/Home.png",
    fallbackTitle: "RigvedIT",
  },
  {
    number: "PROJECT 02 · E-LEARNING PLATFORM",
    name: "Secret SSM",
    desc: "Italian exam-prep platform for medical graduates sitting the SSM specialisation test: courses, manuals, an exam simulator, free study materials, student reviews and a blog.",
    tags: ["Course catalogue", "Blog &amp; SEO", "Reviews", "Italian locale"],
    url: "https://www.secretssm.com/",
    domain: "secretssm.com",
    image: "https://www.secretssm.com/wp-content/uploads/2024/12/home.webp",
    fallbackTitle: "Secret SSM",
  },
  {
    number: "PROJECT 03 · ACADEMY PLATFORM",
    name: "Secret Key Academy",
    desc: "Online academy website built for learners in Italy, covering course presentation, enrolment pathways and a clean, mobile-friendly learning experience.",
    tags: ["Academy site", "Responsive UI", "Italian market"],
    url: "https://secretkeyacademy.it/",
    domain: "secretkeyacademy.it",
    image: "",
    fallbackTitle: "Secret Key Academy",
  },
  {
    number: "PROJECT 04 · JOB PLATFORM",
    name: "InfoSec Hire",
    desc: "Job board connecting cybersecurity professionals with hiring teams: searchable listings, a focused niche and a fast, simple apply flow.",
    tags: ["Job listings", "Search &amp; filters", "Responsive UI"],
    url: "https://infosechire.jobs/",
    domain: "infosechire.jobs",
    image: "",
    fallbackTitle: "InfoSec Hire",
  },
];

export default function Projects() {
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
            toggleActions: "play none none reverse",
          },
        });
      }

      const pcElements = sectionRef.current?.querySelectorAll(".pc");
      if (pcElements) {
        gsap.from(pcElements, {
          opacity: 0,
          y: 30,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });
      }

      const moreElement = document.querySelector(".more");
      if (moreElement) {
        gsap.from(moreElement, {
          opacity: 0,
          y: 30,
          duration: 0.8,
          delay: 0.2,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".more",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, sectionRef);

    // Ensure ScrollTrigger refreshes on mount for correct initial positions
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects">
      <div className="wrap rv" ref={sectionRef}>
        <span className="eyebrow">03 — Featured Projects</span>
        <h2>Products, <span>not just projects.</span></h2>
        <p className="lead">
          Four live sites you can open right now, plus a GitHub full of builds made from scratch.
        </p>

        <div className="pgrid">
          {projects.map((project, i) => (
            <article key={i} className="pc">
              <div className="pv">
                <div className="tbar">
                  <i></i>
                  <i></i>
                  <i></i>
                  <span>{project.domain}</span>
                </div>
                <div className="pimg">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.name} homepage`}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <b>{project.fallbackTitle}</b>
                  )}
                </div>
              </div>
              <div className="pbody">
                <span className="pno">{project.number}</span>
                <h3>{project.name}</h3>
                <p>{project.desc}</p>
                <div className="tags">
                  {project.tags.map((tag, j) => (
                    <span key={j} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Visit live site ↗
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="more">
          <div>
            <h3>And 10+ more, built from scratch.</h3>
            <p>
              Full-stack MERN apps, dashboards, REST APIs and experiments live on my GitHub.
              Browse the source, issues and commit history.
            </p>
            <div style={{ marginTop: "20px" }}>
              <Link
                href="https://github.com/amitupadhyay878"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Explore GitHub →
              </Link>
            </div>
          </div>
          <strong>10+</strong>
        </div>
      </div>
    </section>
  );
}