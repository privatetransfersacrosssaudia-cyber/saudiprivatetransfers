import type { ElevationProfile } from "@/lib/content/riyadh/types";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "cn";

/**
 * A road's elevation profile, with a vehicle driving up it.
 *
 * ## What it is
 *
 * The shape is the data. Each point sits at the centre of an equal column and
 * its height is its real elevation as a fraction of the highest point on the
 * route, so the climb a reader sees is the climb that is published. There is
 * no smoothing and no decorative curve between points, because a curve would
 * be drawing a gradient nobody measured.
 *
 * The horizontal axis is **sequence, not distance**. Every page using this
 * must say so in its `footnote`: the elevations are sourced and the spacing
 * is not, and a chart that is honest about one axis and quietly wrong about
 * the other is worse than no chart.
 *
 * ## Why it is `aria-hidden`
 *
 * Every figure in the drawing is repeated in the list beneath it, in text,
 * with its own heading and note. The picture is therefore pure decoration and
 * can be switched off entirely for reduced motion without costing anybody a
 * fact. That is the rule for all the motion on this site.
 *
 * ## Why the band is drawn twice
 *
 * The first version of this stretched one band to the container with
 * `preserveAspectRatio="none"`. That is the easy way to make an SVG chart
 * responsive and it ruins anything in the chart that is a picture rather than
 * a plot: user space is scaled unevenly, so the vehicle came out squashed
 * flat on a wide screen. So the band scales uniformly, and there are two of
 * them — a tall narrow one for phones and a wide shallow one above `sm` —
 * because the right *proportion* for a 390 px column is not the right
 * proportion for a 1,200 px one. Only one is ever rendered to the reader.
 *
 * ## Why the vehicle loops on a timer rather than following the scroll
 *
 * The rest of the site's motion is scroll-driven, which is better: it is
 * exact at any position and free when the page is still. This one is not,
 * for a mechanical reason. The marker is an SVG child so that `offset-path`
 * can be expressed in the same user units as the path it follows — an HTML
 * element overlaid on the chart would need pixel coordinates that change
 * with every viewport width. SVG children do not reliably get the CSS box
 * that `animation-timeline: view()` measures against, so a timer it is.
 *
 * The keyframes hold at the summit for the last third of the cycle, so the
 * loop reads as *a journey, then a pause* rather than as something spinning.
 *
 * ## Why the marker stays upright
 *
 * `offset-rotate: 0deg`. The slope a reader sees depends on the band's
 * proportion, which differs between the two bands, so a tangent angle would
 * be right on one and wrong on the other. A vehicle that climbs without
 * tilting is undramatic and correct; one that tilts by a wrong angle is
 * dramatic and wrong.
 */

const BAND_WIDTH = 1000;

/** The two proportions. `car` is the marker radius in user units, picked so
 *  that the vehicle lands at roughly the same size on screen in both. */
const BANDS = [
  { key: "narrow", height: 460, top: 54, car: 36, className: "sm:hidden" },
  {
    key: "wide",
    height: 230,
    top: 28,
    car: 14,
    className: "hidden sm:block",
  },
] as const;

