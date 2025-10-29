/**
 * useTodos Hook
 */

import { useQuery, useMutation } from "@apollo/client/react";
import { GET_TODOS, GET_TODO_STATS } from "@/lib/graphql/queries";
import {
  CREATE_TODO,
  UPDATE_TODO,
  DELETE_TODO,
  TOGGLE_TODO_STATUS,
  DELETE_COMPLETED_TODOS,
} from "@/lib/graphql/mutations";
import {
  TodoInput,
  TodoUpdateInput,
  TodoFilters,
  PaginationInput,
} from "@/types/todo";
import toast from "react-hot-toast";

export const useTodos = (
  filters?: TodoFilters,
  pagination?: PaginationInput
) => {
  const { data, loading, error, refetch } = useQuery(GET_TODOS, {
    variables: { filters, pagination },
  });

  const [createTodoMutation, { loading: creating }] = useMutation(CREATE_TODO, {
    refetchQueries: [
      { query: GET_TODOS, variables: { filters, pagination } },
      GET_TODO_STATS,
    ],
    onCompleted: () => {
      toast.success("Todo created successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to create todo: ${error.message}`);
    },
  });

  const [updateTodoMutation, { loading: updating }] = useMutation(UPDATE_TODO, {
    refetchQueries: [
      { query: GET_TODOS, variables: { filters, pagination } },
      GET_TODO_STATS,
    ],
    onCompleted: () => {
      toast.success("Todo updated successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to update todo: ${error.message}`);
    },
  });

  const [deleteTodoMutation, { loading: deleting }] = useMutation(DELETE_TODO, {
    refetchQueries: [
      { query: GET_TODOS, variables: { filters, pagination } },
      GET_TODO_STATS,
    ],
    onCompleted: () => {
      toast.success("Todo deleted successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to delete todo: ${error.message}`);
    },
  });

  const [toggleTodoStatusMutation] = useMutation(TOGGLE_TODO_STATUS, {
    refetchQueries: [
      { query: GET_TODOS, variables: { filters, pagination } },
      GET_TODO_STATS,
    ],
    onError: (error) => {
      toast.error(`Failed to toggle status: ${error.message}`);
    },
  });

  const [deleteCompletedTodosMutation, { loading: deletingCompleted }] =
    useMutation(DELETE_COMPLETED_TODOS, {
      refetchQueries: [
        { query: GET_TODOS, variables: { filters, pagination } },
        GET_TODO_STATS,
      ],
      onCompleted: (data) => {
        toast.success(`Deleted ${data.deleteCompletedTodos} completed todos!`);
      },
      onError: (error) => {
        toast.error(`Failed to delete completed todos: ${error.message}`);
      },
    });

  const createTodo = async (input: TodoInput) => {
    await createTodoMutation({ variables: { input } });
  };

  const updateTodo = async (id: string, input: TodoUpdateInput) => {
    await updateTodoMutation({ variables: { id, input } });
  };

  const deleteTodo = async (id: string) => {
    await deleteTodoMutation({ variables: { id } });
  };

  const toggleTodoStatus = async (id: string) => {
    await toggleTodoStatusMutation({ variables: { id } });
  };

  const deleteCompletedTodos = async () => {
    await deleteCompletedTodosMutation();
  };

  return {
    todos: data?.todos?.todos || [],
    total: data?.todos?.total || 0,
    page: data?.todos?.page || 1,
    limit: data?.todos?.limit || 10,
    totalPages: data?.todos?.totalPages || 0,
    loading,
    error,
    creating,
    updating,
    deleting,
    deletingCompleted,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodoStatus,
    deleteCompletedTodos,
    refetch,
  };
};
