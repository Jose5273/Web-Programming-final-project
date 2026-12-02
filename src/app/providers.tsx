"use client";

import { useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ChakraProvider,
  createSystem,
  defaultConfig,
  defineConfig,
} from "@chakra-ui/react";

// Chakra preflight is disabled so Tailwind's reset (preflight) stays in charge
// and Chakra's reset layer cannot override Tailwind spacing utilities.
const chakraSystem = createSystem(
  defaultConfig,
  defineConfig({ preflight: false }),
);

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  // Created once per browser session so the cache survives re-renders.
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ChakraProvider value={chakraSystem}>{children}</ChakraProvider>
    </QueryClientProvider>
  );
}
