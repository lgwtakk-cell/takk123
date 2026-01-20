
export interface MusicAnalysis {
  composer?: string;
  era?: string;
  genre?: string;
  tempo?: string;
  instrumentation?: string[];
  keyElements?: string[];
  appreciation: string;
  historicalContext?: string;
}

export enum AppState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}
