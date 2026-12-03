import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppNote, Breadcrumbs, PageHeader } from "@/components/chrome";
import { Faq } from "@/components/faq";
import { Section } from "@/components/section";
import { CALENDAR_YEARS } from "@/lib/calendar";
import { PageJsonLd } from "@/components/page-json-ld";
import { formatLong, formatWithWeekday, monthSlug, type Ymd } from "@/lib/dates";
import { originSentence } from "@/lib/name-origins";
import { feastDateIn, getName, NAMES, nameSlug, type NameFeast } from "@/lib/name-days";

export function generateStaticParams() {
  return NAMES.map((n) => ({ nume: n.slug }));
}

/** "15 august", or for Florii "Duminica Floriilor" (it moves with Pascha). */
function whenText(f: NameFeast) {
  if (!f.date) return f.saint;
  const [m, d] = f.date.split("-").map(Number);
  return formatLong({ y: 2026, m, d }, false);
}

/**
 * The answer in the title. Search Console: name-day pages rank around 8 but
 * few click, because the searches are questions ("cand e sfanta ecaterina",
 * "sfantu catalin") and the old title did not answer them. Now it does:
 * "Cătălina: 25 noiembrie, Sfânta Ecaterina". A feast that moves with
 * Pascha is named instead of dated ("Florin: Duminica Floriilor"), so the
 * title holds every year. The saint goes only while the whole title stays
 * short enough for Google not to cut it.
 */
export function nameTitle(name: string, f: NameFeast): string {
  if (!f.date) return `${name}: ${f.saint}`;
  const full = `${name}: ${whenText(f)}, ${f.saint}`;
  return full.length <= 58 ? full : `Ziua numelui ${name}: ${whenText(f)}`;
}

export async function generateMetadata({ params }: PageProps<"/zile-de-nume/[nume]">): Promise<Metadata> {
  const { nume } = await params;
  const e = getName(nume);
  if (!e) return {};
  const name = e.forms[0];
  const main = e.primary ?? e.feasts[0];
  const who = e.forms.slice(0, 3).join(", ");
  const more = e.feasts.length - 1;
  return pageMeta({
    title: nameTitle(name, main),
    description:
      (main.date
        ? `${who} își serbează ziua numelui pe ${whenText(main)}, de ${main.saint}.`
        : `${who} își serbează ziua numelui de ${main.saint}, a cărei dată se mută după Paști.`) +
      (more > 0 ? ` Se mai sărbătorește în încă ${more === 1 ? "o zi" : `${more} zile`}.` : "") +
      ` Data pe fiecare an, ${CALENDAR_YEARS[0]}–${CALENDAR_YEARS[CALENDAR_YEARS.length - 1]}.`,
    path: `/zile-de-nume/${e.slug}`,
  });
}

const dayHref = (d: Ymd) => `/calendar-ortodox/${d.y}/${monthSlug(d.m)}#ziua-${d.d}`;

