/**
 * Home Page - Main Todo App
 */

"use client";

import React, { useState } from "react";
import { useTodos } from "@/hooks/useTodo";
import { TodoCard } from "@/components/TodoCard";
import { TodoForm } from "@/components/TodoForm";
import { TodoStats } from "@/components/TodoStats";
import { TodoFilters } from "@/components/TodoFilters";
import {
  Todo,
  TodoInput,
  TodoPriority,
  TodoStatus,
  TodoUpdateInput,
} from "@/types/todo";
import { Plus, Loader2, Trash2 } from "lucide-react";

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | undefined>();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TodoStatus | undefined>();
  const [priorityFilter, setPriorityFilter] = useState<
    TodoPriority | undefined
  >();

  const {
    todos,
    loading,
    creating,
    updating,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodoStatus,
    deleteCompletedTodos,
    deletingCompleted,
  } = useTodos(
    {
      search: search || undefined,
      status: statusFilter,
      priority: priorityFilter,
    },
    { limit: 100 }
  );

  const handleCreateTodo = async (input: TodoInput) => {
    await createTodo(input);
    setShowForm(false);
  };

  const handleUpdateTodo = async (input: TodoInput) => {
    if (!editingTodo) return;
    await updateTodo(editingTodo.id, input as TodoUpdateInput);
    setEditingTodo(undefined);
  };

  const handleEditClick = (todo: Todo) => {
    setEditingTodo(todo);
  };

  const handleClearFilters = () => {
    setSearch("");
    setStatusFilter(undefined);
    setPriorityFilter(undefined);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            📝 My Todo App
          </h1>
          <p className="text-gray-600">
            Organize your tasks efficiently with a powerful todo manager
          </p>
        </div>

        {/* Statistics */}
        <TodoStats />

        {/* Action Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            New Todo
          </button>
          <button
            onClick={deleteCompletedTodos}
            disabled={deletingCompleted}
            className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 disabled:opacity-50"
          >
            <Trash2 className="w-5 h-5" />
            {deletingCompleted ? "Deleting..." : "Clear Completed"}
          </button>
        </div>

        {/* Filters */}
        <TodoFilters
          search={search}
          onSearchChange={setSearch}
          status={statusFilter}
          onStatusChange={setStatusFilter}
          priority={priorityFilter}
          onPriorityChange={setPriorityFilter}
          onClearFilters={handleClearFilters}
        />

        {/* Todo List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Your Todos ({todos.length})
          </h2>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              <span className="ml-3 text-gray-600">Loading todos...</span>
            </div>
          ) : todos.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg mb-4">
                {search || statusFilter || priorityFilter
                  ? "No todos found matching your filters"
                  : "No todos yet. Create your first todo!"}
              </p>
              {!search && !statusFilter && !priorityFilter && (
                <button
                  onClick={() => setShowForm(true)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all"
                >
                  Create Your First Todo
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {todos.map((todo: Todo) => (
                <TodoCard
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodoStatus}
                  onEdit={handleEditClick}
                  onDelete={deleteTodo}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Create/Edit Form Modal */}
      {(showForm || editingTodo) && (
        <TodoForm
          onSubmit={editingTodo ? handleUpdateTodo : handleCreateTodo}
          onClose={() => {
            setShowForm(false);
            setEditingTodo(undefined);
          }}
          initialData={editingTodo}
          isLoading={creating || updating}
        />
      )}
    </div>
  );
}
