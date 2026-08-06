export interface Status {
  id: number;
  name: string;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: number;
  createdAt: string;
  updatedAt: string;
}

export type CreateTaskDto = Pick<Task, 'title' | 'status'> & Partial<Pick<Task, 'description'>>;

export type UpdateTaskDto = CreateTaskDto;

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
