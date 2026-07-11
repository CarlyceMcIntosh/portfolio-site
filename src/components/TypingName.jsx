import { useState, useEffect, useRef } from 'react';

const LINE_ONE = 'Carlyce';
const LINE_TWO = 'McIntosh';
const START_DELAY = 400;
const CHAR_DELAY = 85;
const LINE_PAUSE = 300;

const TypingName = ({ className = '', onComplete }) => {
  const [lineOne, setLineOne] = useState('');
  const [lineTwo, setLineTwo] = useState('');
  const [isDone, setIsDone] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let cancelled = false;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const finish = () => {
      if (cancelled) return;
      setIsDone(true);
      onCompleteRef.current?.();
    };

    if (prefersReducedMotion) {
      setLineOne(LINE_ONE);
      setLineTwo(LINE_TWO);
      finish();
      return undefined;
    }

    const timers = [];
    let delay = START_DELAY;

    for (let i = 0; i < LINE_ONE.length; i += 1) {
      const count = i + 1;
      timers.push(
        setTimeout(() => {
          if (!cancelled) setLineOne(LINE_ONE.slice(0, count));
        }, delay)
      );
      delay += CHAR_DELAY;
    }

    delay += LINE_PAUSE;

    for (let i = 0; i < LINE_TWO.length; i += 1) {
      const count = i + 1;
      timers.push(
        setTimeout(() => {
          if (cancelled) return;
          setLineTwo(LINE_TWO.slice(0, count));
          if (count === LINE_TWO.length) finish();
        }, delay)
      );
      delay += CHAR_DELAY;
    }

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  const showBreak = lineOne.length === LINE_ONE.length;

  return (
    <h1 className={className} aria-label="Carlyce McIntosh">
      <span aria-hidden="true">
        {lineOne}
        {showBreak && (
          <>
            <br />
            {lineTwo}
          </>
        )}
        {!isDone && (
          <span
            className="hero-typing-cursor ml-0.5 inline-block align-baseline text-[0.92em] leading-none"
            aria-hidden="true"
          >
            |
          </span>
        )}
      </span>
    </h1>
  );
};

export default TypingName;
