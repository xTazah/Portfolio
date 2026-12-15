import { motion } from "framer-motion";
import { ExternalLink, FileText, Code2 } from "lucide-react";
import { research } from "../constants/constants";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Paper = (typeof research)[number];

const linkIcons = {
  web: ExternalLink,
  paper: FileText,
  code: Code2,
};

const Authors = ({ authors }: { authors: Paper["authors"] }) => {
  const hasEqual = authors.some((author) => "equal" in author && author.equal);

  return (
    <p className="text-sm text-muted-foreground leading-relaxed">
      {authors.map((author, index) => (
        <span key={author.name}>
          <span
            className={cn(
              "me" in author && author.me && "font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4"
            )}
          >
            {author.name}
          </span>
          {"equal" in author && author.equal && <sup>*</sup>}
          {index < authors.length - 1 && ", "}
        </span>
      ))}
      {hasEqual && (
        <span className="block text-xs text-muted-foreground/70 mt-1">* equal contribution</span>
      )}
    </p>
  );
};

const PaperCard = ({ paper, index }: { paper: Paper; index: number }) => {
  const primaryLink = paper.links[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", duration: 1, delay: index * 0.1 }}
    >
      <Card
        className={cn(
          "bg-card border-border backdrop-blur-sm overflow-hidden group transition-all duration-300 hover:border-primary/40",
          paper.featured && "border-primary/40 shadow-[0_10px_40px_-15px_hsl(var(--primary)/0.45)]"
        )}
      >
        <div className={cn("flex flex-col", !paper.featured && "lg:flex-row")}>
          {/* Figure */}
          <a
            href={primaryLink.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${primaryLink.label}: ${paper.title}`}
            className={cn(
              "shrink-0 bg-white flex items-center justify-center p-3 overflow-hidden",
              !paper.featured && "lg:w-[42%]"
            )}
          >
            <img
              src={paper.image}
              alt={paper.title}
              loading="lazy"
              className={cn(
                "w-full object-contain",
                paper.featured ? "max-h-[380px]" : "max-h-[260px]"
              )}
            />
          </a>

          {/* Text */}
          <div className="flex-1 p-6 sm:p-8 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {paper.featured && (
                <Badge className="bg-primary text-white border-transparent hover:bg-primary">
                  Featured
                </Badge>
              )}
              <Badge
                variant="secondary"
                className="bg-primary/10 text-primary border-primary/30 hover:bg-primary/20"
              >
                {paper.venue} · {paper.year}
              </Badge>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
              {paper.title}
            </h3>

            <div>
              <Authors authors={paper.authors} />
              {paper.affiliations && (
                <p className="text-xs text-muted-foreground/80 mt-2">{paper.affiliations}</p>
              )}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">{paper.summary}</p>

            {/* Key results */}
            <dl
              className={cn(
                "grid gap-3",
                paper.highlights.length > 1 ? "sm:grid-cols-3" : "sm:grid-cols-1"
              )}
            >
              {paper.highlights.map((highlight) => (
                <div
                  key={highlight.label}
                  className="rounded-lg border border-border bg-muted/40 px-3 py-2"
                >
                  <dt className="text-lg font-black text-primary whitespace-nowrap">
                    {highlight.value}
                  </dt>
                  <dd className="text-xs text-muted-foreground leading-snug">{highlight.label}</dd>
                </div>
              ))}
            </dl>

            {/* Links */}
            <div className="flex flex-wrap gap-2 mt-auto pt-1">
              {paper.links.map((link, linkIndex) => {
                const Icon = linkIcons[link.kind as keyof typeof linkIcons];
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all hover:scale-105",
                      linkIndex === 0
                        ? "bg-primary text-white hover:bg-primary/90"
                        : "border border-border text-foreground hover:border-primary/60 hover:text-primary"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export const Research = () => {
  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8">
      <span className="hash-span" id="Research">
        &nbsp;
      </span>

      <div className="max-w-6xl mx-auto">
        <div>
          <p className="sm:text-lg text-sm text-primary uppercase tracking-wider text-center font-semibold">
            Papers and preprints
          </p>
          <h2 className="text-gray-900 dark:text-white font-black md:text-6xl sm:text-5xl text-4xl text-center mt-2">
            Research.
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-8">
          {research.map((paper, index) => (
            <PaperCard key={paper.title} paper={paper} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
