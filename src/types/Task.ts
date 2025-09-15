export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  endDate?: Date;
  completed: boolean;
  createdAt: Date;
}

export type Priority = 'low' | 'medium' | 'high';