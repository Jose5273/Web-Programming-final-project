"use client";

import { useState, type ReactNode } from "react";
import { useServerInsertedHTML } from "next/navigation";
import createCache, { type EmotionCache } from "@emotion/cache";
import { CacheProvider } from "@emotion/react";

interface EmotionRegistryProps {
  children: ReactNode;
}

interface RegistryState {
  cache: EmotionCache;
  flush: () => string[];
}

function createRegistry(): RegistryState {
  const cache = createCache({ key: "css" });
  cache.compat = true;

  // Track every style inserted during server rendering so it can be
  // flushed into the document head instead of being rendered inline.
  const originalInsert = cache.insert.bind(cache);
  let insertedNames: string[] = [];
  cache.insert = (...args) => {
    const serialized = args[1];
    if (cache.inserted[serialized.name] === undefined) {
      insertedNames.push(serialized.name);
    }
    return originalInsert(...args);
  };

  const flush = () => {
    const names = insertedNames;
    insertedNames = [];
    return names;
  };

  return { cache, flush };
}

// Collects Emotion styles on the server and injects them with
// useServerInsertedHTML, as recommended by the Chakra UI v3 Next.js guide.
// This prevents hydration mismatches caused by inline Emotion style tags.
export default function EmotionRegistry({ children }: EmotionRegistryProps) {
  const [{ cache, flush }] = useState(createRegistry);

  useServerInsertedHTML(() => {
    const names = flush();
    if (names.length === 0) {
      return null;
    }

    let styles = "";
    for (const name of names) {
      const style = cache.inserted[name];
      if (typeof style === "string") {
        styles += style;
      }
    }

    return (
      <style
        key={cache.key}
        data-emotion={`${cache.key} ${names.join(" ")}`}
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    );
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
}
