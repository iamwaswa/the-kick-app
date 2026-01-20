import { Paper, Typography } from "@mui/material";
import { useItemTooltip } from "@mui/x-charts";
import { formatTime } from "@/utils";

export function SessionsGraphTooltipContent() {
  const dateFormatter = new Intl.DateTimeFormat(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const item = useItemTooltip<"scatter">();

  if (!item) {
    return null;
  }

  const time = item.value.x;
  const duration = item.value.y;
  const kicks = item.value.z;

  return (
    <Paper elevation={4} sx={{ p: 2 }}>
      <Typography
        display="flex"
        justifyContent="space-between"
        variant="subtitle2"
      >
        {dateFormatter.format(time)} - {`${kicks} kicks`} (
        {formatTime(duration)})
      </Typography>
    </Paper>
  );
}
