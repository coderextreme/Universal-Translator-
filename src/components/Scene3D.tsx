
import React, { useRef, useEffect, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  PerspectiveCamera, 
  Stars, 
  Float, 
  MeshDistortMaterial, 
  TransformControls,
  useTexture
} from '@react-three/drei';
import * as THREE from 'three';
import { VisualClass } from '../types';

interface GeometryRendererProps {
  nodes: VisualClass[];
  selectedNodeId: string | null;
  transformMode: 'translate' | 'rotate' | 'scale';
  onUpdateNode: (id: string, updates: Partial<VisualClass>) => void;
}

const NodeGeometry: React.FC<{ 
  node: VisualClass; 
  isSelected: boolean;
  transformMode: 'translate' | 'rotate' | 'scale';
  onUpdate: (updates: Partial<VisualClass>) => void;
}> = ({ node, isSelected, transformMode, onUpdate }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const [video] = useState(() => {
    if (node.geometry?.material.type === 'video' && node.geometry.material.value) {
      const vid = document.createElement('video');
      vid.src = node.geometry.material.value;
      vid.crossOrigin = 'Anonymous';
      vid.loop = true;
      vid.muted = true;
      vid.play().catch(() => {});
      return vid;
    }
    return null;
  });

  useEffect(() => {
    if (video && node.geometry?.material.type === 'video') {
      video.src = node.geometry.material.value;
      video.play().catch(() => {});
    }
  }, [video, node.geometry?.material.value]);

  useFrame((state) => {
    if (meshRef.current && !isSelected) {
      if (node.geometry?.type === 'solid') {
        meshRef.current.rotation.y += 0.01;
      }
    }
  });

  if (node.type !== 'geometry' || !node.geometry) return null;

  const { type, material, transform, points } = node.geometry;

  const customGeometry = useMemo(() => {
    if (!points || points.length < 2) return null;
    const vPoints = points.map(p => new THREE.Vector3(...p));
    
    if (type === 'polyline') {
      return new THREE.BufferGeometry().setFromPoints(vPoints);
    }
    
    if (type === 'face' && points.length >= 3) {
      const shape = new THREE.Shape();
      shape.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) {
        shape.lineTo(points[i][0], points[i][1]);
      }
      shape.closePath();
      return new THREE.ShapeGeometry(shape);
    }
    
    return null;
  }, [points, type]);

  const getGeometry = () => {
    if (customGeometry) return <primitive object={customGeometry} />;
    
    switch (type) {
      case 'point': return <sphereGeometry args={[0.1, 16, 16]} />;
      case 'line': return <boxGeometry args={[1, 0.05, 0.05]} />;
      case 'triangle': return <coneGeometry args={[0.5, 1, 3]} />;
      case 'quad': return <boxGeometry args={[1, 1, 0.1]} />;
      case 'solid': return <boxGeometry args={[1, 1, 1]} />;
      default: return <sphereGeometry args={[0.5, 32, 32]} />;
    }
  };

  const handleTransform = () => {
    if (!meshRef.current && !groupRef.current) return;
    const target = (material.type.includes('voxel') ? groupRef.current : meshRef.current);
    if (!target) return;

    onUpdate({
      geometry: {
        ...node.geometry!,
        transform: {
          ...node.geometry!.transform,
          translation: [target.position.x, target.position.y, target.position.z],
          rotation: [target.rotation.x, target.rotation.y, target.rotation.z],
          scale: [target.scale.x, target.scale.y, target.scale.z],
        }
      }
    });
  };

  const shearMatrix = useMemo(() => {
    const [sx, sy, sz] = transform.skew || [0, 0, 0];
    return new THREE.Matrix4().set(
      1, sx, sy, 0,
      0, 1, sz, 0,
      0, 0, 1, 0,
      0, 0, 0, 1
    );
  }, [transform.skew]);

  const renderMaterial = () => {
    if (material.type === 'image' && material.value) {
      return <ImageMaterial url={material.value} />;
    }
    if (material.type === 'video' && video) {
      return <meshStandardMaterial>
        <videoTexture attach="map" args={[video]} />
      </meshStandardMaterial>;
    }
    return <MeshDistortMaterial color={material.value} speed={2} distort={0.3} radius={1} />;
  };

  const content = material.type.includes('voxel') ? (
    <group 
      ref={groupRef} 
      position={transform.translation} 
      rotation={transform.rotation} 
      scale={transform.scale}
    >
      <group matrix={shearMatrix} matrixAutoUpdate={false}>
        {Array.from({ length: 27 }).map((_, i) => {
          const x = (i % 3) - 1;
          const y = Math.floor((i / 3) % 3) - 1;
          const z = Math.floor(i / 9) - 1;
          return (
            <mesh key={i} position={[x * 0.35, y * 0.35, z * 0.35]}>
              <boxGeometry args={[0.3, 0.3, 0.3]} />
              <meshStandardMaterial color={material.value} />
            </mesh>
          );
        })}
      </group>
    </group>
  ) : (
    <Float speed={isSelected ? 0 : 2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group
        position={transform.translation}
        rotation={transform.rotation}
        scale={transform.scale}
      >
        <mesh
          ref={meshRef}
          matrix={shearMatrix}
          matrixAutoUpdate={false}
        >
          {getGeometry()}
          {renderMaterial()}
        </mesh>
      </group>
    </Float>
  );

  if (isSelected) {
    return (
      <TransformControls 
        mode={transformMode} 
        onMouseUp={handleTransform}
      >
        {content}
      </TransformControls>
    );
  }

  return content;
};

const ImageMaterial: React.FC<{ url: string }> = ({ url }) => {
  try {
    const texture = useTexture(url);
    return <meshStandardMaterial map={texture} />;
  } catch (e) {
    return <meshStandardMaterial color="#ff00ff" wireframe />;
  }
};

export const Scene3D: React.FC<GeometryRendererProps> = ({ nodes, selectedNodeId, transformMode, onUpdateNode }) => {
  return (
    <div className="w-full h-full absolute inset-0 -z-10 bg-black">
      <Canvas>
        <PerspectiveCamera makeDefault position={[5, 5, 5]} />
        <OrbitControls makeDefault enablePan={!selectedNodeId} enableZoom={true} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />

        {nodes.filter(n => n.type === 'geometry').map(node => (
          <NodeGeometry 
            key={node.id} 
            node={node} 
            isSelected={selectedNodeId === node.id}
            transformMode={transformMode}
            onUpdate={(updates) => onUpdateNode(node.id, updates)}
          />
        ))}
      </Canvas>
    </div>
  );
};
