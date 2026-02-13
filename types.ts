
export interface GenerationSettings {
  task: string;
  style: 'cinematic' | 'documentary' | 'cyberpunk' | 'minimalist';
  lighting: 'natural' | 'neon' | 'warm' | 'studio';
  resolution: '720p' | '1080p';
  aspectRatio: '16:9' | '9:16';
}

export interface VideoState {
  status: 'idle' | 'prompting' | 'generating' | 'completed' | 'error';
  videoUrl?: string;
  operationId?: string;
  progress?: number;
  error?: string;
  detailedPrompt?: string;
}

export enum GenerationModel {
  VEO_FAST = 'veo-3.1-fast-generate-preview',
  VEO_PRO = 'veo-3.1-generate-preview',
  GEMINI_PRO = 'gemini-3-pro-preview'
}
