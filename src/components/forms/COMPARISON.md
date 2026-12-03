# Formik vs React Hook Form

Short comparison observed while building `ProfileForm.tsx` with Formik + Yup, compared with the React Hook Form approach used in the WP-82 prototype.

| Topic | Formik | React Hook Form |
| --- | --- | --- |
| API style | Component based (`<Formik>`, `<Form>`, `<Field>`, `<ErrorMessage>`) with render props. Easy to read, more JSX. | Hook based (`useForm`, `register`, `handleSubmit`). Less markup, works directly on native inputs. |
| Re-renders | Controlled inputs: form state lives in React state, so the form re-renders on every keystroke. | Uncontrolled inputs with refs: only the fields that change (or subscribed watchers) re-render. Faster on large forms. |
| Validation with Yup | Built in through the `validationSchema` prop. No extra package. | Needs `@hookform/resolvers` (`yupResolver`). Same schema can be reused. |
| Bundle size | Larger (about 13 kB min+gzip) and less actively maintained. | Smaller (about 9 kB min+gzip) with no dependencies, actively maintained. |
| TypeScript | Good, but `Field` props are loosely typed. | Strong inference of field names and values from the form type. |

## When to use each

- **Formik**: small or medium forms, teams that prefer a declarative component API, or code bases that already use it.
- **React Hook Form**: large or performance sensitive forms, many fields or dynamic field arrays, and new code where bundle size matters.

For this project, React Hook Form is the better default for new forms. Formik is kept in the showcase to compare both approaches.
