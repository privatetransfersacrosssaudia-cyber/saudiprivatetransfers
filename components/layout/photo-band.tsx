import Image from "next/image";

import { altText } from "@/lib/images";
import type { Locale } from "@/lib/i18n/config";
import { image, type SiteImageKey } from "@/lib/site-images";
import { cn } from "cn";

/**
 * A full-bleed photograph with content over it.
 *
 * ## Why the site needed one
 *
 * Photographs here used to live only inside rounded boxes inside a container,
 * which keeps a page tidy and keeps it quiet. A page about driving through
 * mountains should at some point *be* the mountains. This gives every page
 * one or two moments where the image takes the full width and the type sits
 * in it rather than beside it.
 *
 * ## Legibility is not negotiable
 *
 * Text over a photograph is the easiest way on the web to ship something
 * that looks good in the designer's crop and is unreadable in everyone
 * else's. Three defences, all of them always on:
 *
 * 1. A two-stop gradient scrim, heaviest where the text is, so contrast does
 *    not depend on what the photograph happens to contain at that point.
 * 2. A flat ink wash under the gradient, so a pale sky cannot defeat it.
 * 3. White text only. There is no light variant of this component, because
 *    a light variant is how a band ends up with ink-coloured type over a
 *    photograph of a rock face.
 *
 * ## Motion
 *
 * `drift` parallaxes the image against the scroll, which is scroll-driven
 * CSS and therefore exact at any position and free when the page is still.
 * It is off for reduced motion, and the oversized `scale` in the keyframe is
 * what stops the drift exposing an edge.
 */
export function PhotoBand({
  locale,
  imageKey,
  children,
  align = "start",
  height = "tall",
  priority = false,
  drift = true,
  className,
}: {
  locale: Locale;
  imageKey: SiteImageKey;
  children: React.ReactNode;
  /** Where the content sits across the band. */
  align?: "start" | "center";
  /** `short` for a pull-quote or a caption, `tall` for a section of content. */
  height?: "short" | "tall";
  /** Only for a band above the fold. */
  priority?: boolean;
  drift?: boolean;
  className?: string;
}) {
  const photo = image(imageKey);

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-ink",
        height === "tall"
          ? "py-20 md:py-28 lg:py-36"
          : "py-14 md:py-18 lg:py-20",
        className,
      )}
    >
      <Image
        src={photo.src}
        alt={altText(photo, locale)}
        width={photo.width}
        height={photo.height}
        placeholder="blur"
        blurDataURL={photo.blurDataURL}
        priority={priority}
        sizes="100vw"
        className={cn(
          "absolute inset-0 -z-20 size-full object-cover object-center",
          drift && "drift",
        )}
      />

      {/* Flat wash first, then the directional scrim over it. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/55" />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10",
          align === "center"
            ? "bg-gradient-to-t from-ink/85 via-ink/40 to-ink/75"
            : "bg-gradient-to-r from-ink/92 via-ink/60 to-ink/25 rtl:bg-gradient-to-l",
        )}
      />

      <div className="site-container">
        <div
          className={cn(
            align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl",
          )}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
