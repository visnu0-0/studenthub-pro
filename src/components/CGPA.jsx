import '../styles/CGPA.css'

function CGPA({ studentData, cgpa }) {
  const cgpaValue = Number(cgpa)
  const performancePercentage = Math.min(100, (cgpaValue / 10) * 100)

  const getTotalCredits = () => {
    return studentData.semesters.reduce((sum, sem) => {
      if (sem.completed) sum += sem.credits
      return sum
    }, 0)
  }

  const getAverageGPA = () => {
    const completedSemesters = studentData.semesters.filter(sem => sem.completed)
    if (completedSemesters.length === 0) return 0
    const sum = completedSemesters.reduce((acc, sem) => acc + sem.gpa, 0)
    return (sum / completedSemesters.length).toFixed(2)
  }

  const getTotalGradePoints = () => {
    return studentData.semesters.reduce((sum, sem) => {
      if (sem.completed) {
        return sum + sem.gpa * sem.credits
      }
      return sum
    }, 0)
  }

  return (
    <div className="cgpa-container">
      <div className="cgpa-main-card">
        <div className="cgpa-circle">
          <svg viewBox="0 0 100 100" className="progress-circle">
            <circle cx="50" cy="50" r="45" className="progress-bg"></circle>
            <circle
              cx="50"
              cy="50"
              r="45"
              className="progress-fill"
              style={{
                strokeDasharray: `${2 * Math.PI * 45 * (performancePercentage / 100)} ${2 * Math.PI * 45}`
              }}
            ></circle>
          </svg>
          <div className="cgpa-value">
            <span className="cgpa-number">{cgpaValue.toFixed(2)}</span>
            <span className="cgpa-label">CGPA</span>
          </div>
        </div>
        <div className="performance-meter">
          <div className="meter-label">
            <span>{performancePercentage.toFixed(0)}%</span>
          </div>
        </div>
      </div>

      <div className="demon-quote">"I won't give up! No matter what happens, I'll keep fighting!" - Nezuko Kamado</div>

      <div className="cgpa-stats">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <div className="stat-label">Total Credits</div>
            <div className="stat-value">{getTotalCredits()}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <div className="stat-label">Average GPA</div>
            <div className="stat-value">{getAverageGPA()}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🧮</div>
          <div className="stat-content">
            <div className="stat-label">Total Grade Points</div>
            <div className="stat-value">{getTotalGradePoints().toFixed(1)}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-label">Completed</div>
            <div className="stat-value">{studentData.semesters.filter(s => s.completed).length} / {studentData.semesters.length}</div>
          </div>
        </div>
      </div>

      <div className="semester-breakdown">
        <h2>Semester Breakdown</h2>
        <div className="breakdown-list">
          {studentData.semesters.map(semester => (
            <div key={semester.id} className="breakdown-item">
              <div className="breakdown-info">
                <span className="semester-title">{semester.name}</span>
                <span className="semester-credits">{semester.credits} credits</span>
              </div>
              <div className="breakdown-gpa">{semester.gpa}</div>
              <div className="breakdown-bar">
                <div className="bar-fill" style={{ width: `${(semester.gpa / 10) * 100}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CGPA
