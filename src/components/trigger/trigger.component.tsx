import { useWakeLock } from "@/hooks";
import type { Kick } from "@/types";
import { Clear } from "@mui/icons-material";
import { Box, Button, Fade, Stack, Tooltip, Typography } from "@mui/material";

type TriggerProps = {
  kicks: Kick[] | null;
  onClick(): void;
  onReset(): void;
};

export function Trigger({ kicks, onClick, onReset }: TriggerProps) {
  const [isWakeLockActive, { requestWakeLock, releaseWakeLock }] =
    useWakeLock();

  return (
    <Box sx={{ position: "relative" }}>
      <Button
        color="primary"
        sx={{ borderRadius: "50%", height: 300, width: 300 }}
        variant="outlined"
        onClick={() => {
          if (!isWakeLockActive) {
            requestWakeLock();
          }
          onClick();
        }}
      >
        <Stack>
          <Typography typography="h1">{kicks?.length ?? 0}</Typography>
          <Typography fontWeight="bold" typography="h6">
            {kicks?.length === 1 ? "Kick" : "Kicks"}
          </Typography>
        </Stack>
      </Button>
      {kicks && (
        <Fade in={true}>
          <Tooltip placement="right" title="Reset kicks">
            <Button
              aria-label="Reset"
              color="inherit"
              sx={{
                borderRadius: "50%",
                bottom: 0,
                right: 0,
                height: 40,
                width: 40,
                minHeight: 0,
                minWidth: 0,
                position: "absolute",
              }}
              variant="text"
              onClick={() => {
                releaseWakeLock();
                onReset();
              }}
            >
              <Clear />
            </Button>
          </Tooltip>
        </Fade>
      )}
    </Box>
  );
}
