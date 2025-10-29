/**
 * useTodoStats Hook
 */

import { useQuery } from "@apollo/client/react";
import { GET_TODO_STATS } from "@/lib/graphql/queries";

export const useTodoStats = () => {
  const { data, loading, error, refetch } = useQuery(GET_TODO_STATS);

  return {
    stats: data?.todoStats,
    loading,
    error,
    refetch,
  };
};
