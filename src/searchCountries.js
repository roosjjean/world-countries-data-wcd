// Lowercase and strip accents, so "reunion" finds "Réunion".
const normalize = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const startsAnyWord = (text, query) =>
  normalize(text)
    .split(/[\s\-(]+/)
    .some((word, i, words) => words.slice(i).join(' ').startsWith(query));

// Lower is better; null means no match.
const rank = (country, query) => {
  const { name, cca3, altSpellings, capital, languages } = country;
  const common = normalize(name.common);

  if (common.startsWith(query)) return 0;
  if (normalize(cca3) === query) return 1;
  if (startsAnyWord(name.common, query)) return 2;
  if ((altSpellings || []).some((s) => normalize(s) === query)) return 3;
  if ((capital || []).some((c) => startsAnyWord(c, query))) return 4;
  if (Object.values(languages || {}).some((l) => startsAnyWord(l, query))) {
    return 5;
  }
  return null;
};

const searchCountries = (countries, text) => {
  const query = normalize(text).replace(/[\s-]+/g, ' ');
  if (!query) return [];

  return countries
    .map((country) => ({ country, score: rank(country, query) }))
    .filter(({ score }) => score !== null)
    .sort(
      (a, b) =>
        a.score - b.score ||
        a.country.name.common.localeCompare(b.country.name.common)
    )
    .map(({ country }) => country);
};

export default searchCountries;
