
import React from 'react';
import { motion } from 'motion/react';
import { VisualClass } from '../types';
import { 
  Type, 
  FunctionSquare as FunctionIcon, 
  Box, 
  Circle, 
  Triangle, 
  Square, 
  Activity, 
  Layers,
  Clock,
  Hash,
  Binary,
  Quote,
  XCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface VisualNodeProps {
  node: VisualClass;
  onSelect: (node: VisualClass) => void;
  isSelected: boolean;
}

const typeIcons: Record<string, any> = {
  string: Quote,
  number: Hash,
  boolean: Binary,
  array: Layers,
  object: Box,
  date: Clock,
  null: XCircle,
};

export const VisualNode: React.FC<VisualNodeProps> = ({ node, onSelect, isSelected }) => {
  const Icon = node.type === 'data' 
    ? (typeIcons[node.data?.type || 'null'] || Type)
    : node.type === 'function' 
      ? FunctionIcon 
      : Box;

  const glowClass = node.type === 'data' 
    ? 'aether-glow-cyan' 
    : node.type === 'function' 
      ? 'aether-glow-magenta' 
      : 'aether-glow-yellow';

  const accentColor = node.type === 'data' 
    ? 'text-cyan-400' 
    : node.type === 'function' 
      ? 'text-magenta-400' 
      : 'text-yellow-400';

  return (
    <motion.div
      drag
      dragMomentum={false}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        x: node.position.x,
        y: node.position.y
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onSelect(node)}
      className={cn(
        "absolute cursor-grab active:cursor-grabbing p-4 rounded-xl aether-card min-w-[160px]",
        isSelected && "ring-2 ring-white/50",
        glowClass
      )}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className={cn("p-2 rounded-lg bg-white/5", accentColor)}>
          <Icon size={20} />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-mono opacity-50 uppercase tracking-wider">{node.type}</span>
          <span className="text-sm font-medium">{node.name}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-white/5">
        {node.type === 'data' && (
          <div className="font-mono text-xs opacity-80 truncate">
            {JSON.stringify(node.data?.value)}
          </div>
        )}
        {node.type === 'function' && (
          <div className="flex flex-wrap gap-1">
            {node.function?.inputs.map((input, i) => (
              <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 border border-white/10">
                {input}
              </span>
            ))}
            <span className="text-[10px] opacity-50">→</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-magenta-500/20 border border-magenta-500/30 text-magenta-300">
              {node.function?.output}
            </span>
          </div>
        )}
        {node.type === 'geometry' && (
          <div className="flex items-center gap-2 text-[10px] opacity-60">
            <Activity size={12} />
            <span>{node.geometry?.type}</span>
            <span className="mx-1">•</span>
            <span>{node.geometry?.material.type}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
