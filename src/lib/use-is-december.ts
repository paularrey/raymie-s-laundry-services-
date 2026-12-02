"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

/**
 * True when the visitor's clock is in December. Never calls `new Date()`
 * during the server render — Next.js 16 blocks unstable `new Date()` while
 * prerendering. Server snapshot is `false`; the client corrects it after
 * hydration, same pattern as <CurrentYear />.
 */
export function useIsDecember(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getMonth() === 11,
    () => false
  );
}
