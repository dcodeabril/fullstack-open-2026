import { useEffect, useState } from 'react'
import countriesService from './services/countries.js'

const CountryDetails = ({ country }) => (
  <div>
    <h2>{country.name.common}</h2>
    <p>capital {country.capital?.join(', ')}</p>
    <p>area {country.area}</p>
    <h3>languages</h3>
    <ul>{Object.values(country.languages || {}).map(language => <li key={language}>{language}</li>)}</ul>
    <img src={country.flags.svg} alt={country.flags.alt || `Flag of ${country.name.common}`} width="120" />
  </div>
)

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    countriesService.getAll()
      .then(setCountries)
      .catch(() => setErrorMessage('Could not load country data'))
  }, [])

  const matching = query.trim()
    ? countries.filter(country => country.name.common.toLowerCase().includes(query.trim().toLowerCase()))
    : []

  const showCountry = country => {
    setSelectedCountry(country)
    setQuery(country.name.common)
  }

  let results
  if (errorMessage) {
    results = <p>{errorMessage}</p>
  } else if (!query.trim()) {
    results = <p>Type a country name to search.</p>
  } else if (selectedCountry) {
    results = <CountryDetails country={selectedCountry} />
  } else if (matching.length > 10) {
    results = <p>Too many matches, specify another filter</p>
  } else if (matching.length > 1) {
    results = (
      <ul>{matching.map(country => (
        <li key={country.cca3}>
          {country.name.common} <button onClick={() => showCountry(country)}>show</button>
        </li>
      ))}</ul>
    )
  } else if (matching.length === 1) {
    results = <CountryDetails country={matching[0]} />
  } else {
    results = <p>No matching countries.</p>
  }

  return (
    <div>
      <label>find countries <input value={query} onChange={event => {
        setQuery(event.target.value)
        setSelectedCountry(null)
        setErrorMessage('')
      }} /></label>
      {results}
    </div>
  )
}

export default App
