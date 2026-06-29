import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import Assignments from './pages/Assignments';
import Schedule from './pages/Schedule';
import AISpace from './pages/AISpace';
import AdminPanel from './pages/AdminPanel';
import FaceScanner from './components/FaceScanner';
import { Flame, Coins, ShieldAlert, GraduationCap, Database, LogOut } from 'lucide-react';
import './styles/app.css';

function MainAppContent() {
  const { currentUser, toasts, logout, apiMode, setApiMode } = useApp();
  const [activeSection, setActiveSection] = useState('overview');

  // ScrollSpy Intersection Observer
  useEffect(() => {
    if (!currentUser) return;

    const sections = document.querySelectorAll('.section-wrapper');
    const observerOptions = {
      root: null, // viewport
      rootMargin: '-30% 0px -40% 0px', // triggers when section is in the middle of viewport
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    return () => {
      sections.forEach(section => observer.unobserve(section));
    };
  }, [currentUser]);

  // Smooth scroll handler
  const handleScrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      // Calculate top padding scroll offset (e.g. navbar height 80px)
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  if (!currentUser) {
    return <Login />;
  }

  const role = currentUser.role || 'student';

  // Get links based on role
  const getNavLinks = () => {
    if (role === 'teacher') {
      return [
        { id: 'overview', label: 'Teacher Panel' },
        { id: 'courses', label: 'Curriculum Manager' }
      ];
    }
    if (role === 'admin') {
      return [
        { id: 'overview', label: 'Admin Terminal' },
        { id: 'manage-courses', label: 'Course Publisher' }
      ];
    }
    return [
      { id: 'overview', label: 'Dashboard' },
      { id: 'courses', label: 'My Courses' },
      { id: 'assignments', label: 'Assignments' },
      { id: 'schedule', label: 'Class Schedule' },
      { id: 'ai-space', label: 'AI Study Hub' },
      { id: 'attendance', label: 'Face Attendance' }
    ];
  };

  const navLinks = getNavLinks();

  return (
    <div className="app-container">
      {/* Top Sticky Header Navbar */}
      <header className="navbar">
        <div className="nav-logo" onClick={() => handleScrollToSection('overview')} style={{ cursor: 'pointer' }}>
          <GraduationCap size={28} color="var(--secondary)" />
          <span>LMS Portal</span>
        </div>

        {/* Scroll Spy links list */}
        <ul className="nav-links-container">
          {navLinks.map(link => (
            <li key={link.id}>
              <div
                className={`scroll-nav-link ${activeSection === link.id ? 'active' : ''}`}
                onClick={() => handleScrollToSection(link.id)}
              >
                {link.label}
              </div>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          {role === 'student' && (
            <>
              <div className="nav-item coins" title="Consistency coin balance">
                <Coins size={15} />
                <span>{currentUser.coinBalance} Gold</span>
              </div>
              <div className="nav-item streak" title="Daily check-in streak">
                <Flame size={15} />
                <span>{currentUser.streakCount} Streak</span>
              </div>
            </>
          )}

          {/* Toggle Mode Button */}
          <button 
            className={`mode-toggle-btn ${apiMode ? 'online' : ''}`}
            onClick={() => setApiMode(!apiMode)}
            style={{ fontSize: '0.8rem', padding: '6px 12px' }}
            title="Toggle between connected MERN database API and Offline client DB"
          >
            <Database size={14} />
            <span>{apiMode ? 'API' : 'Mock'}</span>
          </button>

          <div className="user-badge" onClick={() => handleScrollToSection('overview')}>
            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>{currentUser.name}</span>
            <div className="user-avatar">
              {currentUser.name[0].toUpperCase()}
            </div>
          </div>

          <button onClick={logout} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', display: 'flex', alignItems: 'center' }} title="Log out">
            <LogOut size={20} />
          </button>
        </div>
      </header>

      {/* Main Single Column Scroll Content */}
      <div className="main-content">
        {role === 'teacher' && (
          <>
            <div id="overview" className="section-wrapper">
              <Dashboard setActivePage={handleScrollToSection} />
            </div>
            <div id="courses" className="section-wrapper">
              <Courses />
            </div>
          </>
        )}

        {role === 'admin' && (
          <>
            <div id="overview" className="section-wrapper">
              <Dashboard setActivePage={handleScrollToSection} />
            </div>
            <div id="manage-courses" className="section-wrapper">
              <AdminPanel />
            </div>
          </>
        )}

        {role === 'student' && (
          <>
            <div id="overview" className="section-wrapper">
              <Dashboard setActivePage={handleScrollToSection} />
            </div>
            
            <div id="courses" className="section-wrapper">
              <Courses />
            </div>
            
            <div id="assignments" className="section-wrapper">
              <Assignments />
            </div>
            
            <div id="schedule" className="section-wrapper">
              <Schedule />
            </div>
            
            <div id="ai-space" className="section-wrapper">
              <AISpace />
            </div>
            
            <div id="attendance" className="section-wrapper">
              <div className="page-container">
                <div>
                  <h1 className="page-title">Biometric Control Room</h1>
                  <p className="page-subtitle">Verify your facedaily to mark classroom attendance automatically.</p>
                </div>
                <FaceScanner />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Floating toast alert pane */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className="toast-message" style={{ borderLeftColor: toast.type === 'error' ? 'var(--danger)' : 'var(--accent-secondary)' }}>
            {toast.type === 'error' ? <ShieldAlert size={16} color="var(--danger)" /> : null}
            <span>{toast.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
