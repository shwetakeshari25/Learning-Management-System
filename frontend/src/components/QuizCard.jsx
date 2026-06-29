import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { mockQuizQuestions } from '../mockData';
import { Award, Timer, CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';

export default function QuizCard({ courseId, onCompleted }) {
  const { submitQuizResult } = useApp();
  
  const questions = mockQuizQuestions[courseId] || [];
  
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [quizFinished, setQuizFinished] = useState(false);
  const [answersSubmitted, setAnswersSubmitted] = useState([]);

  // Time ticks
  useEffect(() => {
    if (quizFinished || questions.length === 0) return;

    if (timeLeft === 0) {
      handleNextQuestion(true); // timed out
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, currentIdx, quizFinished]);

  const handleSelectOption = (idx) => {
    if (selectedOpt !== null) return; // already answered
    setSelectedOpt(idx);
  };

  const handleNextQuestion = async (timedOut = false) => {
    const currentQuestion = questions[currentIdx];
    const isCorrect = !timedOut && selectedOpt === currentQuestion.answer;
    
    // Log answer
    const newAnswer = {
      questionText: currentQuestion.question,
      selected: timedOut ? 'Timed Out' : currentQuestion.options[selectedOpt],
      correctText: currentQuestion.options[currentQuestion.answer],
      isCorrect
    };

    setAnswersSubmitted(prev => [...prev, newAnswer]);

    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    // Go to next question or end
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setTimeLeft(25);
    } else {
      // Quiz finished
      setQuizFinished(true);
      const finalPercentage = Math.round(((score + (isCorrect ? 1 : 0)) / questions.length) * 100);
      await submitQuizResult(
        `${courseId.toUpperCase()} Assessment Test`, 
        questions.length, 
        score + (isCorrect ? 1 : 0), 
        finalPercentage
      );
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setTimeLeft(25);
    setQuizFinished(false);
    setAnswersSubmitted([]);
  };

  if (questions.length === 0) {
    return (
      <div className="glass-card" style={{ textAlign: 'center' }}>
        <AlertCircle size={40} color="var(--danger)" style={{ marginBottom: '12px' }} />
        <h3>No Quiz Available</h3>
        <p style={{ color: 'var(--text-muted)' }}>This course syllabus does not contain active test assessments.</p>
      </div>
    );
  }

  const currentQ = questions[currentIdx];
  const progressPercent = Math.round(((currentIdx) / questions.length) * 100);

  return (
    <div className="quiz-wrapper">
      {!quizFinished ? (
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Question {currentIdx + 1} of {questions.length}
            </span>
            <div className="timer-pill">
              <Timer size={14} />
              <span>{timeLeft}s left</span>
            </div>
          </div>

          <div className="quiz-progress-bar">
            <div className="quiz-progress-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>

          <h3 className="quiz-question-box">{currentQ.question}</h3>

          <div className="quiz-options-list">
            {currentQ.options.map((opt, idx) => {
              let btnClass = 'quiz-option-button';
              if (selectedOpt === idx) btnClass += ' selected';
              
              return (
                <button 
                  key={idx} 
                  className={btnClass}
                  onClick={() => handleSelectOption(idx)}
                  disabled={selectedOpt !== null}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
            <button 
              className="btn btn-primary"
              onClick={() => handleNextQuestion(false)}
              disabled={selectedOpt === null}
            >
              {currentIdx + 1 === questions.length ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        </div>
      ) : (
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
            <Award size={48} />
          </div>
          
          <h2 style={{ fontFamily: 'Space Grotesk', marginBottom: '8px' }}>Test Completed!</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>
            You scored **{score}/{questions.length}** ({Math.round((score / questions.length) * 100)}%)
          </p>

          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '24px', textAlign: 'left' }}>
            <h4 style={{ marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px' }}>Review Solutions</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {answersSubmitted.map((ans, idx) => (
                <div key={idx} style={{ fontSize: '0.85rem', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  {ans.isCorrect ? <CheckCircle size={16} color="var(--accent-secondary)" /> : <XCircle size={16} color="var(--danger)" />}
                  <div>
                    <p style={{ color: 'white', fontWeight: '500' }}>Q: {ans.questionText}</p>
                    <p style={{ color: 'var(--text-muted)' }}>
                      Selected: <span style={{ color: ans.isCorrect ? 'var(--accent-secondary)' : 'var(--danger)' }}>{ans.selected}</span> 
                      {!ans.isCorrect && ` | Correct: ${ans.correctText}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={handleRestart}>
              <RefreshCw size={16} />
              Retake Test
            </button>
            {onCompleted && (
              <button className="btn btn-primary" onClick={onCompleted}>
                Back to Syllabus
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
