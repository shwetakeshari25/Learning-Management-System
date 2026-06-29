import React, { useRef, useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Play, Pause, Volume2, MessageSquare, Edit3, Trash2, Send } from 'lucide-react';

export default function VideoPlayer({ lecture }) {
  const { currentUser, addToast } = useApp();
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [messages, setMessages] = useState([
    { username: 'Preeti Sharma', text: 'Does anyone understand why document database is fast?', time: '3 mins ago' },
    { username: 'Raj Malhotra', text: 'Yes, because there are no JOIN statements overhead!', time: '1 min ago' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [drawing, setDrawing] = useState(false);

  // Auto scroll chat
  const chatEndRef = useRef(null);

  // Generate automated study messages in chat for interactivity
  useEffect(() => {
    const mockChatFeed = [
      { username: 'Vikram Seth', text: 'This lecture is super clear. MERN stack is awesome!' },
      { username: 'Neha Sen', text: 'Will this code example be uploaded in notes resources?' },
      { username: 'Dr. Sarah Jenkins', text: 'Yes Neha, I have attached the code snippets file under notes.' },
      { username: 'Raj Malhotra', text: 'I am typing along the code example inside my local terminal.' },
      { username: 'Preeti Sharma', text: 'Can anyone explain the next quiz topics?' }
    ];

    let messageIdx = 0;
    const interval = setInterval(() => {
      if (messageIdx < mockChatFeed.length) {
        setMessages(prev => [...prev, {
          username: mockChatFeed[messageIdx].username,
          text: mockChatFeed[messageIdx].text,
          time: 'Just now'
        }]);
        messageIdx++;
      }
    }, 15000); // add a message every 15s

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Video Controls
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  // Drawing Canvas logic for notes scratchpad
  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Calculate cursor positions
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = '#f59e0b'; // Amber brush
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    
    setDrawing(true);
  };

  const draw = (e) => {
    if (!drawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setDrawing(false);
  };

  const clearCanvas = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    addToast('Whiteboard notepad cleared!');
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    setMessages(prev => [...prev, {
      username: currentUser?.name || 'You',
      text: chatInput,
      time: 'Just now'
    }]);
    setChatInput('');
  };

  return (
    <div className="lecture-theater">
      <div className="video-player-container">
        <div className="video-frame" style={{ position: 'relative' }}>
          <video 
            ref={videoRef}
            src={lecture?.videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4'} 
            onClick={togglePlay}
            loop
          />
          
          {/* Custom play button HUD overlay */}
          {!playing && (
            <div 
              onClick={togglePlay}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(0,0,0,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'var(--grad-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(99,102,241,0.5)' }}>
                <Play size={32} color="white" style={{ marginLeft: '4px' }} />
              </div>
            </div>
          )}
        </div>

        {/* Drawing Notepad Whiteboard - Outstanding feature */}
        <div className="glass-card" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem' }}>
              <Edit3 size={16} color="var(--accent)" />
              Whiteboard Notepad (Scribble key concepts)
            </h4>
            <button className="btn btn-secondary" onClick={clearCanvas} style={{ padding: '6px 10px', fontSize: '0.8rem' }}>
              <Trash2 size={12} />
              Clear
            </button>
          </div>

          <canvas 
            ref={canvasRef} 
            width={600} 
            height={150} 
            className="blackboard-canvas"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            style={{ width: '100%' }}
          />
        </div>
      </div>

      <div className="live-chat-panel">
        <div className="chat-header">
          <MessageSquare size={18} color="var(--primary)" />
          <span>Lecture Chat Lobby</span>
        </div>

        <div className="chat-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className="chat-bubble">
              <div className="username">{msg.username}</div>
              <div style={{ color: 'white' }}>{msg.text}</div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px', textAlign: 'right' }}>
                {msg.time}
              </span>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="chat-input-area">
          <input 
            type="text" 
            placeholder="Send a study message..." 
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSendChat(); }}
          />
          <button className="btn btn-primary" onClick={handleSendChat} style={{ padding: '10px' }}>
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
