"use client";

import { DarkMode, LightMode } from "@mui/icons-material";
import {
  Container,
  Typography,
  IconButton,
  Stack,
  ThemeProvider,
  CssBaseline,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  ClearSessions,
  Sessions,
  StatusModal,
  Summary,
  Trigger,
} from "@/components";
import { useAppState, useIsMounted } from "@/hooks";
import { createTheme } from "@/theme";
import type { Kick } from "@/types";
import { triggerHaptic } from "@/utils";

export default function HomePage() {
  const [
    {
      activeKickSession,
      elapsedTime,
      isDarkMode,
      kicksSessions,
      startTime,
      status,
    },
    {
      setActiveKickSession,
      setElapsedTime,
      setIsDarkMode,
      setKicksSessions,
      setStartTime,
      setStatus,
    },
  ] = useAppState();

  const isMounted = useIsMounted();

  if (!isMounted) {
    return null;
  }

  return (
    <ThemeProvider theme={createTheme(isDarkMode ? "dark" : "light")}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <CssBaseline />
        <Container maxWidth="sm" sx={{ py: 3 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Typography variant="h6" fontWeight="bold">
              The Kick App
            </Typography>
            <IconButton onClick={() => setIsDarkMode(!isDarkMode)}>
              {isDarkMode ? <LightMode /> : <DarkMode />}
            </IconButton>
          </Stack>
          <Stack direction="row" justifyContent="center" mb={4}>
            <Trigger
              kicks={activeKickSession?.kicks ?? null}
              onClick={() => {
                triggerHaptic(70);

                if (activeKickSession) {
                  const twoHoursInSeconds = 2 * 60 * 60;
                  const hasMoreThanTwoHoursElapsed =
                    elapsedTime > twoHoursInSeconds;
                  const minRequiredNumberOfKicks = 9;

                  if (
                    hasMoreThanTwoHoursElapsed &&
                    activeKickSession.kicks.length <= minRequiredNumberOfKicks
                  ) {
                    setActiveKickSession(null);
                    setElapsedTime(0);
                    setStartTime(null);
                    setStatus("failure");
                  } else if (
                    !hasMoreThanTwoHoursElapsed &&
                    activeKickSession.kicks.length === minRequiredNumberOfKicks
                  ) {
                    setActiveKickSession(null);
                    setElapsedTime(0);
                    setStartTime(null);
                    setStatus("success");
                  }
                }

                const kick: Kick = {
                  id: window.crypto.randomUUID(),
                  start: new Date().toISOString(),
                };

                if (startTime === null) {
                  const newKickSession = {
                    id: window.crypto.randomUUID(),
                    kicks: [kick],
                  };
                  setActiveKickSession(newKickSession);
                  setKicksSessions((currentKickSessions) => [
                    ...currentKickSessions,
                    newKickSession,
                  ]);
                  setStartTime(Date.now());
                } else {
                  setActiveKickSession((currentActiveKickSession) =>
                    currentActiveKickSession
                      ? {
                          ...currentActiveKickSession,
                          kicks: [...currentActiveKickSession?.kicks, kick],
                        }
                      : currentActiveKickSession,
                  );
                  setKicksSessions((currentKicksSessions) =>
                    currentKicksSessions.map((currentKickSession) =>
                      currentKickSession.id === activeKickSession?.id
                        ? {
                            ...currentKickSession,
                            kicks: [...currentKickSession.kicks, kick],
                          }
                        : currentKickSession,
                    ),
                  );
                }
              }}
              onReset={() => {
                setActiveKickSession(null);
                setElapsedTime(0);
                setKicksSessions((currentKickSessions) =>
                  currentKickSessions.filter(
                    (currentKickSession) =>
                      activeKickSession?.id !== currentKickSession.id,
                  ),
                );
                setStartTime(null);
              }}
            />
          </Stack>
          <Stack gap={4}>
            <Summary
              elapsedTime={elapsedTime}
              kicks={activeKickSession?.kicks ?? null}
              startTime={startTime}
            />
            <Sessions
              kicksSessions={kicksSessions}
              onDelete={(kickSession) => {
                if (activeKickSession?.id === kickSession.id) {
                  setActiveKickSession(null);
                  setElapsedTime(0);
                  setStartTime(null);
                }

                setKicksSessions((currentKickSessions) =>
                  currentKickSessions.filter(
                    (currentKickSession) =>
                      kickSession.id !== currentKickSession.id,
                  ),
                );
              }}
              onEdit={(kickSession) =>
                setKicksSessions((currentKickSessions) =>
                  currentKickSessions.map((currentKickSession) =>
                    kickSession.id == currentKickSession.id
                      ? { ...currentKickSession, ...kickSession }
                      : currentKickSession,
                  ),
                )
              }
            />
          </Stack>
          <ClearSessions
            onClear={() => {
              setActiveKickSession(null);
              setElapsedTime(0);
              setKicksSessions([]);
              setStartTime(null);
            }}
          />
          {status && (
            <StatusModal status={status} onClose={() => setStatus(null)} />
          )}
        </Container>
      </LocalizationProvider>
    </ThemeProvider>
  );
}
