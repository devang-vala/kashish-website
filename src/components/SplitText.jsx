import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText as GSAPSplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);

const SplitText = ({
  text,
  className = '',
  delay = 100,
  duration = 0.6,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '-100px',
  textAlign = 'center',
  tag = 'p',
  onLetterAnimationComplete,
  showCapImage = false,
  capImagePath = '/cap.png',
  capDelay = 0,
  capDuration = 0.8,
  capSize = 80,
  capTop = -40,
  capLeft = 0,
  capTranslateX = -10
}) => {
  const ref = useRef(null);
  const capRef = useRef(null);
  const containerRef = useRef(null);
  const animationCompletedRef = useRef(false);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [showCap, setShowCap] = useState(false);
  const [responsiveCapStyles, setResponsiveCapStyles] = useState({});

  useEffect(() => {
    const updateCapStyles = () => {
      const width = window.innerWidth;
      
      let size = capSize;
      let top = capTop;
      let left = capLeft;
      let translateX = capTranslateX;
      
      if (width < 480) {
        size = capSize * 0.4;
        top = capTop * 0.5;
        left = capLeft * 0.5;
        translateX = capTranslateX * 0.5;
      } else if (width < 640) {
        size = capSize * 0.5;
        top = capTop * 0.6;
        left = capLeft * 0.6;
        translateX = capTranslateX * 0.6;
      } else if (width < 768) {
        size = capSize * 0.65;
        top = capTop * 0.7;
        left = capLeft * 0.7;
        translateX = capTranslateX * 0.7;
      } else if (width < 1024) {
        size = capSize * 0.8;
        top = capTop * 0.85;
        left = capLeft * 0.85;
        translateX = capTranslateX * 0.85;
      }
      
      setResponsiveCapStyles({
        width: `${size}px`,
        height: `${size}px`,
        top: `${top}px`,
        left: `${left}px`,
        transform: `translateX(${translateX}%)`,
      });
    };
    
    updateCapStyles();
    window.addEventListener('resize', updateCapStyles);
    
    return () => window.removeEventListener('resize', updateCapStyles);
  }, [capSize, capTop, capLeft, capTranslateX]);

  useEffect(() => {
    if (document.fonts.status === 'loaded') {
      setFontsLoaded(true);
    } else {
      document.fonts.ready.then(() => {
        setFontsLoaded(true);
      });
    }
  }, []);

  useGSAP(
    () => {
      if (!capRef.current || !showCap) return;

      gsap.fromTo(
        capRef.current,
        {
          opacity: 0,
          scale: 0,
          rotation: -180
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: capDuration,
          delay: capDelay,
          ease: 'back.out(1.7)'
        }
      );
    },
    {
      dependencies: [showCap, capDuration, capDelay],
      scope: capRef
    }
  );

  useGSAP(
    () => {
      if (!ref.current || !text || !fontsLoaded) return;
      const el = ref.current;

      if (el._rbsplitInstance) {
        try {
          el._rbsplitInstance.revert();
        } catch (_) {
          /* ignore */
        }
        el._rbsplitInstance = null;
      }

      const startPct = (1 - threshold) * 100;
      const marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin);
      const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0;
      const marginUnit = marginMatch ? marginMatch[2] || 'px' : 'px';
      const sign =
        marginValue === 0
          ? ''
          : marginValue < 0
            ? `-=${Math.abs(marginValue)}${marginUnit}`
            : `+=${marginValue}${marginUnit}`;
      const start = `top ${startPct}%${sign}`;

      let targets;
      const assignTargets = self => {
        if (splitType.includes('chars') && self.chars.length) targets = self.chars;
        if (!targets && splitType.includes('words') && self.words.length) targets = self.words;
        if (!targets && splitType.includes('lines') && self.lines.length) targets = self.lines;
        if (!targets) targets = self.chars || self.words || self.lines;
      };

      const splitInstance = new GSAPSplitText(el, {
        type: splitType,
        smartWrap: true,
        autoSplit: splitType === 'lines',
        linesClass: 'split-line',
        wordsClass: 'split-word',
        charsClass: 'split-char',
        reduceWhiteSpace: false,
        onSplit: self => {
          assignTargets(self);
          return gsap.fromTo(
            targets,
            { ...from },
            {
              ...to,
              duration,
              ease,
              stagger: delay / 1000,
              scrollTrigger: {
                trigger: el,
                start,
                once: true,
                fastScrollEnd: true,
                anticipatePin: 0.4
              },
              onStart: () => {
                if (showCapImage) {
                  // Trigger early: 300–500ms after animation start
                  setTimeout(() => setShowCap(true), duration * 300);
                }
              },
              onComplete: () => {
                animationCompletedRef.current = true;
                onLetterAnimationComplete?.();
              },
              willChange: 'transform, opacity',
              force3D: true
            }
          );

        }
      });
      el._rbsplitInstance = splitInstance;

      return () => {
        ScrollTrigger.getAll().forEach(st => {
          if (st.trigger === el) st.kill();
        });
        try {
          splitInstance.revert();
        } catch (_) {
          /* ignore */
        }
        el._rbsplitInstance = null;
      };
    },
    {
      dependencies: [
        text,
        delay,
        duration,
        ease,
        splitType,
        JSON.stringify(from),
        JSON.stringify(to),
        threshold,
        rootMargin,
        fontsLoaded,
        onLetterAnimationComplete
      ],
      scope: ref
    }
  );

  const renderTag = () => {
    const style = {
      textAlign,
      wordWrap: 'break-word',
      willChange: 'transform, opacity'
    };
    const classes = `split-parent overflow-visible inline-block whitespace-normal ${className}`;
    const content = (
      <span 
        ref={containerRef}
        className="relative inline-block"
        style={{ 
          overflow: 'visible'
        }}
      >
        <span className="relative inline-block" style={{ overflow: 'visible' }}>
          {text}
          {showCap && showCapImage && (
            <img
              ref={capRef}
              src={capImagePath}
              alt="Cap"
              className="absolute pointer-events-none"
              style={{
                ...responsiveCapStyles,
                zIndex: 10,
                maxWidth: 'none'
              }}
            />
          )}
        </span>
      </span>
    );
    switch (tag) {
      case 'h1':
        return (
          <h1 ref={ref} style={style} className={classes}>
            {content}
          </h1>
        );
      case 'h2':
        return (
          <h2 ref={ref} style={style} className={classes}>
            {content}
          </h2>
        );
      case 'h3':
        return (
          <h3 ref={ref} style={style} className={classes}>
            {content}
          </h3>
        );
      case 'h4':
        return (
          <h4 ref={ref} style={style} className={classes}>
            {content}
          </h4>
        );
      case 'h5':
        return (
          <h5 ref={ref} style={style} className={classes}>
            {content}
          </h5>
        );
      case 'h6':
        return (
          <h6 ref={ref} style={style} className={classes}>
            {content}
          </h6>
        );
      default:
        return (
          <p ref={ref} style={style} className={classes}>
            {content}
          </p>
        );
    }
  };
  return renderTag();
};

export default SplitText;