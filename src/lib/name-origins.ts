/**
 * Where a name comes from, for the names people search as if they had a saint
 * of their own ("sfânta cătălina", "sfântul cătălin"). Only names whose origin
 * is plain are here; the rest get the general sentence from patronOf().
 *
 * This lives on the site, not in data/name-days.json: that file is the app's
 * assets/data/name_days.json, copied over by the daily sync, so an edit there
 * would be overwritten.
 */
export const NAME_ORIGINS: Record<string, string> = {
  Cătălina:
    "În calendarul ortodox nu există o Sfântă Cătălina: numele este forma românească a numelui Ecaterina.",
  Cătălin:
    "În calendarul ortodox nu există un Sfânt Cătălin: numele este forma bărbătească a numelui Cătălina, adică Ecaterina.",
  Caterina: "Caterina este o formă a numelui Ecaterina.",
  Catinca: "Catinca este un diminutiv vechi al numelui Ecaterina.",
  Andreea: "Andreea este forma feminină a numelui Andrei.",
  Andruța: "Andruța este un diminutiv al numelui Andreea, forma feminină a numelui Andrei.",
  Ioana: "Ioana este forma feminină a numelui Ioan.",
  Oana: "Oana este o formă scurtă a numelui Ioana, forma feminină a numelui Ioan.",
  Ionuț: "Ionuț este un diminutiv al numelui Ion, forma populară a numelui Ioan.",
  Nicoleta: "Nicoleta este forma feminină a numelui Nicolae.",
  Paul: "Paul este forma apuseană a numelui Pavel.",
  Paula: "Paula este forma feminină a numelui Paul, adică Pavel.",
  Gabriela: "Gabriela este forma feminină a numelui Gabriel (Gavriil, în calendar).",
  Mihaela: "Mihaela este forma feminină a numelui Mihai (Mihail, în calendar).",
};

const words = (s: string) => s.split(/[^\p{L}-]+/u).filter(Boolean);

/**
 * The names in the saint's name that this feast's names follow: "Ecaterina"
 * for Sfânta Mare Muceniță Ecaterina. Empty when the name itself is the
 * saint's, or when the saint's name is not one of the feast's names.
 */
export function patronOf(name: string, saint: string, forms: string[]): string[] {
  const inSaint = new Set(words(saint));
  if (inSaint.has(name)) return [];
  return forms.filter((f) => f !== name && inSaint.has(f));
}

/** The sentence that says why a name is celebrated on its saint's day. */
export function originSentence(name: string, saint: string, forms: string[]): string | null {
  if (NAME_ORIGINS[name]) return NAME_ORIGINS[name];
  const p = patronOf(name, saint, forms);
  if (p.length === 0) return null;
  return `${name} se serbează alături de cei care poartă numele ${p.join(" și ")}.`;
}
