// Keep in sync with src/types/index.ts in the frontend.
export interface Grade {
  id: string;
  studentId: string;
  courseId: string;
  value: number;
}

export interface Attendance {
  id: string;
  studentId: string;
  courseId: string;
  date: string;
  status: "present" | "absent";
}
