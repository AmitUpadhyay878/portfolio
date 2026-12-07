"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";


if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero .badge", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
      });

      gsap.from(".hero h1", {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.15,
        ease: "power3.out",
        immediateRender: false,
      });

      gsap.from(".hero .role", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.3,
        ease: "power3.out",
        immediateRender: false,
      });

      gsap.from(".hero .lead", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.45,
        ease: "power3.out",
        immediateRender: false,
      });

      gsap.from(".hero .cta > *", {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.6,
        delay: 0.6,
        ease: "power3.out",
        immediateRender: false,
      });

      gsap.from(".hero .stats > div", {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.6,
        delay: 0.75,
        ease: "power3.out",
        immediateRender: false,
      });

      gsap.from(".term", {
        opacity: 0,
        x: 40,
        duration: 1,
        delay: 0.5,
        ease: "power3.out",
        immediateRender: false,
      });

      ScrollTrigger.create({
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          if (termRef.current) {
            gsap.to(termRef.current, {
              y: self.progress * -100,
              ease: "none",
            });
          }
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <header className="hero" id="top" ref={heroRef}>
      
      <div className="wrap hgrid">
        <div>
          <span className="badge">
            <span className="dot"></span>
            Available for new projects
          </span>
          <h1>
            Amit<span>.</span><br />
            Upadhyay<span>.</span>
          </h1>
          <div className="role">MERN Stack Developer</div>
          <p className="lead">
            I build full-stack web applications with MongoDB, Express, React and
            Node.js: scoped cleanly, architected properly, and shipped to production.
          </p>
          
          <div className="stats">
            <div>
              <b>14+</b>
              <small>products built from scratch</small>
            </div>
            <div>
              <b>4</b>
              <small>live sites you can visit</small>
            </div>
            <div>
              <b>MERN</b>
              <small>core stack</small>
            </div>
          </div>

          <div className="cta">
            <a
              href="/Amit_Upadhyay_MERNStack_Developer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary opacity-100"
            >
             DOWNLOAD RESUME
            </a>
          </div>
        </div>

        <div className="term" ref={termRef}>
          <div className="tbar">
            <i></i>
            <i></i>
            <i></i>
            <span>amit.config.js</span>
          </div>
          <pre>
            {`<span class="code-comment">// amit.config.js</span>
<span class="code-keyword">const</span> <span class="code-function">developer</span> = {
  <span class="code-property">name</span>: <span class="code-string">"Amit Upadhyay"</span>,
  <span class="code-property">role</span>: <span class="code-string">"MERN Stack Developer"</span>,
  <span class="code-property">github</span>: <span class="code-string">"amitupadhyay878"</span>,
  <span class="code-property">products</span>: <span class="code-string">"14+ from scratch"</span>,
  <span class="code-property">stack</span>: [
    <span class="code-string">"MongoDB"</span>,
    <span class="code-string">"Express"</span>,
    <span class="code-string">"React"</span>,
    <span class="code-string">"Node.js"</span>,
  ],
  <span class="code-property">status</span>: <span class="code-string">"open to work"</span>,
};
<span class="code-keyword">export default</span> developer;`}
          </pre>
        </div>
      </div>
    </header>
  );
}