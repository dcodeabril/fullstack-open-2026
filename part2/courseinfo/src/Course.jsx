const Part = ({ part }) => <p>{part.name} {part.exercises}</p>

const Content = ({ parts }) => (
  <div>{parts.map(part => <Part key={part.id} part={part} />)}</div>
)

const Course = ({ course }) => {
  const total = course.parts.reduce((sum, part) => sum + part.exercises, 0)

  return (
    <section>
      <h2>{course.name}</h2>
      <Content parts={course.parts} />
      <p><strong>Total of {total} exercises</strong></p>
    </section>
  )
}

export default Course
