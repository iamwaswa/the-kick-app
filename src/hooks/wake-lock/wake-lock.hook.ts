import { useEffect, useRef, useState } from "react";

export function useWakeLock() {
  const wakeLock = useRef<WakeLockSentinel | null>(null);
  const [isWakeLockActive, setIsWakeLockActive] = useState(false);

  async function requestWakeLock() {
    try {
      wakeLock.current = await navigator.wakeLock.request("screen");

      setIsWakeLockActive(true);

      // Handle cases where the system releases the lock (e.g. battery saver)
      wakeLock.current.addEventListener("release", () => {
        setIsWakeLockActive(false);
        wakeLock.current = null;
      });
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    const handleVisibilityChange = async () => {
      if (wakeLock.current !== null && document.visibilityState === "visible") {
        await requestWakeLock();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return [
    isWakeLockActive,
    {
      async releaseWakeLock() {
        if (wakeLock.current !== null) {
          await wakeLock.current.release();
          wakeLock.current = null;
          setIsWakeLockActive(false);
        }
      },
      requestWakeLock,
    },
  ] as const;
}
