"use client";

import { useEffect } from "react";
import {
  Button as MuiButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { Button as ChakraButton } from "@chakra-ui/react";
import ProfileForm from "@/components/forms/ProfileForm";
import { useUIStore } from "@/store/useUIStore";
import type { Course } from "@/types";

interface CourseRow extends Course {
  teacher: string;
  credits: number;
}

// MOCK DATA — replace with API call
const courses: CourseRow[] = [
  { id: "c1", name: "Web Programming", teacher: "A. Smith", credits: 4 },
  { id: "c2", name: "Databases", teacher: "M. Lopez", credits: 3 },
  { id: "c3", name: "Software Engineering", teacher: "J. Brown", credits: 4 },
];

export default function ShowcasePage() {
  const isDarkMode = useUIStore((state) => state.isDarkMode);
  const toggleDarkMode = useUIStore((state) => state.toggleDarkMode);

  useEffect(() => {
    useUIStore.persist.rehydrate();
  }, []);

  const panelClass = isDarkMode
    ? "rounded-lg border border-gray-700 bg-gray-800 p-4 md:p-6"
    : "rounded-lg border border-gray-200 bg-white p-4 md:p-6";

  return (
    <div
      className={`min-h-full w-full p-4 md:p-8 ${
        isDarkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-2xl font-bold md:text-3xl">UI Library Showcase</h1>
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-pressed={isDarkMode}
            className="w-full rounded-md border border-current px-4 py-2 text-sm font-medium md:w-auto"
          >
            {isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          </button>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className={panelClass} aria-labelledby="mui-heading">
            <h2 id="mui-heading" className="mb-4 text-lg font-semibold">
              MUI
            </h2>
            <div className="mb-4">
              <MuiButton variant="contained">MUI Button</MuiButton>
            </div>
            <TableContainer component={Paper}>
              <Table size="small" aria-label="Courses">
                <TableHead>
                  <TableRow>
                    <TableCell>Course</TableCell>
                    <TableCell>Teacher</TableCell>
                    <TableCell align="right">Credits</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {courses.map((course) => (
                    <TableRow key={course.id}>
                      <TableCell>{course.name}</TableCell>
                      <TableCell>{course.teacher}</TableCell>
                      <TableCell align="right">{course.credits}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </section>

          <section className={panelClass} aria-labelledby="chakra-heading">
            <h2 id="chakra-heading" className="mb-4 text-lg font-semibold">
              Chakra UI
            </h2>
            <ChakraButton colorPalette="teal">Chakra UI Button</ChakraButton>
            <p className="mt-4 text-sm">
              Dark mode is {isDarkMode ? "on" : "off"}. The preference is stored
              with Zustand and persisted in localStorage.
            </p>
          </section>
        </div>

        <section className={panelClass} aria-labelledby="form-heading">
          <h2 id="form-heading" className="mb-4 text-lg font-semibold">
            Profile Form (Formik + Yup)
          </h2>
          <div className="max-w-xl">
            <ProfileForm />
          </div>
        </section>
      </div>
    </div>
  );
}
