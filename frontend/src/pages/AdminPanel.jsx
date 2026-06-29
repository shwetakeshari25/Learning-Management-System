import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PlusCircle, Database, HelpCircle } from 'lucide-react';

export default function AdminPanel() {
  const { createCourse } = useApp();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [instructor, setInstructor] = useState('');
  const [category, setCategory] = useState('Computer Science');
  const [difficulty, setDifficulty] = useState('Beginner');
  const [duration, setDuration] = useState('8 weeks');

  const [publishing, setPublishing] = useState(false);

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!title || !description || !instructor) return;

    setPublishing(true);
    const success = await createCourse(title, description, instructor, category, difficulty, duration);
    if (success) {
      setTitle('');
      setDescription('');
      setInstructor('');
      setCategory('Computer Science');
      setDifficulty('Beginner');
      setDuration('8 weeks');
    }
    setPublishing(false);
  };

  return (
    <div className="page-container">
      <div>
        <h1 className="page-title">Curriculum Publisher</h1>
        <p className="page-subtitle">Draft new academic syllabuses and distribute them to student dashboards.</p>
      </div>

      <div className="dashboard-grid">
        {/* Publisher Form */}
        <div className="glass-card">
          <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PlusCircle size={20} color="var(--primary)" />
            Publish New Course Module
          </h3>

          <form onSubmit={handlePublish} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group">
              <label>Course Title</label>
              <input 
                type="text" 
                placeholder="e.g. Intro to Docker Containers & Kubernetes" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)}
                required 
              />
            </div>

            <div className="form-group">
              <label>Instructor Name</label>
              <input 
                type="text" 
                placeholder="Dr. Sarah Jenkins" 
                value={instructor} 
                onChange={(e) => setInstructor(e.target.value)}
                required 
              />
            </div>

            <div className="form-group">
              <label>Description Abstract</label>
              <input 
                type="text" 
                placeholder="e.g. Master microservice containers deployment..." 
                value={description} 
                onChange={(e) => setDescription(e.target.value)}
                required 
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label>Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Design">Design</option>
                  <option value="Business">Business</option>
                </select>
              </div>

              <div className="form-group">
                <label>Difficulty</label>
                <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div className="form-group">
                <label>Duration Scale</label>
                <input 
                  type="text" 
                  value={duration} 
                  onChange={(e) => setDuration(e.target.value)} 
                  placeholder="e.g. 8 weeks"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }} disabled={publishing}>
              {publishing ? 'Publishing...' : 'Publish Course Syllabus'}
            </button>
          </form>
        </div>

        {/* Database Stats info */}
        <div className="glass-card">
          <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={20} color="var(--accent)" />
            Distribution Hub Metrics
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.4', marginBottom: '16px' }}>
            All course syllabus structures submitted through this page are cataloged instantly. Students receive immediate real-time browser pop-ups alerting them to register.
          </p>

          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '14px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--card-border)', fontSize: '0.8rem' }}>
            <h4 style={{ color: 'white', marginBottom: '6px' }}>System Health Alerts</h4>
            <ul style={{ paddingLeft: '16px', color: 'var(--text-muted)' }}>
              <li>MERN microservice sync: OK</li>
              <li>Face Scanner vectors DB: Active</li>
              <li>Certificate PDF generator: Idle</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
