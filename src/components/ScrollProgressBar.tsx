import { motion, useScroll, useSpring } from 'motion/react';

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      id="scroll-progress"
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-red to-brand-dark origin-[0%] z-[60]"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgressBar;
