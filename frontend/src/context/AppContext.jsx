import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockCourses, mockSchedule, mockNotifications } from '../mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Mode configuration: Offline Local Mock vs Connected MERN API Server
  const [apiMode, setApiMode] = useState(() => {
    const saved = localStorage.getItem('lms_api_mode');
    return saved === 'true'; // Defaults to false (Local Mode)
  });

  const [backendUrl] = useState('http://localhost:5000/api');

  // Authenticated user state
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('lms_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('lms_token') || null;
  });

  // Application Data States
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('lms_courses');
    return saved ? JSON.parse(saved) : mockCourses;
  });

  const [attendanceLogs, setAttendanceLogs] = useState(() => {
    const saved = localStorage.getItem('lms_attendance');
    return saved ? JSON.parse(saved) : [];
  });

  const [assignmentSubmissions, setAssignmentSubmissions] = useState(() => {
    const saved = localStorage.getItem('lms_assignments');
    return saved ? JSON.parse(saved) : [];
  });

  const [quizHistory, setQuizHistory] = useState(() => {
    const saved = localStorage.getItem('lms_quizzes');
    return saved ? JSON.parse(saved) : [];
  });

  const [schedule, setSchedule] = useState(mockSchedule);

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('lms_notifications');
    return saved ? JSON.parse(saved) : mockNotifications;
  });

  const [toasts, setToasts] = useState([]);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('lms_api_mode', apiMode);
  }, [apiMode]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('lms_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('lms_user');
    }
  }, [currentUser]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('lms_token', token);
    } else {
      localStorage.removeItem('lms_token');
    }
  }, [token]);

  useEffect(() => {
    localStorage.setItem('lms_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('lms_attendance', JSON.stringify(attendanceLogs));
  }, [attendanceLogs]);

  useEffect(() => {
    localStorage.setItem('lms_assignments', JSON.stringify(assignmentSubmissions));
  }, [assignmentSubmissions]);

  useEffect(() => {
    localStorage.setItem('lms_quizzes', JSON.stringify(quizHistory));
  }, [quizHistory]);

  useEffect(() => {
    localStorage.setItem('lms_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Toast Helper
  const addToast = (text, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Helper auth headers
  const getHeaders = () => ({
    'Content-Type': 'application/json',
    'x-auth-token': token || ''
  });

  // AUTH ACTIONS
  const login = async (email, password) => {
    if (apiMode) {
      try {
        const res = await fetch(`${backendUrl}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.msg || 'Login failed');
        
        setToken(data.token);
        setCurrentUser(data.user);
        addToast(`Welcome back, ${data.user.name}!`);
        return true;
      } catch (err) {
        addToast(err.message, 'error');
        console.error(err);
        return false;
      }
    } else {
      // Mock Login
      // Create student/teacher/admin accounts instantly if they match strings
      let mockRole = 'student';
      let mockName = 'Alex Mercer';
      
      if (email.includes('teacher')) {
        mockRole = 'teacher';
        mockName = 'Instructor Sarah';
      } else if (email.includes('admin')) {
        mockRole = 'admin';
        mockName = 'Admin Dashboard';
      }

      const mockUserData = {
        id: 'mock_user_' + Date.now(),
        name: mockName,
        email: email,
        role: mockRole,
        coinBalance: 120,
        streakCount: 4,
        badges: ['Novice Learner', 'MERN Challenger'],
        learningTimeline: [
          { topicId: 'lec1', title: 'Introduction to MongoDB', readCount: 3, flaggedAsDifficult: false, revisionCount: 1 },
          { topicId: 'lec2', title: 'Express Routing & Middleware', readCount: 1, flaggedAsDifficult: true, revisionCount: 0 }
        ]
      };

      setToken('mock_token_abc123');
      setCurrentUser(mockUserData);
      addToast(`Logged in successfully as ${mockName} (Offline Mode)`);
      return true;
    }
  };

  const register = async (name, email, password, role) => {
    if (apiMode) {
      try {
        const res = await fetch(`${backendUrl}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password, role })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.msg || 'Registration failed');
        
        setToken(data.token);
        setCurrentUser(data.user);
        addToast('Registration completed successfully!');
        return true;
      } catch (err) {
        addToast(err.message, 'error');
        return false;
      }
    } else {
      // Mock Register
      const mockUserData = {
        id: 'mock_user_' + Date.now(),
        name,
        email,
        role: role || 'student',
        coinBalance: 100,
        streakCount: 1,
        badges: ['New Joiner'],
        learningTimeline: []
      };

      setToken('mock_token_abc123');
      setCurrentUser(mockUserData);
      addToast(`Registered successfully as ${name} (Offline Mode)`);
      return true;
    }
  };

  const logout = () => {
    setToken(null);
    setCurrentUser(null);
    addToast('Logged out successfully.');
  };

  // COINS & STREAKS
  const addCoins = async (amount, incrementStreak = false) => {
    if (!currentUser) return;
    
    if (apiMode) {
      try {
        const res = await fetch(`${backendUrl}/auth/coins`, {
          method: 'PUT',
          headers: getHeaders(),
          body: JSON.stringify({ coinsToAdd: amount, incrementStreak })
        });
        const data = await res.json();
        if (res.ok) {
          setCurrentUser(prev => ({
            ...prev,
            coinBalance: data.coinBalance,
            streakCount: data.streakCount
          }));
        }
      } catch (err) {
        console.error(err);
      }
    } else {
      setCurrentUser(prev => {
        const updated = {
          ...prev,
          coinBalance: prev.coinBalance + amount,
          streakCount: incrementStreak ? prev.streakCount + 1 : prev.streakCount
        };
        return updated;
      });
    }
  };

  // ATTENDANCE BIOMETRICS
  const submitFaceAttendance = async (confidenceScore) => {
    const today = new Date().toISOString().split('T')[0];
    
    if (apiMode) {
      try {
        const res = await fetch(`${backendUrl}/attendance/scan`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify({ date: today, confidenceScore })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.msg);

        setAttendanceLogs(prev => [data.attendance, ...prev]);
        setCurrentUser(prev => ({
          ...prev,
          coinBalance: data.coinBalance,
          streakCount: data.streakCount
        }));
        addToast(data.msg);
        return true;
      } catch (err) {
        addToast(err.message, 'error');
        return false;
      }
    } else {
      // Mock Attendance
      const alreadyMarked = attendanceLogs.some(log => log.date === today);
      if (alreadyMarked) {
        addToast('Biometric attendance already marked for today!', 'error');
        return false;
      }

      const mockLog = {
        id: 'attendance_' + Date.now(),
        date: today,
        status: 'Present',
        method: 'Face Biometric',
        confidenceScore: confidenceScore || 98.4,
        timestamp: new Date().toISOString()
      };

      setAttendanceLogs(prev => [mockLog, ...prev]);
      await addCoins(15, true); // +15 coins and increase streak
      addToast('Face scanned: Verified 98% match! Attendance marked (+15 coins & streak updated)');
      return true;
    }
  };

  // LEARNING TIMELINE REPLAY UPDATER
  const updateTimelineMetric = async (topicId, title, fieldToIncrement) => {
    if (!currentUser) return;

    if (apiMode) {
      try {
        const bodyPayload = { topicId, title };
        if (fieldToIncrement === 'readCount') bodyPayload.readCount = 1;
        if (fieldToIncrement === 'revisionCount') bodyPayload.revisionCount = 1;
        if (fieldToIncrement === 'flaggedAsDifficult') {
          // Toggle logic
          const existing = currentUser.learningTimeline?.find(t => t.topicId === topicId);
          bodyPayload.flaggedAsDifficult = existing ? !existing.flaggedAsDifficult : true;
        }

        const res = await fetch(`${backendUrl}/auth/timeline`, {
          method: 'PUT',
          headers: getHeaders(),
          body: JSON.stringify(bodyPayload)
        });
        const data = await res.json();
        if (res.ok) {
          setCurrentUser(prev => ({
            ...prev,
            learningTimeline: data
          }));
        }
      } catch (err) {
        console.error(err);
      }
    } else {
      // Mock Timeline
      setCurrentUser(prev => {
        let timeline = prev.learningTimeline ? [...prev.learningTimeline] : [];
        let index = timeline.findIndex(t => t.topicId === topicId);

        if (index >= 0) {
          if (fieldToIncrement === 'readCount') timeline[index].readCount += 1;
          if (fieldToIncrement === 'revisionCount') timeline[index].revisionCount += 1;
          if (fieldToIncrement === 'flaggedAsDifficult') {
            timeline[index].flaggedAsDifficult = !timeline[index].flaggedAsDifficult;
          }
        } else {
          timeline.push({
            topicId,
            title,
            readCount: fieldToIncrement === 'readCount' ? 1 : 0,
            flaggedAsDifficult: fieldToIncrement === 'flaggedAsDifficult' ? true : false,
            revisionCount: fieldToIncrement === 'revisionCount' ? 1 : 0
          });
        }

        return { ...prev, learningTimeline: timeline };
      });
    }
  };

  // ASSIGNMENTS ACTIONS
  const submitAssignment = async (title, courseId, fileName, fileData) => {
    if (apiMode) {
      try {
        const res = await fetch(`${backendUrl}/assignments/upload`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify({ title, courseId, fileName, fileData })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.msg);

        setAssignmentSubmissions(prev => [data, ...prev]);
        addToast(`Assignment "${title}" submitted successfully!`);
        return true;
      } catch (err) {
        addToast(err.message, 'error');
        return false;
      }
    } else {
      // Mock Submission
      const mockSub = {
        _id: 'sub_' + Date.now(),
        title,
        course: { _id: courseId, title: courses.find(c => c.id === courseId)?.title || 'Course' },
        student: { _id: currentUser.id, name: currentUser.name, email: currentUser.email },
        fileName,
        fileData: fileData || '',
        status: 'Submitted',
        grade: 'Pending',
        feedback: '',
        submittedAt: new Date().toISOString()
      };

      setAssignmentSubmissions(prev => [mockSub, ...prev]);
      addToast(`Assignment "${title}" uploaded! Teacher will grade it shortly.`);
      return true;
    }
  };

  const gradeAssignment = async (id, grade, feedback) => {
    if (apiMode) {
      try {
        const res = await fetch(`${backendUrl}/assignments/${id}/grade`, {
          method: 'PUT',
          headers: getHeaders(),
          body: JSON.stringify({ grade, feedback })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.msg);

        // Update list
        setAssignmentSubmissions(prev => prev.map(sub => sub._id === id ? { ...sub, grade, feedback, status: 'Graded' } : sub));
        addToast('Assignment graded successfully!');
      } catch (err) {
        addToast(err.message, 'error');
      }
    } else {
      setAssignmentSubmissions(prev => prev.map(sub => sub._id === id ? { ...sub, grade, feedback, status: 'Graded' } : sub));
      addToast('Assignment graded (Offline Mode)');
    }
  };

  // QUIZ SUBMISSIONS
  const submitQuizResult = async (title, totalQuestions, correctAnswers, score) => {
    const coinsEarned = correctAnswers * 10;
    
    if (apiMode) {
      try {
        const res = await fetch(`${backendUrl}/quizzes/submit`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify({ title, totalQuestions, correctAnswers, score })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.msg);

        setQuizHistory(prev => [data.quizAttempt, ...prev]);
        setCurrentUser(prev => ({ ...prev, coinBalance: data.coinBalance }));
        addToast(data.msg);
        return true;
      } catch (err) {
        addToast(err.message, 'error');
        return false;
      }
    } else {
      // Mock Quiz Logging
      const mockLog = {
        _id: 'quiz_' + Date.now(),
        title,
        totalQuestions,
        correctAnswers,
        score,
        coinsEarned,
        attemptedAt: new Date().toISOString()
      };

      setQuizHistory(prev => [mockLog, ...prev]);
      await addCoins(coinsEarned);
      addToast(`Quiz submitted! Scored ${score}%. Earned ${coinsEarned} consistency coins!`);
      return true;
    }
  };

  // ADMIN COURSE CREATION
  const createCourse = async (title, description, instructor, category, difficulty, duration) => {
    if (apiMode) {
      try {
        const res = await fetch(`${backendUrl}/courses`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify({ title, description, instructor, category, difficulty, duration })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.msg);

        setCourses(prev => [...prev, data]);
        addToast(`Course "${title}" created successfully!`);
        return true;
      } catch (err) {
        addToast(err.message, 'error');
        return false;
      }
    } else {
      // Mock Course Creation
      const mockCourse = {
        id: 'cs_' + Date.now(),
        title,
        description,
        instructor,
        category,
        difficulty,
        duration,
        progress: 0,
        lectures: [
          {
            id: 'mock_l_1',
            title: 'Welcome & System Orientation',
            duration: '15 mins',
            videoUrl: 'https://www.w3schools.com/html/movie.mp4',
            notes: 'Welcome to your newly customized course curriculum! Download resources below to start.',
            assignmentFile: 'Introduction_Syllabus.pdf',
            codeSnippet: '// Course content placeholder'
          }
        ]
      };

      setCourses(prev => [...prev, mockCourse]);
      addToast(`Course "${title}" initialized in catalog!`);
      return true;
    }
  };

  return (
    <AppContext.Provider value={{
      apiMode,
      setApiMode,
      currentUser,
      setCurrentUser,
      token,
      courses,
      setCourses,
      attendanceLogs,
      assignmentSubmissions,
      quizHistory,
      schedule,
      notifications,
      toasts,
      addToast,
      login,
      register,
      logout,
      addCoins,
      submitFaceAttendance,
      updateTimelineMetric,
      submitAssignment,
      gradeAssignment,
      submitQuizResult,
      createCourse
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
