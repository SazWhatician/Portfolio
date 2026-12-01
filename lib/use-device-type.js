"use client";

import { useEffect, useState } from "react";

/**
 * Reliably detects mobile / tablet touch devices vs desktop systems.
 * Uses coarse-pointer capability, fine-pointer absence (to avoid flagging
 * touch laptops), userAgent hints, and mobile viewport heuristics.
 */
export function detectMobileDevice() {
  if (typeof window === "undefined") return false;

  const hasCoarse = window.matchMedia?.("(pointer: coarse)")?.matches ?? false;
  const hasFine = window.matchMedia?.("(any-pointer: fine)")?.matches ?? false;
  const isNarrow = window.innerWidth < 768;
  const hasTouch =
    "ontouchstart" in window || (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0);

  const uaMobile =
    typeof navigator !== "undefined" &&
    Boolean(
      navigator.userAgentData?.mobile ||
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent || ""
        )
    );

  // Mobile phones & tablets (plus DevTools mobile simulators):
  // Touch laptops with mouse/trackpad have hasFine === true and wide viewports, so they stay desktop.
  return Boolean(uaMobile || (hasCoarse && !hasFine) || (isNarrow && (hasCoarse || hasTouch)));
}

/**
 * React hook returning live { isMobile, isDesktop, isReady } after client mount.
 */
export function useDeviceType() {
  const [state, setState] = useState({
    isMobile: false,
    isDesktop: true,
    isReady: false,
  });

  useEffect(() => {
    const update = () => {
      const mobile = detectMobileDevice();
      setState({
        isMobile: mobile,
        isDesktop: !mobile,
        isReady: true,
      });
    };

    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return state;
}
