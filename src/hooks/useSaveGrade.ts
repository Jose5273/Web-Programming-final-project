import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Grade } from "@/types";
import { apiUrl } from "@/lib/api";

export type SaveGradeInput = Omit<Grade, "id">;

async function saveGrade(input: SaveGradeInput): Promise<Grade> {
  const response = await fetch(apiUrl("/api/grades"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    const data: { error?: string } = await response.json().catch(() => ({}));
    throw new Error(data.error ?? `Failed to save grade (status ${response.status}).`);
  }
  return response.json();
}

export function useSaveGrade() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveGrade,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["grades"] });
    },
  });
}
