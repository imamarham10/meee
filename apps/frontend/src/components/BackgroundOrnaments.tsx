'use client';

import { motion } from 'framer-motion';

export default function BackgroundOrnaments() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Top Left Corner Ornament */}
      <div className="absolute top-0 left-0 w-64 h-64">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Thread-like ornamental design */}
          <path
            d="M 0,0 Q 30,30 0,60 Q 30,90 0,120 Q 30,150 0,180"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
            className="text-white"
          />
          <path
            d="M 0,0 Q 60,0 60,30 Q 60,60 90,60 Q 120,60 120,90 Q 120,120 150,120 Q 180,120 180,150"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
            className="text-white"
          />
          <circle cx="0" cy="30" r="2" fill="currentColor" className="text-white" />
          <circle cx="0" cy="90" r="2" fill="currentColor" className="text-white" />
          <circle cx="30" cy="60" r="2" fill="currentColor" className="text-white" />
          <circle cx="60" cy="60" r="2" fill="currentColor" className="text-white" />
          <circle cx="90" cy="90" r="2" fill="currentColor" className="text-white" />
          
          {/* Animated sparkle */}
          <motion.circle
            r="2"
            fill="white"
            className="drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
            animate={{
              offsetDistance: ['0%', '100%'],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              path="M 0,0 Q 30,30 0,60 Q 30,90 0,120 Q 30,150 0,180 Q 60,180 60,150 Q 60,120 90,120 Q 120,120 120,90 Q 120,60 150,60 Q 180,60 180,30"
            />
          </motion.circle>
        </svg>
      </div>

      {/* Top Right Corner Ornament */}
      <div className="absolute top-0 right-0 w-64 h-64 rotate-90">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Thread-like ornamental design */}
          <path
            d="M 0,0 Q 30,30 0,60 Q 30,90 0,120 Q 30,150 0,180"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
            className="text-white"
          />
          <path
            d="M 0,0 Q 60,0 60,30 Q 60,60 90,60 Q 120,60 120,90 Q 120,120 150,120 Q 180,120 180,150"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
            className="text-white"
          />
          <circle cx="0" cy="30" r="2" fill="currentColor" className="text-white" />
          <circle cx="0" cy="90" r="2" fill="currentColor" className="text-white" />
          <circle cx="30" cy="60" r="2" fill="currentColor" className="text-white" />
          <circle cx="60" cy="60" r="2" fill="currentColor" className="text-white" />
          <circle cx="90" cy="90" r="2" fill="currentColor" className="text-white" />
          
          {/* Animated sparkle */}
          <motion.circle
            r="2"
            fill="white"
            className="drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
          >
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              begin="0.5s"
              path="M 0,0 Q 30,30 0,60 Q 30,90 0,120 Q 30,150 0,180 Q 60,180 60,150 Q 60,120 90,120 Q 120,120 120,90 Q 120,60 150,60 Q 180,60 180,30"
            />
          </motion.circle>
        </svg>
      </div>

      {/* Bottom Right Corner Ornament */}
      <div className="absolute bottom-0 right-0 w-64 h-64 rotate-180">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Thread-like ornamental design */}
          <path
            d="M 0,0 Q 30,30 0,60 Q 30,90 0,120 Q 30,150 0,180"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
            className="text-white"
          />
          <path
            d="M 0,0 Q 60,0 60,30 Q 60,60 90,60 Q 120,60 120,90 Q 120,120 150,120 Q 180,120 180,150"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
            className="text-white"
          />
          <circle cx="0" cy="30" r="2" fill="currentColor" className="text-white" />
          <circle cx="0" cy="90" r="2" fill="currentColor" className="text-white" />
          <circle cx="30" cy="60" r="2" fill="currentColor" className="text-white" />
          <circle cx="60" cy="60" r="2" fill="currentColor" className="text-white" />
          <circle cx="90" cy="90" r="2" fill="currentColor" className="text-white" />
          
          {/* Animated sparkle */}
          <motion.circle
            r="2"
            fill="white"
            className="drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
          >
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              begin="1s"
              path="M 0,0 Q 30,30 0,60 Q 30,90 0,120 Q 30,150 0,180 Q 60,180 60,150 Q 60,120 90,120 Q 120,120 120,90 Q 120,60 150,60 Q 180,60 180,30"
            />
          </motion.circle>
        </svg>
      </div>

      {/* Bottom Left Corner Ornament */}
      <div className="absolute bottom-0 left-0 w-64 h-64 -rotate-90">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Thread-like ornamental design */}
          <path
            d="M 0,0 Q 30,30 0,60 Q 30,90 0,120 Q 30,150 0,180"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
            className="text-white"
          />
          <path
            d="M 0,0 Q 60,0 60,30 Q 60,60 90,60 Q 120,60 120,90 Q 120,120 150,120 Q 180,120 180,150"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
            className="text-white"
          />
          <circle cx="0" cy="30" r="2" fill="currentColor" className="text-white" />
          <circle cx="0" cy="90" r="2" fill="currentColor" className="text-white" />
          <circle cx="30" cy="60" r="2" fill="currentColor" className="text-white" />
          <circle cx="60" cy="60" r="2" fill="currentColor" className="text-white" />
          <circle cx="90" cy="90" r="2" fill="currentColor" className="text-white" />
          
          {/* Animated sparkle */}
          <motion.circle
            r="2"
            fill="white"
            className="drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
          >
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              begin="1.5s"
              path="M 0,0 Q 30,30 0,60 Q 30,90 0,120 Q 30,150 0,180 Q 60,180 60,150 Q 60,120 90,120 Q 120,120 120,90 Q 120,60 150,60 Q 180,60 180,30"
            />
          </motion.circle>
        </svg>
      </div>
    </div>
  );
}
