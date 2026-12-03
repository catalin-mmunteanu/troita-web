import { NameDaysAhead } from "@/components/name-days-ahead";
import type { Metadata } from "next";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { pageMeta } from "@/lib/seo";
import { AppNote, Breadcrumbs, PageHeader } from "@/components/chrome";
import { Readings } from "@/components/lecturi";
import { Section } from "@/components/section";
import { PageJsonLd } from "@/components/page-json-ld";
import { addDays, capitalize, formatLong, formatWithWeekday, iso, todayInRomania } from "@/lib/dates";
import { lecturaAnswer, lecturaOn, lecturaShort } from "@/lib/lecturi";

/**
 * Today's reading, in the title and description. Search Console: this page
 * gets the most clicks, from searches like "evanghelia zilei" and "evanghelia
 * de azi"; a title that already names today's pericope answers them in the
 * results. Cached for the day, like the page itself.
 */
async function todayMeta() {
  "use cache";
  cacheLife("today");
  const today = todayInRomania();
  const l = lecturaOn(today);
  return {
    title: l ? `Evanghelia zilei, ${formatLong(today, false)}: ${lecturaShort(l)}` : "Evanghelia zilei și Apostolul de azi",
    description: l
      ? `${lecturaAnswer(today, l)} Cu textul integral, după calendarul Bisericii Ortodoxe Române.`
      : "Evanghelia și Apostolul care se citesc azi la Sfânta Liturghie, după calendarul Bisericii Ortodoxe Române.",
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await todayMeta();
  return pageMeta({ title, description, path: "/evanghelia-zilei" });
}

async function Today() {
  "use cache";
  cacheLife("today");
  const today = todayInRomania();
  const lectura = lecturaOn(today);
  const next = Array.from({ length: 7 }, (_, i) => addDays(today, i + 1))
    .map((d) => ({ d, l: lecturaOn(d) }))
    .filter((x) => x.l);
  return (
    <>
      <Section id="azi" eyebrow={capitalize(formatWithWeekday(today, true))} title={lectura?.title ?? "Lecturile de azi"} rope={false}>
        {lectura && (
          <>
            <PageJsonLd
              path="/evanghelia-zilei"
              name="Evanghelia zilei"
              description={lecturaAnswer(today, lectura)}
              date={iso(today)}
            />
            <p className="mb-6 max-w-[62ch] text-[18px] font-medium leading-relaxed text-ink">{lecturaAnswer(today, lectura)}</p>
          </>
        )}
        {lectura ? <Readings lectura={lectura} gospelFirst /> : <p>Pentru această zi nu avem încă lecturile.</p>}
      </Section>
      <Section id="urmeaza" eyebrow="În zilele următoare" title="Evanghelia zilelor următoare">
        <ul className="divide-y divide-oak border-y border-oak">
          {next.map(({ d, l }) => (
            <li key={iso(d)}>
              <Link href={`/evanghelia-zilei/${iso(d)}`} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5 hover:text-red">
                <span className="font-display text-[18px] font-semibold">{capitalize(formatWithWeekday(d))}</span>
                <span className="text-[16px] text-umber">{l!.none ? "fără Liturghie" : `Ev. ${l!.evanghelieCite}`}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <NameDaysAhead from={today} relative />
    </>
  );
}

export default function EvangheliaZilei() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Acasă" }, { label: "Evanghelia zilei" }]} />
      <PageHeader eyebrow="Sfânta Liturghie" title="Evanghelia zilei">
        Evanghelia și Apostolul care se citesc azi la Liturghie, după rânduiala Bisericii Ortodoxe Române. În zilele
        de rând din Postul Mare nu se săvârșește Liturghia, deci nu se citește Evanghelia.
      </PageHeader>
      <Today />
      <AppNote>
        În aplicația Troița puteți primi Evanghelia zilei în fiecare dimineață, la ora pe care o alegeți. Aplicația
        pentru Android vine în curând pe Google Play.
      </AppNote>
    </>
  );
}
