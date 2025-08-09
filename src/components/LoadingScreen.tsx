import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCode } from 'react-icons/fa';

const LoadingScreen = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState(0);

  const loadingTexts = [
    "Initializing systems...",
    "Generating visuals...",
    "Optimizing experience...",
    "Syncing creativity...",
    "Launch sequence started!"
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => setLoading(false), 1200);
          return 100;
        }
        return prev + Math.random() * 12;
      });
    }, 180);

    const textInterval = setInterval(() => {
      setCurrentText(prev => (prev + 1) % loadingTexts.length);
    }, 1800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [loadingTexts.length]);

  if (!loading) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[200] bg-gradient-to-br from-gray-800 via-gray-900 to-black flex items-center justify-center overflow-hidden"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.2 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        {/* Particle Background */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-300 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: Math.random() * 0.5 + 0.5,
              }}
              animate={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: [0.2, 0.8, 0.2],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center">
          {/* Logo with 3D Cube */}
          <motion.div
            className="mb-10 perspective-1000"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.div
              className="w-20 h-20 mx-auto mb-6 relative"
              animate={{
                rotateY: [0, 360],
                scale: [1, 1.1, 1],
                filter: [
                  'drop-shadow(0 0 10px rgba(34, 211, 238, 0.3))',
                  'drop-shadow(0 0 20px rgba(34, 211, 238, 0.7))',
                  'drop-shadow(0 0 10px rgba(34, 211, 238, 0.3))'
                ]
              }}
              transition={{
                rotateY: { duration: 6, repeat: Infinity, ease: 'linear' },
                scale: { duration: 2, repeat: Infinity },
                filter: { duration: 2, repeat: Infinity }
              }}
            >
              <div className="w-full h-full bg-gradient-to-br from-cyan-500 to-purple-500 rounded-2xl flex items-center justify-center transform-style-3d">
                <FaCode className="text-white text-3xl" />
              </div>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400"
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              Thanushan
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-300 mt-2 tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Creative Developer
            </motion.p>
          </motion.div>

          {/* Typing Effect Text */}
          <motion.div
            className="mb-8 min-h-[2.5rem]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={currentText}
                className="text-xl md:text-2xl text-cyan-300 font-mono tracking-tight"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                {loadingTexts[currentText].split('').map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Progress Arc */}
          <motion.div
            className="w-36 h-36 mx-auto mb-10"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
          >
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
                className="fill-none stroke-gray-700"
                cx="50"
                cy="50"
                r="45"
                strokeWidth="6"
              />
              <motion.circle
                className="fill-none stroke-cyan-400"
                cx="50"
                cy="50"
                r="45"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ strokeDasharray: '283', strokeDashoffset: '283' }}
                animate={{ strokeDashoffset: 283 * (1 - progress / 100) }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
              <motion.text
                x="50"
                y="55"
                textAnchor="middle"
                className="fill-cyan-300 text-xl font-mono"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.5 }}
              >
                {Math.round(progress)}%
              </motion.text>
            </svg>
          </motion.div>

          {/* Pulse Dots */}
          <motion.div
            className="flex items-center justify-center space-x-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.5 }}
          >
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="w-4 h-4 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;