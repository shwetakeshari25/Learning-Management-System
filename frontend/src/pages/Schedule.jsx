import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Clock, BookOpen, AlertCircle } from 'lucide-react';

export default function Schedule() {
  const { schedule } = useApp();
  const [filter, setFilter] = useState('all');

  const filteredSchedule = schedule.filter(item => {
    if (filter === 'all') return true;
    return item.type === filter;
  });

  return (
    <div className="page-container">
      <div>
        <h1 className="page-title">Weekly Calendar Planner</h1>
        <p className="page-subtitle">Schedule live meetings, assignments, and test deadline parameters.</p>
      </div>

      {/* Filter Options */}
      <div style={{ display: 'flex', gap: '10px' }}>
        {['all', 'lecture', 'deadline', 'quiz'].map(type => (
          <button 
            key={type} 
            onClick={() => setFilter(type)} 
            className={`btn ${filter === type ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '6px 14px', fontSize: '0.82rem', textTransform: 'capitalize' }}
          >
            {type === 'all' ? 'Show All' : `${type}s`}
          </button>
        ))}
      </div>

      <div className="glass-card">
        <h3 style={{ fontFamily: 'Space Grotesk', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={20} color="var(--primary)" />
          Weekly Timeline Events
        </h3>

        <div className="items-list">
          {filteredSchedule.map((item, idx) => {
            let typeColor = 'var(--primary)';
            if (item.type === 'deadline') typeColor = 'var(--danger)';
            if (item.type === 'quiz') typeColor = 'var(--accent)';

            return (
              <div key={idx} className="list-item-row" style={{ borderLeft: `4px solid ${typeColor}` }}>
                <div>
                  <h4 style={{ color: 'white' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Class: {item.courseId.toUpperCase()}</p>
                </div>
                <div style={{ textAlignment: 'right', display: 'flex', gap: '20px', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={14} />
                    <span>{item.day}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={14} />
                    <span>{item.time}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
