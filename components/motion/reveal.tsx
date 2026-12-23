import { cn } from "cn";

/**
 * Content that rises into place as the reader reaches it.
 *
 * A Server Component that applies a class and nothing else — the animation
 * itself is scroll-driven CSS (see the motion section of app/globals.css), so
 * this ships no JavaScript, hydrates nothing, and runs on the compositor.
 *
 * ## Why not an IntersectionObserver
 *
 * The usual implementation renders the content hidden and reveals it from a
 * client effect. That has three costs this site will not pay: JavaScript on
 * pages whose whole value is loading instantly on mobile data; a flash of
 * invisible content if the bundle is slow; and, worst, content that is
 * genuinely absent for anything that does not run scripts. Here the content
 * is in the HTML, visible, and complete. The animation is decoration layered
 * on top where the browser supports it.
 *
 * ## The rule for using it
 *
 * Wrap a *block* of content, never a single critical control, and never the
 * first thing in the viewport. A reveal on a hero headline animates something
 * the reader is already looking at, which reads as a delay rather than as
 * polish.
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  /** The element to render. Use a semantic tag where one fits. */
  as?: "div" | "section" | "li" | "article" | "figure";
}) {
  return <Tag className={cn("reveal", className)}>{children}</Tag>;
}

/**
 * A group whose children arrive one after another.
 *
 * Put it on the grid or list itself; each direct child is staggered by the
 * CSS. Do not nest a `Reveal` inside a `RevealGroup` — the child would carry
 * two animations of the same property and the later one would win, which is
 * a confusing way to get the behaviour one of them already gives.
 */
export function RevealGroup({
  children,
  className,
  as: Tag = "div",
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "dl";
  role?: string;
}) {
  return (
    <Tag className={cn("reveal-group", className)} {...rest}>
      {children}
    </Tag>
  );
}
