import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GraduationCap, Mail, Lock, User, Sparkles } from 'lucide-react';

export default function Login() {
  const { login, register } = useApp();
  
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('student');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setLoading(true);
    if (isRegistering) {
      await register(name, email, password, role);
    } else {
      await login(email, password);
    }
    setLoading(false);
  };

  // Social log mock triggers
  const handleSocialLogin = (platform) => {
    setLoading(true);
    setTimeout(async () => {
      await login(`${platform}_demo@lms.com`, 'password123');
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="login-bg">
      <div className="glass-card login-card" style={{ padding: '36px' }}>
        <div className="login-header">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
            <GraduationCap size={44} color="#818cf8" style={{ filter: 'drop-shadow(0 0 10px rgba(129,204,248,0.3))' }} />
          </div>
          <h1>LMS Platform</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
            {isRegistering ? 'Create your global learning profile' : 'Sign in to access your classroom'}
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {isRegistering && (
            <div className="form-group">
              <label>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  placeholder="e.g. Alex Mercer" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  required 
                  style={{ paddingLeft: '36px', width: '100%' }}
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
              <input 
                type="email" 
                placeholder="e.g. student@lms.com" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                required 
                style={{ paddingLeft: '36px', width: '100%' }}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
              <input 
                type="password" 
                placeholder="••••••••" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                required 
                style={{ paddingLeft: '36px', width: '100%' }}
              />
            </div>
          </div>

          {isRegistering && (
            <div className="form-group">
              <label>Academic Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} style={{ width: '100%' }}>
                <option value="student">Student Learner</option>
                <option value="teacher">Class Teacher</option>
                <option value="admin">System Administrator</option>
              </select>
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }} disabled={loading}>
            {loading ? 'Processing...' : isRegistering ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '0.85rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
          </span>
          <span 
            onClick={() => setIsRegistering(!isRegistering)} 
            style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: '700' }}
          >
            {isRegistering ? 'Sign In' : 'Sign Up'}
          </span>
        </div>

        {/* Social logins */}
        <div className="social-login-grid">
          <button className="btn btn-secondary" onClick={() => handleSocialLogin('google')} style={{ fontSize: '0.82rem' }}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ marginRight: '6px' }}>
              <path d="M12.24 10.285V13.4h6.887c-.648 2.41-2.519 4.1-5.136 4.1A5.67 5.67 0 0 1 8.3 11.83a5.67 5.67 0 0 1 5.69-5.67c2.44 0 4.54 1.54 5.34 3.72l2.91-2.26C20.87 3.83 17.7 2 13.99 2C8.47 2 4 6.47 4 12s4.47 10 9.99 10c5.78 0 9.85-4.06 9.85-10 0-.61-.07-1.18-.2-1.715h-11.4Z" />
            </svg>
            Google OAuth
          </button>
          
          <button className="btn btn-secondary" onClick={() => handleSocialLogin('github')} style={{ fontSize: '0.82rem' }}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ marginRight: '6px' }}>
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
            GitHub Login
          </button>
        </div>

        {/* HR Presentation Info Box - Extremely impressive utility */}
        <div style={{ marginTop: '24px', background: 'rgba(99, 102, 241, 0.08)', border: '1px solid rgba(99, 102, 241, 0.2)', padding: '14px', borderRadius: 'var(--radius-sm)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#818cf8', marginBottom: '6px' }}>
            <Sparkles size={14} />
            HR Demo Access Rules
          </h4>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
            Log in instantly with special preset credentials to inspect role-specific features:
            <br />
            • Student layout: <strong>student@lms.com</strong>
            <br />
            • Teacher grading portal: <strong>teacher@lms.com</strong>
            <br />
            • Administrator panel: <strong>admin@lms.com</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
