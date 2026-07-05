import { useEffect, useState } from 'react';

export default function CursorEffect() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    // Detect mobile touch devices to turn off cursor tracking safely
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouch(isTouchDevice);
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    if (isTouch || !visible) return;

    let animFrameId: number;
    const followCursor = () => {
      setTrail((prev) => {
        // Linear interpolation delay (0.12 speed factor)
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.12,
          y: prev.y + dy * 0.12
        };
      });
      animFrameId = requestAnimationFrame(followCursor);
    };

    animFrameId = requestAnimationFrame(followCursor);
    return () => cancelAnimationFrame(animFrameId);
  }, [position, isTouch, visible]);

  if (isTouch || !visible) return null;

  return (
    <>
      {/* Outer follow circle */}
      <div
        style={{
          transform: `translate3d(${trail.x - 14}px, ${trail.y - 14}px, 0)`,
          pointerEvents: 'none',
          position: 'fixed',
          top: 0,
          left: 0,
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          border: '1.5px solid rgba(139, 92, 246, 0.45)',
          zIndex: 9999,
          willChange: 'transform',
          transition: 'opacity 0.2s'
        }}
      />
      {/* Inner precise cursor dot */}
      <div
        style={{
          transform: `translate3d(${position.x - 3}px, ${position.y - 3}px, 0)`,
          pointerEvents: 'none',
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: 'rgb(124, 58, 237)',
          zIndex: 10000,
          willChange: 'transform',
          transition: 'opacity 0.1s'
        }}
      />
    </>
  );
}
