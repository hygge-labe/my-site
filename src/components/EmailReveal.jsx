import { useState } from 'react';

export default function EmailReveal({ email }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <span
      onClick={() => setRevealed(!revealed)}
      style={{
        cursor: 'pointer',
        display: 'inline-block',
        position: 'relative',
        fontSize: '1.1rem',
        fontFamily: 'var(--font-display)',
        letterSpacing: '0.03em',
        padding: '0.5rem 0',
        borderBottom: '1px solid transparent',
        transition: 'border-color 0.25s',
        userSelect: 'none',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderBottomColor = 'var(--accent)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderBottomColor = 'transparent'; }}
    >
      <span
        style={{
          display: 'inline-block',
          opacity: revealed ? 0 : 1,
          transform: revealed ? 'translateY(-8px)' : 'translateY(0)',
          transition: 'opacity 0.3s, transform 0.3s',
          pointerEvents: revealed ? 'none' : 'auto',
        }}
      >
        Email
      </span>
      <span
        style={{
          position: 'absolute',
          left: 0,
          top: '0.5rem',
          whiteSpace: 'nowrap',
          opacity: revealed ? 1 : 0,
          transform: revealed ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 0.3s, transform 0.3s',
          color: 'var(--accent)',
          pointerEvents: revealed ? 'auto' : 'none',
        }}
      >
        {email}
      </span>
    </span>
  );
}
