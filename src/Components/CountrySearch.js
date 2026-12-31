import { useEffect, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { fetchCountries, fetchPopulations } from '../api';
import searchCountries from '../searchCountries';
import CountryDetails from './CountryDetails';

const CountrySearch = () => {
  const [countries, setCountries] = useState([]);
  const [populations, setPopulations] = useState({});
  const [status, setStatus] = useState('loading');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    fetchCountries(signal)
      .then((data) => {
        setCountries(data);
        setStatus('ready');
      })
      .catch(() => {
        if (!signal.aborted) setStatus('error');
      });

    // Population is optional: without it, the rest still works.
    fetchPopulations(signal)
      .then(setPopulations)
      .catch(() => {});

    return () => controller.abort();
  }, []);

  const results = selected ? [] : searchCountries(countries, query);
  const noMatch =
    status === 'ready' && !selected && query.trim() && results.length === 0;

  const select = (country) => {
    setSelected(country);
    setQuery(country.name.common);
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
    setSelected(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (results.length > 0) select(results[0]);
  };

  return (
    <main>
      <h1>Countries</h1>

      <form role="search" onSubmit={handleSubmit}>
        <label className="search-icon" htmlFor="country-search">
          <FiSearch aria-hidden="true" />
        </label>
        <input
          id="country-search"
          type="search"
          aria-label="Search by country, capital or language"
          placeholder="Country, capital or language"
          autoComplete="off"
          autoFocus
          value={query}
          onChange={handleChange}
          onFocus={(e) => e.target.select()}
        />
      </form>

      <p className="message" role="status">
        {status === 'loading' && 'Loading…'}
        {status === 'error' &&
          'Could not load the countries. Check your connection and refresh.'}
        {noMatch && 'No matches.'}
      </p>

      {results.length > 0 && (
        <ul className="results">
          {results.map((country) => (
            <li key={country.cca3}>
              <button type="button" onClick={() => select(country)}>
                <span>{country.name.common}</span>
                <span className="capital">{(country.capital || [])[0]}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {selected && (
        <CountryDetails
          country={selected}
          population={populations[selected.cca3]}
          neighbours={countries.filter((c) =>
            (selected.borders || []).includes(c.cca3)
          )}
          onSelect={select}
        />
      )}
    </main>
  );
};

export default CountrySearch;
