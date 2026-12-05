import { useCallback, useEffect, useRef, useState } from "react";
import { newer, rpc } from "./model";

const seenKey = "rasta.seenUpdateVersions";
const day = 86_400_000;

function loadSeen(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(seenKey) || "[]");
    return Array.isArray(saved) ? saved.filter((v): v is string => typeof v === "string") : [];
  } catch { return []; }
}

/** Discover silently; acknowledgement never downloads or installs a release. */
export function useCoreUpdateNotice(currentVersion: string | undefined, busy: boolean, settingsOpen: boolean, updateCard: HTMLElement | null, preparedVersion?: string) {
  const [discovered, setDiscovered] = useState<string | null>(null);
  const [seen, setSeen] = useState(loadSeen);
  const checking = useRef<Promise<string | null> | null>(null);
  const lastAttempt = useRef(0);
  const mounted = useRef(false);
  const busyRef = useRef(busy);
  busyRef.current = busy;
  const offeredVersion = newer(preparedVersion, currentVersion) && newer(preparedVersion, discovered || undefined) ? preparedVersion!
    : newer(discovered || undefined, currentVersion) ? discovered
    : newer(preparedVersion, currentVersion) ? preparedVersion! : null;
  const unread = Boolean(offeredVersion && !seen.includes(offeredVersion));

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

  useEffect(() => {
    if (!settingsOpen || !offeredVersion || !unread || !updateCard) return;
    let frame = 0;
    // A short settings window can scroll the update card out of sight.
    const observer = new IntersectionObserver(entries => {
      cancelAnimationFrame(frame);
      if (!entries.some(entry => entry.isIntersecting)) return;
      frame = requestAnimationFrame(() => {
        setSeen(previous => {
          const next = [...new Set([...previous, offeredVersion])].slice(-32);
          try { localStorage.setItem(seenKey, JSON.stringify(next)); } catch { /* Session acknowledgement still works. */ }
          return next;
        });
      });
    });
    observer.observe(updateCard);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [settingsOpen, offeredVersion, unread, updateCard]);

  return { offeredVersion, unread, check };
}
