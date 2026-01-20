"use client";

import { Button, Box } from "@mui/material";

type ClearSessionsProps = {
  onClear(): void;
};

export function ClearSessions({ onClear }: ClearSessionsProps) {
  return (
    <Box textAlign="center" mt={3} pb={4}>
      <Button
        color="inherit"
        size="small"
        sx={{ opacity: 0.4 }}
        onClick={onClear}
      >
        Clear Sessions
      </Button>
    </Box>
  );
}
