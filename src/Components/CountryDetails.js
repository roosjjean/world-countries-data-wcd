const CountryDetails = ({ country, population, neighbours, onSelect }) => {
  const { name, cca2, capital, languages, currencies, region, subregion } =
    country;

  const currencyText = Object.values(currencies || {})
    .map((c) => (c.symbol ? `${c.name} (${c.symbol})` : c.name))
    .join(', ');

  const facts = [
    ['Capital', (capital || []).join(', ')],
    [
      'Population',
      population && `${population.value.toLocaleString()} (${population.year})`,
    ],
    ['Region', subregion || region],
    ['Languages', Object.values(languages || {}).join(', ')],
    ['Currency', currencyText],
  ];

  return (
    <article className="details">
      <img
        className="details-flag"
        src={`https://flagcdn.com/${cca2.toLowerCase()}.svg`}
        alt={`Flag of ${name.common}`}
      />
      <h2>{name.common}</h2>
      <dl>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value || '—'}</dd>
          </div>
        ))}
        <div>
          <dt>Borders</dt>
          <dd className="borders">
            {neighbours.length === 0
              ? 'None'
              : neighbours.map((n) => (
                  <button key={n.cca3} type="button" onClick={() => onSelect(n)}>
                    {n.name.common}
                  </button>
                ))}
          </dd>
        </div>
      </dl>
    </article>
  );
};

export default CountryDetails;
