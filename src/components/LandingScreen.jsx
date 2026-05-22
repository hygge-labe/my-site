import { useState, useEffect } from 'react';
import FloatingLines from './FloatingLines.jsx';

const LandingScreen = () => {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem('ls-done')) {
      setVisible(true);
    }
  }, []);

  const handleEnter = () => {
    sessionStorage.setItem('ls-done', '1');
    setFading(true);
    setTimeout(() => setVisible(false), 800);
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#050508',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2.5rem',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.8s ease',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <FloatingLines
        animationSpeed={0.4}
        lineCount={[5, 6, 6]}
        lineDistance={[8, 9, 9]}
        bendRadius={10.0}
        bendStrength={-1.5}
        parallax={true}
        parallaxStrength={0.3}
        mixBlendMode="screen"
        linesGradient={['#3d2e0f', '#5a4018', '#8b6914', '#5a4018', '#3d2e0f']}
      />

      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <h1
          style={{
            fontFamily: '"Cinzel", "Noto Serif SC", Georgia, serif',
            fontSize: 'clamp(3.5rem, 7vw, 6.5rem)',
            fontWeight: 400,
            color: '#e0e4d8',
            letterSpacing: '0.12em',
            margin: 0,
            animation: 'titleIn 1.2s ease 0.2s both',
            textShadow: '0 0 60px rgba(184, 151, 60, 0.3), 0 0 120px rgba(184, 151, 60, 0.1)',
          }}
        >
          Hygge
        </h1>
        <p
          style={{
            fontFamily: '"Cormorant Garamond", "Noto Serif SC", serif',
            fontSize: '0.9rem',
            color: '#969b8e',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginTop: '0.75rem',
            animation: 'subIn 1.2s ease 0.5s both',
          }}
        >
          Ph'nglui mglw'nafh
        </p>
      </div>

      <style>{`
        @keyframes titleIn {
          from { opacity: 0; transform: translateY(20px); filter: blur(4px); }
          to   { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes subIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes btnIn {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 12px rgba(184, 151, 60, 0.2), 0 0 24px rgba(184, 151, 60, 0.1); }
          50% { box-shadow: 0 0 20px rgba(184, 151, 60, 0.35), 0 0 40px rgba(184, 151, 60, 0.15); }
        }
      `}</style>

      <button
        onClick={handleEnter}
        style={{
          position: 'relative',
          zIndex: 1,
          padding: '16px 56px',
          fontSize: '0.85rem',
          fontWeight: 400,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          border: '1px solid rgba(184, 151, 60, 0.4)',
          borderRadius: '2px',
          background: 'transparent',
          color: '#c9a840',
          cursor: 'pointer',
          animation: 'btnIn 1.2s ease 0.7s both, pulseGlow 3s ease-in-out 2s infinite',
          transition: 'all 0.4s ease',
          fontFamily: '"Cormorant Garamond", "Noto Serif SC", serif',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = 'rgba(184, 151, 60, 0.1)';
          e.currentTarget.style.borderColor = '#d4b050';
          e.currentTarget.style.color = '#e0c860';
          e.currentTarget.style.boxShadow = '0 0 30px rgba(184, 151, 60, 0.3), 0 0 60px rgba(184, 151, 60, 0.12)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.borderColor = 'rgba(184, 151, 60, 0.4)';
          e.currentTarget.style.color = '#c9a840';
          e.currentTarget.style.boxShadow = '';
        }}
      >
        进入深渊
      </button>
    </div>
  );
};

export default LandingScreen;
