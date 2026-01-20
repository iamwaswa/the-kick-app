import { useState, useEffect } from "react";
import { useLocalStorage } from "@/hooks";
import type { KicksSession, Status } from "@/types";

export function useAppState() {
  const [activeKickSession, setActiveKickSession] =
    useState<KicksSession | null>(null);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [kicksSessions, setKicksSessions] = useLocalStorage<KicksSession[]>(
    "kicks-sessions-pwa-final",
    [],
  );
  const [isDarkMode, setIsDarkMode] = useLocalStorage(
    "theme-kick-pwa-final",
    false,
  );
  const [status, setStatus] = useState<Status | null>(null);
  const [startTime, setStartTime] = useState<number | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (startTime) {
      interval = setInterval(
        () => setElapsedTime(Math.floor((Date.now() - startTime) / 1000)),
        1000,
      );
    }

    return () => clearInterval(interval);
  }, [startTime]);

  return [
    {
      activeKickSession,
      elapsedTime,
      isDarkMode,
      kicksSessions,
      status,
      startTime,
    },
    {
      setActiveKickSession,
      setElapsedTime,
      setIsDarkMode,
      setKicksSessions,
      setStartTime,
      setStatus,
    },
  ] as const;
}
