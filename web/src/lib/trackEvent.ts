"use client";

declare global {
  interface Window {
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, string> },
    ) => void;
    umami?: {
      track?: (eventName: string, data?: Record<string, string>) => void;
    };
  }
}

export function trackFunnelEvent(event: string, roleSlug?: string): void {
  if (typeof window === "undefined") return;

  try {
    const payload = JSON.stringify({
      event,
      roleSlug: roleSlug || undefined,
    });

    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/metrics", blob);
    } else {
      void fetch("/api/metrics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }

    if (typeof window.plausible === "function") {
      window.plausible(
        event,
        roleSlug ? { props: { roleSlug } } : undefined,
      );
    }

    if (window.umami && typeof window.umami.track === "function") {
      window.umami.track(event, roleSlug ? { roleSlug } : undefined);
    }
  } catch {
    // Analytics must never interrupt UX
  }
}
