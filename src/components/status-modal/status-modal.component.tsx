import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import type { Status } from "@/types";

type StatusModalProps = {
  status: Status;
  onClose(): void;
};

export function StatusModal({ status, onClose }: StatusModalProps) {
  return (
    <Dialog
      open={status === "failure" || status === "success"}
      slotProps={{
        paper: {
          style: {
            maxWidth: 420,
          },
        },
      }}
    >
      {status === "failure" && (
        <DialogTitle textAlign="center">
          <Typography component="span" variant="h6" fontWeight="bold">
            Attention!
          </Typography>
        </DialogTitle>
      )}
      {status === "success" && (
        <DialogTitle textAlign="center">
          <Typography component="span" variant="h6" fontWeight="bold">
            Awesome!
          </Typography>
        </DialogTitle>
      )}
      <DialogContent sx={{ px: 4, textAlign: "center" }}>
        {status === "failure" && (
          <Typography>
            Your baby&apos;s moving is less than 10 times in 2 hours. Please
            contact your healthcare provider for advice.
          </Typography>
        )}
        {status === "success" && (
          <Typography>Your baby is moving just fine!</Typography>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 4, pb: 3 }}>
        <Button fullWidth={true} variant="contained" onClick={onClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
