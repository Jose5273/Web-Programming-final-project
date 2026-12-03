"use client";

import GradeEntryForm from "@/components/layout/forms/GradeEntryForm";
import { useGrades } from "@/hooks/useGrades";
import { useSaveGrade } from "@/hooks/useSaveGrade";

// MOCK DATA — replace with API call
const SAMPLE_GRADE = { studentId: "s3", courseId: "c1", value: 8.75 };

export default function GradesPage() {
  const { grades, isLoading, isError, error, refetch } = useGrades();
  const saveGrade = useSaveGrade();

  return (
    <section className="flex flex-col gap-6" aria-labelledby="grades-heading">
      <header>
        <h1
          id="grades-heading"
          className="text-2xl font-bold text-slate-900 md:text-3xl"
        >
          Grades
        </h1>
        <p className="mt-2 text-slate-600">
          Course grades loaded from the grades API.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-slate-900 md:text-xl">
            Grade records
          </h2>

          {isLoading && (
            <p role="status" className="text-slate-600">
              Loading grades...
            </p>
          )}

          {isError && (
            <div
              role="alert"
              className="flex flex-col gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800 md:flex-row md:items-center md:justify-between"
            >
              <p>{error?.message ?? "Failed to load grades."}</p>
              <button
                type="button"
                onClick={() => refetch()}
                className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Retry
              </button>
            </div>
          )}

          {!isLoading && !isError && grades.length === 0 && (
            <p className="rounded-lg border border-slate-200 bg-white p-4 text-slate-600">
              No grades recorded yet.
            </p>
          )}

          {!isLoading && !isError && grades.length > 0 && (
            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className="w-full min-w-[20rem] text-left text-sm md:text-base">
                <caption className="sr-only">
                  Grades by student and course
                </caption>
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th scope="col" className="px-3 py-2 md:px-4">
                      Student
                    </th>
                    <th scope="col" className="px-3 py-2 md:px-4">
                      Course
                    </th>
                    <th scope="col" className="px-3 py-2 text-right md:px-4">
                      Grade
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((grade) => (
                    <tr key={grade.id} className="border-t border-slate-200">
                      <td className="px-3 py-2 md:px-4">{grade.studentId}</td>
                      <td className="px-3 py-2 md:px-4">{grade.courseId}</td>
                      <td className="px-3 py-2 text-right font-medium md:px-4">
                        {grade.value.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4">
            <h3 className="text-base font-semibold text-slate-900">
              Save a sample grade
            </h3>
            <p className="text-sm text-slate-600">
              Sends student {SAMPLE_GRADE.studentId}, course{" "}
              {SAMPLE_GRADE.courseId}, grade {SAMPLE_GRADE.value} to the API.
              The table refreshes after saving.
            </p>
            <button
              type="button"
              onClick={() => saveGrade.mutate(SAMPLE_GRADE)}
              disabled={saveGrade.isPending}
              aria-busy={saveGrade.isPending}
              className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 md:w-auto md:self-start"
            >
              {saveGrade.isPending ? "Saving..." : "Save sample grade"}
            </button>
            {saveGrade.isSuccess && (
              <p role="status" className="text-sm text-green-700">
                Sample grade saved.
              </p>
            )}
            {saveGrade.isError && (
              <p role="alert" className="text-sm text-red-600">
                {saveGrade.error.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <GradeEntryForm />
        </div>
      </div>
    </section>
  );
}
