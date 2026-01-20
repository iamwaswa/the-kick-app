import {
  Box,
  Fade,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { AutoGraph, TableChart } from "@mui/icons-material";
import { useState } from "react";
import { SessionsGraph, SessionsTable } from "@/components";
import type { KicksSession, KicksSessionView } from "@/types";

type SessionsProps = {
  kicksSessions: KicksSession[];
  onDelete(kickSession: KicksSession): void;
  onEdit(kickSession: KicksSession): void;
};

export function Sessions({ kicksSessions, onDelete, onEdit }: SessionsProps) {
  const [view, setView] = useState<KicksSessionView>("table");

  return (
    <Stack alignItems="stretch" gap={4}>
      <ToggleButtonGroup
        aria-label="Sessions view"
        exclusive={true}
        sx={{ margin: "0 auto" }}
        value={view}
        onChange={(_, value) => setView(value)}
      >
        <ToggleButton aria-label="Tabular sessions view" value="table">
          <TableChart />
        </ToggleButton>
        <ToggleButton aria-label="Graphical sessions view" value="graph">
          <AutoGraph />
        </ToggleButton>
      </ToggleButtonGroup>
      {view === "graph" && (
        <Fade in={true}>
          <Box>
            <SessionsGraph kicksSessions={kicksSessions} />
          </Box>
        </Fade>
      )}
      {view === "table" && (
        <Fade in={true}>
          <Box>
            <SessionsTable
              kicksSessions={kicksSessions}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          </Box>
        </Fade>
      )}
    </Stack>
  );
}
