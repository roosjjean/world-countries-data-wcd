import CountrySearch from './Components/CountrySearch';

const App = () => (
  <div className="app">
    <CountrySearch />
    <footer>
      <p>Collab : Roos, Rootchy</p>
      <p>
        Data:{' '}
        <a href="https://github.com/mledoze/countries">mledoze/countries</a>{' '}
        (ODbL), <a href="https://data.worldbank.org/">World Bank</a>
      </p>
    </footer>
  </div>
);

export default App;
