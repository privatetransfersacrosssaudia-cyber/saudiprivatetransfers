import { cn } from "cn";

/**
 * A road seen from above, used to divide one section from the next.
 *
 * The site's connective tissue. A plain hairline rule between sections says
 * "document"; a dashed centre line with the dashes crawling says "road", on
 * a site that sells road journeys. It costs two elements and no JavaScript,
 * and once it appears two or three times down a page it stops reading as an
 * ornament and starts reading as the spine the sections are threaded on.
 *
 * Purely decorative, so `aria-hidden`: it carries no meaning a reader could
 * miss. The crawl is off under reduced motion, which leaves a static dashed
 * line — still the motif, just still.
 *
 * `tone="invert"` for a dark section, where the line has to be lighter than
 * its ground rather than darker.
 */
export function RoadDivider({
  tone = "default",
  className,
}: {
  tone?: "default" | "invert";
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("site-container", className)}>
      <div
        className={cn(
          "road-line road-line-live",
          tone === "invert" ? "text-white/25" : "text-palm/30",
        )}
      />
    </div>
  );
}
