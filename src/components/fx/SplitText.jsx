import { motion } from "motion/react";

const letter = {
  hidden: { y: "110%" },
  show: (delay) => ({ y: "0%", transition: { duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay } }),
};

/**
 * Letters rise into place one by one. Letters are grouped per word so lines
 * only wrap between words, and the wrapper (not each clipped letter) is what
 * gets observed for in-view triggering. Screen readers get the plain text.
 */
function SplitText({ text, delay = 0, stagger = 0.045, className = "", inView = false }) {
  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, amount: 0.3 } }
    : { animate: "show" };

  const words = text.split(" ");
  let count = 0;

  return (
    <motion.span className={`inline ${className}`} initial="hidden" {...trigger}>
      <span className="sr-only">{text}</span>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} aria-hidden="true">
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, charIndex) => {
              const order = count++;
              return (
                <span key={charIndex} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span className="inline-block" variants={letter} custom={delay + order * stagger}>
                    {char}
                  </motion.span>
                </span>
              );
            })}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </span>
      ))}
    </motion.span>
  );
}

export default SplitText;
