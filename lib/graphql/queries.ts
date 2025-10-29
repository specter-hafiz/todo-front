/**
 * GraphQL Queries
 */

import { gql } from "@apollo/client";

export const GET_TODOS = gql`
  query GetTodos($filters: TodoFilters, $pagination: PaginationInput) {
    todos(filters: $filters, pagination: $pagination) {
      todos {
        id
        title
        description
        status
        priority
        dueDate
        tags
        completed
        isOverdue
        createdAt
        updatedAt
      }
      total
      page
      limit
      totalPages
    }
  }
`;

export const GET_TODO = gql`
  query GetTodo($id: ID!) {
    todo(id: $id) {
      id
      title
      description
      status
      priority
      dueDate
      tags
      completed
      isOverdue
      createdAt
      updatedAt
    }
  }
`;

export const GET_TODO_STATS = gql`
  query GetTodoStats {
    todoStats {
      total
      completed
      pending
      byPriority {
        LOW
        MEDIUM
        HIGH
        URGENT
      }
      byStatus {
        TODO
        IN_PROGRESS
        COMPLETED
      }
    }
  }
`;
