"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

type ProfileRole = "student" | "teacher";

interface ProfileFormValues {
  name: string;
  email: string;
  role: ProfileRole;
}

const initialValues: ProfileFormValues = {
  name: "",
  email: "",
  role: "student",
};

const profileSchema = Yup.object({
  name: Yup.string().trim().required("Name is required."),
  email: Yup.string()
    .trim()
    .email("Enter a valid email address.")
    .required("Email is required."),
  role: Yup.mixed<ProfileRole>()
    .oneOf(["student", "teacher"], "Select a valid role.")
    .required("Role is required."),
});

const inputClass =
  "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function ProfileForm() {
  const [savedProfile, setSavedProfile] = useState<ProfileFormValues | null>(
    null,
  );

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={profileSchema}
      onSubmit={async (values, { resetForm }) => {
        // Local only: simulates a short save delay, no API call.
        await new Promise((resolve) => setTimeout(resolve, 800));
        setSavedProfile(values);
        resetForm();
      }}
    >
      {({ isSubmitting }) => (
        <Form noValidate className="flex w-full flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="profile-name" className="text-sm font-medium">
              Name
            </label>
            <Field
              id="profile-name"
              name="name"
              type="text"
              autoComplete="name"
              className={inputClass}
            />
            <ErrorMessage name="name">
              {(message) => (
                <p role="alert" className="text-sm text-red-600">
                  {message}
                </p>
              )}
            </ErrorMessage>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="profile-email" className="text-sm font-medium">
              Email
            </label>
            <Field
              id="profile-email"
              name="email"
              type="email"
              autoComplete="email"
              className={inputClass}
            />
            <ErrorMessage name="email">
              {(message) => (
                <p role="alert" className="text-sm text-red-600">
                  {message}
                </p>
              )}
            </ErrorMessage>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="profile-role" className="text-sm font-medium">
              Role
            </label>
            <Field
              as="select"
              id="profile-role"
              name="role"
              className={inputClass}
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </Field>
            <ErrorMessage name="role">
              {(message) => (
                <p role="alert" className="text-sm text-red-600">
                  {message}
                </p>
              )}
            </ErrorMessage>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:self-start"
          >
            {isSubmitting ? "Saving..." : "Save profile"}
          </button>

          {savedProfile && !isSubmitting && (
            <p role="status" className="text-sm text-green-700">
              Profile saved for {savedProfile.name} ({savedProfile.role}).
            </p>
          )}
        </Form>
      )}
    </Formik>
  );
}
