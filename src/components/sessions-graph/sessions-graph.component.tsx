import type { KicksSession } from "@/types";
import { formatTime } from "@/utils";
import { ScatterChart, ScatterValueType } from "@mui/x-charts";
import { SessionsGraphTooltip } from "@/components";

type SessionsGraphProps = {
  kicksSessions: KicksSession[];
};

export function SessionsGraph({ kicksSessions }: SessionsGraphProps) {
  const dateFormatter = new Intl.DateTimeFormat(undefined, {
    day: "2-digit",
    month: "short",
  });

  return (
    <ScatterChart
      grid={{ vertical: true, horizontal: true }}
      height={300}
      series={
        kicksSessions.length
          ? [
              {
                data: kicksSessions.reduce<ScatterValueType[]>(
                  (data, kicksSession) => {
                    if (kicksSession.kicks.length === 0) {
                      return data;
                    }

                    const firstKickStart = new Date(
                      kicksSession.kicks[0].start,
                    ).getTime();
                    const lastKickStart = new Date(
                      kicksSession.kicks[kicksSession.kicks.length - 1].start,
                    ).getTime();
                    const durationInSeconds = Math.floor(
                      (lastKickStart - firstKickStart) / 1000,
                    );
                    const kickSessionDate = new Date(firstKickStart);
                    kickSessionDate.setMilliseconds(0);
                    kickSessionDate.setSeconds(0);
                    kickSessionDate.setMinutes(0);
                    kickSessionDate.setHours(0);
                    return [
                      ...data,
                      {
                        x: kickSessionDate.getTime(),
                        y: durationInSeconds,
                        z: kicksSession.kicks.length,
                      },
                    ];
                  },
                  [],
                ),
                color: "#e94c4c",
                markerSize: 8,
              },
            ]
          : []
      }
      slots={{
        tooltip: SessionsGraphTooltip,
      }}
      xAxis={[
        {
          label: "Date",
          valueFormatter: (kickSessionStartTime: number | null) =>
            kickSessionStartTime
              ? dateFormatter.format(new Date(kickSessionStartTime))
              : "",
        },
      ]}
      yAxis={[
        {
          label: "Duration",
          valueFormatter: (durationInSeconds: number | null) =>
            durationInSeconds ? formatTime(durationInSeconds) : "",
          width: 70,
        },
      ]}
    />
  );
}
