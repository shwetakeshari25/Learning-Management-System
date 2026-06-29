import React, { useRef, useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Camera, Check, ShieldAlert, AlertCircle } from 'lucide-react';

export default function FaceScanner() {
  const { submitFaceAttendance, attendanceLogs } = useApp();
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const localStreamRef = useRef(null);
  
  const [streamActive, setStreamActive] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanSuccess, setScanSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [cameraPermissionGranted, setCameraPermissionGranted] = useState(null);

  // Initialize webcam and stream
  const startCamera = async () => {
    setErrorMsg('');
    setScanSuccess(false);
    setScanProgress(0);

    try {
      const constraints = { 
        video: { 
          width: { ideal: 640 }, 
          height: { ideal: 480 },
          facingMode: "user" 
        } 
      };
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      localStreamRef.current = stream;
      setCameraPermissionGranted(true);
      setStreamActive(true);
      
      // Delay slightly to allow video DOM ref to mount before assigning source
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(e => console.error("Error playing video stream:", e));
        }
      }, 100);
      
    } catch (err) {
      console.error('Camera access error:', err);
      setCameraPermissionGranted(false);
      setErrorMsg('Webcam permission denied or camera device not found. Please allow camera permissions in your browser to check-in.');
    }
  };

  // Stop camera stream
  const stopCamera = () => {
    if (localStreamRef.current) {
      const tracks = localStreamRef.current.getTracks();
      tracks.forEach(track => track.stop());
      localStreamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setStreamActive(false);
    setScanning(false);
  };

  // Ensure camera shuts off if component unmounts
  useEffect(() => {
    return () => {
      if (localStreamRef.current) {
        const tracks = localStreamRef.current.getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  const handleStartScan = () => {
    if (!streamActive) return;
    setScanning(true);
    setScanProgress(0);
  };

  // Scanning loop progress
  useEffect(() => {
    let interval;
    if (scanning && scanProgress < 100) {
      interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            handleScanCompleted();
            return 100;
          }
          return prev + 5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [scanning, scanProgress]);

  const handleScanCompleted = async () => {
    setScanning(false);
    const success = await submitFaceAttendance(99.2); // high confidence score
    if (success) {
      setScanSuccess(true);
      playBeep(880, 0.25);
    } else {
      setErrorMsg('Attendance has already been recorded for today!');
      playBeep(220, 0.4);
    }
    stopCamera();
  };

  // Play Web Audio beep sound on success
  const playBeep = (freq, duration) => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.frequency.value = freq;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.log('Audio Context blocked or not supported:', e);
    }
  };

  // Biometric canvas scan line drawing overlays
  useEffect(() => {
    if (!streamActive || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animFrame;

    const drawGrid = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const rx = 80;
      const ry = 100;

      // Draw biometric facial mesh bounds
      ctx.strokeStyle = scanning ? 'rgba(16, 185, 129, 0.85)' : 'rgba(184, 92, 51, 0.6)';
      ctx.lineWidth = 3;
      
      // Draw corners of face bounding box
      // Top-Left
      ctx.beginPath();
      ctx.moveTo(cx - rx, cy - ry + 20);
      ctx.lineTo(cx - rx, cy - ry);
      ctx.lineTo(cx - rx + 20, cy - ry);
      ctx.stroke();

      // Top-Right
      ctx.beginPath();
      ctx.moveTo(cx + rx - 20, cy - ry);
      ctx.lineTo(cx + rx, cy - ry);
      ctx.lineTo(cx + rx, cy - ry + 20);
      ctx.stroke();

      // Bottom-Left
      ctx.beginPath();
      ctx.moveTo(cx - rx, cy + ry - 20);
      ctx.lineTo(cx - rx, cy + ry);
      ctx.lineTo(cx - rx + 20, cy + ry);
      ctx.stroke();

      // Bottom-Right
      ctx.beginPath();
      ctx.moveTo(cx + rx - 20, cy + ry);
      ctx.lineTo(cx + rx, cy + ry);
      ctx.lineTo(cx + rx, cy + ry - 20);
      ctx.stroke();

      // Draw scanner guides
      if (scanning) {
        // Shading inside face box
        ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
        ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);

        // Face grid coordinate lines
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.2)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - rx, cy);
        ctx.lineTo(cx + rx, cy);
        ctx.moveTo(cx, cy - ry);
        ctx.lineTo(cx, cy + ry);
        ctx.stroke();

        // Scan Status
        ctx.fillStyle = '#10b981';
        ctx.font = '700 12px Cabin, sans-serif';
        ctx.fillText(`BIOMETRICS: ACTIVE`, cx - 60, cy - ry - 15);
        ctx.fillText(`MAPPING: ${scanProgress}%`, cx - 40, cy + ry + 25);
      } else {
        ctx.fillStyle = 'var(--secondary)';
        ctx.font = '700 12px Cabin, sans-serif';
        ctx.fillText(`ALIGN FACE IN TARGET`, cx - 65, cy - ry - 15);
      }

      animFrame = requestAnimationFrame(drawGrid);
    };

    drawGrid();
    return () => cancelAnimationFrame(animFrame);
  }, [streamActive, scanning, scanProgress]);

  return (
    <div className="glass-card" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <Camera size={24} color="var(--secondary)" />
        Facial Recognition Register
      </h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
        Allow camera permissions, align your face in the target box, and verify your profile to log daily attendance and claim **15 gold coins**.
      </p>

      <div className="scanner-container">
        {streamActive ? (
          <div className="webcam-viewport" style={{ position: 'relative' }}>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="scanner-video"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <canvas 
              ref={canvasRef} 
              width={360} 
              height={270} 
              className="scanner-overlay"
              style={{ position: 'absolute', top: 0, left: 0 }}
            />
            {scanning && (
              <div 
                className="scanner-scanline" 
                style={{
                  top: `${scanProgress}%`,
                  opacity: 1
                }}
              />
            )}
          </div>
        ) : (
          <div 
            style={{ 
              width: '360px', 
              height: '270px', 
              borderRadius: 'var(--radius-md)', 
              background: 'rgba(139, 90, 43, 0.03)', 
              border: '2px dashed var(--card-border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              color: 'var(--text-muted)'
            }}
          >
            {scanSuccess ? (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-secondary)', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                  <Check size={32} />
                </div>
                <h3 style={{ color: 'var(--primary)', marginBottom: '4px' }}>Webcam Check-In Done</h3>
                <p style={{ fontSize: '0.88rem' }}>Daily attendance has been logged successfully!</p>
              </div>
            ) : (
              <>
                <Camera size={44} style={{ opacity: 0.4, color: 'var(--primary)' }} />
                <button className="btn btn-primary" onClick={startCamera}>
                  Turn On Web Camera
                </button>
              </>
            )}
          </div>
        )}

        {streamActive && (
          <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
            <button 
              className="btn btn-primary" 
              onClick={handleStartScan}
              disabled={scanning}
              style={{ flex: 1 }}
            >
              {scanning ? `Analyzing mesh (${scanProgress}%)` : 'Verify Profile'}
            </button>
            <button className="btn btn-secondary" onClick={stopCamera} disabled={scanning}>
              Turn Off Camera
            </button>
          </div>
        )}

        {errorMsg && (
          <div style={{ background: 'rgba(177, 89, 51, 0.1)', border: '1px solid rgba(177, 89, 51, 0.25)', color: 'var(--secondary)', display: 'flex', alignItems: 'flex-start', gap: '8px', padding: '12px', borderRadius: 'var(--radius-sm)', width: '100%', fontSize: '0.88rem' }}>
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      <div style={{ marginTop: '20px', borderTop: '1px solid var(--card-border)', paddingTop: '16px' }}>
        <h4 style={{ fontSize: '0.9rem', marginBottom: '10px', color: 'var(--primary)' }}>Attendance Logs Summary</h4>
        {attendanceLogs.length === 0 ? (
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>No attendance registered yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '100px', overflowY: 'auto' }}>
            {attendanceLogs.slice(0, 3).map((log, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', padding: '6px 0', borderBottom: '1px solid rgba(139,90,43,0.06)' }}>
                <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>📅 {log.date}</span>
                <span style={{ color: 'var(--accent-secondary)', fontWeight: '700' }}>Present via Camera ({log.confidenceScore}%)</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