const LEGEND_COLUMNS: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export function ClimbProfile({
  locale,
  profile,
  className,
}: {
  locale: Locale;
  profile: ElevationProfile;
  className?: string;
}) {
  const peak = Math.max(...profile.points.map((point) => point.metres));

  return (
    <div className={className}>
      {/*
        Mirrored in Arabic so the journey still begins at the reading edge.
        All labels live in HTML below rather than inside the SVG, so nothing
        legible is caught by the mirror.
      */}
      {BANDS.map((band) => {
        const coords = profile.points.map((point, index, all) => ({
          x: ((index + 0.5) / all.length) * BAND_WIDTH,
          y: band.height - (point.metres / peak) * (band.height - band.top),
        }));

        const line = coords
          .map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`)
          .join(" ");

        const first = coords[0].y.toFixed(1);
        const last = coords[coords.length - 1].y.toFixed(1);

        /*
          The filled area runs the full width: it starts at the left edge at
          the first point's height and finishes at the right edge at the
          last point's, so the band has no wedge of empty ground at either
          end.
        */
        const area = `0,${band.height} 0,${first} ${line} ${BAND_WIDTH},${last} ${BAND_WIDTH},${band.height}`;

        /*
          The same geometry again as a path, for the marker to travel — but
          inset by the marker's radius at both ends. The filled band runs to
          the edges; a vehicle that did the same would be sliced in half by
          the viewBox at the start and end of every loop.
        */
        const motionPath = `M ${band.car},${first} ${coords
          .map((c) => `L ${c.x.toFixed(1)},${c.y.toFixed(1)}`)
          .join(" ")} L ${BAND_WIDTH - band.car},${last}`;

        const fillId = `climb-fill-${band.key}`;

        return (
          <svg
            key={band.key}
            aria-hidden
            viewBox={`0 0 ${BAND_WIDTH} ${band.height}`}
            className={cn("h-auto w-full rtl:-scale-x-100", band.className)}
          >
            <defs>
              <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  className="text-palm"
                  stopColor="currentColor"
                  stopOpacity="0.32"
                />
                <stop
                  offset="100%"
                  className="text-palm"
                  stopColor="currentColor"
                  stopOpacity="0.03"
                />
              </linearGradient>
            </defs>

            <polygon points={area} fill={`url(#${fillId})`} />

            {/* The road surface. */}
            <polyline
              points={line}
              className="fill-none stroke-palm-deep"
              strokeWidth={3}
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />

            {/* Its centre line, dashed, laid over the surface. */}
            <polyline
              points={line}
              className="fill-none stroke-white/75"
              strokeWidth={1}
              strokeDasharray="6 7"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />

            {profile.points.map((point, index) => (
              <circle
                key={point.name.en}
                cx={coords[index].x}
                cy={coords[index].y}
                r={band.car * 0.42}
                className="fill-palm-deep stroke-background"
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {/*
              The vehicle. A group rather than an icon component, because it
              has to be an SVG child to share the path's coordinate system.
              Drawn at radius 13 and scaled to the band, so one drawing
              serves both proportions.
            */}
            <g
              className="climb-car"
              style={{
                offsetPath: `path("${motionPath}")`,
                offsetRotate: "0deg",
              }}
            >
              <g transform={`scale(${(band.car / 13).toFixed(3)})`}>
                <circle r={13} className="fill-ink" />
                <circle
                  r={13}
                  className="fill-none stroke-white/80"
                  strokeWidth={2}
                />
                {/* A small car, drawn from the origin so it rides the path. */}
                <g
                  className="fill-none stroke-white"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M -6.5 1 L -5.6 -1.8 A 1.6 1.6 0 0 1 -4.2 -2.8 L 4.2 -2.8 A 1.6 1.6 0 0 1 5.6 -1.8 L 6.5 1" />
                  <path d="M -7 1 L 7 1 L 7 3 L -7 3 Z" />
                  <path d="M -4 3 L -4 4.4 M 4 3 L 4 4.4" />
                </g>
              </g>
            </g>
          </svg>
        );
      })}

      <ol
        role="list"
        className={cn(
          "reveal-group mt-1 grid grid-cols-1 gap-x-6 gap-y-8 border-t-2 border-palm/30 pt-7",
          LEGEND_COLUMNS[profile.points.length] ?? "sm:grid-cols-2",
        )}
      >
        {profile.points.map((point) => (
          <li key={point.name.en}>
            {/*
              Latin digits in both languages, grouped with a comma: the
              `.numeric` utility isolates them inside RTL text, which is how
              the rest of the site sets figures.
            */}
            <p className="numeric font-heading text-3xl text-palm-deep">
              {point.metres.toLocaleString("en-US")}
              <span className="ms-1 text-sm text-muted-foreground">
                {locale === "ar" ? "م" : "m"}
              </span>
            </p>
            <h3 className="text-h4 mt-1.5 text-ink">{point.name[locale]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {point.note[locale]}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {profile.footnote[locale]}
      </p>
    </div>
  );
}
