/**
 * Why a name is celebrated on its saint's day, for the names that are not the
 * saint's own: "Cătălina" on Sfânta Ecaterina, "Florin" at Florii. People
 * search these as if the name had a saint of its own ("sfânta cătălina"), so
 * the page says where the name comes from.
 *
 * Three kinds, from surest to plainest:
 * - SPECIAL: a sentence of its own;
 * - FORMS_OF: plainly a form of the saint's name (diminutive, feminine,
 *   foreign form), said as such;
 * - CELEBRATED_WITH: celebrated with that name by custom, where the origin is
 *   uncertain or different (Marin, Călin, Mioara), so no origin is claimed.
 *
 * This lives on the site, not in data/name-days.json: that file is the app's
 * assets/data/name_days.json, copied over by the daily sync, so an edit there
 * would be overwritten.
 */

const FLOWERS =
  "Florin Florian Florea Florentin Florinel Florentina Florica Floarea Florina Viorel Viorica Violeta Viorela Narcis Narcisa Bujor Trandafir Ghiocel Crin Crina Camelia Lăcrămioara Brândușa Liliana Margareta Iasmina Iris Roza";

const SPECIAL: Record<string, string> = {
  Cătălina:
    "În calendarul ortodox nu există o Sfântă Cătălina: numele este forma românească a numelui Ecaterina.",
  Cătălin:
    "În calendarul ortodox nu există un Sfânt Cătălin: numele este forma bărbătească a numelui Cătălina, adică Ecaterina.",
  Paul: "Paul este forma apuseană a numelui Pavel.",
  Paula: "Paula este forma feminină a numelui Paul, adică Pavel.",
  Paulina: "Paulina este o formă feminină a numelui Paul, adică Pavel.",
  Gabriel: "Gabriel este forma apuseană a numelui Gavriil, cum îl scrie calendarul.",
  Gabriela: "Gabriela este forma feminină a numelui Gabriel, adică Gavriil.",
  Mihai: "Mihai este forma românească a numelui Mihail, cum îl scrie calendarul.",
  Mihaela: "Mihaela este forma feminină a numelui Mihai, adică Mihail.",
  Barbara: "Barbara este forma apuseană a numelui Varvara.",
  Anton: "Anton este forma obișnuită a numelui Antonie.",
  Dumitru: "Dumitru este forma românească a numelui Dimitrie.",
  Ion: "Ion este forma populară a numelui Ioan.",
  Andra:
    "Andra este o formă scurtă folosită și pentru Alexandra, și pentru Andreea, de aceea unii o serbează de Sfântul Alexandru (30 august), alții de Sfântul Apostol Andrei (30 noiembrie).",
  Andrada:
    "În calendarul ortodox nu există o Sfântă Andrada; după obicei, numele se serbează de Sfântul Apostol Andrei.",
  Adriana: "Adriana este forma feminină a numelui Adrian.",
  Daniela: "Daniela este forma feminină a numelui Daniel.",
  Andreea: "Andreea este forma feminină a numelui Andrei.",
  Alexandra: "Alexandra este forma feminină a numelui Alexandru.",
  Ileana: "Ileana este o formă românească veche a numelui Elena.",
  Ilinca: "Ilinca este o formă veche a numelui Elena; unii o leagă și de Ilie.",
  Sânziana:
    "Sânzienele sunt numele popular al Nașterii Sfântului Ioan Botezătorul, de aceea Sânziana își serbează numele pe 24 iunie.",
  Crăciun: "Crăciun este chiar numele popular al sărbătorii Nașterii Domnului.",
  Crăciunel: "Crăciunel vine de la Crăciun, numele popular al Nașterii Domnului.",
  Crăciunița: "Crăciunița vine de la Crăciun, numele popular al Nașterii Domnului.",
  Laura: "Laura vine de la laur, o plantă, de aceea se serbează de Florii, ca numele de flori și de plante.",
  Laurențiu: "Laurențiu vine de la laur, o plantă, de aceea se serbează după obicei de Florii.",
  Angela: "Angela nu are o zi a ei în calendar; după obicei își serbează numele de Florii.",
  Angelica: "Angelica este și numele unei plante, de aceea se serbează după obicei de Florii.",
  Codrin: "Codrin vine de la codru, de aceea se serbează după obicei de Florii, cu numele din natură.",
  Codruț: "Codruț vine de la codru, de aceea se serbează după obicei de Florii, cu numele din natură.",
  Codruța: "Codruța vine de la codru, de aceea se serbează după obicei de Florii, cu numele din natură.",
  Codrina: "Codrina vine de la codru, de aceea se serbează după obicei de Florii, cu numele din natură.",
};

for (const n of FLOWERS.split(" ")) {
  SPECIAL[n] = `${n} este un nume de floare, de aceea se serbează de Florii, sărbătoarea care poartă numele florilor.`;
}

