import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Play, 
  FileText, 
  HelpCircle, 
  Award, 
  ArrowLeft, 
  BookOpen, 
  Code,
  GraduationCap,
  Download
} from 'lucide-react';
import VideoPlayer from '../components/VideoPlayer';
import QuizCard from '../components/QuizCard';
import CertificateGenerator from '../components/CertificateGenerator';

export default function Courses() {
  const { courses, setCourses, updateTimelineMetric, addToast } = useApp();
  
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeLecture, setActiveLecture] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showCert, setShowCert] = useState(false);

  // Enroll trigger
  const handleEnroll = (courseId) => {
    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        addToast(`Successfully enrolled in "${c.title}"!`);
        return { ...c, progress: 5 }; // initialize progress
      }
      return c;
    }));
  };

  // Lecture select trigger: increments timeline tracker
  const handleSelectLecture = async (lec) => {
    setActiveLecture(lec);
    setShowQuiz(false);
    
    // Auto increment progress slightly
    setCourses(prev => prev.map(c => {
      if (c.id === selectedCourse.id) {
        const nextProgress = Math.min(c.progress + 15, 95); // cap at 95 until quiz is passed
        return { ...c, progress: nextProgress };
      }
      return c;
    }));

    // Update learning timeline metric: "kitna topic padha"
    await updateTimelineMetric(lec.id, lec.title, 'readCount');
    addToast(`Opened lecture module: "${lec.title}"`);
  };

  const handleQuizCompleted = () => {
    // Mark course as 100% completed
    setCourses(prev => prev.map(c => {
      if (c.id === selectedCourse.id) {
        addToast(`Congratulations! You passed the assessment test for "${c.title}"!`);
        return { ...c, progress: 100 };
      }
      return c;
    }));
    setShowQuiz(false);
    setShowCert(true); // Open certificate immediately!
  };

  // Back button helper
  const handleGoBack = () => {
    if (showQuiz) {
      setShowQuiz(false);
    } else if (activeLecture) {
      setActiveLecture(null);
    } else {
      setSelectedCourse(null);
    }
  };

  // --- RENDER SPECIFIC COURSE VIEW ---
  const renderCourseDetail = () => {
    const course = courses.find(c => c.id === selectedCourse.id) || selectedCourse;
    
    return (
      <div className="page-container">
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button className="btn btn-secondary" onClick={handleGoBack} style={{ padding: '8px 12px' }}>
            <ArrowLeft size={16} />
            Back
          </button>
          <span style={{ color: 'var(--text-muted)' }}>Catalog / {course.title}</span>
        </div>

        <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: 'Space Grotesk', fontSize: '1.6rem', color: '#fff' }}>{course.title}</h2>
            <p style={{ color: 'var(--text-muted)', margin: '4px 0 12px 0' }}>{course.description}</p>
            <div style={{ display: 'flex', gap: '12px', fontSize: '0.85rem' }}>
              <span className="badge-tag indigo">📚 {course.category}</span>
              <span className="badge-tag amber">🔥 {course.difficulty}</span>
              <span style={{ color: 'white' }}>⏳ {course.duration}</span>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            {course.progress === 100 ? (
              <button className="btn btn-primary" onClick={() => setShowCert(true)} style={{ background: 'var(--grad-gold)' }}>
                <Award size={18} />
                Claim Certificate
              </button>
            ) : (
              <div>
                <div style={{ marginBottom: '6px', fontSize: '0.88rem', fontWeight: '700' }}>Syllabus: {course.progress}%</div>
                <div className="quiz-progress-bar" style={{ width: '120px', height: '6px' }}>
                  <div className="quiz-progress-fill" style={{ width: `${course.progress}%` }}></div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Inner views */}
        {showQuiz ? (
          <div>
            <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '20px', textAlign: 'center' }}>Final Assessment: {course.title}</h3>
            <QuizCard courseId={course.id} onCompleted={handleQuizCompleted} />
          </div>
        ) : activeLecture ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="glass-card" style={{ padding: '16px' }}>
              <h3 style={{ fontFamily: 'Space Grotesk', color: '#fff' }}>Module Video: {activeLecture.title}</h3>
            </div>

            {/* Interactive Lecture Theater */}
            <VideoPlayer lecture={activeLecture} />

            {/* Study materials downloader, Notes & snippets */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="glass-card">
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', marginBottom: '10px' }}>
                  <FileText size={18} color="var(--primary)" />
                  Lecture Summary Study Sheet
                </h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.5', marginBottom: '16px' }}>
                  {activeLecture.notes}
                </p>
                <a 
                  href={`#download_${activeLecture.assignmentFile}`} 
                  onClick={(e) => { e.preventDefault(); addToast(`Downloaded document slides: ${activeLecture.assignmentFile}`); }}
                  className="btn btn-secondary" 
                  style={{ fontSize: '0.82rem', padding: '8px 12px' }}
                >
                  <Download size={14} style={{ marginRight: '6px' }} />
                  Download Slides PDF ({activeLecture.assignmentFile})
                </a>
              </div>

              {activeLecture.codeSnippet && (
                <div className="glass-card">
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', marginBottom: '10px' }}>
                    <Code size={18} color="var(--accent)" />
                    Interactive Code Sandbox
                  </h4>
                  <pre style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: 'var(--radius-sm)', overflowX: 'auto', fontSize: '0.82rem', fontFamily: 'monospace', color: '#cbd5e1' }}>
                    <code>{activeLecture.codeSnippet}</code>
                  </pre>
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => { navigator.clipboard.writeText(activeLecture.codeSnippet); addToast('Code copied to clipboard!'); }}
                    style={{ fontSize: '0.8rem', padding: '6px 12px', marginTop: '10px' }}
                  >
                    📋 Copy Code Snippet
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
            {/* Lectures list */}
            <div className="glass-card">
              <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '16px' }}>Curriculum Lectures</h3>
              <div className="items-list">
                {course.lectures.map((lec, idx) => (
                  <div key={lec.id || idx} className="list-item-row" style={{ cursor: 'pointer' }} onClick={() => handleSelectLecture(lec)}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyCal: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                        <Play size={14} />
                      </div>
                      <div>
                        <h4 style={{ color: 'white', fontSize: '0.95rem' }}>{idx + 1}. {lec.title}</h4>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Duration: {lec.duration}</span>
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600' }}>Launch Class &rarr;</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Assessment triggers */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="glass-card" style={{ borderLeft: '4px solid var(--accent)' }}>
                <h4 style={{ fontFamily: 'Space Grotesk', color: 'white', marginBottom: '10px' }}>Course Evaluation</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>
                  Pass the interactive multiple choice test to grade your final progress to 100% and unlock your PDF graduation certificate.
                </p>
                <button 
                  className="btn btn-primary" 
                  onClick={() => setShowQuiz(true)}
                  disabled={course.progress < 15}
                  style={{ width: '100%' }}
                >
                  <GraduationCap size={16} />
                  Start Assessment Quiz
                </button>
                {course.progress < 15 && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: '6px', display: 'block' }}>
                    ⚠ Complete at least one lecture first!
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Certificate Display overlay */}
        {showCert && (
          <CertificateGenerator course={course} onClose={() => setShowCert(false)} />
        )}
      </div>
    );
  };

  // --- RENDER COURSE CATALOG GRID ---
  return selectedCourse ? renderCourseDetail() : (
    <div className="page-container">
      <div>
        <h1 className="page-title">Syllabus Catalog</h1>
        <p className="page-subtitle">Browse through available subjects, enroll in classes, and practice MERN assignments.</p>
      </div>

      <div className="course-card-grid">
        {courses.map(course => {
          const isEnrolled = course.progress > 0;
          
          return (
            <div key={course.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {course.image && (
                <div className="course-card-image">
                  <img src={course.image} alt={course.title} />
                </div>
              )}
              <div>
                <span className="badge-tag indigo" style={{ marginBottom: '8px', display: 'inline-block' }}>{course.category}</span>
                <h3 style={{ fontFamily: 'Space Grotesk', color: '#fff', fontSize: '1.2rem' }}>{course.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '6px 0', minHeight: '60px' }}>
                  {course.description}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px' }}>
                <span>Lectures: <strong>{course.lectures.length} classes</strong></span>
                <span>Level: <strong>{course.difficulty}</strong></span>
              </div>

              {isEnrolled ? (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="quiz-progress-bar" style={{ height: '5px' }}>
                    <div className="quiz-progress-fill" style={{ width: `${course.progress}%` }}></div>
                  </div>
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => setSelectedCourse(course)}
                    style={{ width: '100%', marginTop: '12px' }}
                  >
                    Open Classroom
                  </button>
                </div>
              ) : (
                <button 
                  className="btn btn-primary" 
                  onClick={() => handleEnroll(course.id)}
                  style={{ width: '100%', marginTop: '12px' }}
                >
                  Enroll Program
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
