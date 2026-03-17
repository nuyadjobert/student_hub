import StudentList from '../components/StudentList'

function Home({ students, onDelete }) {
  return (
    <div style={styles.container}>
      <StudentList students={students} onDelete={onDelete} />
    </div>
  )
}

const styles = {
  container: { backgroundColor: '#12121f', minHeight: '100vh' },
}

export default Home