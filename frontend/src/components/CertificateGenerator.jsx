import React from 'react';
import { Award, Printer, XCircle, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CertificateGenerator({ course, onClose }) {
  const { currentUser } = useApp();

  const printCertificate = () => {
    // Basic trick: print the window or print a specific container using simple styles
    window.print();
  };

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="certificate-overlay print-overlay">
      <div className="certificate-box print-area">
        <button 
          className="print-hide" 
          onClick={onClose} 
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        >
          <XCircle size={28} />
        </button>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14px' }}>
          <Award size={64} color="var(--accent)" style={{ filter: 'drop-shadow(0 0 10px rgba(245, 158, 11, 0.4))' }} />
        </div>

        <h1 className="cert-title">Certificate of Completion</h1>
        <p className="cert-subtitle">This document proudly certifies that</p>

        <h2 className="cert-name">{currentUser?.name || 'Alex Mercer'}</h2>

        <p className="cert-text">
          has successfully fulfilled all academic curriculum requirements and passed final evaluation tests for the course:
          <br />
          <strong style={{ color: 'white', display: 'block', fontSize: '1.25rem', margin: '8px 0', fontFamily: 'Space Grotesk' }}>
            {course?.title || 'Advanced Full-Stack Web Development'}
          </strong>
          conducted on the online Learning Management System (LMS) platform.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--accent-secondary)', fontSize: '0.85rem', marginBottom: '32px' }}>
          <ShieldCheck size={18} />
          <span>VERIFIED SECURE DIGITAL CERTIFICATE ID: LMS-CRT-{Math.floor(100000 + Math.random() * 900000)}</span>
        </div>

        <div className="cert-signatures">
          <div className="signature-line">
            <span style={{ fontFamily: 'Georgia', fontStyle: 'italic', fontSize: '1.2rem', color: '#cbd5e1', marginBottom: '4px' }}>
              {course?.instructor || 'Dr. Sarah Jenkins'}
            </span>
            <span>Course Instructor</span>
          </div>

          <div className="signature-line">
            <span style={{ fontSize: '1.05rem', fontWeight: '700', color: '#cbd5e1', marginBottom: '4px' }}>
              {today}
            </span>
            <span>Date of Graduation</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '40px' }} className="print-hide">
          <button className="btn btn-primary" onClick={printCertificate}>
            <Printer size={18} />
            Print / Save PDF
          </button>
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>

      {/* Printing style injection */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-overlay, .print-area, .print-area * {
            visibility: visible;
          }
          .print-overlay {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background: white !important;
            backdrop-filter: none;
            padding: 0;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .print-area {
            border: 8px double #a16207 !important;
            background: white !important;
            color: black !important;
            box-shadow: none !important;
            width: 100%;
            max-width: 100%;
            padding: 20px;
          }
          .print-area h1, .print-area h2, .print-area strong, .print-area span {
            color: black !important;
            background: none !important;
            -webkit-text-fill-color: black !important;
          }
          .print-hide {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
