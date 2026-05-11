import { useState } from 'react'
import Navigation from './components/Navigation'
import Profile from './components/Profile'
import CGPA from './components/CGPA'
import Vault from './components/Vault'
import MarkEntry from './components/MarkEntry'
import GoogleLogin from './components/GoogleLogin'
import './styles/App.css'

function App() {
  const [activeTab, setActiveTab] = useState('profile')
  const [user, setUser] = useState(null)
  const [studentData, setStudentData] = useState({
    name: 'John Doe',
    rollNumber: '20CS1001',
    branch: 'Computer Science & Engineering',
    section: 'A',
    admissionYear: '2020',
    universityStandard: 'Anna University Standard',
    email: 'john.doe@example.com',
    phone: '+91 98765 43210',
    fatherName: 'Mr. R. Doe',
    motherName: 'Mrs. L. Doe',
    category: 'General',
    address: '45 College Road, Chennai, Tamil Nadu',
    dob: '2003-05-15',
    tenthScore: '95%',
    twelfthScore: '93%',
    currentSemester: 'VI',
    semesters: [
      { id: 1, name: 'Semester I', credits: 24, gpa: 8.2, marks: 82, completed: true },
      { id: 2, name: 'Semester II', credits: 24, gpa: 8.5, marks: 85, completed: true },
      { id: 3, name: 'Semester III', credits: 24, gpa: 8.8, marks: 88, completed: true },
      { id: 4, name: 'Semester IV', credits: 26, gpa: 9.0, marks: 90, completed: true },
      { id: 5, name: 'Semester V', credits: 24, gpa: 8.9, marks: 89, completed: true },
      { id: 6, name: 'Semester VI', credits: 20, gpa: 8.6, marks: 86, completed: true },
    ]
  })

  const calculateCGPA = () => {
    let totalCredits = 0
    let totalGradePoints = 0

    studentData.semesters.forEach(sem => {
      if (sem.completed) {
        const finalGPA = sem.marks !== undefined
          ? Number(((sem.marks / 100) * 10).toFixed(2))
          : sem.gpa

        totalCredits += sem.credits
        totalGradePoints += finalGPA * sem.credits
      }
    })

    return totalCredits > 0 ? totalGradePoints / totalCredits : 0
  }

  const updateSemesterMarks = (semesterId, marks) => {
    setStudentData(prev => ({
      ...prev,
      semesters: prev.semesters.map(sem => {
        if (sem.id !== semesterId) return sem

        const updatedGPA = Number(((marks / 100) * 10).toFixed(2))
        return {
          ...sem,
          marks,
          gpa: updatedGPA,
          completed: marks >= 0
        }
      })
    }))
  }

  const handleGoogleSignIn = () => {
    setUser({
      name: 'John Doe',
      email: 'john.doe@gmail.com',
      photo: 'https://ui-avatars.com/api/?name=John+Doe&background=1abc9c&color=fff'
    })
  }

  const handleSignOut = () => {
    setUser(null)
    setActiveTab('profile')
  }

  const renderContent = () => {
    switch(activeTab) {
      case 'profile':
        return <Profile studentData={studentData} setStudentData={setStudentData} />
      case 'cgpa':
        return <CGPA studentData={studentData} cgpa={calculateCGPA()} />
      case 'vault':
        return <Vault />
      case 'marks':
        return <MarkEntry studentData={studentData} updateSemesterMarks={updateSemesterMarks} />
      default:
        return <Profile studentData={studentData} setStudentData={setStudentData} />
    }
  }

  if (!user) {
    return <GoogleLogin onSignIn={handleGoogleSignIn} />
  }

  return (
    <div className="app">
      <div className="animated-characters">
        <div className="floating-flame"></div>
        <div className="floating-flame"></div>
        <div className="floating-flame"></div>
        <div className="floating-flame"></div>
        <div className="floating-flame"></div>
        <div className="demon-slayer"></div>
        <div className="demon-slayer"></div>
        <div className="flying-demon"></div>
        <div className="flying-demon"></div>
      </div>
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} user={user} onSignOut={handleSignOut} />
      <div className="app-content">
        {renderContent()}
      </div>
    </div>
  )
}

export default App