export default async function NamePage({ params }: PageProps<"/zile-de-nume/[nume]">) {
  const { nume } = await params;
  const e = getName(nume);
  if (!e) notFound();
  const name = e.forms[0];
  const main = e.primary ?? e.feasts[0];
  const others = (f: NameFeast) => [...f.m, ...f.f].filter((n) => nameSlug(n) !== e.slug);
  const thisYear = CALENDAR_YEARS[0];

  const answer =
    `${name} își serbează ziua numelui ${main.date ? `pe ${whenText(main)}, ` : ""}de ${main.saint}` +
    (main.movable ? ` (în ${thisYear}: ${formatLong(feastDateIn(main, thisYear))})` : "") +
    "." +
    (e.feasts.length > 1
      ? ` Se mai sărbătorește ${e.feasts
          .filter((f) => f !== main)
          .map((f) =>
            f.date
              ? `pe ${whenText(f)}, de ${f.saint}`
              : `în ${f.saint} (în ${thisYear}: ${formatLong(feastDateIn(f, thisYear), false)})`,
          )
          .join(" și ")}.`
      : "");
  const origin = originSentence(name, main.saint, [...main.m, ...main.f]);
  const nextYear = CALENDAR_YEARS[1];
  const sameDay = others(main);
  const faq = [
    { q: `Când este ziua numelui ${name}?`, a: answer },
    {
      q: `De ce sfânt își serbează ${name} onomastica?`,
      a:
        `${name} își serbează onomastica de ${main.saint}.` +
        (origin ? ` ${origin}` : "") +
        (e.feasts.length > 1
          ? ` Unii o serbează și de ${e.feasts
              .filter((f) => f !== main)
              .map((f) => f.saint)
              .join(", ")}.`
          : ""),
    },
    {
      q: `În ce zi a săptămânii cade ziua numelui ${name}?`,
      a:
        `În ${thisYear}, ziua numelui ${name} cade ${formatWithWeekday(feastDateIn(main, thisYear))}` +
        (nextYear ? `, iar în ${nextYear} cade ${formatWithWeekday(feastDateIn(main, nextYear))}.` : "."),
    },
    ...(sameDay.length > 0
      ? [
          {
            q: `Ce alte nume se serbează în aceeași zi cu ${name}?`,
            a: `${main.date ? `Pe ${whenText(main)}` : `În ${main.saint}`} își mai serbează ziua numelui ${sameDay.slice(0, 12).join(", ")}${sameDay.length > 12 ? " și alții" : ""}.`,
          },
        ]
      : []),
  ];

  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Acasă" }, { href: "/zile-de-nume", label: "Zile de nume" }, { label: name }]} />
      <PageHeader eyebrow="Zile de nume" title={`Ziua numelui ${e.forms.join(" / ")}`}>
        {answer}
        {origin && <span className="mt-3 block">{origin}</span>}
        {e.note && <span className="mt-3 block">{e.note}</span>}
      </PageHeader>
      <PageJsonLd
        path={`/zile-de-nume/${e.slug}`}
        name={`Ziua numelui ${e.forms.join(" / ")}`}
        description={answer}
        // A plain Thing, not an Event: Google checks Event items for a place
        // and tickets and would list these pages as invalid events.
        about={{ "@type": "Thing", name: main.saint }}
      />

      <Section id="ani" eyebrow="Pe ani" title="Când cade, an de an" rope={false}>
        <div className="space-y-8">
          {e.feasts.map((f) => (
            <div key={f.id}>
              <h3 className="font-display text-[20px] font-semibold leading-snug text-ink">
                {f.saint}
                {f === e.primary && e.feasts.length > 1 && <span className="rubric ml-2 align-middle text-red">ziua principală</span>}
              </h3>
              <ul className="mt-2 divide-y divide-oak border-y border-oak">
                {CALENDAR_YEARS.map((y) => {
                  const d = feastDateIn(f, y);
                  return (
                    <li key={y} className="flex flex-wrap items-baseline justify-between gap-x-6 py-2.5">
                      <span className="rubric text-umber">{y}</span>
                      <Link href={dayHref(d)} className="text-[16px] text-red underline-offset-4 hover:underline">
                        {formatWithWeekday(d)}
                        {f.date && d.m * 100 + d.d !== Number(f.date.replace("-", "")) && " (mutată după Paști)"}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {others(f).length > 0 && (
                <p className="mt-3 text-[15px] leading-relaxed text-umber">
                  <span className="font-medium text-ink">În aceeași zi:</span>{" "}
                  {others(f).map((n, i) => (
                    <span key={n}>
                      {i > 0 && ", "}
                      <Link href={`/zile-de-nume/${nameSlug(n)}`} className="underline-offset-4 hover:text-red hover:underline">{n}</Link>
                    </span>
                  ))}
                </p>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section id="intrebari" eyebrow="Pe scurt" title="Întrebări frecvente">
        <Faq items={faq} />
        <p className="mt-6 text-[16px]">
          <Link href="/zile-de-nume" className="text-red underline underline-offset-4">Toate zilele de nume</Link>
        </p>
      </Section>
      <AppNote />
    </>
  );
}
