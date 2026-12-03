"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// MOCK DATA — replace with API call.
const MOCK_STUDENTS = [
  { id: "s-001", name: "Ana Torres" },
  { id: "s-002", name: "Luis Andrade" },
  { id: "s-003", name: "María Vera" },
  { id: "s-004", name: "Carlos Mena" },
];

const STATUS_OPTIONS = [
  { value: "present", label: "Present" },
  { value: "absent", label: "Absent" },
] as const;

const attendanceSchema = yup.object({
  student: yup.string().required("Select a student."),
  status: yup
    .string()
    .oneOf(["present", "absent"], "Choose present or absent.")
    .required("Choose present or absent."),
});

type AttendanceFormValues = yup.InferType<typeof attendanceSchema>;

type SubmitStatus = "idle" | "success" | "error";

export default function AttendanceForm() {
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AttendanceFormValues>({
    resolver: yupResolver(attendanceSchema),
    defaultValues: { student: "", status: "present" },
    mode: "onBlur",
  });

  const currentStatus = watch("status");

  const onSubmit = async (values: AttendanceFormValues) => {
    setSubmitStatus("idle");
    try {
      // MOCK DATA — replace with API call.
      await new Promise<void>((resolve) => setTimeout(resolve, 1200));
      if (process.env.NODE_ENV === "development") {
        console.log("AttendanceForm submitted:", values);
      }
      setSubmitStatus("success");
      reset();
    } catch {
      setSubmitStatus("error");
    }
  };

  const selectBase =
    "w-full rounded-lg border bg-white px-3 py-2 text-base text-gray-900 shadow-sm transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-gray-100";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-busy={isSubmitting}
      className="mx-auto w-full max-w-md space-y-5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:max-w-lg md:p-6 lg:max-w-xl"
    >
      <h2 className="text-xl font-semibold text-gray-900 md:text-2xl">
        Record attendance
      </h2>

      {submitStatus === "success" && (
        <p
          role="status"
          className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800"
        >
          Attendance saved.
        </p>
      )}
      {submitStatus === "error" && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          Attendance could not be saved. Try again.
        </p>
      )}

      <div>
        <label
          htmlFor="attendance-student"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Student
        </label>
        <select
          id="attendance-student"
          disabled={isSubmitting}
          aria-invalid={!!errors.student}
          aria-describedby={errors.student ? "attendance-student-error" : undefined}
          className={`${selectBase} ${
            errors.student
              ? "border-red-500 focus:border-red-500 focus:ring-red-200"
              : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-200"
          }`}
          {...register("student")}
        >
          <option value="">Select a student</option>
          {MOCK_STUDENTS.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name}
            </option>
          ))}
        </select>
        {errors.student && (
          <p id="attendance-student-error" role="alert" className="mt-1 text-sm text-red-600">
            {errors.student.message}
          </p>
        )}
      </div>

      <fieldset disabled={isSubmitting}>
        <legend className="mb-1 block text-sm font-medium text-gray-700">
          Status
        </legend>
        <div
          className="grid grid-cols-2 gap-1 rounded-lg bg-gray-100 p-1"
          aria-describedby={errors.status ? "attendance-status-error" : undefined}
        >
          {STATUS_OPTIONS.map((option) => {
            const selected = currentStatus === option.value;
            const activeColor =
              option.value === "present"
                ? "bg-green-600 text-white shadow"
                : "bg-red-600 text-white shadow";
            return (
              <label
                key={option.value}
                htmlFor={`attendance-status-${option.value}`}
                className={`cursor-pointer rounded-md px-3 py-2 text-center text-base font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-indigo-300 ${
                  selected ? activeColor : "text-gray-700 hover:bg-white"
                } ${isSubmitting ? "cursor-not-allowed opacity-60" : ""}`}
              >
                <input
                  id={`attendance-status-${option.value}`}
                  type="radio"
                  value={option.value}
                  className="sr-only"
                  {...register("status")}
                />
                {option.label}
              </label>
            );
          })}
        </div>
        {errors.status && (
          <p id="attendance-status-error" role="alert" className="mt-1 text-sm text-red-600">
            {errors.status.message}
          </p>
        )}
      </fieldset>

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
        {isSubmitting ? "Saving…" : "Save attendance"}
      </button>
    </form>
  );
}
