export type Kick = {
  /** The unique identifier (usually the timestamp or a UUID) */
  id: string;
  /** ISO string representing when the kick was recorded */
  start: string;
};

export type KicksSession = {
  /** The unique identifier (usually the timestamp or a UUID) */
  id: string;
  /** The kicks for that session */
  kicks: Kick[];
};

export type KicksSessionView = "graph" | "table";

export type Status = "failure" | "success";
