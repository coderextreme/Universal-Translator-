
import React from 'react';
import { motion } from 'motion/react';

interface ConnectionLineProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  color?: string;
}

export const ConnectionLine: React.FC<ConnectionLineProps> = ({ startX, startY, endX, endY, color = "rgba(255,255,255,0.2)" }) => {
  const midX = (startX + endX) / 2;
  
  const path = `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;

  return (
    <svg className="absolute inset-0 pointer-events-none w-full h-full z-0">
      <motion.path
        d={path}
        stroke={color}
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
      <motion.circle
        cx={endX}
        cy={endY}
        r="4"
        fill={color}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      />
    </svg>
  );
};
