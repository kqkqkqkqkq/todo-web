export interface Subtitle {
  id: number;
  title: string;
  isCompleted: boolean;
}

export interface Todo {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt?: string; // ISO (e.g. 2025-09-05T18:00:00Z)
  completeTo?: string;
  isFavourite?: boolean;
  isTrashed?: boolean;
  subtitles?: Subtitle[];
}
