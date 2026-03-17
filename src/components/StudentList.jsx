import StudentCard from './StudentCard'

function StudentList({ students, onDelete }) {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Student Records ({students.length} students)</h2>
      <div style={styles.grid}>
        {students.map((student) => (
          <StudentCard key={student.id} student={student} onDelete={onDelete} />
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '30px' },
  title: { color: 'white', textAlign: 'center', marginBottom: '30px' },
  grid: { display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' },
}

export default StudentList