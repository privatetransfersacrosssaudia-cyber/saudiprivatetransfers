"use client";

import * as React from "react";
import { useRouter, usePathname } from "next/navigation";
import { GlobeIcon } from "lucide-react";

import { isLocale, localePath, type Locale } from "@/lib/i18n/config";

/**
 * Asks a first-time visitor which language they want, once.
 *
 * ## Why it is built the way it is
 *
 * A language interstitial is easy to get wrong in three ways, and each of
 * them is avoided deliberately here.
 *
 * **It must not be what a crawler sees.** The choice is stored in the
 * browser, so the gate can only decide after hydration. Until then it renders
 * nothing at all, and the page underneath is complete and readable. Googlebot
 * renders the page, finds the normal content, and never meets a blocking
 * overlay — which is what Google's own guidance on intrusive interstitials
 * asks for. Nothing about the page's markup or its canonical changes.
 *
 * **It must not ask twice.** The answer is written to `localStorage`, and a
 * visitor who has answered — or who dismissed it, which is also an answer —
 * never sees it again. Switching language later is what the header switcher
 * is for.
 *
 * **It must not shift the page.** It is `position: fixed` over the top, so it
 * takes no space in the flow and contributes nothing to CLS. It mounts in an
 * effect rather than during render, so the first paint is the page itself.
 *
 * ## Behaviour
 *
 * Both options are shown in their own language, which is the only way a
 * chooser like this makes sense: someone who cannot read English should not
 * have to read English to find the Arabic button. Choosing the language you
 * are already in simply closes it; choosing the other one swaps the locale
 * segment of the current path, so you stay on the page you landed on instead
 * of being sent to the homepage.
 *
 * Escape closes it, the backdrop closes it, and closing counts as choosing
 * the current language. Focus moves to the dialog on open and the two buttons
 * are reachable in order.
 */

const STORAGE_KEY = "pts.locale-choice";

/**
 * The stored answer, read through `useSyncExternalStore` rather than copied
 * into state by an effect.
 *
 * Two reasons. It is the idiomatic way to read a browser store without a
 * hydration mismatch — React uses the server snapshot while hydrating and the
 * real one immediately after — and it avoids setting state inside an effect,
 * which cascades a second render for every visitor including the ones who
 * will never see the dialog.
 *
 * The subscription is a no-op: nothing outside this component writes the key
 * during a page's life, and the component's own writes are paired with the
 * `closed` flag below.
 */
const subscribe = () => () => {};
const getSnapshot = () => {
  try {
    // "" means unanswered. Anything else — a real choice, or the sentinel
    // below when storage is unavailable — means do not ask.
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    // Private window with site data blocked: we could not remember an answer,
    // so asking would mean asking on every page view. Stay silent instead.
    return "unavailable";
  }
};
const getServerSnapshot = () => "server";

export function LanguageGate({ locale }: { locale: Locale }) {
  const stored = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const [closed, setClosed] = React.useState(false);
  const open = stored === "" && !closed;

  const router = useRouter();
  const pathname = usePathname() ?? `/${locale}`;
  const dialogRef = React.useRef<HTMLDivElement>(null);

  const remember = React.useCallback((value: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore: the prompt simply reappears next visit */
    }
  }, []);

  const choose = React.useCallback(
    (target: Locale) => {
      remember(target);
      setClosed(true);
      if (target === locale) return;

      // Same page, other language. Rebuilt through `localePath` so the
      // trailing slash survives and the swap does not answer 308 first.
      const segments = pathname.split("/").filter(Boolean);
      const rest =
        segments.length > 0 && isLocale(segments[0])
          ? segments.slice(1)
          : segments;
      router.push(localePath(target, rest.join("/")));
    },
    [locale, pathname, remember, router]
  );

  const dismiss = React.useCallback(() => {
    remember(locale);
    setClosed(true);
  }, [locale, remember]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center p-4 sm:items-center"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={dismiss}
        className="absolute inset-0 cursor-default bg-ink/60 backdrop-blur-[2px]"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="language-gate-title"
        tabIndex={-1}
        className="relative w-full max-w-md rounded-2xl bg-card p-7 shadow-2xl ring-1 ring-ink/10 outline-none sm:p-8"
      >
        <span
          aria-hidden
          className="inline-flex size-11 items-center justify-center rounded-full bg-palm/10 text-palm"
        >
          <GlobeIcon className="size-5" />
        </span>

        {/*
          Bilingual on purpose: a visitor who reads only one of these must be
          able to find their own button without reading the other.
        */}
        <h2
          id="language-gate-title"
          className="mt-5 text-lg leading-snug font-semibold text-ink"
        >
          <span dir="ltr" className="block">
            Choose your language
          </span>
          <span dir="rtl" className="mt-1 block">
            اختر لغتك
          </span>
        </h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            lang="en"
            dir="ltr"
            onClick={() => choose("en")}
            className="flex h-14 items-center justify-center rounded-xl border border-border bg-background px-4 text-base font-semibold text-ink transition-colors hover:border-palm hover:bg-palm/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            English
          </button>
          <button
            type="button"
            lang="ar"
            dir="rtl"
            onClick={() => choose("ar")}
            className="flex h-14 items-center justify-center rounded-xl border border-border bg-background px-4 text-base font-semibold text-ink transition-colors hover:border-palm hover:bg-palm/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            العربية
          </button>
        </div>

        <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
          <span dir="ltr" className="block">
            You can change this at any time from the top of the page.
          </span>
          <span dir="rtl" className="mt-1 block">
            يمكنك تغيير ذلك في أي وقت من أعلى الصفحة.
          </span>
        </p>
      </div>
    </div>
  );
}
