
import React, { useState, useEffect } from 'react';
import { VisualClass, DataType, GeometryType } from './types';
import { VisualNode } from './components/VisualNode';
import { Scene3D } from './components/Scene3D';
import { ConnectionLine } from './components/ConnectionLine';
import { 
  Plus, 
  Settings2, 
  Database, 
  Zap, 
  Shapes, 
  Trash2, 
  Play,
  Moon,
  Sun,
  Maximize2,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const INITIAL_NODES: VisualClass[] = [
  {
    id: '1',
    name: 'Input String',
    type: 'data',
    data: { type: 'string', value: 'Hello Aether' },
    position: { x: 100, y: 100 },
  },
  {
    id: '2',
    name: 'Length Calculator',
    type: 'function',
    function: {
      name: 'length',
      inputs: ['string'],
      output: 'number',
      logic: 'return input.length',
    },
    position: { x: 400, y: 150 },
  },
  {
    id: '3',
    name: 'Core Sphere',
    type: 'geometry',
    geometry: {
      type: 'solid',
      points: [],
      material: { type: 'color', value: '#22d3ee' },
      transform: {
        translation: [0, 0, 0],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        skew: [0, 0, 0],
      },
    },
    position: { x: 700, y: 200 },
  },
];

export default function App() {
  const [nodes, setNodes] = useState<VisualClass[]>(INITIAL_NODES);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [transformMode, setTransformMode] = useState<'translate' | 'rotate' | 'scale'>('translate');

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  const addNode = (type: 'data' | 'function' | 'geometry') => {
    const newNode: VisualClass = {
      id: Math.random().toString(36).substr(2, 9),
      name: `New ${type}`,
      type,
      position: { x: 200, y: 200 },
      ...(type === 'data' && { data: { type: 'string', value: '' } }),
      ...(type === 'function' && { function: { name: 'fn', inputs: [], output: 'any', logic: '' } }),
      ...(type === 'geometry' && { 
        geometry: { 
          type: 'solid', 
          points: [], 
          material: { type: 'color', value: '#ffffff' },
          transform: { 
            translation: [Math.random() * 4 - 2, Math.random() * 4 - 2, 0], 
            rotation: [0, 0, 0], 
            scale: [1, 1, 1],
            skew: [0, 0, 0]
          }
        } 
      }),
    };
    setNodes([...nodes, newNode]);
    setSelectedNodeId(newNode.id);
  };

  const deleteNode = (id: string) => {
    setNodes(nodes.filter(n => n.id !== id));
    if (selectedNodeId === id) setSelectedNodeId(null);
  };

  return (
    <TooltipProvider>
      <div className="relative w-full h-screen overflow-hidden bg-black text-white font-sans select-none">
        {/* 3D Background */}
        <Scene3D 
          nodes={nodes} 
          selectedNodeId={selectedNodeId}
          transformMode={transformMode}
          onUpdateNode={(id, updates) => {
            setNodes(prev => prev.map(n => n.id === id ? { ...n, ...updates } : n));
          }}
        />

        {/* Overlay Grid */}
        <div className="absolute inset-0 aether-grid pointer-events-none opacity-20" />

        {/* Header */}
        <header className="absolute top-0 left-0 right-0 h-16 border-b border-white/10 bg-black/40 backdrop-blur-xl flex items-center justify-between px-6 z-50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-magenta-500 flex items-center justify-center">
              <Shapes className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">AETHER</h1>
              <p className="text-[10px] font-mono opacity-50 uppercase tracking-[0.2em]">Universal Visual Translator</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-white/5 rounded-lg p-1 border border-white/10 mr-4">
              <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px] font-mono bg-white/10">CYBER</Button>
              <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px] font-mono opacity-50">ORGANIC</Button>
              <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px] font-mono opacity-50">BRUTAL</Button>
            </div>
            <Button variant="ghost" size="icon" className="text-white/60 hover:text-white">
              <Play size={18} />
            </Button>
            <Button variant="ghost" size="icon" className="text-white/60 hover:text-white">
              <Settings2 size={18} />
            </Button>
            <Separator orientation="vertical" className="h-6 mx-2 bg-white/10" />
            <Badge variant="outline" className="font-mono text-[10px] border-white/20 text-cyan-400">
              v1.0.4-alpha
            </Badge>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="absolute inset-0 pt-16 flex overflow-hidden">
          {/* Sidebar */}
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.aside
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                exit={{ x: -300 }}
                className="w-72 border-r border-white/10 bg-black/60 backdrop-blur-2xl z-40 flex flex-col"
              >
                <div className="p-6">
                  <h2 className="text-xs font-mono opacity-50 uppercase tracking-widest mb-4">Components</h2>
                  <div className="grid grid-cols-1 gap-2">
                    <Button 
                      onClick={() => addNode('data')}
                      variant="outline" 
                      className="justify-start gap-3 border-white/10 hover:bg-cyan-500/10 hover:border-cyan-500/50 group"
                    >
                      <Database size={16} className="text-cyan-400" />
                      <span>Data Class</span>
                      <Plus size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Button>
                    <Button 
                      onClick={() => addNode('function')}
                      variant="outline" 
                      className="justify-start gap-3 border-white/10 hover:bg-magenta-500/10 hover:border-magenta-500/50 group"
                    >
                      <Zap size={16} className="text-magenta-400" />
                      <span>Function Class</span>
                      <Plus size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Button>
                    <Button 
                      onClick={() => addNode('geometry')}
                      variant="outline" 
                      className="justify-start gap-3 border-white/10 hover:bg-yellow-500/10 hover:border-yellow-500/50 group"
                    >
                      <Shapes size={16} className="text-yellow-400" />
                      <span>Geometry Class</span>
                      <Plus size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Button>
                  </div>
                </div>

                <Separator className="bg-white/10" />

                <ScrollArea className="flex-1 p-6">
                  <h2 className="text-xs font-mono opacity-50 uppercase tracking-widest mb-4">Active Nodes</h2>
                  <div className="space-y-2">
                    {nodes.map(node => (
                      <div 
                        key={node.id}
                        onClick={() => setSelectedNodeId(node.id)}
                        className={cn(
                          "p-3 rounded-lg border border-white/5 cursor-pointer transition-all flex items-center justify-between group",
                          selectedNodeId === node.id ? "bg-white/10 border-white/20" : "hover:bg-white/5"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-2 h-2 rounded-full",
                            node.type === 'data' ? "bg-cyan-400" : node.type === 'function' ? "bg-magenta-400" : "bg-yellow-400"
                          )} />
                          <span className="text-sm truncate max-w-[120px]">{node.name}</span>
                        </div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); deleteNode(node.id); }}
                          className="opacity-0 group-hover:opacity-100 text-white/40 hover:text-red-400 transition-all"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Node Canvas Area */}
          <div className="flex-1 relative overflow-hidden">
            <div className="absolute top-4 left-4 z-30">
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="bg-black/40 backdrop-blur-md border-white/10"
              >
                <ChevronRight className={cn("transition-transform", isSidebarOpen && "rotate-180")} size={18} />
              </Button>
            </div>

            {/* Nodes Container */}
            <div className="absolute inset-0 overflow-auto p-20">
              {/* Sample Connections */}
              <ConnectionLine startX={260} startY={160} endX={400} endY={210} color="rgba(34, 211, 238, 0.4)" />
              <ConnectionLine startX={560} startY={210} endX={700} endY={260} color="rgba(232, 121, 249, 0.4)" />
              
              {nodes.map(node => (
                <VisualNode 
                  key={node.id} 
                  node={node} 
                  onSelect={(n) => setSelectedNodeId(n.id)}
                  isSelected={selectedNodeId === node.id}
                />
              ))}
            </div>

            {/* Transform Controls Overlay */}
            <AnimatePresence>
              {selectedNode?.type === 'geometry' && (
                <motion.div 
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 50, opacity: 0 }}
                  className="absolute bottom-12 left-1/2 -translate-x-1/2 flex bg-black/60 backdrop-blur-xl border border-white/10 rounded-full p-1.5 z-50 gap-1 shadow-2xl"
                >
                  <Button 
                    variant={transformMode === 'translate' ? 'secondary' : 'ghost'} 
                    size="sm" 
                    onClick={() => setTransformMode('translate')}
                    className="rounded-full h-8 px-4 text-[10px] font-mono"
                  >
                    TRANSLATE
                  </Button>
                  <Button 
                    variant={transformMode === 'rotate' ? 'secondary' : 'ghost'} 
                    size="sm" 
                    onClick={() => setTransformMode('rotate')}
                    className="rounded-full h-8 px-4 text-[10px] font-mono"
                  >
                    ROTATE
                  </Button>
                  <Button 
                    variant={transformMode === 'scale' ? 'secondary' : 'ghost'} 
                    size="sm" 
                    onClick={() => setTransformMode('scale')}
                    className="rounded-full h-8 px-4 text-[10px] font-mono"
                  >
                    SCALE
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Properties Panel */}
          <AnimatePresence>
            {selectedNode && (
              <motion.aside
                initial={{ x: 300 }}
                animate={{ x: 0 }}
                exit={{ x: 300 }}
                className="w-80 border-l border-white/10 bg-black/60 backdrop-blur-2xl z-40 flex flex-col"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xs font-mono opacity-50 uppercase tracking-widest">Properties</h2>
                    <Button variant="ghost" size="icon" onClick={() => setSelectedNodeId(null)} className="h-6 w-6">
                      <Plus className="rotate-45" size={14} />
                    </Button>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono opacity-40 uppercase">Name</label>
                      <input 
                        value={selectedNode.name}
                        onChange={(e) => {
                          setNodes(nodes.map(n => n.id === selectedNode.id ? { ...n, name: e.target.value } : n));
                        }}
                        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-white/30"
                      />
                    </div>

                    {selectedNode.type === 'data' && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-mono opacity-40 uppercase">Value</label>
                          <textarea 
                            value={JSON.stringify(selectedNode.data?.value, null, 2)}
                            onChange={(e) => {
                              try {
                                const val = JSON.parse(e.target.value);
                                setNodes(nodes.map(n => n.id === selectedNode.id ? { ...n, data: { ...n.data!, value: val } } : n));
                              } catch (err) {}
                            }}
                            className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs font-mono h-32 focus:outline-none focus:border-white/30"
                          />
                        </div>
                      </div>
                    )}

                    {selectedNode.type === 'geometry' && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-mono opacity-40 uppercase">Geometry Type</label>
                          <select 
                            value={selectedNode.geometry?.type}
                            onChange={(e) => {
                              setNodes(nodes.map(n => n.id === selectedNode.id ? { 
                                ...n, 
                                geometry: { ...n.geometry!, type: e.target.value as GeometryType } 
                              } : n));
                            }}
                            className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-white/30"
                          >
                            <option value="point">Point</option>
                            <option value="line">Line</option>
                            <option value="polyline">Polyline</option>
                            <option value="triangle">Triangle</option>
                            <option value="quad">Quad</option>
                            <option value="face">Face</option>
                            <option value="solid">Solid</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <label className="text-[10px] font-mono opacity-40 uppercase">Points</label>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-5 w-5 opacity-50 hover:opacity-100"
                              onClick={() => {
                                const newPoints = [...(selectedNode.geometry?.points || []), [0, 0, 0] as [number, number, number]];
                                setNodes(nodes.map(n => n.id === selectedNode.id ? { 
                                  ...n, 
                                  geometry: { ...n.geometry!, points: newPoints } 
                                } : n));
                              }}
                            >
                              <Plus size={12} />
                            </Button>
                          </div>
                          <div className="space-y-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                            {(selectedNode.geometry?.points || []).map((point, pIdx) => (
                              <div key={pIdx} className="flex items-center gap-2 bg-white/5 p-2 rounded border border-white/5">
                                <div className="grid grid-cols-3 gap-1 flex-1">
                                  {['x', 'y', 'z'].map((axis, aIdx) => (
                                    <input 
                                      key={axis}
                                      type="number"
                                      step="0.1"
                                      value={point[aIdx]}
                                      onChange={(e) => {
                                        const val = parseFloat(e.target.value) || 0;
                                        const newPoints = [...selectedNode.geometry!.points];
                                        newPoints[pIdx] = [...newPoints[pIdx]] as [number, number, number];
                                        newPoints[pIdx][aIdx] = val;
                                        setNodes(nodes.map(n => n.id === selectedNode.id ? { 
                                          ...n, 
                                          geometry: { ...n.geometry!, points: newPoints } 
                                        } : n));
                                      }}
                                      className="w-full bg-transparent border-none text-[10px] font-mono focus:outline-none"
                                      placeholder={axis.toUpperCase()}
                                    />
                                  ))}
                                </div>
                                <button 
                                  onClick={() => {
                                    const newPoints = selectedNode.geometry!.points.filter((_, i) => i !== pIdx);
                                    setNodes(nodes.map(n => n.id === selectedNode.id ? { 
                                      ...n, 
                                      geometry: { ...n.geometry!, points: newPoints } 
                                    } : n));
                                  }}
                                  className="text-white/20 hover:text-red-400 transition-colors"
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            ))}
                            {(selectedNode.geometry?.points || []).length === 0 && (
                              <div className="text-[10px] opacity-30 italic text-center py-2">No points defined</div>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-mono opacity-40 uppercase">Material Type</label>
                          <select 
                            value={selectedNode.geometry?.material.type}
                            onChange={(e) => {
                              const newType = e.target.value as any;
                              let newValue = selectedNode.geometry!.material.value;
                              
                              // Default values for new types
                              if (newType === 'color' && !newValue.startsWith('#')) newValue = '#22d3ee';
                              if ((newType === 'image' || newType === 'video') && newValue.startsWith('#')) newValue = '';
                              
                              setNodes(nodes.map(n => n.id === selectedNode.id ? { 
                                ...n, 
                                geometry: { 
                                  ...n.geometry!, 
                                  material: { type: newType, value: newValue } 
                                } 
                              } : n));
                            }}
                            className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-white/30"
                          >
                            <option value="color">Standard Color</option>
                            <option value="image">Image Texture</option>
                            <option value="video">Video Texture</option>
                            <option value="voxel">Voxel Grid</option>
                            <option value="animated-voxel">Animated Voxel</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-mono opacity-40 uppercase">
                            {selectedNode.geometry?.material.type === 'color' ? 'Material Color' : 
                             selectedNode.geometry?.material.type === 'image' ? 'Image URL' :
                             selectedNode.geometry?.material.type === 'video' ? 'Video URL' : 'Voxel Color'}
                          </label>
                          
                          {selectedNode.geometry?.material.type === 'color' || selectedNode.geometry?.material.type?.includes('voxel') ? (
                            <div className="flex gap-2">
                              <input 
                                type="color"
                                value={selectedNode.geometry?.material.value.startsWith('#') ? selectedNode.geometry?.material.value : '#22d3ee'}
                                onChange={(e) => {
                                  setNodes(nodes.map(n => n.id === selectedNode.id ? { 
                                    ...n, 
                                    geometry: { 
                                      ...n.geometry!, 
                                      material: { ...n.geometry!.material, value: e.target.value } 
                                    } 
                                  } : n));
                                }}
                                className="w-10 h-10 bg-transparent border-none cursor-pointer"
                              />
                              <input 
                                value={selectedNode.geometry?.material.value}
                                onChange={(e) => {
                                  setNodes(nodes.map(n => n.id === selectedNode.id ? { 
                                    ...n, 
                                    geometry: { 
                                      ...n.geometry!, 
                                      material: { ...n.geometry!.material, value: e.target.value } 
                                    } 
                                  } : n));
                                }}
                                className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-sm font-mono"
                              />
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <input 
                                value={selectedNode.geometry?.material.value}
                                placeholder="https://..."
                                onChange={(e) => {
                                  setNodes(nodes.map(n => n.id === selectedNode.id ? { 
                                    ...n, 
                                    geometry: { 
                                      ...n.geometry!, 
                                      material: { ...n.geometry!.material, value: e.target.value } 
                                    } 
                                  } : n));
                                }}
                                className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm font-mono focus:outline-none focus:border-white/30"
                              />
                              <p className="text-[9px] opacity-40 italic">
                                {selectedNode.geometry?.material.type === 'image' 
                                  ? "Use Unsplash or direct image links." 
                                  : "Use direct .mp4 links or sample video URLs."}
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-[10px] font-mono opacity-40 uppercase">Position</label>
                            <div className="grid grid-cols-3 gap-2">
                              {['X', 'Y', 'Z'].map((axis, i) => (
                                <div key={axis} className="space-y-1">
                                  <span className="text-[8px] opacity-30">{axis}</span>
                                  <input 
                                    type="number"
                                    step="0.1"
                                    value={selectedNode.geometry?.transform.translation[i] ?? 0}
                                    onChange={(e) => {
                                      const val = parseFloat(e.target.value);
                                      const newTrans = [...selectedNode.geometry!.transform.translation] as [number, number, number];
                                      newTrans[i] = isNaN(val) ? 0 : val;
                                      setNodes(nodes.map(n => n.id === selectedNode.id ? { 
                                        ...n, 
                                        geometry: { 
                                          ...n.geometry!, 
                                          transform: { ...n.geometry!.transform, translation: newTrans } 
                                        } 
                                      } : n));
                                    }}
                                    className="w-full bg-white/5 border border-white/10 rounded px-1 py-1 text-[10px] font-mono"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] font-mono opacity-40 uppercase">Rotation</label>
                            <div className="grid grid-cols-3 gap-2">
                              {['X', 'Y', 'Z'].map((axis, i) => (
                                <div key={axis} className="space-y-1">
                                  <span className="text-[8px] opacity-30">{axis}</span>
                                  <input 
                                    type="number"
                                    step="0.1"
                                    value={selectedNode.geometry?.transform.rotation[i] ?? 0}
                                    onChange={(e) => {
                                      const val = parseFloat(e.target.value);
                                      const newRot = [...selectedNode.geometry!.transform.rotation] as [number, number, number];
                                      newRot[i] = isNaN(val) ? 0 : val;
                                      setNodes(nodes.map(n => n.id === selectedNode.id ? { 
                                        ...n, 
                                        geometry: { 
                                          ...n.geometry!, 
                                          transform: { ...n.geometry!.transform, rotation: newRot } 
                                        } 
                                      } : n));
                                    }}
                                    className="w-full bg-white/5 border border-white/10 rounded px-1 py-1 text-[10px] font-mono"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] font-mono opacity-40 uppercase">Scale</label>
                            <div className="grid grid-cols-3 gap-2">
                              {['X', 'Y', 'Z'].map((axis, i) => (
                                <div key={axis} className="space-y-1">
                                  <span className="text-[8px] opacity-30">{axis}</span>
                                  <input 
                                    type="number"
                                    step="0.1"
                                    value={selectedNode.geometry?.transform.scale[i] ?? 1}
                                    onChange={(e) => {
                                      const val = parseFloat(e.target.value);
                                      const newScale = [...selectedNode.geometry!.transform.scale] as [number, number, number];
                                      newScale[i] = isNaN(val) ? 1 : val;
                                      setNodes(nodes.map(n => n.id === selectedNode.id ? { 
                                        ...n, 
                                        geometry: { 
                                          ...n.geometry!, 
                                          transform: { ...n.geometry!.transform, scale: newScale } 
                                        } 
                                      } : n));
                                    }}
                                    className="w-full bg-white/5 border border-white/10 rounded px-1 py-1 text-[10px] font-mono"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] font-mono opacity-40 uppercase">Skew</label>
                            <div className="grid grid-cols-3 gap-2">
                              {['X', 'Y', 'Z'].map((axis, i) => (
                                <div key={axis} className="space-y-1">
                                  <span className="text-[8px] opacity-30">{axis}</span>
                                  <input 
                                    type="number"
                                    step="0.1"
                                    value={selectedNode.geometry?.transform.skew?.[i] ?? 0}
                                    onChange={(e) => {
                                      const val = parseFloat(e.target.value);
                                      const newSkew = [...(selectedNode.geometry!.transform.skew || [0, 0, 0])] as [number, number, number];
                                      newSkew[i] = isNaN(val) ? 0 : val;
                                      setNodes(nodes.map(n => n.id === selectedNode.id ? { 
                                        ...n, 
                                        geometry: { 
                                          ...n.geometry!, 
                                          transform: { ...n.geometry!.transform, skew: newSkew } 
                                        } 
                                      } : n));
                                    }}
                                    className="w-full bg-white/5 border border-white/10 rounded px-1 py-1 text-[10px] font-mono"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="absolute bottom-0 left-0 right-0 h-8 bg-black/40 backdrop-blur-md border-t border-white/5 flex items-center justify-between px-4 z-50">
          <div className="flex items-center gap-4 text-[10px] font-mono opacity-40">
            <span>NODES: {nodes.length}</span>
            <span>CONNECTIONS: 0</span>
            <span>FPS: 60</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-mono opacity-40">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span>SYSTEM READY</span>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}

