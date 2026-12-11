import { useCallback, useEffect, useRef, useState } from "react";
import { newer, rpc } from "./model";

const pendingKey = "rasta.pendingUpdateVersion";
const day = 86_400_000;

function loadPending(): string | null {
  try {
    const saved = localStorage.getItem(pendingKey);
    return saved && /^\d+\.\d+\.\d+$/.test(saved) ? saved : null;
  } catch { return null; }
}

/** Remember a display-only offer; downloads still use the authenticated service. */
export function useCoreUpdateNotice(currentVersion: string | undefined, busy: boolean, preparedVersion?: string) {
  const [discovered, setDiscovered] = useState(loadPending);
  const checking = useRef<Promise<string | null> | null>(null);
  const lastAttempt = useRef(0);
  const mounted = useRef(false);
  const busyRef = useRef(busy);
  busyRef.current = busy;
  const offeredVersion = !currentVersion ? null
    : newer(preparedVersion, currentVersion) && newer(preparedVersion, discovered || undefined) ? preparedVersion!
    : newer(discovered || undefined, currentVersion) ? discovered
    : newer(preparedVersion, currentVersion) ? preparedVersion! : null;

  useEffect(() => {
    if (!currentVersion) return;
    try {
      if (offeredVersion) localStorage.setItem(pendingKey, offeredVersion);
      else localStorage.removeItem(pendingKey);
    } catch { /* The current session still shows the pending update. */ }
  }, [currentVersion, offeredVersion]);

  const check = useCallback(() => {
    if (checking.current) return checking.current;
    lastAttempt.current = Date.now();
    const request = rpc({ action: "core-check" }).then(result => {
      const version = newer(result.version, currentVersion) ? result.version as string : null;
      if (mounted.current) setDiscovered(version);
      return version;
    });
    checking.current = request;
    void request.finally(() => { if (checking.current === request) checking.current = null; }).catch(() => {});
    return request;
  }, [currentVersion]);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  useEffect(() => {
    if (!currentVersion) return;
    const discover = () => {
      if (busyRef.current || newer(preparedVersion, currentVersion) || checking.current) return;
      if (!lastAttempt.current || Date.now() - lastAttempt.current >= day) void check().catch(() => {});
    };
    discover();
    const timer = window.setInterval(discover, 60_000);
    return () => window.clearInterval(timer);
  }, [check, currentVersion, preparedVersion]);

  return { offeredVersion, updateAvailable: Boolean(offeredVersion), check };
}
