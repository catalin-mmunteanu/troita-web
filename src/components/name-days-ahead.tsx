import Link from "next/link";
import { Section } from "@/components/section";
import { addDays, capitalize, formatWithWeekday, iso, type Ymd } from "@/lib/dates";
import { nameFeastsOn, nameSlug } from "@/lib/name-days";

/**
 * The name days of the coming week, each name a link to its page.
 *
 * Search Console shows name-day pages are what people look for most, in the
 * days before the feast ("sfantu catalin", "cand e sfanta ecaterina"). Linked
 * from the home page and the Evanghelia pages, which Google already crawls
 * daily, the next ones get found before their day rather than on it.
 */
export function NameDaysAhead({
  from,
  days = 7,
  relative = false,
  limit = 8,
}: {
  from: Ymd;
  days?: number;
  /** "Azi", "Mâine" for pages about today; weekday and date otherwise. */
  relative?: boolean;
  /** Names shown per day before "și încă N". */
  limit?: number;
}) {
  const rows = Array.from({ length: days }, (_, i) => addDays(from, i))
    .map((d, i) => {
      const feasts = nameFeastsOn(d);
      const all = feasts.flatMap((f) => [...f.m, ...f.f]);
      const names = all.filter((n, j) => all.indexOf(n) === j);
      const saints = [...new Set(feasts.map((f) => f.saint))];
      const when = relative && i === 0 ? "Azi" : relative && i === 1 ? "Mâine" : capitalize(formatWithWeekday(d));
      return { d, when, names, saints };
    })
    .filter((r) => r.names.length > 0);
  if (rows.length === 0) return null;
  return (
    <Section id="zile-de-nume" eyebrow="Zile de nume" title="Cine își serbează numele">
      <ul className="divide-y divide-oak border-y border-oak">
        {rows.map((r) => (
          <li key={iso(r.d)} className="py-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <span className="font-display text-[18px] font-semibold">{r.when}</span>
              <span className="text-[15px] text-umber">{r.saints.join("; ")}</span>
            </div>
            <p className="mt-1 text-[16px] leading-relaxed">
              {r.names.slice(0, limit).map((n, i) => (
                <span key={n}>
                  {i > 0 && ", "}
                  <Link href={`/zile-de-nume/${nameSlug(n)}`} className="underline underline-offset-4 hover:text-red">
                    {n}
                  </Link>
                </span>
              ))}
              {r.names.length > limit && <span className="text-umber"> și încă {r.names.length - limit}</span>}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
