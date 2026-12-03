"use client";

import AttendanceForm from "@/components/layout/forms/AttendanceForm";
import { useAttendance } from "@/hooks/useAttendance";

export default function AttendancePage() {
  const { attendance, isLoading, isError, error, refetch } = useAttendance();

  return (
    <section className="flex flex-col gap-6" aria-labelledby="attendance-heading">
      <header>
        <h1
          id="attendance-heading"
          className="text-2xl font-bold text-slate-900 md:text-3xl"
        >
          Attendance
        </h1>
        <p className="mt-2 text-slate-600">
          Attendance records loaded from the attendance API.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-slate-900 md:text-xl">
            Attendance records
          </h2>

          {isLoading && (
            <p role="status" className="text-slate-600">
              Loading attendance...
            </p>
          )}

          {isError && (
            <div
              role="alert"
              className="flex flex-col gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800 md:flex-row md:items-center md:justify-between"
            >
              <p>{error?.message ?? "Failed to load attendance."}</p>
              <button
                type="button"
                onClick={() => refetch()}
                className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Retry
              </button>
            </div>
          )}

          {!isLoading && !isError && attendance.length === 0 && (
            <p className="rounded-lg border border-slate-200 bg-white p-4 text-slate-600">
              No attendance records yet.
            </p>
          )}

          {!isLoading && !isError && attendance.length > 0 && (
            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className="w-full min-w-[22rem] text-left text-sm md:text-base">
                <caption className="sr-only">
                  Attendance by date, student and course
                </caption>
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th scope="col" className="px-3 py-2 md:px-4">
                      Date
                    </th>
                    <th scope="col" className="px-3 py-2 md:px-4">
                      Student
                    </th>
                    <th scope="col" className="px-3 py-2 md:px-4">
                      Course
                    </th>
                    <th scope="col" className="px-3 py-2 md:px-4">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.map((record) => {
                    const isPresent = record.status === "present";
                    return (
                      <tr key={record.id} className="border-t border-slate-200">
                        <td className="px-3 py-2 md:px-4">
                          <time dateTime={record.date}>{record.date}</time>
                        </td>
                        <td className="px-3 py-2 md:px-4">{record.studentId}</td>
                        <td className="px-3 py-2 md:px-4">{record.courseId}</td>
                        <td className="px-3 py-2 md:px-4">
                          <span
                            className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold md:text-sm ${
                              isPresent
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {isPresent ? "Present" : "Absent"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div>
          <AttendanceForm />
        </div>
      </div>
    </section>
  );
}
