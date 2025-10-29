/**
 * Todo Type Definitions
 */

export enum TodoPriority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  URGENT = "URGENT",
}

export enum TodoStatus {
  TODO = "TODO",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
}

export interface Todo {
  id: string;
  title: string;
  description?: string;
  status: TodoStatus;
  priority: TodoPriority;
  dueDate?: string;
  tags: string[];
  completed: boolean;
  isOverdue: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TodoInput {
  title: string;
  description?: string;
  priority?: TodoPriority;
  dueDate?: string;
  tags?: string[];
}

export interface TodoUpdateInput {
  title?: string;
  description?: string;
  status?: TodoStatus;
  priority?: TodoPriority;
  dueDate?: string;
  tags?: string[];
  completed?: boolean;
}

export interface TodoFilters {
  status?: TodoStatus;
  completed?: boolean;
  priority?: TodoPriority;
  tags?: string[];
  search?: string;
}

export interface PaginationInput {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface TodoList {
  todos: Todo[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface TodoStats {
  total: number;
  completed: number;
  pending: number;
  byPriority: {
    LOW?: number;
    MEDIUM?: number;
    HIGH?: number;
    URGENT?: number;
  };
  byStatus: {
    TODO?: number;
    IN_PROGRESS?: number;
    COMPLETED?: number;
  };
}
