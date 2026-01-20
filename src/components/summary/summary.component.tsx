import type { Kick } from "@/types";
import { formatTime } from "@/utils";
import { Divider, Paper, Stack, Typography } from "@mui/material";

type SummaryProps = {
  elapsedTime: number;
  kicks: Kick[] | null;
  startTime: number | null;
};

export function Summary({ elapsedTime, kicks, startTime }: SummaryProps) {
  const dateTimeFormatter = new Intl.DateTimeFormat(undefined, {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Paper sx={{ p: 2 }}>
      <Stack direction="row" gap={2} justifyContent="space-around">
        <Stack alignItems="center">
          <Typography fontWeight="bold">
            {startTime === null ? "-" : dateTimeFormatter.format(startTime)}
          </Typography>
          <Typography fontStyle="italic">First</Typography>
        </Stack>
        <Divider flexItem={true} orientation="vertical" />
        <Stack alignItems="center">
          <Typography fontWeight="bold">{formatTime(elapsedTime)}</Typography>
          <Typography fontStyle="italic">Duration</Typography>
        </Stack>
        <Divider flexItem={true} orientation="vertical" />
        <Stack alignItems="center">
          <Typography fontWeight="bold">
            {kicks?.length
              ? dateTimeFormatter.format(
                  new Date(kicks[kicks.length - 1].start).getTime(),
                )
              : "-"}
          </Typography>
          <Typography fontStyle="italic">Last</Typography>
        </Stack>
        <Divider flexItem={true} orientation="vertical" />
        <Stack alignItems="center">
          <Typography
            color={kicks?.length && kicks.length < 10 ? "error" : "default"}
            fontWeight="bold"
          >
            {kicks?.length ?? "-"}
          </Typography>
          <Typography fontStyle="italic">Count</Typography>
        </Stack>
      </Stack>
    </Paper>
  );
}
