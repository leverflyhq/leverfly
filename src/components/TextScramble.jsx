import { useState, useEffect, useRef } from 'react';

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*';

const TextScramble = ({ text, className = '', delay = 0, as: Tag = 'span' }) => {
  const [displayText, setDisplayText] = useState('');
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) {
      setDisplayText(text.replace(/[^\s]/g, ' '));
      return;
    }

    let frame = 0;
    const totalFrames = 25;
    const delayFrames = Math.floor(delay * 30);
    let raf;

    const scramble = () => {
      frame++;
      if (frame < delayFrames) {
        raf = requestAnimationFrame(scramble);
        return;
      }

      const progress = Math.min((frame - delayFrames) / totalFrames, 1);
      const revealed = Math.floor(progress * text.length);

      let result = '';
      for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') {
          result += ' ';
        } else if (i < revealed) {
          result += text[i];
        } else {
          result += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      setDisplayText(result);

      if (progress < 1) {
        raf = requestAnimationFrame(scramble);
      }
    };

    raf = requestAnimationFrame(scramble);
    return () => cancelAnimationFrame(raf);
  }, [started, text, delay]);

  return (
    <Tag ref={ref} className={className}>
      {displayText}
    </Tag>
  );
};

export default TextScramble;
