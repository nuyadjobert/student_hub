import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddStudent({ onAdd }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', id: '', course: '', yearLevel: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    if (!form.name || !form.id || !form.course || !form.yearLevel) {
      alert('Please fill in all fields!')
      return
    }
    onAdd(form)
    navigate('/')
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Add New Student</h2>
      <div style={styles.form}>
        <input style={styles.input} name="name" placeholder="Full Name" onChange={handleChange} />
        <input style={styles.input} name="id" placeholder="Student ID" onChange={handleChange} />
        <input style={styles.input} name="course" placeholder="Course" onChange={handleChange} />
        <input style={styles.input} name="yearLevel" placeholder="Year Level" onChange={handleChange} />
        <button style={styles.btn} onClick={handleSubmit}>Add Student</button>
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '30px', backgroundColor: '#12121f', minHeight: '100vh' },
  title: { color: 'white', textAlign: 'center', marginBottom: '30px' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px', margin: '0 auto' },
  input: { padding: '10px', borderRadius: '5px', border: 'none', fontSize: '16px' },
  btn: {
    backgroundColor: '#8e24aa',
    color: 'white',
    border: 'none',
    padding: '12px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
  },
}

export default AddStudent