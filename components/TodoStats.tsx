/**
 * TodoStats Component
 * Displays statistics dashboard
 */

"use client";

import React from "react";
import { useTodoStats } from "@/hooks/useTodoStats";
import { CheckCircle, Circle, AlertCircle, TrendingUp } from "lucide-react";

export const TodoStats: React.FC = () => {
  const { stats, loading } = useTodoStats();

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-md p-6 animate-pulse"
          >
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const completionRate =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Total Todos */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold opacity-90">Total Todos</h3>
          <TrendingUp className="w-5 h-5 opacity-75" />
        </div>
        <p className="text-4xl font-bold">{stats.total}</p>
      </div>

      {/* Completed */}
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold opacity-90">Completed</h3>
          <CheckCircle className="w-5 h-5 opacity-75" />
        </div>
        <p className="text-4xl font-bold">{stats.completed}</p>
        <p className="text-sm opacity-75 mt-1">{completionRate}% complete</p>
      </div>

      {/* Pending */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold opacity-90">Pending</h3>
          <Circle className="w-5 h-5 opacity-75" />
        </div>
        <p className="text-4xl font-bold">{stats.pending}</p>
      </div>

      {/* High Priority */}
      <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold opacity-90">High Priority</h3>
          <AlertCircle className="w-5 h-5 opacity-75" />
        </div>
        <p className="text-4xl font-bold">
          {(stats.byPriority.HIGH || 0) + (stats.byPriority.URGENT || 0)}
        </p>
      </div>
    </div>
  );
};
