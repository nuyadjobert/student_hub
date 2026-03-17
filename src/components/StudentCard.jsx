function StudentCard({ student, onDelete }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.name}>{student.name}</h3>
      <p>ID: {student.id}</p>
      <p>Course: {student.course}</p>
      <p>Year Level: {student.yearLevel}</p>
      <button style={styles.btn} onClick={() => onDelete(student.id)}>
        Delete
      </button>
    </div>
  )
}

const styles = {
  card: {
    backgroundColor: '#2a2a3e',
    color: 'white',
    borderRadius: '10px',
    padding: '20px',
    width: '200px',
    textAlign: 'center',
  },
  name: { marginBottom: '10px' },
  btn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '8px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '10px',
  },
}

export default StudentCard