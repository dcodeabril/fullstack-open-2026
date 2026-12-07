import { useEffect, useState } from 'react'
import personsService from './services/persons.js'
import './App.css'

const Notification = ({ message, type }) => {
  if (!message) return null
  return <div className={type}>{message}</div>
}

const Filter = ({ value, onChange }) => (
  <div>filter shown with <input value={value} onChange={onChange} /></div>
)

const PersonForm = ({ name, number, onNameChange, onNumberChange, onSubmit }) => (
  <form onSubmit={onSubmit}>
    <div>name: <input value={name} onChange={onNameChange} /></div>
    <div>number: <input value={number} onChange={onNumberChange} /></div>
    <div><button type="submit">add</button></div>
  </form>
)

const Persons = ({ persons, onDelete }) => (
  <ul>
    {persons.map(person => (
      <li key={person.id}>
        {person.name} {person.number}{' '}
        <button onClick={() => onDelete(person)}>delete</button>
      </li>
    ))}
  </ul>
)

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    personsService.getAll()
      .then(setPersons)
      .catch(() => setErrorMessage('Could not load the phonebook from the server'))
  }, [])

  useEffect(() => {
    if (!successMessage) return
    const timeout = setTimeout(() => setSuccessMessage(''), 5000)
    return () => clearTimeout(timeout)
  }, [successMessage])

  useEffect(() => {
    if (!errorMessage) return
    const timeout = setTimeout(() => setErrorMessage(''), 5000)
    return () => clearTimeout(timeout)
  }, [errorMessage])

  const addPerson = event => {
    event.preventDefault()
    const name = newName.trim()
    const number = newNumber.trim()
    if (!name || !number) return

    const existing = persons.find(person => person.name.toLowerCase() === name.toLowerCase())
    if (existing) {
      if (existing.number === number) {
        window.alert(`${name} is already added to phonebook`)
        return
      }
      if (!window.confirm(`${name} is already added to phonebook. Replace the old number?`)) return
      const updatedPerson = { ...existing, number }
      personsService.update(existing.id, updatedPerson)
        .then(updated => {
          setPersons(persons.map(person => person.id === existing.id ? updated : person))
          setSuccessMessage(`Updated ${updated.name}`)
          setErrorMessage('')
        })
        .catch(() => {
          setErrorMessage(`Information for ${existing.name} was already removed from the server`)
          setSuccessMessage('')
        })
    } else {
      personsService.create({ name, number })
        .then(created => {
          setPersons(persons.concat(created))
          setSuccessMessage(`Added ${created.name}`)
          setErrorMessage('')
        })
        .catch(() => {
          setErrorMessage(`Could not add ${name}`)
          setSuccessMessage('')
        })
    }
    setNewName('')
    setNewNumber('')
  }

  const deletePerson = person => {
    if (!window.confirm(`Delete ${person.name}?`)) return
    personsService.remove(person.id)
      .then(() => {
        setPersons(persons.filter(entry => entry.id !== person.id))
        setSuccessMessage(`Deleted ${person.name}`)
        setErrorMessage('')
      })
      .catch(() => {
        setErrorMessage(`Information for ${person.name} was already removed from the server`)
        setSuccessMessage('')
      })
  }

  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={successMessage} type="success" />
      <Notification message={errorMessage} type="error" />
      <Filter value={filter} onChange={event => setFilter(event.target.value)} />
      <h3>Add a new</h3>
      <PersonForm
        name={newName}
        number={newNumber}
        onNameChange={event => setNewName(event.target.value)}
        onNumberChange={event => setNewNumber(event.target.value)}
        onSubmit={addPerson}
      />
      <h3>Numbers</h3>
      <Persons persons={personsToShow} onDelete={deletePerson} />
    </div>
  )
}

export default App
