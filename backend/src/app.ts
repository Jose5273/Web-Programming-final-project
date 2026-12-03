import { randomUUID } from "node:crypto";
import cors from "cors";
import express, {
  type ErrorRequestHandler,
  type Express,
} from "express";
import type { Attendance, Grade } from "./types";

// MOCK DATA — replace with database access.
const attendance: Attendance[] = [
  { id: "a1", studentId: "s1", courseId: "c1", date: "2026-11-30", status: "present" },
  { id: "a2", studentId: "s1", courseId: "c2", date: "2026-11-30", status: "absent" },
  { id: "a3", studentId: "s2", courseId: "c1", date: "2026-12-01", status: "present" },
  { id: "a4", studentId: "s2", courseId: "c2", date: "2026-12-01", status: "present" },
];

// MOCK DATA — replace with database access.
const grades: Grade[] = [
  { id: "g1", studentId: "s1", courseId: "c1", value: 8.5 },
  { id: "g2", studentId: "s1", courseId: "c2", value: 9 },
  { id: "g3", studentId: "s2", courseId: "c1", value: 7.25 },
  { id: "g4", studentId: "s2", courseId: "c2", value: 6 },
];

function validateGradeInput(body: unknown): string | null {
  if (typeof body !== "object" || body === null) {
    return "Request body must be a JSON object.";
  }
  const { studentId, courseId, value } = body as Record<string, unknown>;
  if (typeof studentId !== "string" || studentId.trim() === "") {
    return "studentId must be a non-empty string.";
  }
  if (typeof courseId !== "string" || courseId.trim() === "") {
    return "courseId must be a non-empty string.";
  }
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return "value must be a number.";
  }
  if (value < 0 || value > 10) {
    return "value must be between 0 and 10.";
  }
  return null;
}

export function createApp(allowedOrigins: string[]): Express {
  const app = express();

  app.use(cors({ origin: allowedOrigins, methods: ["GET", "POST", "OPTIONS"] }));
  app.use(express.json());

  // Used by Render's health check and by uptime monitors.
  app.get("/health", (_req, res) => {
    res.json({ status: "UP" });
  });

  app.get("/api/attendance", (_req, res) => {
    res.json(attendance);
  });

  app.get("/api/grades", (_req, res) => {
    res.json(grades);
  });

  app.post("/api/grades", (req, res) => {
    const error = validateGradeInput(req.body);
    if (error) {
      res.status(400).json({ error });
      return;
    }

    const { studentId, courseId, value } = req.body as Omit<Grade, "id">;
    const created: Grade = { id: randomUUID(), studentId, courseId, value };
    // MOCK DATA — replace with database access.
    grades.push(created);

    res.status(201).json(created);
  });

  // Malformed JSON bodies reach this handler and keep the original 400 contract.
  const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof SyntaxError) {
      res.status(400).json({ error: "Invalid JSON body." });
      return;
    }
    console.error(err);
    res.status(500).json({ error: "Internal server error." });
  };
  app.use(errorHandler);

  return app;
}
