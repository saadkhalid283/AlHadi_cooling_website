"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import {
  AcArt,
  FridgeArt,
  WasherArt,
  ArtDefs,
} from "@/components/sections/appliance-art";
import { site } from "@/lib/site";

// Order matches t.hero.appliances.items.
const ART = [AcArt, FridgeArt, WasherArt];
const PRICES = [site.checkPrice.ac, site.checkPrice.fridge, site.checkPrice.washer];

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const localDigits = (n: number, arabic: boolean) =>
  arabic ? String(n).replace(/\d/g, (d) => ARABIC_DIGITS[+d]) : String(n);

/** Counts up to `value` once `play` flips true. Server render and no-JS show the final number. */
function Price({
  value,
  play,
  arabic,
}: {
  value: number;
  play: boolean;
  arabic: boolean;
}) {
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!play) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const p = Math.min(1, (now - start) / 900);
      setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [play, value]);

  return <span className="tabular-nums">{localDigits(shown, arabic)}</span>;
}

/**
 * Three equal-weight entry points sitting at the fold.
 *
 * Each card is a WhatsApp deep link carrying its own appliance context, so the
 * customer's first message already says what is broken. The fixed visit and
 * full check fee sits on a seal over the picture, with the site's existing
 * promise (repair price agreed before work starts) right beside it, so the
 * price reads as a clear, fair starting point instead of a surprise.
 *
 * Phones keep slim rows: a small picture, the name, and the price, with one
 * shared reassurance line under the list.
 */
export function ApplianceRail() {
  const { t, locale } = useLanguage();
  const a = t.hero.appliances;
  const arabic = locale === "ar";

  const listRef = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = listRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative border-y border-sky-line bg-paper-alt">
      <ArtDefs />
      <div className="container-page py-6 sm:py-8 lg:py-10">
        <h2 className="text-center text-sm font-bold uppercase tracking-[0.14em] text-brand-muted rtl:text-base rtl:tracking-normal">
          {a.heading}
        </h2>

        <ul
          ref={listRef}
          className={`mt-4 grid gap-2 sm:mt-7 sm:grid-cols-3 sm:gap-5 ${seen ? "seen" : ""}`}
        >
          {a.items.map((item, i) => {
            const Art = ART[i] ?? AcArt;
            const price = PRICES[i];
            return (
              <li key={item.label}>
                <a
                  href={site.whatsappHref(item.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-center gap-3.5 rounded-xl border border-border bg-white p-3 shadow-[0_12px_24px_-18px_rgba(13,34,49,0.35)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-lift focus-visible:-translate-y-0.5 focus-visible:border-brand sm:flex-col sm:items-stretch sm:gap-0 sm:overflow-hidden sm:p-0 sm:hover:-translate-y-[3px]"
                >
                  {/* Picture */}
                  <span className="relative grid h-[72px] w-[72px] shrink-0 place-items-end justify-items-center overflow-hidden rounded-lg bg-gradient-to-b from-[#f7fbfe] to-sky-soft px-1 pb-0.5 pt-1 sm:h-[168px] sm:w-full sm:rounded-none sm:pb-1.5">
                    <Art className="h-full w-auto max-w-full" />

                    {/* Price seal (tablet and up) */}
                    <span
                      aria-hidden="true"
                      style={{ "--seal-delay": `${i * 0.15}s` } as CSSProperties}
                      className="seal absolute end-3 top-3 hidden h-[92px] w-[92px] place-content-center rounded-full bg-white text-center text-brand sm:grid"
                    >
                      <small className="text-[8.5px] font-bold uppercase leading-tight tracking-[0.12em] text-brand-muted rtl:text-[10px] rtl:tracking-normal">
                        {a.seal}
                      </small>
                      <span className="mt-px font-display text-[31px] font-extrabold leading-none tracking-[-0.04em] rtl:font-arabic">
                        <Price value={price} play={seen} arabic={arabic} />
                      </span>
                      <i className="mt-px text-[10.5px] font-extrabold not-italic tracking-[0.14em] rtl:tracking-normal">
                        {a.cur}
                      </i>
                    </span>
                  </span>

                  {/* Text */}
                  <span className="flex min-w-0 flex-1 flex-col sm:gap-3.5 sm:p-5 sm:pt-4">
                    <span className="block font-display text-[0.98rem] font-bold leading-tight tracking-[-0.01em] text-brand-ink rtl:font-arabic sm:text-[1.08rem]">
                      {item.label}
                    </span>

                    {/* Phones: the price, in one calm line */}
                    <span className="mt-1 flex items-baseline gap-1.5 text-xs text-brand-muted sm:hidden">
                      <span>{a.visit}</span>
                      <span className="font-display text-sm font-extrabold text-brand rtl:font-arabic">
                        <Price value={price} play={false} arabic={arabic} /> {a.cur}
                      </span>
                    </span>

                    {/* Tablet and up */}
                    <span className="sr-only">
                      {a.visit}: {localDigits(price, arabic)} {a.cur}
                    </span>
                    <ul className="flex flex-wrap gap-1.5 max-sm:hidden">
                      {item.symptoms.map((s) => (
                        <li
                          key={s}
                          className="rounded bg-ember-soft px-2 py-1 text-[0.7rem] font-semibold text-ember-ink"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                    <span className="grid gap-0.5 border-t border-sky-line pt-3.5 text-[0.8rem] leading-snug text-brand-muted max-sm:hidden">
                      <b className="text-[0.85rem] text-brand-ink">{a.visit}</b>
                      {a.fee}
                    </span>
                    <span className="flex items-start gap-2 text-[0.78rem] font-semibold leading-snug text-emerald-700 max-sm:hidden">
                      <ShieldCheck className="mt-px h-4 w-4 shrink-0" aria-hidden />
                      {a.assure}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand max-sm:hidden">
                      {a.cta}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                        aria-hidden
                      />
                    </span>
                  </span>

                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-brand sm:hidden rtl:rotate-180"
                    aria-hidden
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Phones: one shared reassurance instead of three */}
        <p className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-emerald-700 sm:hidden">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden />
          {a.assure}
        </p>
      </div>
    </div>
  );
}
