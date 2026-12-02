import { Suspense } from "react";

function CurrentYear() {
  // Read at request time; Cache Components does not allow it during prerender.
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="px-4 py-4 text-center text-sm text-slate-600 md:px-6">
        Academic Portal - Web Programming Final Project &copy;{" "}
        <Suspense fallback={null}>
          <CurrentYear />
        </Suspense>
      </div>
    </footer>
  );
}
