"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// MOCK DATA — replace with API call.
const MOCK_COURSES = [
  { id: "web-programming", name: "Web Programming" },
  { id: "databases", name: "Databases" },
  { id: "software-engineering", name: "Software Engineering" },
  { id: "operating-systems", name: "Operating Systems" },
];

const gradeSchema = yup.object({
  studentId: yup
    .string()
    .trim()
    .required("Student ID is required.")
    .min(3, "Student ID must have at least 3 characters.")
    .matches(/^[A-Za-z0-9-]+$/, "Use only letters, numbers, or hyphens."),
  course: yup.string().required("Select a course."),
  gradeValue: yup
    .number()
    .transform((value, original) => (original === "" ? undefined : value))
    .typeError("Grade must be a number.")
    .required("Grade is required.")
    .min(0, "Grade cannot be lower than 0.")
    .max(10, "Grade cannot be higher than 10."),
});

type GradeFormValues = yup.InferType<typeof gradeSchema>;

type SubmitStatus = "idle" | "success" | "error";

export default function GradeEntryForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GradeFormValues>({
    resolver: yupResolver(gradeSchema),
    defaultValues: { studentId: "", course: "", gradeValue: undefined },
    mode: "onBlur",
  });

  const onSubmit = async (values: GradeFormValues) => {
    setStatus("idle");
    try {
      // MOCK DATA — replace with API call.
      await new Promise<void>((resolve) => setTimeout(resolve, 1200));
      if (process.env.NODE_ENV === "development") {
        console.log("GradeEntryForm submitted:", values);
      }
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const inputBase =
    "w-full rounded-lg border bg-white px-3 py-2 text-base text-gray-900 shadow-sm transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-gray-100";
  const okBorder = "border-gray-300 focus:border-indigo-500 focus:ring-indigo-200";
  const badBorder = "border-red-500 focus:border-red-500 focus:ring-red-200";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-busy={isSubmitting}
      className="mx-auto w-full max-w-md space-y-5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:max-w-lg md:p-6 lg:max-w-xl"
    >
      <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">
        Enter grade
      </h2>

      {status === "success" && (
        <p
          role="status"
          className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800"
        >
          Grade saved.
        </p>
      )}
      {status === "error" && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          The grade could not be saved. Try again.
        </p>
      )}

      <div>
        <label
          htmlFor="grade-student-id"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Student ID
        </label>
        <input
          id="grade-student-id"
          type="text"
          autoComplete="off"
          disabled={isSubmitting}
          aria-invalid={!!errors.studentId}
          aria-describedby={errors.studentId ? "grade-student-id-error" : undefined}
          className={`${inputBase} ${errors.studentId ? badBorder : okBorder}`}
          {...register("studentId")}
        />
        {errors.studentId && (
          <p id="grade-student-id-error" role="alert" className="mt-1 text-sm text-red-600">
            {errors.studentId.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="grade-course"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Course
        </label>
        <select
          id="grade-course"
          disabled={isSubmitting}
          aria-invalid={!!errors.course}
          aria-describedby={errors.course ? "grade-course-error" : undefined}
          className={`${inputBase} ${errors.course ? badBorder : okBorder}`}
          {...register("course")}
        >
          <option value="">Select a course</option>
          {MOCK_COURSES.map((course) => (
            <option key={course.id} value={course.id}>
              {course.name}
            </option>
          ))}
        </select>
        {errors.course && (
          <p id="grade-course-error" role="alert" className="mt-1 text-sm text-red-600">
            {errors.course.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="grade-value"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Grade (0–10)
        </label>
        <input
          id="grade-value"
          type="number"
          inputMode="decimal"
          step="0.01"
          disabled={isSubmitting}
          aria-invalid={!!errors.gradeValue}
          aria-describedby={errors.gradeValue ? "grade-value-error" : undefined}
          className={`${inputBase} ${errors.gradeValue ? badBorder : okBorder}`}
          {...register("gradeValue")}
        />
        {errors.gradeValue && (
          <p id="grade-value-error" role="alert" className="mt-1 text-sm text-red-600">
            {errors.gradeValue.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-base font-medium text-white transition hover:bg-indigo-700 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 disabled:cursor-not-allowed disabled:bg-indigo-400 md:w-auto md:px-6"
      >
        {isSubmitting && (
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
          />
        )}
        {isSubmitting ? "Saving…" : "Save grade"}
      </button>
    </form>
  );
}
