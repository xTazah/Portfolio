import { useState } from "react";
import { ArrowDownTrayIcon } from "@heroicons/react/20/solid";
import { ArrowRight, Briefcase, FlaskConical, GraduationCap, LayoutGrid } from "lucide-react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import "react-vertical-timeline-component/style.min.css";
import { workExperience } from "../constants/constants";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Experience = (typeof workExperience)[number];

const filters = [
  { id: "all", label: "All", icon: LayoutGrid },
  { id: "research", label: "Research", icon: FlaskConical },
  { id: "industry", label: "Industry", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
];

const typeMeta = {
  research: { label: "Research", icon: FlaskConical },
  industry: { label: "Industry", icon: Briefcase },
  education: { label: "Education", icon: GraduationCap },
};

const StatusPill = ({ status }: { status: string }) => {
  const isCurrent = status === "current";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold border",
        isCurrent
          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
          : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30"
      )}
    >
      <span className="relative flex size-2">
        {isCurrent && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75 animate-ping" />
        )}
        <span
          className={cn(
            "relative inline-flex size-2 rounded-full",
            isCurrent ? "bg-emerald-500" : "bg-amber-500"
          )}
        />
      </span>
      {isCurrent ? "Now" : "Up next"}
    </span>
  );
};

const WorkCard = ({ experience }: { experience: Experience }) => {
  const meta = typeMeta[experience.type as keyof typeof typeMeta];
  const TypeIcon = meta.icon;
  const status = "status" in experience ? experience.status : null;
  const link = "link" in experience ? experience.link : null;

  return (
    <VerticalTimelineElement
      contentStyle={{
        background: "hsl(var(--card))",
        color: "hsl(var(--card-foreground))",
        borderRadius: "1rem",
        border: "1px solid hsl(var(--border))",
        boxShadow: "0 10px 30px -15px hsl(var(--primary) / 0.3)",
      }}
      contentArrowStyle={{}}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className="flex justify-center items-center w-full h-full overflow-hidden rounded-full">
          <img
            src={experience.icon}
            alt={experience.company_name}
            className={cn(
              "iconFill" in experience && experience.iconFill
                ? "w-full h-full object-cover"
                : "w-[80%] h-[80%] object-contain"
            )}
          />
        </div>
      }
    >
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-primary/10 text-primary border border-primary/30">
            <TypeIcon className="w-3 h-3" />
            {meta.label}
          </span>
          {status && <StatusPill status={status} />}
        </div>
        <h3 className="text-foreground text-[24px] font-bold">{experience.title}</h3>
        <p
          className="text-primary !text-[18px] font-semibold"
          style={{ margin: 0 }}
        >
          {experience.company_name}
        </p>
      </div>

      <ul className="mt-5 list-disc ml-5 space-y-2">
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className="text-card-foreground text-[14px] pl-1 tracking-wider"
          >
            {point}
          </li>
        ))}
      </ul>

      {link && (
        <a
          href={link.href}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline group/link"
        >
          {link.label}
          <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
        </a>
      )}
    </VerticalTimelineElement>
  );
};

export const Work = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleExperience = workExperience.filter(
    (experience) => activeFilter === "all" || experience.type === activeFilter
  );

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8">
      <span className="hash-span" id="Work">
        &nbsp;
      </span>

      <div className="max-w-7xl mx-auto">
        <div>
          <p className="sm:text-lg text-sm text-primary uppercase tracking-wider text-center font-semibold">
            What I have done so far
          </p>
          <h2 className="text-gray-900 dark:text-white font-black md:text-6xl sm:text-5xl text-4xl text-center mt-2">
            Experience.
          </h2>
        </div>

        {/* Filter */}
        <div
          className="mt-8 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter experience by type"
        >
          {filters.map((filter) => {
            const Icon = filter.icon;
            const count =
              filter.id === "all"
                ? workExperience.length
                : workExperience.filter((experience) => experience.type === filter.id).length;
            const isActive = activeFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200",
                  isActive
                    ? "bg-primary text-white border-primary shadow-lg shadow-primary/30"
                    : "bg-card text-muted-foreground border-border hover:border-primary/60 hover:text-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                {filter.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 text-xs tabular-nums",
                    isActive ? "bg-white/20" : "bg-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 sm:mt-14 flex flex-col items-center">
          {/* Remount per filter so the entries replay their entrance animation */}
          <VerticalTimeline key={activeFilter}>
            {visibleExperience.map((experience) => (
              <WorkCard
                key={`${experience.title}-${experience.date}`}
                experience={experience}
              />
            ))}
          </VerticalTimeline>
          <a href="/CV_Koehler_Finn.pdf" download="CV_Koehler_Finn.pdf">
            <Button
              size="lg"
              className="mt-10 bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              <ArrowDownTrayIcon className="w-5 h-5 mr-2" />
              Download CV
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
