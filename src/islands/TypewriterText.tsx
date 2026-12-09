import { useEffect, useState } from 'react';

const phrases = [
  'Ashwin Unnikrishnan',
  'a GenAI Engineer',
  'a Data Scientist',
  'a Problem Solver',
];

export default function TypewriterText() {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(current.slice(0, charIndex + 1));
          if (charIndex + 1 === current.length) {
            setTimeout(() => setIsDeleting(true), 2000);
          } else {
            setCharIndex(charIndex + 1);
          }
        } else {
          setText(current.slice(0, charIndex - 1));
          if (charIndex - 1 <= 0) {
            setIsDeleting(false);
            setCharIndex(0);
            setPhraseIndex((phraseIndex + 1) % phrases.length);
          } else {
            setCharIndex(charIndex - 1);
          }
        }
      },
      isDeleting ? 40 : 80
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex]);

  return (
    <span className="gradient-text">
      {text}
      <span className="animate-pulse text-accent-cyan">|</span>
    </span>
  );
}
