'use client';

import { useEffect, useRef } from 'react';

const GlitchText = ({ children, speed = 0.5, enableShadows = true, enableOnHover = false, className = '' }) => {
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;

    // Inject the keyframes and styles directly
    const styleId = 'glitch-keyframes';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        @keyframes glitch-anim {
          0% { clip-path: inset(20% 0 50% 0); }
          5% { clip-path: inset(10% 0 60% 0); }
          10% { clip-path: inset(15% 0 55% 0); }
          15% { clip-path: inset(25% 0 35% 0); }
          20% { clip-path: inset(30% 0 40% 0); }
          25% { clip-path: inset(40% 0 20% 0); }
          30% { clip-path: inset(10% 0 60% 0); }
          35% { clip-path: inset(15% 0 55% 0); }
          40% { clip-path: inset(25% 0 35% 0); }
          45% { clip-path: inset(30% 0 40% 0); }
          50% { clip-path: inset(20% 0 50% 0); }
          55% { clip-path: inset(10% 0 60% 0); }
          60% { clip-path: inset(15% 0 55% 0); }
          65% { clip-path: inset(25% 0 35% 0); }
          70% { clip-path: inset(30% 0 40% 0); }
          75% { clip-path: inset(40% 0 20% 0); }
          80% { clip-path: inset(20% 0 50% 0); }
          85% { clip-path: inset(10% 0 60% 0); }
          90% { clip-path: inset(15% 0 55% 0); }
          95% { clip-path: inset(25% 0 35% 0); }
          100% { clip-path: inset(30% 0 40% 0); }
        }
      `;
      document.head.appendChild(style);
    }

    // Apply styles to pseudo-elements via CSS
    const instanceId = `glitch-${Math.random().toString(36).substr(2, 9)}`;
    textRef.current.setAttribute('data-glitch-id', instanceId);

    const pseudoStyle = document.createElement('style');
    pseudoStyle.id = `glitch-pseudo-${instanceId}`;
    pseudoStyle.textContent = `
      [data-glitch-id="${instanceId}"]::after {
        content: attr(data-text);
        position: absolute;
        top: 0;
        left: 10px;
        width: 100%;
        height: 100%;
        color: white;
        overflow: hidden;
        clip-path: inset(0 0 0 0);
        text-shadow: ${enableShadows ? '-5px 0 cyan' : 'none'};
        animation: glitch-anim ${speed * 3}s infinite linear alternate-reverse;
        ${enableOnHover ? 'opacity: 0;' : ''}
      }
      
      [data-glitch-id="${instanceId}"]::before {
        content: attr(data-text);
        position: absolute;
        top: 0;
        left: -10px;
        width: 100%;
        height: 100%;
        color: white;
        overflow: hidden;
        clip-path: inset(0 0 0 0);
        text-shadow: ${enableShadows ? '5px 0 yellow' : 'none'};
        animation: glitch-anim ${speed * 2}s infinite linear alternate-reverse;
        ${enableOnHover ? 'opacity: 0;' : ''}
      }
      
      ${enableOnHover ? `
        [data-glitch-id="${instanceId}"]:hover::after {
          opacity: 1;
        }
        
        [data-glitch-id="${instanceId}"]:hover::before {
          opacity: 1;
        }
      ` : ''}
    `;
    document.head.appendChild(pseudoStyle);

    return () => {
      const styleToRemove = document.getElementById(`glitch-pseudo-${instanceId}`);
      if (styleToRemove) {
        styleToRemove.remove();
      }
    };
  }, [speed, enableShadows, enableOnHover]);

  return (
    <div 
      ref={textRef}
      data-text={children} 
      className={`text-white text-[clamp(2rem,10vw,8rem)] font-black relative mx-auto select-none cursor-pointer whitespace-nowrap ${className}`}
    >
      {children}
    </div>
  );
};

export default GlitchText;