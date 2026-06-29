import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Flame, 
  Coins, 
  BookOpen, 
  Award, 
  Bell, 
  CheckCircle, 
  Sparkles, 
  HelpCircle,
  BarChart,
  UserCheck,
  Plus
} from 'lucide-react';
import FaceScanner from '../components/FaceScanner';

export default function Dashboard({ setActivePage }) {
  const { 
    currentUser, 
    courses, 
    assignmentSubmissions, 
    gradeAssignment,
    attendanceLogs, 
    notifications,
    updateTimelineMetric
  } = useApp();

  const [activeTab, setActiveTab] = useState('overview'); // for teacher dashboard
  const [selectedSub, setSelectedSub] = useState(null); // for grading
  const [gradeInput, setGradeInput] = useState('');
  const [feedbackInput, setFeedbackInput] = useState('');

  const [showScanner, setShowScanner] = useState(false);

  const role = currentUser?.role || 'student';

  // --- STUDENT DASHBOARD VIEW ---
  const renderStudentDashboard = () => {
    // Calcul stats
    const enrolledCount = courses.filter(c => c.progress > 0).length;
    const completedCount = courses.filter(c => c.progress === 100).length;

    // Consistency calculations: Leetcode style
    const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    // Mark Mon, Wed, Fri as completed for demo aesthetic
    const mockCompletedDays = ['Mon', 'Wed', 'Fri'];
    const todayDay = 'Mon'; 

    return (
      <div className="page-container">
        <div className="page-header">
          <div>
            <h1 className="page-title">Welcome back, {currentUser?.name}!</h1>
            <p className="page-subtitle">Inspect your learning streak, coin balances, and curriculum progress maps below.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowScanner(!showScanner)}>
            <Flame size={16} />
            {showScanner ? 'Hide Biometric HUD' : 'Instant Attendance Scan'}
          </button>
        </div>

        {showScanner && (
          <div style={{ marginBottom: '24px' }}>
            <FaceScanner />
          </div>
        )}

        {/* Top Statistics Bar */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-icon-wrapper" style={{ color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.1)' }}>
              <Flame size={24} />
            </div>
            <div>
              <div className="stat-value">{currentUser?.streakCount || 1} Days</div>
              <div className="stat-label">Daily Streak Count</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper gold">
              <Coins size={24} />
            </div>
            <div>
              <div className="stat-value">{currentUser?.coinBalance || 100} Coins</div>
              <div className="stat-label">Consistency Balance</div>
            </div>
          </div>

          <div className="stat-card font">
            <div className="stat-icon-wrapper">
              <BookOpen size={24} />
            </div>
            <div>
              <div className="stat-value">{enrolledCount} Courses</div>
              <div className="stat-label">Enrolled Programs</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper green">
              <Award size={24} />
            </div>
            <div>
              <div className="stat-value">{completedCount} Unlocked</div>
              <div className="stat-label">Graduation Certificates</div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="dashboard-grid">
          {/* Left panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Active course list */}
            <div className="glass-card">
              <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BookOpen size={20} color="var(--primary)" />
                Active Class Progress
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {courses.slice(0, 2).map(course => (
                  <div key={course.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.92rem' }}>
                      <span style={{ fontWeight: 600, color: 'white' }}>{course.title}</span>
                      <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{course.progress}%</span>
                    </div>
                    <div className="quiz-progress-bar" style={{ height: '6px' }}>
                      <div className="quiz-progress-fill" style={{ width: `${course.progress}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn btn-secondary" onClick={() => setActivePage('courses')} style={{ width: '100%', marginTop: '16px' }}>
                Access Complete Syllabus
              </button>
            </div>

            {/* Learning Timeline Replay - Visual tracking map (kitna topic padha, kitna na aaya, revision counts) */}
            <div className="glass-card">
              <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={20} color="var(--accent)" />
                Learning Timeline Map ("Topic Tracker")
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>
                Visual metrics logs summarizing completed documents, hard sections, and revision cycles.
              </p>

              <div className="timeline-visualizer">
                {currentUser?.learningTimeline && currentUser.learningTimeline.length > 0 ? (
                  currentUser.learningTimeline.map((item, idx) => (
                    <div key={idx} className="glass-card timeline-card" style={{ padding: '14px' }}>
                      <h4 style={{ fontSize: '0.9rem', color: '#fff', marginBottom: '10px' }}>{item.title}</h4>
                      
                      <div className="timeline-metric">
                        <span>Read Count</span>
                        <span className="value">{item.readCount} times</span>
                      </div>

                      <div className="timeline-metric">
                        <span>Difficulty Status</span>
                        <span className={`difficulty-badge ${item.flaggedAsDifficult ? 'difficult' : 'normal'}`}>
                          {item.flaggedAsDifficult ? 'Needs Review' : 'Understood'}
                        </span>
                      </div>

                      <div className="timeline-metric">
                        <span>Revision Count</span>
                        <span className="value">{item.revisionCount} cycles</span>
                      </div>

                      <button 
                        className="btn btn-secondary" 
                        onClick={() => updateTimelineMetric(item.topicId, item.title, 'revisionCount')}
                        style={{ fontSize: '0.75rem', padding: '6px 0', width: '100%', marginTop: '10px' }}
                      >
                        🔄 Increment Revision Loop
                      </button>
                    </div>
                  ))
                ) : (
                  <p style={{ gridColumn: '1/-1', color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.85rem' }}>
                    No learning analytics logged yet. Open a course module from your "Syllabus" tab to begin mapping coordinates!
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Gamification Coins Streak Calendar (Leetcode Style) */}
            <div className="glass-card streak-wrapper">
              <h3 style={{ fontFamily: 'Space Grotesk', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Flame size={20} color="var(--danger)" />
                Daily Consistency Streak
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                Keep your streak alive! Log in and check-in daily.
              </p>

              <div className="streak-days-grid">
                {weekDays.map((day, idx) => {
                  let cellClass = 'streak-day-cell';
                  if (day === todayDay) cellClass += ' active';
                  else if (mockCompletedDays.includes(day)) cellClass += ' completed';
                  
                  return (
                    <div key={idx} className={cellClass}>
                      <span style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>{day}</span>
                      <Flame size={14} style={{ marginTop: '4px', opacity: mockCompletedDays.includes(day) || day === todayDay ? 1 : 0.2 }} />
                    </div>
                  );
                })}
              </div>

              <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between' }}>
                <span>Weekly Puzzle: **MongoDB indexing**</span>
                <span style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: '700' }} onClick={() => setActivePage('quiz')}>
                  Solve &rarr;
                </span>
              </div>
            </div>

            {/* Notifications Alert pane */}
            <div className="glass-card">
              <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bell size={20} color="var(--accent-secondary)" />
                Alerts & Deadlines
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '250px', overflowY: 'auto' }}>
                {notifications.map(notif => (
                  <div key={notif.id} style={{ display: 'flex', gap: '10px', fontSize: '0.85rem', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '8px' }}>
                    <div style={{ color: notif.read ? 'var(--text-muted)' : 'var(--accent)' }}>●</div>
                    <div>
                      <p style={{ color: notif.read ? 'var(--text-muted)' : 'white' }}>{notif.text}</p>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{notif.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- TEACHER DASHBOARD VIEW ---
  const renderTeacherDashboard = () => {
    // Calcul statistics
    const submissionsCount = assignmentSubmissions.length;
    const pendingSubmissions = assignmentSubmissions.filter(s => s.status === 'Submitted');

    return (
      <div className="page-container">
        <div className="page-header">
          <div>
            <h1 className="page-title">Instructor Console</h1>
            <p className="page-subtitle">Track classroom submissions, record gradebook cards, and view biometrics logs.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setActivePage('courses')}>
            <Plus size={16} />
            Publish Lecture Modules
          </button>
        </div>

        {/* Stats Row */}
        <div className="stats-row" style={{ marginBottom: '24px' }}>
          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <BarChart size={24} />
            </div>
            <div>
              <div className="stat-value">{courses.length} Classes</div>
              <div className="stat-label">Active Courses Taught</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper green">
              <UserCheck size={24} />
            </div>
            <div>
              <div className="stat-value">92.4%</div>
              <div className="stat-label">Average Class Attendance</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper gold">
              <Flame size={24} />
            </div>
            <div>
              <div className="stat-value">{submissionsCount} Uploaded</div>
              <div className="stat-label">Student Homeworks</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper" style={{ color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.1)' }}>
              <Award size={24} />
            </div>
            <div>
              <div className="stat-value">{pendingSubmissions.length} Pending</div>
              <div className="stat-label">Ungraded Submissions</div>
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', borderBottom: '1px solid var(--card-border)', paddingBottom: '10px' }}>
          <button 
            className={`btn ${activeTab === 'overview' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('overview')}
            style={{ padding: '8px 16px', fontSize: '0.88rem' }}
          >
            Submissions Queue
          </button>
          <button 
            className={`btn ${activeTab === 'attendance' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('attendance')}
            style={{ padding: '8px 16px', fontSize: '0.88rem' }}
          >
            Biometric Logs
          </button>
        </div>

        {activeTab === 'overview' ? (
          <div className="glass-card">
            <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '16px' }}>Student Assignment Submissions Queue</h3>
            {assignmentSubmissions.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.9rem' }}>No student assignments submitted yet.</p>
            ) : (
              <div className="items-list">
                {assignmentSubmissions.map((sub, idx) => (
                  <div key={sub._id || idx} className="list-item-row" style={{ gap: '20px' }}>
                    <div>
                      <h4 style={{ color: 'white' }}>{sub.title}</h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Course: {sub.course?.title || 'LMS Course'} | Student: <strong>{sub.student?.name || 'Student'}</strong> ({sub.student?.email})
                      </p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>File: 📄 {sub.fileName}</p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span className={`badge-tag ${sub.status === 'Graded' ? 'amber' : 'indigo'}`}>
                        {sub.status} {sub.grade !== 'Pending' ? `(${sub.grade})` : ''}
                      </span>
                      {sub.status === 'Submitted' && (
                        <button className="btn btn-primary" onClick={() => setSelectedSub(sub)} style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                          Grade Work
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="glass-card">
            <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '16px' }}>Biometric Attendance Registers</h3>
            {attendanceLogs.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.9rem' }}>No attendance registered in system yet.</p>
            ) : (
              <div className="items-list">
                {attendanceLogs.map((log, idx) => (
                  <div key={idx} className="list-item-row">
                    <div>
                      <h4 style={{ color: 'white' }}>Student Login Biometric Verification</h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        System Log ID: {log.id || log._id} | Date: {log.date}
                      </p>
                    </div>
                    <div>
                      <span style={{ color: 'var(--accent-secondary)', fontWeight: '700', fontSize: '0.9rem' }}>
                        ✔ PRESENT via Face Scan ({log.confidenceScore}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Grading Modal dialog */}
        {selectedSub && (
          <div className="certificate-overlay" style={{ zIndex: 100 }}>
            <div className="glass-card" style={{ maxWidth: '450px', width: '100%', background: '#111726' }}>
              <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '12px' }}>Grade Submission</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                Grading assignment: <strong>{selectedSub.title}</strong> submitted by {selectedSub.student?.name}.
              </p>

              <div className="form-group">
                <label>Grade score (e.g. A, B+, 90/100)</label>
                <input 
                  type="text" 
                  value={gradeInput} 
                  onChange={(e) => setGradeInput(e.target.value)} 
                  placeholder="e.g. A+" 
                />
              </div>

              <div className="form-group">
                <label>Feedback Comments</label>
                <input 
                  type="text" 
                  value={feedbackInput} 
                  onChange={(e) => setFeedbackInput(e.target.value)} 
                  placeholder="e.g. Excellent work, indexing optimization was correct!" 
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button className="btn btn-secondary" onClick={() => { setSelectedSub(null); setGradeInput(''); setFeedbackInput(''); }}>
                  Cancel
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={async () => {
                    await gradeAssignment(selectedSub._id, gradeInput, feedbackInput);
                    setSelectedSub(null);
                    setGradeInput('');
                    setFeedbackInput('');
                  }}
                  disabled={!gradeInput}
                >
                  Confirm Grade
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // --- ADMIN PANEL VIEW ---
  const renderAdminDashboard = () => {
    return (
      <div className="page-container">
        <div className="page-header">
          <div>
            <h1 className="page-title">Admin Terminal</h1>
            <p className="page-subtitle">Oversee system activities, monitor microservices, and manage global course catalogs.</p>
          </div>
        </div>

        <div className="stats-row" style={{ marginBottom: '24px' }}>
          <div className="stat-card">
            <div className="stat-icon-wrapper green">
              <CheckCircle size={24} />
            </div>
            <div>
              <div className="stat-value">Online</div>
              <div className="stat-label">MongoDB Database State</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper">
              <UserCheck size={24} />
            </div>
            <div>
              <div className="stat-value">124 Users</div>
              <div className="stat-label">Total Student Profiles</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper gold">
              <Coins size={24} />
            </div>
            <div>
              <div className="stat-value">22,500</div>
              <div className="stat-label">System Coins Circulated</div>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '16px' }}>Quick Administrator Actions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--card-border)', padding: '16px', borderRadius: 'var(--radius-sm)' }}>
              <h4 style={{ color: 'white', marginBottom: '8px' }}>Course Catalog Publisher</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                Instantly compile new courses and add them to the central library folder catalog.
              </p>
              <button className="btn btn-primary" onClick={() => setActivePage('manage-courses')}>
                Launch Publisher Form
              </button>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--card-border)', padding: '16px', borderRadius: 'var(--radius-sm)' }}>
              <h4 style={{ color: 'white', marginBottom: '8px' }}>Security Audit Logs</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                Inspect server logs, active user session logs, and cryptographic login validations.
              </p>
              <button className="btn btn-secondary" onClick={() => setActivePage('system-stats')}>
                View Server Console
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Dispatch rendering based on role
  if (role === 'teacher') return renderTeacherDashboard();
  if (role === 'admin') return renderAdminDashboard();
  return renderStudentDashboard();
}
