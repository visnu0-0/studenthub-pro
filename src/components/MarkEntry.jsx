import '../styles/MarkEntry.css'

function MarkEntry({ studentData, updateSemesterMarks }) {
  const handleMarksChange = (id, value) => {
    let marks = Number(value)
    if (isNaN(marks) || marks < 0) marks = 0
    if (marks > 100) marks = 100
    updateSemesterMarks(id, marks)
  }

  return (
    <div className="marks-container">
      <div className="marks-animations">
        <div className="marks-spark"></div>
        <div className="marks-spark"></div>
        <div className="marks-spark"></div>
      </div>
      <div className="marks-header">
        <div>
          <h1>📝 Marks Entry</h1>
          <p>Enter your semester marks to calculate GPA and CGPA automatically.</p>
        </div>
      </div>

      <div className="marks-grid">
        {studentData.semesters.map(semester => (
          <div key={semester.id} className="mark-card">
            <div className="mark-card-header">
              <div>
                <h2>{semester.name}</h2>
                <p>{semester.credits} credits</p>
              </div>
              <span className="mark-gpa">GPA {semester.gpa.toFixed(2)}</span>
            </div>

            <div className="mark-input-group">
              <label htmlFor={`marks-${semester.id}`}>Semester Marks</label>
              <input
                id={`marks-${semester.id}`}
                type="number"
                min="0"
                max="100"
                value={semester.marks ?? ''}
                onChange={(e) => handleMarksChange(semester.id, e.target.value)}
                className="input-field"
              />
              <small>Enter marks out of 100</small>
            </div>

            <div className="mark-summary">
              <span>Computed GPA</span>
              <strong>{semester.gpa.toFixed(2)}</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MarkEntry
