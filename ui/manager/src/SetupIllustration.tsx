import { ChevronRight, Plus, Minus } from "@neaticons/react";
import claudeIcon from "../../../bin/manager/icons/claude.png";
import rastaIcon from "../../../bin/assets/rasta-mark.svg";

type Kind = "permission" | "replace" | "developer";

// Code-native instructional diagrams keep labels sharp at every size and omit account data.
// They illustrate the target control; they are not live screenshots or interactive OS controls.
export function SetupIllustration({ kind }: { kind: Kind }) {
  const developer = kind === "developer";
  const replace = kind === "replace";
  const label = developer
    ? "Illustration: in Claude, choose Help, Troubleshooting, then Enable Developer Mode."
    : replace
      ? "Illustration: remove only the identified old Claude connection, then use the plus button to add Rasta."
      : "Illustration: turn on the switch beside Rasta.";
  if (kind === "permission") return (
    <figure className="mx-auto w-full max-w-sm rounded-xl bg-muted/60 p-3" data-setup-illustration="permission">
      <div role="img" aria-label={label}>
        <div aria-hidden="true">
          <div className="flex items-center justify-between gap-2 px-1 pb-2 text-[10px] text-muted-foreground"><span>System Settings</span><span>Illustration</span></div>
          <div className="flex min-h-12 items-center gap-2 rounded-lg border border-foreground/40 bg-card px-3 text-xs font-medium"><img src={rastaIcon} alt="" className="size-6" /><span className="min-w-0 flex-1">Rasta</span><span className="h-5 w-9 shrink-0 rounded-full bg-[#007aff] p-[2px]"><span className="ml-auto block size-4 rounded-full bg-white shadow-sm" /></span></div>
          <div className="flex h-6 justify-end pr-3"><svg viewBox="0 0 36 24" className="h-6 w-9" fill="none"><path d="M3 20h11c10 0 14-4 14-15m-7 7 7-8 5 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
        </div>
      </div>
    </figure>
  );
  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-border/65 bg-muted/60" data-setup-illustration={kind}>
      <div role="img" aria-label={label} className="min-w-0">
        <div aria-hidden="true">
          <div className="flex min-h-10 items-center gap-3 border-b border-border/60 bg-muted px-3 sm:px-4">
            <span className="flex shrink-0 gap-1.5"><i className="size-2 rounded-full bg-foreground/20" /><i className="size-2 rounded-full bg-foreground/20" /><i className="size-2 rounded-full bg-foreground/20" /></span>
            <span className="min-w-0 truncate text-xs font-medium">{developer ? "Claude" : "System Settings"}</span>
          </div>
          {developer ? (
            <div className="space-y-3 p-3 sm:p-4">
              <div className="flex items-center gap-3 text-xs"><img src={claudeIcon} alt="" className="size-6" /><span>Claude</span><span className="rounded-md bg-foreground px-2.5 py-1.5 text-background">Help</span></div>
              <div className="ml-5 flex items-center gap-2 text-xs sm:ml-10"><ChevronRight className="size-4 shrink-0" /><span className="rounded-lg bg-card px-3 py-2">Troubleshooting</span></div>
              <div className="flex items-center gap-2"><span className="ml-5 text-xs font-semibold sm:ml-10">Select</span><svg viewBox="0 0 48 24" className="h-6 w-10 shrink-0 text-foreground" fill="none"><path d="M2 12h38m-8-8 8 8-8 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg><span className="rounded-lg border-2 border-foreground bg-card px-3 py-2 text-xs font-medium">Enable Developer Mode</span></div>
            </div>
          ) : (
            <div className="space-y-3 p-3 sm:p-4">
              <p className="text-xs font-medium">{replace ? "Device Control and Data Access" : "Accessibility / Device Control and Data Access"}</p>
              <div className="space-y-1 rounded-xl bg-card p-1.5">
                <div className={`flex min-h-10 items-center gap-2.5 rounded-lg px-2 text-xs ${replace ? "border-2 border-foreground text-foreground" : "text-muted-foreground"}`}><img src={rastaIcon} alt="" className="size-6 opacity-70" /><span className="flex-1">{replace ? "Previous" : "Claude"}</span>{replace ? <span className="text-[10px]">Old connection</span> : <span className="h-[18px] w-8 rounded-full bg-foreground/15 p-[2px]"><span className="block size-3.5 rounded-full bg-card shadow-sm" /></span>}</div>
                <div className={`flex min-h-12 items-center gap-2.5 rounded-lg px-2 text-xs font-medium ${replace ? "text-muted-foreground" : "border-2 border-foreground"}`}><img src={rastaIcon} alt="" className="size-6" /><span className="min-w-0 flex-1">Rasta</span>{replace ? <span className="text-[10px]">Current app</span> : <span className="h-5 w-9 shrink-0 rounded-full bg-[#007aff] p-[2px]"><span className="ml-auto block size-4 rounded-full bg-white shadow-sm" /></span>}</div>
              </div>
              {replace ? (
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2"><span className="grid size-7 shrink-0 place-items-center text-muted-foreground"><Plus className="size-4" /></span><span className="grid size-7 shrink-0 place-items-center rounded-md border-2 border-foreground bg-card"><Minus className="size-4" /></span><svg viewBox="0 0 48 24" className="h-6 w-10 shrink-0" fill="none"><path d="M45 12H7m8-8-8 8 8 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg><span>1. Remove the old entry</span></div>
                  <div className="flex items-center gap-2"><span className="grid size-7 shrink-0 place-items-center rounded-md border-2 border-foreground bg-card"><Plus className="size-4" /></span><span className="grid size-7 shrink-0 place-items-center text-muted-foreground"><Minus className="size-4" /></span><svg viewBox="0 0 48 24" className="h-6 w-10 shrink-0" fill="none"><path d="M45 12H7m8-8-8 8 8 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg><span>2. Add the current app</span></div>
                </div>
              ) : (
                <div className="flex items-center justify-end gap-2 pr-2 text-xs font-medium"><span>Turn this on</span><svg viewBox="0 0 48 28" className="h-7 w-12 shrink-0" fill="none"><path d="M2 22h20c14 0 18-4 18-16m-8 7 8-8 6 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
              )}
            </div>
          )}
        </div>
      </div>
      <figcaption className="px-3 pb-2 text-[10px] text-muted-foreground sm:px-4">Illustrated guide · macOS appearance may vary.</figcaption>
    </figure>
  );
}