for (const n of "Cristina Cristian Cristinel Cristi Christian Kristian Cristiana Krisztina Cristinela Kristina".split(" ")) {
  SPECIAL[n] ??= `${n} vine de la numele lui Hristos, de aceea se serbează de Crăciun, la Nașterea Domnului.`;
}

const FORMS_OF: Record<string, string> = {
  Vasile: "Vasilică Vasilache Sile Sică Silică Vasi Vasilica Vasila Vasilca Sica Silica",
  Ioan: "Ionuț Ionel Ionică Ioniță Ivan Jan Jean Ioana Ionela Oana Ionica Ionelia Jana Ionuța Onuța",
  Tatiana: "Tania",
  Antonie: "Antonel Tonel Antonia Antoaneta Antonela",
  Haralambie: "Haralamb",
  Gheorghe:
    "George Georgian Gheorghiță Georgel Gigi Gigel Georgică Gică Ghiță Gelu Geo Georgi Georgiana Georgeta Gheorghița Gina Geta Giorgiana Gica Georgica Gicuța Geluța Gheorghina",
  Marcu: "Marc Marcel Marcela",
  Constantin: "Costel Costică Costin Costinel Costache Costi Costea Costeluș Constandin Dinu Constantina Costina Constanța",
  Elena: "Lenuța Ilenuța Ilina Leana Lena Ela",
  Petru: "Petre Petrică Petrișor Petruț Petruș Petrache Petra Petruța Petrița",
  Pavel: "Paulică",
  Ilie: "Elias Iliuță Elis Ilia Ilieș Iliuș Iliuța",
  Maria: "Mărioara Maricica Marița Măriuca Mia Marieta Ana-Maria Marilena",
  Adrian: "Adi Adriana",
  Natalia: "Natașa",
  Alexandru: "Alex Sandu Săndel Alessandro Alecu Sașa Alexandra Alexandrina Sanda Sandra Alexa",
  Elisabeta: "Eliza Elisa",
  Ana: "Anca Anișoara Ancuța Anuța Anica Aneta Anita",
  Toma: "Tomiță Tomi",
  Parascheva: "Paraschiva Chiva",
  Dimitrie: "Mitică Dumitrache Dimitri Dima Mitru Mitrea Mitruț Mitu Mitache Dumitra Dumitrița Dumitrica Dumitrana Demetra",
  Cosma: "Cosmina",
  Mihail: "Mihăiță Mihnea Mihalache Mihaiela Michaela",
  Gavriil: "Gavril Gavrilă Gabi Găbița",
  Ecaterina: "Caterina Cati Catinca Tincuța",
  Andrei: "Andi Andu Andreas Andrea Andreea Andreia Andruța Deea Deia",
  Nicolae: "Nicolas Nicușor Neculai Nicu Niculae Nicoară Nicoleta Niculina Nicole Nika",
  Daniel: "Dan Dănuț Daniela Dana",
  Ștefan: "Istvan Fănel Fănică Ștefănel Ștefănuț Fane Ștefania Ștefana Fănica Fănuța Fana",
};

const CELEBRATED_WITH: Record<string, string> = {
  Ioan: "Nelu Nela",
  Gheorghe: "Gherghina",
  Constantin: "Ticu Titi Tinu",
  Elena: "Eleonora Nora Eli Tina",
  Petru: "Petronel Petronela",
  Ilie: "Lică Lia Liana Iliana Eliana Ilincuța Lica Eliade",
  Maria: "Marian Marin Marinel Marinică Marinache Mariana Marinela Mioara Marina Mara",
  Alexandru: "Alexei",
  Dimitrie: "Mița",
  Ecaterina: "Călin Călina",
  Nicolae: "Nichifor",
};

const ORIGIN = new Map<string, string>(Object.entries(SPECIAL));
for (const [base, names] of Object.entries(FORMS_OF))
  for (const n of names.split(" ")) if (!ORIGIN.has(n)) ORIGIN.set(n, `${n} este una dintre formele numelui ${base}.`);
for (const [base, names] of Object.entries(CELEBRATED_WITH))
  for (const n of names.split(" "))
    if (!ORIGIN.has(n)) ORIGIN.set(n, `${n} se serbează după obicei alături de cei care poartă numele ${base}.`);

/** Every name with a sentence of its own; for tests. */
export const NAMES_WITH_ORIGIN = [...ORIGIN.keys()];

const words = (s: string) => s.split(/[^\p{L}-]+/u).filter(Boolean);

/** The sentence that says why a name is celebrated on its saint's day. */
export function originSentence(name: string, saint: string, forms: string[]): string | null {
  const own = ORIGIN.get(name);
  if (own) return own;
  // Not listed: if the saint's name is one of the feast's names, say so.
  const inSaint = new Set(words(saint));
  if (inSaint.has(name)) return null;
  const p = forms.filter((f) => f !== name && inSaint.has(f));
  return p.length ? `${name} se serbează alături de cei care poartă numele ${p.join(" și ")}.` : null;
}
