"use client";

import type { ComponentType, SVGProps } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Truck,
  Siren,
  ArrowUpRight,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon";
import { useLanguage } from "@/components/providers/language-provider";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CtaButton } from "@/components/ui/cta-button";
import { site } from "@/lib/site";

export function Contact() {
  const { t, locale } = useLanguage();
  const c = t.contact;
  const waMsg =
    locale === "ar"
      ? "مرحبًا، أرغب بحجز خدمة أو الاستفسار."
      : "Hi AlHadi Cooling, I'd like to book a service or ask a question.";

  return (
    <section id="contact" className="section scroll-mt-20 bg-white">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow={c.eyebrow}
            title={c.title}
            subtitle={c.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Left: contact details */}
          <Reveal className="flex flex-col gap-4">
            {/* Emergency highlight */}
            <div className="flex items-start gap-4 rounded-lg border border-warm/30 bg-warm/10 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-warm/15 text-ember-ink">
                <Siren className="h-6 w-6" aria-hidden />
              </span>
              <div className="flex-1">
                <p className="font-bold text-brand-ink">{c.emergencyTitle}</p>
                <p className="mt-0.5 text-sm text-brand-muted">
                  {c.emergencySubtitle}
                </p>
                <CtaButton
                  href={site.telHref}
                  variant="call"
                  className="mt-3 max-sm:hidden"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {t.cta.call}
                </CtaButton>
              </div>
            </div>

            {/* Primary actions */}
            <div className="grid gap-3 sm:grid-cols-2">
              <ActionCard
                href={site.telHref}
                icon={Phone}
                label={c.labels.phone}
                value={site.phoneDisplay}
                tone="call"
              />
              <ActionCard
                href={site.whatsappHref(waMsg)}
                icon={WhatsAppIcon}
                label={c.labels.whatsapp}
                value={site.phoneDisplay}
                tone="whatsapp"
                external
              />
            </div>

            {/* Info rows */}
            <InfoCard
              href={site.emailHref}
              icon={Mail}
              label={c.labels.email}
              value={site.email}
            />
            <InfoCard
              href={site.mapDirectionsHref}
              icon={MapPin}
              label={c.labels.address}
              value={site.address[locale]}
              action={c.labels.directions}
              external
            />
            <InfoCard
              icon={Clock}
              label={c.labels.hours}
              value={site.hours[locale]}
              note={site.emergency[locale]}
            />
          </Reveal>

          {/* Right: service area. We are a service area business, so no map pin. */}
          <Reveal delay={0.1} className="flex">
            <div className="flex w-full flex-col items-center justify-center gap-4 rounded-lg border border-sky-line bg-sky-soft p-8 text-center shadow-card">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-brand">
                <Truck className="h-7 w-7" aria-hidden />
              </span>
              <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-brand-ink rtl:font-arabic rtl:tracking-normal">
                {c.labels.areaTitle}
              </h3>
              <p className="max-w-sm leading-relaxed text-brand-muted">
                {c.labels.areaText}
              </p>
              <CtaButton
                href={site.whatsappHref(waMsg)}
                variant="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-5 w-5" aria-hidden />
                {t.cta.whatsapp}
              </CtaButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ActionCard({
  href,
  icon: Icon,
  label,
  value,
  tone,
  external,
}: {
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  tone: "call" | "whatsapp";
  external?: boolean;
}) {
  const ext = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <a
      href={href}
      {...ext}
      className="group flex items-center gap-3 rounded-lg border border-border bg-white p-5 shadow-card transition-colors duration-200 hover:border-brand"
    >
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white ${
          tone === "whatsapp" ? "bg-whatsapp" : "bg-brand"
        }`}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-brand-muted">{label}</span>
        <span className="block font-bold text-brand-ink" dir="ltr">
          {value}
        </span>
      </span>
    </a>
  );
}

function InfoCard({
  href,
  icon: Icon,
  label,
  value,
  note,
  action,
  external,
}: {
  href?: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  note?: string;
  action?: string;
  external?: boolean;
}) {
  const ext = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  const inner = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-soft text-brand">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-brand-muted">{label}</span>
        <span className="block font-medium text-brand-ink">{value}</span>
        {note && (
          <span className="mt-1 inline-block text-xs font-semibold text-ember-ink">
            {note}
          </span>
        )}
        {action && (
          <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-brand">
            {action}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
          </span>
        )}
      </span>
    </>
  );

  const base =
    "flex items-start gap-3 rounded-lg border border-border bg-white p-5 shadow-card";

  return href ? (
    <a
      href={href}
      {...ext}
      className={`${base} group transition-colors duration-200 hover:border-brand`}
    >
      {inner}
    </a>
  ) : (
    <div className={base}>{inner}</div>
  );
}
