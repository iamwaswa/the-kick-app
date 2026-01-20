import { DeleteOutline, Edit } from "@mui/icons-material";
import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useState } from "react";
import { EditModal } from "@/components";
import type { KicksSession } from "@/types";
import { formatTime } from "@/utils";

type SessionsTableProps = {
  kicksSessions: KicksSession[];
  onDelete(kickSession: KicksSession): void;
  onEdit(kickSession: KicksSession): void;
};

export function SessionsTable({
  kicksSessions,
  onDelete,
  onEdit,
}: SessionsTableProps) {
  const timeFormatter = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    hour12: false,
    minute: "2-digit",
  });
  const [kickSessionToEdit, setKickSessionToEdit] =
    useState<KicksSession | null>(null);

  return (
    <>
      <TableContainer
        component={Paper}
        elevation={1}
        sx={{ border: "1px solid", borderColor: "divider", borderRadius: 1 }}
      >
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: "action.hover" }}>
              <TableCell align="center" sx={{ fontSize: 10 }}>
                First - Last
              </TableCell>
              <TableCell align="center" sx={{ fontSize: 10 }}>
                Duration
              </TableCell>
              <TableCell align="center" sx={{ fontSize: 10 }}>
                Kicks
              </TableCell>
              <TableCell align="right" />
            </TableRow>
          </TableHead>
          <TableBody>
            {kicksSessions.toReversed().map((kickSession) => {
              if (kickSession.kicks.length === 0) {
                return null;
              }

              const firstKickStart = new Date(kickSession.kicks[0].start);
              const lastKickStart = new Date(
                kickSession.kicks[kickSession.kicks.length - 1].start,
              );
              const duration =
                lastKickStart.getTime() - firstKickStart.getTime();

              return (
                <TableRow key={kickSession.id}>
                  <TableCell align="center">
                    {timeFormatter.format(firstKickStart)} -{" "}
                    {timeFormatter.format(lastKickStart)}
                  </TableCell>
                  <TableCell align="center">
                    {formatTime(Math.floor(duration / 1000))}
                  </TableCell>
                  <TableCell align="center">
                    {kickSession.kicks.length}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      aria-label="Edit session"
                      onClick={() => setKickSessionToEdit(kickSession)}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      aria-label="Delete session"
                      onClick={() => onDelete(kickSession)}
                    >
                      <DeleteOutline />
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      {kickSessionToEdit && (
        <EditModal
          kickSession={kickSessionToEdit}
          onClose={() => setKickSessionToEdit(null)}
          onSave={(kickSession) => {
            onEdit(kickSession);
            setKickSessionToEdit(kickSession);
          }}
        />
      )}
    </>
  );
}
