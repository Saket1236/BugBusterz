import { motion } from 'motion/react';
import { Bug } from 'lucide-react';

const LoadingScreen = () => {
  return (
    <motion.div
      id="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          duration: 0.5,
          repeat: Infinity,
          repeatType: "reverse"
        }}
        className="flex flex-col items-center gap-4"
      >
        <div className="bg-brand-red p-5 rounded-full shadow-[0_0_40px_rgba(239,68,68,0.2)]">
          <Bug className="text-black" size={48} />
        </div>
        <h2 className="text-2xl font-bold font-display tracking-tight text-brand-dark">
          Bug <span className="text-brand-red">Busterz</span>
        </h2>
        <div className="w-32 h-1 bg-gray-100 rounded-full overflow-hidden mt-4">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="h-full bg-brand-red"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;
