import { useQuery } from "@tanstack/react-query";
import type { Attendance } from "@/types";
import { apiUrl } from "@/lib/api";

async function fetchAttendance(): Promise<Attendance[]> {
  const response = await fetch(apiUrl("/api/attendance"));
  if (!response.ok) {
    throw new Error(`Failed to load attendance (status ${response.status}).`);
  }
  return response.json();
}

export function useAttendance() {
  const query = useQuery({
    queryKey: ["attendance"],
    queryFn: fetchAttendance,
  });

  return {
    attendance: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
