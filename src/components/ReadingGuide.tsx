import React, { useEffect, useState } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';

export const ReadingGuide: React.FC = () => {
  const { readingGuideEnabled } = useAccessibility();
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    if (!readingGuideEnabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMouseY(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [readingGuideEnabled]);

  if (!readingGuideEnabled) return null;

  return (
    <>
      {/* Top shaded mask */}
      <div
        className="reading-mask hidden sm:block"
        style={{
          top: 0,
          height: `${Math.max(0, mouseY - 50)}px`,
        }}
        aria-hidden="true"
      />
      
      {/* Laser reading ruler */}
      <div
        className="reading-ruler"
        style={{
          top: `${mouseY}px`,
        }}
        aria-hidden="true"
      />

      {/* Bottom shaded mask */}
      <div
        className="reading-mask hidden sm:block"
        style={{
          top: `${mouseY + 50}px`,
          bottom: 0,
          height: 'auto',
        }}
        aria-hidden="true"
      />
    </>
  );
};
export default ReadingGuide;
