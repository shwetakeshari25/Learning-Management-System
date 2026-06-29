import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  BookOpen, 
  FileSpreadsheet, 
  Calendar, 
  GraduationCap, 
  Bot, 
  Camera, 
  LogOut, 
  Database,
  Sliders,
  Award
} from 'lucide-react';

export default function Sidebar({ activePage, setActivePage }) {
  const { currentUser, logout, apiMode, setApiMode } = useApp();

  if (!currentUser) return null;

  const role = currentUser.role || 'student';

  const menuItems = {
    student: [
      { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
      { id: 'courses', label: 'My Courses', icon: <BookOpen size={20} /> },
      { id: 'assignments', label: 'Assignments', icon: <FileSpreadsheet size={20} /> },
      { id: 'schedule', label: 'Class Schedule', icon: <Calendar size={20} /> },
      { id: 'quiz', label: 'Interactive Quizzes', icon: <GraduationCap size={20} /> },
      { id: 'ai-space', label: 'AI Study Hub', icon: <Bot size={20} /> },
      { id: 'attendance', label: 'Face Attendance', icon: <Camera size={20} /> }
    ],
    teacher: [
      { id: 'dashboard', label: 'Teacher Panel', icon: <LayoutDashboard size={20} /> },
      { id: 'courses', label: 'Curriculum Manager', icon: <BookOpen size={20} /> },
      { id: 'submissions', label: 'Grade Submissions', icon: <FileSpreadsheet size={20} /> },
      { id: 'attendance-logs', label: 'Attendance Records', icon: <Camera size={20} /> }
    ],
    admin: [
      { id: 'dashboard', label: 'Admin Terminal', icon: <LayoutDashboard size={20} /> },
      { id: 'manage-courses', label: 'Course Publisher', icon: <BookOpen size={20} /> },
      { id: 'system-stats', label: 'System Analytics', icon: <Sliders size={20} /> }
    ]
  };

  const links = menuItems[role] || menuItems.student;

  return (
    <div className="sidebar">
      <div className="sidebar-title">
        <GraduationCap size={32} color="#818cf8" />
        <span>LMS Portal</span>
      </div>

      <nav style={{ flex: 1 }}>
        <ul className="sidebar-menu">
          {links.map(item => (
            <li key={item.id}>
              <div 
                className={`sidebar-link ${activePage === item.id ? 'active' : ''}`}
                onClick={() => setActivePage(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
              </div>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        {/* Toggle Mode Button for HR Presentation */}
        <button 
          className={`mode-toggle-btn ${apiMode ? 'online' : ''}`}
          onClick={() => setApiMode(!apiMode)}
          title="Toggle between full connected API and Offline client DB"
        >
          <Database size={16} />
          <span>{apiMode ? 'MERN API Mode' : 'Local Mock Mode'}</span>
        </button>

        <div className="sidebar-link" onClick={logout} style={{ color: 'hsl(350, 80%, 65%)' }}>
          <LogOut size={20} />
          <span>Logout</span>
        </div>
      </div>
    </div>
  );
}
