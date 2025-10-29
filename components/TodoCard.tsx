/**
 * TodoCard Component
 * Displays a single todo item with safe date handling
 */

"use client";

import React, { useState } from "react";
import { Todo, TodoPriority, TodoStatus } from "@/types/todo";
import { Trash2, Edit, Check, Clock, Calendar, Tag } from "lucide-react";
import { format, isValid, parseISO } from "date-fns";
import clsx from "clsx";

interface TodoCardProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

const priorityColors = {
  [TodoPriority.LOW]: "border-l-green-500 bg-green-50",
  [TodoPriority.MEDIUM]: "border-l-blue-500 bg-blue-50",
  [TodoPriority.HIGH]: "border-l-orange-500 bg-orange-50",
  [TodoPriority.URGENT]: "border-l-red-500 bg-red-50",
};

const statusColors = {
  [TodoStatus.TODO]: "bg-gray-100 text-gray-800",
  [TodoStatus.IN_PROGRESS]: "bg-yellow-100 text-yellow-800",
  [TodoStatus.COMPLETED]: "bg-green-100 text-green-800",
};

const priorityBadgeColors = {
  [TodoPriority.LOW]: "bg-green-100 text-green-800",
  [TodoPriority.MEDIUM]: "bg-blue-100 text-blue-800",
  [TodoPriority.HIGH]: "bg-orange-100 text-orange-800",
  [TodoPriority.URGENT]: "bg-red-100 text-red-800",
};

// Helper function to safely format dates
// Helper function to safely format dates (handles both strings and timestamps)
const formatDate = (
  dateString: string | number | undefined,
  formatStr: string
): string => {
  if (!dateString) return "N/A";

  try {
    let date: Date;

    // Check if it's a timestamp (number)
    if (typeof dateString === "number") {
      date = new Date(dateString);
    }
    // Check if it's an ISO string
    else if (typeof dateString === "string") {
      date = parseISO(dateString);
    } else {
      return "Invalid date";
    }

    if (!isValid(date)) return "Invalid date";
    return format(date, formatStr);
  } catch (error) {
    console.error("Date formatting error:", error);
    return "Invalid date";
  }
};

export const TodoCard: React.FC<TodoCardProps> = ({
  todo,
  onToggle,
  onEdit,
  onDelete,
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this todo?")) {
      setIsDeleting(true);
      await onDelete(todo.id);
      setIsDeleting(false);
    }
  };

  return (
    <div
      className={clsx(
        "bg-white rounded-lg shadow-md p-5 border-l-4 transition-all hover:shadow-lg",
        priorityColors[todo.priority],
        todo.completed && "opacity-60"
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1">
          <button
            onClick={() => onToggle(todo.id)}
            className={clsx(
              "mt-1 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0",
              todo.completed
                ? "bg-green-500 border-green-500"
                : "border-gray-300 hover:border-green-500 hover:bg-green-50"
            )}
            title={todo.completed ? "Mark as incomplete" : "Mark as complete"}
          >
            {todo.completed && <Check className="w-4 h-4 text-white" />}
          </button>

          <div className="flex-1 min-w-0">
            <h3
              className={clsx(
                "text-lg font-semibold break-words",
                todo.completed && "line-through text-gray-500"
              )}
            >
              {todo.title}
            </h3>
            {todo.description && (
              <p className="text-gray-600 text-sm mt-1 break-words">
                {todo.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-2 ml-3 flex-shrink-0">
          <button
            onClick={() => onEdit(todo)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit todo"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
            title="Delete todo"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <span
          className={clsx(
            "px-2 py-1 rounded-full text-xs font-medium",
            statusColors[todo.status]
          )}
        >
          {todo.status.replace("_", " ")}
        </span>
        <span
          className={clsx(
            "px-2 py-1 rounded-full text-xs font-medium",
            priorityBadgeColors[todo.priority]
          )}
        >
          {todo.priority}
        </span>
      </div>

      {todo.tags && todo.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {todo.tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-gray-500">
        {todo.dueDate && (
          <div
            className={clsx(
              "flex items-center gap-1",
              todo.isOverdue && !todo.completed && "text-red-600 font-semibold"
            )}
          >
            <Calendar className="w-3 h-3" />
            <span>
              Due: {formatDate(todo.dueDate, "MMM dd, yyyy")}
              {todo.isOverdue && !todo.completed && " (Overdue!)"}
            </span>
          </div>
        )}
        {todo.createdAt && (
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>Created {formatDate(todo.createdAt, "MMM dd")}</span>
          </div>
        )}
      </div>
    </div>
  );
};
