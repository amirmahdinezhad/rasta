import { useState } from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ExternalLink, Refresh, Package } from "@neaticons/react";
import { Button } from "@/components/ui/button";
import { ActivityIcon } from "@/components/ui/motion-entry";
import { SetupIllustration } from "./SetupIllustration";
import type { Connection } from "./model";

// This content stays inside Installation's existing status section and stage tracker.
export function ClaudeSetupGuide({ app, code, busy, perform }: {
  app: Connection; code: string; busy?: string;
  perform: (app: Connection, action: string) => Promise<void>;
}) {
  const [recovery, setRecovery] = useState("");
  const access = code === "claude-accessibility-required";
  const developer = code === "claude-developer-mode-required";
  const simulated = Boolean(window.rastaPreviewControl);
  const action = (step: string) => { if (!busy) void perform(app, `claude-${step}`); };
  return (
    <div aria-label="Claude setup" role="region" className="min-w-0 space-y-4">
      <div>
        <h3 className="text-xl font-semibold tracking-tight">
          {access ? "Allow access" : developer ? "Enable Developer Mode to continue" : "Finish connecting Claude"}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {access ? "Turn on Rasta. Claude opens after approval."
            : developer ? "In Claude, follow the highlighted menu. Restart Claude if it asks."
              : "Your files are installed. Choose Check & continue to reconnect."}
        </p>
      </div>
      {(access || developer) && <SetupIllustration kind={developer ? "developer" : "permission"} />}
      {access && <Accordion type="single" collapsible value={recovery} onValueChange={setRecovery}>
        <AccordionItem value="recovery" className="rounded-xl bg-muted/65 px-3">
          <AccordionTrigger className="py-3 text-xs font-medium">Need help?</AccordionTrigger>
          <AccordionContent expanded={recovery === "recovery"} className="space-y-3">
            <p className="text-xs leading-relaxed text-muted-foreground">Remove an entry only if you recognize it as an old Claude (with Rasta) connection. Choose Show the current app in Finder, then use + to add Rasta. Leave Claude and other apps unchanged.</p>
            <SetupIllustration kind="replace" />
            <p className="text-xs text-muted-foreground">The permission may be called Accessibility or Device Control and Data Access. Approve with Touch ID or your Mac password if asked.</p>
            <Button variant="outline" aria-disabled={Boolean(busy)} onClick={() => action("show-app")} className="h-auto min-h-9 whitespace-normal"><Package className="size-4" />{simulated ? "Simulate showing the current app" : "Show the current app in Finder"}</Button>
            <Button variant="outline" aria-disabled={Boolean(busy)} onClick={() => action("retry")}><Refresh className="size-4" />{busy === "claude-retry" ? "Checking connection…" : "Check & continue"}</Button>
          </AccordionContent>
        </AccordionItem>
      </Accordion>}
      {app.requestFailure?.action?.startsWith("claude-") && <p role="alert" className="text-sm text-destructive">Couldn’t open that step. Try again or follow the picture in the app yourself.</p>}
      <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
        {!access && <Button variant={developer ? "outline" : "default"} aria-disabled={Boolean(busy)} onClick={() => action("retry")} className="h-auto min-h-9 whitespace-normal">
          {busy === "claude-retry" ? <ActivityIcon className="size-4" /> : <Refresh className="size-4" />}
          {busy === "claude-retry" ? "Checking connection…" : "Check & continue"}
        </Button>}
        {access && <Button aria-disabled={Boolean(busy)} onClick={() => action("open-settings")} className="h-auto min-h-9 whitespace-normal">
          {busy === "claude-open-settings" ? <ActivityIcon className="size-4" /> : <ExternalLink className="size-4" />}
          {simulated ? "Simulate opening System Settings" : "Open System Settings"}
        </Button>}
        {developer && <Button aria-disabled={Boolean(busy)} onClick={() => action("retry")}><ExternalLink className="size-4" />{simulated ? "Simulate opening Claude" : "Open Claude"}</Button>}
      </div>
      {simulated && <p className="text-[11px] text-muted-foreground">Simulation only · No apps or macOS permissions are changed.</p>}
    </div>
  );
}
