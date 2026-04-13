
export type DataType = 'string' | 'number' | 'boolean' | 'array' | 'object' | 'date' | 'null';

export type GeometryType = 'point' | 'line' | 'triangle' | 'quad' | 'polyline' | 'face' | 'solid';

export type MaterialType = 'color' | 'image' | 'video' | 'voxel' | 'animated-voxel';

export type TransformType = 'translation' | 'rotation' | 'scale' | 'skew';

export interface VisualClass {
  id: string;
  name: string;
  type: 'data' | 'function' | 'geometry';
  data?: {
    type: DataType;
    value: any;
  };
  function?: {
    name: string;
    inputs: string[];
    output: string;
    logic: string;
  };
  geometry?: {
    type: GeometryType;
    points: [number, number, number][];
    material: {
      type: MaterialType;
      value: string;
    };
    transform: {
      translation: [number, number, number];
      rotation: [number, number, number];
      scale: [number, number, number];
      skew: [number, number, number];
    };
  };
  position: { x: number; y: number };
}

export interface Connection {
  id: string;
  from: string;
  to: string;
}
