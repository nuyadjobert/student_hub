import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AddStudent from './pages/Addstudent'
import About from './pages/About'

const initialStudents = [
  { id: 'STU001', name: 'Maria Santos', course: 'BSIT', yearLevel: 2 },
  { id: 'STU002', name: 'Juan Dela Cruz', course: 'BSCS', yearLevel: 3 },
  { id: 'STU003', name: 'Ana Reyes', course: 'BSIT', yearLevel: 1 },
]

function App() {
  const [students, setStudents] = useState(initialStudents)

  const handleAdd = (student) => {
    setStudents([...students, student])
  }

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id))
  }

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home students={students} onDelete={handleDelete} />} />
        <Route path="/add" element={<AddStudent onAdd={handleAdd} />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  )
}

export default App