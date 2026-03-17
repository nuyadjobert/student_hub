function About() {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>About StudentHub</h2>
      <p style={styles.text}>
        StudentHub is a simple student records management system built with React and React Router.
      </p>
    </div>
  )
}

const styles = {
  container: { padding: '30px', backgroundColor: '#12121f', minHeight: '100vh' },
  title: { color: 'white', textAlign: 'center' },
  text: { color: '#ccc', textAlign: 'center', fontSize: '18px' },
}

export default About