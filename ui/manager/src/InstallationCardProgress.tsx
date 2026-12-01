import { ChevronRight } from "@neaticons/react";
import { ActivityIcon } from "@/components/ui/motion-entry";
import { Progress } from "@/components/ui/progress";
import { STATUS_POLL_MS, type Connection, type Phase } from "./model";

const preparationLabels = {
  "verifying-app": "Verifying app…",
  "preparing-files": "Preparing files…",
  "signing-app": "Signing app copy…",
  "verifying-copy": "Verifying app copy…",
};

export function InstallationCardProgress({ app, current }: { app: Connection; current: Phase }) {
  const downloading = ["downloading", "downloading-agent", "downloading-app"].includes(current.phase);
  // Only transport bytes describe measurable progress. Preparation and startup
  // remain indeterminate, even when the worker retains download progress = 1.
  const percent = downloading && current.total && current.total > 0 && current.downloaded != null
    ? Math.min(100, Math.max(0, Math.floor(current.downloaded / current.total * 100)))
    : null;
  const labels: Record<string, string> = {
    starting: "Preparing Rasta…",
    checking: current.progress === 1 ? "Checking installation…" : "Finding package…",
    downloading: "Downloading Rasta…",
    "downloading-agent": "Downloading Rasta…",
    "downloading-app": `Downloading ${app.name}…`,
    verifying: "Verifying package…",
    preparing: current.preparationStep ? preparationLabels[current.preparationStep] : "Preparing Rasta…",
    "authorizing-keychain": "Waiting for macOS…",
    quitting: `Closing ${app.name}…`,
    "waiting-for-quit": `Waiting for ${app.name} to close…`,
    installing: "Installing Rasta…",
    reopening: "Checking startup…",
  };
  const label = labels[current.phase] || "Preparing Rasta…";
  return (
    <div data-slot="installation-card-progress" className="flex w-full min-w-0 flex-col gap-2">
      <div className="flex min-w-0 items-center justify-between gap-2">
        <span role="status" className="flex min-w-0 items-center gap-2">
          <ActivityIcon className="size-3.5 shrink-0" />
          <span className="truncate">{label}</span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          {percent !== null && <span aria-hidden className="tabular-nums">{percent}%</span>}
          <ChevronRight aria-hidden className="size-3.5" />
        </span>
      </div>
      <Progress
        aria-label={`${app.name} installation progress`}
        aria-valuetext={percent === null ? label : `${label} ${percent}%`}
        value={percent}
        sampleInterval={STATUS_POLL_MS}
        className="h-2 bg-primary-foreground/25"
        indicatorClassName="bg-primary-foreground"
      />
    </div>
  );
}
