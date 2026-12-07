import express from 'express'
import morgan from 'morgan'

const app = express()
const port = process.env.PORT || 3001

let persons = [
  { id: 1, name: 'Arto Hellas', number: '040-123456' },
  { id: 2, name: 'Ada Lovelace', number: '39-44-5323523' },
  { id: 3, name: 'Dan Abramov', number: '12-43-234345' },
  { id: 4, name: 'Mary Poppendieck', number: '39-23-6423122' },
]

app.use(express.json())
morgan.token('post-data', request =>
  request.method === 'POST' ? JSON.stringify(request.body) : ''
)
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :post-data'))

app.get('/api/persons', (request, response) => {
  response.json(persons)
})

app.get('/info', (request, response) => {
  response.send(`<p>Phonebook has info for ${persons.length} people</p><p>${new Date()}</p>`)
})

app.get('/api/persons/:id', (request, response) => {
  const person = persons.find(entry => entry.id === Number(request.params.id))
  if (!person) return response.status(404).json({ error: 'person not found' })
  response.json(person)
})

app.delete('/api/persons/:id', (request, response) => {
  const id = Number(request.params.id)
  const remaining = persons.filter(person => person.id !== id)
  if (remaining.length === persons.length) {
    return response.status(404).json({ error: 'person not found' })
  }
  persons = remaining
  response.status(204).end()
})

const generateId = () => Math.floor(Math.random() * 1000000000)

app.post('/api/persons', (request, response) => {
  const { name, number } = request.body
  if (!name || !number) {
    return response.status(400).json({ error: 'name or number missing' })
  }
  if (persons.some(person => person.name.toLowerCase() === name.trim().toLowerCase())) {
    return response.status(400).json({ error: 'name must be unique' })
  }
  const person = { id: generateId(), name: name.trim(), number: number.trim() }
  persons = persons.concat(person)
  response.status(201).json(person)
})

app.use((request, response) => {
  response.status(404).json({ error: 'unknown endpoint' })
})

app.listen(port, () => {
  console.log(`Phonebook backend listening on port ${port}`)
})
