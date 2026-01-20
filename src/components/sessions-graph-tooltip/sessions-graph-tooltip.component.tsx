import { ChartsTooltipContainer } from "@mui/x-charts";
import { SessionsGraphTooltipContent } from "@/components";

export function SessionsGraphTooltip() {
  return (
    <ChartsTooltipContainer trigger="item">
      <SessionsGraphTooltipContent />
    </ChartsTooltipContainer>
  );
}
