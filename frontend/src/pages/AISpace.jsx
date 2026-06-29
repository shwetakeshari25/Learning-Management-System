import React from 'react';
import AIAssistant from '../components/AIAssistant';

export default function AISpace() {
  return (
    <div className="page-container" style={{ height: 'calc(100vh - 80px)', overflow: 'hidden' }}>
      <div>
        <h1 className="page-title">AI Study Space</h1>
        <p className="page-subtitle">Learn complex concepts, get coding summaries, or map database paradigms.</p>
      </div>
      <AIAssistant />
    </div>
  );
}
