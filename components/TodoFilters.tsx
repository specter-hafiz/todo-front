/**
 * TodoFilters Component
 * Filter and search todos
 */

"use client";

import React from "react";
import { TodoPriority, TodoStatus } from "@/types/todo";
import { Search, Filter, X } from "lucide-react";

interface TodoFiltersProps {
  search: string;
  onSearchChange: (search: string) => void;
  status?: TodoStatus;
  onStatusChange: (status?: TodoStatus) => void;
  priority?: TodoPriority;
  onPriorityChange: (priority?: TodoPriority) => void;
  onClearFilters: () => void;
}

export const TodoFilters: React.FC<TodoFiltersProps> = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  onClearFilters,
}) => {
  const hasActiveFilters = search || status || priority;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="ml-auto text-sm text-red-600 hover:text-red-700 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search todos..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Status Filter */}
        <select
          value={status || ""}
          onChange={(e) =>
            onStatusChange((e.target.value as TodoStatus) || undefined)
          }
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">All Statuses</option>
          {Object.values(TodoStatus).map((s) => (
            <option key={s} value={s}>
              {s.replace("_", " ")}
            </option>
          ))}
        </select>

        {/* Priority Filter */}
        <select
          value={priority || ""}
          onChange={(e) =>
            onPriorityChange((e.target.value as TodoPriority) || undefined)
          }
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">All Priorities</option>
          {Object.values(TodoPriority).map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
