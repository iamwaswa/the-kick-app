import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import type { KicksSession } from "@/types";
import { DeleteOutline } from "@mui/icons-material";

type EditModalProps = {
  kickSession: KicksSession;
  onClose(): void;
  onSave(kickSession: KicksSession): void;
};

export function EditModal({ kickSession, onClose, onSave }: EditModalProps) {
  const dateTimeFormatter = new Intl.DateTimeFormat(undefined, {
    day: "2-digit",
    hour: "2-digit",
    hour12: false,
    minute: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <Dialog
      open={true}
      slotProps={{
        paper: {
          style: {
            maxWidth: 420,
          },
        },
      }}
      onClose={onClose}
    >
      <DialogTitle textAlign="center">
        <Typography component="span" variant="h6" fontWeight="bold">
          Edit Session
        </Typography>
      </DialogTitle>
      <DialogContent
        sx={{ display: "flex", flexDirection: "column", gap: 4, p: 4 }}
      >
        {kickSession.kicks.map((kick, index) => (
          <Stack key={kick.id} alignItems="center" direction="row" gap={2}>
            <Typography>
              {dateTimeFormatter.format(new Date(kick.start))}
            </Typography>
            <IconButton
              aria-label={`Delete kick number ${index + 1}`}
              onClick={() =>
                onSave({
                  ...kickSession,
                  kicks: kickSession.kicks.filter(
                    (currentKick) => kick.id !== currentKick.id,
                  ),
                })
              }
            >
              <DeleteOutline />
            </IconButton>
          </Stack>
        ))}
      </DialogContent>
      <DialogActions sx={{ px: 4, pb: 3 }}>
        <Button variant="contained" onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
}
