import { useState } from 'react'
import '../styles/Profile.css'

function Profile({ studentData, setStudentData }) {
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({
    name: studentData.name,
    rollNumber: studentData.rollNumber,
    branch: studentData.branch,
    section: studentData.section,
    admissionYear: studentData.admissionYear,
    universityStandard: studentData.universityStandard,
    email: studentData.email,
    phone: studentData.phone,
    fatherName: studentData.fatherName,
    motherName: studentData.motherName,
    category: studentData.category,
    address: studentData.address,
    dob: studentData.dob,
    tenthScore: studentData.tenthScore,
    twelfthScore: studentData.twelfthScore,
    currentSemester: studentData.currentSemester,
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = () => {
    setStudentData(prev => ({
      ...prev,
      ...formData
    }))
    setEditMode(false)
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          <span>👨‍🎓</span>
        </div>
        <div className="profile-info">
          <div className="demon-quote">"Even if I lose everything, I'll keep moving forward!" - Tanjiro Kamado</div>
          {editMode ? (
            <div className="edit-form">
              <div className="form-grid">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Student Name"
                  className="input-field"
                />
                <input
                  type="text"
                  name="rollNumber"
                  value={formData.rollNumber}
                  onChange={handleChange}
                  placeholder="Roll Number"
                  className="input-field"
                />
                <input
                  type="text"
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  placeholder="Branch"
                  className="input-field"
                />
                <input
                  type="text"
                  name="section"
                  value={formData.section}
                  onChange={handleChange}
                  placeholder="Section"
                  className="input-field"
                />
                <input
                  type="text"
                  name="admissionYear"
                  value={formData.admissionYear}
                  onChange={handleChange}
                  placeholder="Admission Year"
                  className="input-field"
                />
                <input
                  type="text"
                  name="currentSemester"
                  value={formData.currentSemester}
                  onChange={handleChange}
                  placeholder="Current Semester"
                  className="input-field"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="input-field"
                />
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="input-field"
                />
                <input
                  type="text"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleChange}
                  placeholder="Father's Name"
                  className="input-field"
                />
                <input
                  type="text"
                  name="motherName"
                  value={formData.motherName}
                  onChange={handleChange}
                  placeholder="Mother's Name"
                  className="input-field"
                />
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="Category"
                  className="input-field"
                />
                <input
                  type="text"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  placeholder="Date of Birth"
                  className="input-field"
                />
                <input
                  type="text"
                  name="tenthScore"
                  value={formData.tenthScore}
                  onChange={handleChange}
                  placeholder="10th Percentage"
                  className="input-field"
                />
                <input
                  type="text"
                  name="twelfthScore"
                  value={formData.twelfthScore}
                  onChange={handleChange}
                  placeholder="12th Percentage"
                  className="input-field"
                />
                <input
                  type="text"
                  name="universityStandard"
                  value={formData.universityStandard}
                  onChange={handleChange}
                  placeholder="University Standard"
                  className="input-field"
                />
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Address"
                  className="textarea-field"
                  rows="3"
                />
              </div>
              <div className="button-group">
                <button onClick={handleSave} className="btn btn-save">Save</button>
                <button onClick={() => setEditMode(false)} className="btn btn-cancel">Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <h1>{studentData.name}</h1>
              <p className="university-standard">{studentData.branch} • {studentData.section}</p>
              <p className="student-summary">Roll No: {studentData.rollNumber} | Semester: {studentData.currentSemester} | Admission: {studentData.admissionYear}</p>
              <button onClick={() => setEditMode(true)} className="btn btn-edit">Edit Profile</button>
            </>
          )}
        </div>
      </div>

      <div className="student-details-grid">
        <div className="student-detail-card">
          <span className="detail-label">Email</span>
          <span className="detail-value">{studentData.email}</span>
        </div>
        <div className="student-detail-card">
          <span className="detail-label">Phone</span>
          <span className="detail-value">{studentData.phone}</span>
        </div>
        <div className="student-detail-card">
          <span className="detail-label">Father's Name</span>
          <span className="detail-value">{studentData.fatherName}</span>
        </div>
        <div className="student-detail-card">
          <span className="detail-label">Mother's Name</span>
          <span className="detail-value">{studentData.motherName}</span>
        </div>
        <div className="student-detail-card">
          <span className="detail-label">Category</span>
          <span className="detail-value">{studentData.category}</span>
        </div>
        <div className="student-detail-card">
          <span className="detail-label">Date of Birth</span>
          <span className="detail-value">{studentData.dob}</span>
        </div>
        <div className="student-detail-card">
          <span className="detail-label">10th Percentage</span>
          <span className="detail-value">{studentData.tenthScore}</span>
        </div>
        <div className="student-detail-card">
          <span className="detail-label">12th Percentage</span>
          <span className="detail-value">{studentData.twelfthScore}</span>
        </div>
        <div className="student-detail-card detail-card-full">
          <span className="detail-label">Address</span>
          <span className="detail-value">{studentData.address}</span>
        </div>
        <div className="student-detail-card detail-card-full">
          <span className="detail-label">University Standard</span>
          <span className="detail-value">{studentData.universityStandard}</span>
        </div>
      </div>

      <div className="semesters-section">
        <h2>Academic Progress</h2>
        <div className="semesters-grid">
          {studentData.semesters.map(semester => (
            <div key={semester.id} className="semester-card">
              <div className="semester-header">
                <span className="semester-number">S{semester.id}</span>
                <span className="semester-name">{semester.name}</span>
              </div>
              <div className="semester-details">
                <div className="detail-item">
                  <span className="label">Credits</span>
                  <span className="value">{semester.credits}</span>
                </div>
                <div className="detail-item">
                  <span className="label">GPA</span>
                  <span className="value gpa">{semester.gpa}</span>
                </div>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(semester.gpa / 10) * 100}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Profile
