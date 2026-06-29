import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FileSpreadsheet, Upload, CheckCircle, AlertTriangle, FileText } from 'lucide-react';

export default function Assignments() {
  const { courses, assignmentSubmissions, submitAssignment } = useApp();

  const [selectedCourse, setSelectedCourse] = useState('');
  const [title, setTitle] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileData, setFileData] = useState('');
  const [uploading, setUploading] = useState(false);

  // Filter only active courses (progress > 0)
  const enrolledCourses = courses.filter(c => c.progress > 0);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    // basic text simulation
    const reader = new FileReader();
    reader.onload = (event) => {
      setFileData(event.target.result);
    };
    reader.readAsText(file.slice(0, 1000)); // read first 1KB
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedCourse || !title || !fileName) return;

    setUploading(true);
    const success = await submitAssignment(title, selectedCourse, fileName, fileData);
    if (success) {
      setTitle('');
      setFileName('');
      setFileData('');
      setSelectedCourse('');
    }
    setUploading(false);
  };

  return (
    <div className="page-container">
      <div>
        <h1 className="page-title">Assignments Workspace</h1>
        <p className="page-subtitle">Submit lecture homework files and track instructor grade cards.</p>
      </div>

      <div className="dashboard-grid">
        {/* Upload Form */}
        <div className="glass-card">
          <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Upload size={20} color="var(--primary)" />
            Submit Homework Document
          </h3>

          {enrolledCourses.length === 0 ? (
            <div style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '16px', borderRadius: 'var(--radius-sm)', color: 'var(--accent)' }}>
              <AlertTriangle size={18} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              Please enroll in at least one course program in the catalog before uploading homework.
            </div>
          ) : (
            <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label>Select Target Course</label>
                <select 
                  value={selectedCourse} 
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  required
                >
                  <option value="">-- Choose Class --</option>
                  {enrolledCourses.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Homework Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. MongoDB Aggregations Lab Submission" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label>Select Document File (PDF, JS, TXT)</label>
                <div style={{ border: '2px dashed var(--card-border)', padding: '24px', borderRadius: 'var(--radius-sm)', textAlign: 'center', background: 'rgba(255,255,255,0.02)', position: 'relative' }}>
                  <input 
                    type="file" 
                    onChange={handleFileChange}
                    required
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                  />
                  <FileText size={32} style={{ opacity: 0.4, marginBottom: '8px' }} />
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {fileName ? `Selected file: ${fileName}` : 'Click here or drag-and-drop to attach file'}
                  </p>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }} disabled={uploading}>
                {uploading ? 'Uploading...' : 'Submit Assignment'}
              </button>
            </form>
          )}
        </div>

        {/* Submission History */}
        <div className="glass-card">
          <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileSpreadsheet size={20} color="var(--accent-secondary)" />
            Gradebook & Submissions History
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '420px', overflowY: 'auto' }}>
            {assignmentSubmissions.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.85rem', textAlign: 'center', padding: '20px' }}>
                No assignment documents uploaded yet.
              </p>
            ) : (
              assignmentSubmissions.map((sub, idx) => (
                <div key={sub._id || idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                    <h4 style={{ color: 'white', fontSize: '0.92rem' }}>{sub.title}</h4>
                    <span className={`badge-tag ${sub.status === 'Graded' ? 'amber' : 'indigo'}`} style={{ fontSize: '0.7rem' }}>
                      {sub.status}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Course: {sub.course?.title}</p>
                  
                  {sub.status === 'Graded' && (
                    <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '10px', borderRadius: 'var(--radius-sm)', marginTop: '8px', fontSize: '0.8rem' }}>
                      <p style={{ color: 'white' }}>Grade Score: <strong style={{ color: 'var(--accent-secondary)' }}>{sub.grade}</strong></p>
                      {sub.feedback && <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Feedback: "{sub.feedback}"</p>}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
