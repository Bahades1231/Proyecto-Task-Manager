export interface Task {
    id: number;
    title: string;
    completed: boolean;
    createdAt: Date;
}

export type TaskFilter = 'all' | 'active' | 'completed' | 'pending';