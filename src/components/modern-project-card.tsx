"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Github, FileCode2, CheckCircle2, FlaskConical } from "lucide-react";
import type { FeaturedProject } from "@/lib/portfolio-data";

gsap.registerPlugin(ScrollTrigger);

interface ModernProjectCardProps {
  project: FeaturedProject;
  index: number;
}

// Turn "mcp-server-toolkit" into "mcp-server-toolkit.ts"
function toFileName(repo: string) {
  return `${repo}.ts`;
}

export function ModernProjectCard({ project, index }: ModernProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const inner = innerRef.current;
    if (!card || !inner) return;

    // Entrance animation with stagger
    gsap.fromTo(card,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        delay: (index % 3) * 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Subtle 3D tilt (desktop pointers only — harmless on touch)
    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 24;
      const rotateY = (centerX - x) / 24;

      gsap.to(inner, {
        rotateX,
        rotateY,
        transformPerspective: 1000,
        duration: 0.35,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(inner, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.5)",
      });
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [index]);

  return (
    <div ref={cardRef} className="group relative h-full" style={{ perspective: 1000 }}>
      <div
        ref={innerRef}
        className="term relative flex h-full flex-col transition-all duration-300 hover:shadow-2xl hover:shadow-black/40 group-hover:border-primary/40"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Editor tab bar */}
        <div className="term-bar justify-between">
          <span className="flex min-w-0 items-center gap-2 rounded-t-md border border-b-0 border-border bg-background/60 px-2.5 py-1 -my-1 text-foreground/90">
            <FileCode2 className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">{toFileName(project.repo)}</span>
            <span className="ml-1 text-muted-foreground/50">●</span>
          </span>
          <span className="hidden shrink-0 items-center gap-1 text-muted-foreground/70 sm:inline-flex">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
            {project.badge}
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5 font-mono">
          <h3 className="mb-1 text-lg font-bold transition-colors duration-300 group-hover:text-primary">
            <span className="tok-kw">export</span>{" "}
            <span className="text-foreground">{project.title}</span>
          </h3>
          <p className="mb-3 font-mono text-xs text-primary/90">{project.tagline}</p>

          <p className="mb-5 flex-1 font-sans text-[13px] leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          {/* Test count */}
          <p className="mb-4 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <FlaskConical className="h-3.5 w-3.5 text-primary" />
            {project.tests}
          </p>

          {/* Skills as imports */}
          <div className="mb-5 flex flex-wrap gap-1.5">
            {project.skills.map((skill) => (
              <span
                key={skill}
                className="rounded border border-border bg-secondary/60 px-2 py-0.5 text-[11px] text-muted-foreground transition-colors duration-300 hover:border-primary/40 hover:text-primary"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* GitHub link */}
          <Link
            href={`https://github.com/mhsenam/${project.repo}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="keycap inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold hover:text-primary"
          >
            <Github className="h-4 w-4" />
            mhsenam/{project.repo}
          </Link>
        </div>
      </div>
    </div>
  );
}
