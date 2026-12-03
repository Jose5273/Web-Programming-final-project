export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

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

export interface Course {
  id: string;
  name: string;
}
