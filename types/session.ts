export interface Session {
  id: string;
  userId: string;
  instrument: string;
  duration: number;
  notes: string;
  goal: string;
  date: string;
  sheetMusic?: string;
  sheetMusicType?: "image" | "text";
  sheetMusicName?: string;
  createdAt: string;
}

export interface CreateSessionInput {
  instrument: string;
  duration: number;
  notes: string;
  goal: string;
  date: string;
  sheetMusic?: string;
}

export interface UpdateSessionInput {
  instrument?: string;
  duration?: number;
  notes?: string;
  goal?: string;
  date?: string;
}