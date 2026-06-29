import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Bot, Send, User, BrainCircuit } from 'lucide-react';
import { mockAIPredeterminedAnswers, mockDefaultAIReply } from '../mockData';

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { sender: 'assistant', text: mockDefaultAIReply, timestamp: new Date() }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputVal.trim()) return;

    const userText = inputVal;
    setInputVal('');

    // Append user message
    setMessages(prev => [...prev, { sender: 'user', text: userText, timestamp: new Date() }]);
    setIsTyping(true);

    // Simulate AI thinking and reply
    setTimeout(() => {
      setIsTyping(false);
      const matchedReply = findBestReply(userText);
      setMessages(prev => [...prev, { sender: 'assistant', text: matchedReply, timestamp: new Date() }]);
    }, 1200);
  };

  const findBestReply = (query) => {
    const text = query.toLowerCase();
    
    // Scan keywords
    for (const item of mockAIPredeterminedAnswers) {
      if (item.keywords.some(keyword => text.includes(keyword))) {
        return item.reply;
      }
    }

    return `### I couldn't find a direct match for your question.
But as your virtual tutor, here is a general summary:
Keep practicing! You can try asking about:
- **React hooks / context**
- **Express router middleware**
- **MongoDB document databases**
- **Facial recognition scanner**

What aspect of **${query}** would you like to explore?`;
  };

  // Convert custom bold or code structures to simple HTML for presentation rendering
  const parseMarkdown = (text) => {
    if (!text) return '';
    
    // Headers
    let html = text.replace(/^### (.*$)/gim, '<h4 style="margin: 8px 0 4px 0; font-family:\'Space Grotesk\'; color: #818cf8; font-size:1.1rem">$1</h4>');
    html = html.replace(/^## (.*$)/gim, '<h3 style="margin: 12px 0 6px 0; font-family:\'Space Grotesk\'; color: #818cf8">$1</h3>');
    
    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong style="color: #fff">$1</strong>');
    
    // Bullet points
    html = html.replace(/^\s*\-\s*(.*$)/gim, '<li style="margin-left: 20px; list-style-type: square; margin-bottom: 4px">$1</li>');

    // Code blocks: match ```lang ... ```
    html = html.replace(/```(javascript|jsx|css|html|json)?\n([\s\S]*?)```/gm, (match, lang, code) => {
      return `<pre style="background: rgba(0,0,0,0.35); padding: 12px; border-radius: 8px; font-family: monospace; overflow-x: auto; margin: 8px 0; border: 1px solid rgba(255,255,255,0.05); font-size: 0.85rem;"><code style="color: #a5b4fc;">${code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`;
    });

    // Inline code
    html = html.replace(/`(.*?)`/g, '<code style="background: rgba(0, 0, 0, 0.3); padding: 2px 6px; border-radius: 4px; font-family: monospace; color: #f59e0b; font-size: 0.9em">$1</code>');

    return <div dangerouslySetInnerHTML={{ __html: html }} />;
  };

  return (
    <div className="ai-assistant-wrapper">
      <div className="ai-sidebar">
        <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#818cf8' }}>
            <BrainCircuit size={28} />
            <h3 style={{ fontFamily: 'Space Grotesk' }}>AI Tutor Space</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.4' }}>
            Ask questions about your course materials, get code snippets, or request summaries of complex topics.
          </p>

          <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '14px' }}>
            <h4 style={{ fontSize: '0.85rem', color: '#fff', marginBottom: '8px' }}>Recommended Questions</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                className="btn btn-secondary" 
                onClick={() => { setInputVal('Explain React state & useContext hooks'); }}
                style={{ fontSize: '0.8rem', padding: '8px 12px', justifyContent: 'flex-start', textAlign: 'left' }}
              >
                💡 Explain React state hooks
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => { setInputVal('How does MongoDB database differ from SQL?'); }}
                style={{ fontSize: '0.8rem', padding: '8px 12px', justifyContent: 'flex-start', textAlign: 'left' }}
              >
                💡 MongoDB vs SQL structures
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => { setInputVal('What is Express middleware routing?'); }}
                style={{ fontSize: '0.8rem', padding: '8px 12px', justifyContent: 'flex-start', textAlign: 'left' }}
              >
                💡 Express routing middleware
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="ai-chat-container">
        <div className="ai-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`ai-bubble ${msg.sender}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px', fontSize: '0.75rem', opacity: 0.6 }}>
                {msg.sender === 'user' ? <User size={12} /> : <Bot size={12} />}
                <span>{msg.sender === 'user' ? 'You' : 'AI Study Assistant'}</span>
              </div>
              <div style={{ fontSize: '0.95rem' }}>
                {msg.sender === 'assistant' ? parseMarkdown(msg.text) : msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="ai-bubble assistant" style={{ alignSelf: 'flex-start' }}>
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center', padding: '4px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'white', display: 'inline-block', animation: 'pulse-white 1s infinite' }}></span>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'white', display: 'inline-block', animation: 'pulse-white 1s infinite 0.2s' }}></span>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'white', display: 'inline-block', animation: 'pulse-white 1s infinite 0.4s' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="ai-input-area">
          <input 
            type="text" 
            placeholder="Type a query (e.g. 'Explain React hooks')..." 
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
          />
          <button className="btn btn-primary" onClick={handleSend}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
