import { MapPin, CalendarDays } from "lucide-react";
import { EXPERIENCE } from "@/lib/portfolio-data";

/**
 * Career timeline — terminal-style log of roles.
 * Server component: no client JS needed.
 */
export function ExperienceTimeline() {
  return (
    <ol className="relative space-y-10 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-border sm:before:left-[7px]">
      {EXPERIENCE.map((job) => (
        <li key={`${job.company}-${job.period}`} className="relative pl-10">
          {/* Timeline node */}
          <span
            className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center"
            aria-hidden="true"
          >
            <span
              className={`h-3 w-3 rounded-full border-2 ${
                job.current
                  ? "border-primary bg-primary/30 shadow-[0_0_12px_var(--primary)]"
                  : "border-muted-foreground/50 bg-card"
              }`}
            />
          </span>

          <div className="term group transition-all duration-300 hover:border-primary/40">
            <div className="term-bar justify-between gap-3">
              <span className="truncate font-semibold text-foreground">
                {job.role}
                <span className="text-muted-foreground"> @ </span>
                <span className="text-primary">{job.company}</span>
              </span>
              {job.current && (
                <span className="shrink-0 rounded border border-primary/50 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                  current
                </span>
              )}
            </div>

            <div className="space-y-3 p-5">
              <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-primary" />
                  {job.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  {job.location}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {job.summary}
              </p>

              <ul className="space-y-1.5">
                {job.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-2 font-mono text-[13px] leading-relaxed text-foreground/85"
                  >
                    <span className="tok-ok shrink-0" aria-hidden="true">
                      $
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
