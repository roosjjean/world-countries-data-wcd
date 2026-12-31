import axios from 'axios';

// Neither source needs an API key.
const COUNTRIES_URL =
  'https://cdn.jsdelivr.net/npm/world-countries@5.1.0/countries.json';
const POPULATION_URL =
  'https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&mrnev=1&per_page=300';

export const fetchCountries = async (signal) => {
  const { data } = await axios.get(COUNTRIES_URL, { signal });
  if (!Array.isArray(data)) {
    throw new Error('Unexpected country data');
  }
  return data;
};

// Returns { FRA: { value: 68000000, year: '2024' }, ... }
export const fetchPopulations = async (signal) => {
  const { data } = await axios.get(POPULATION_URL, { signal });
  const records = Array.isArray(data) ? data[1] : null;
  if (!Array.isArray(records)) {
    throw new Error('Unexpected population data');
  }
  return Object.fromEntries(
    records.map((r) => [r.countryiso3code, { value: r.value, year: r.date }])
  );
}
