"use client";

import { useEffect, useRef, useState } from "react";

export function ContentProtection() {
  const [notice, setNotice] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const warn = (message: string) => {
      setNotice(message);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setNotice(""), 2600);
    };
    const isProtected = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest(".protected-art"));
    const contextMenu = (event: MouseEvent) => {
      if (!isProtected(event.target)) return;
      event.preventDefault();
      warn("Protected preview — downloading is disabled.");
    };
    const dragStart = (event: DragEvent) => {
      if (!isProtected(event.target)) return;
      event.preventDefault();
      warn("Protected preview — dragging is disabled.");
    };
    const keyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && ["s", "p", "u"].includes(key)) {
        event.preventDefault();
        warn("Saving and printing protected previews is disabled.");
      } else if (event.key === "PrintScreen") {
        warn("Screenshots cannot be technically prevented; this preview is visibly and permanently watermarked.");
      }
    };
    document.addEventListener("contextmenu", contextMenu);
    document.addEventListener("dragstart", dragStart);
    document.addEventListener("keydown", keyDown);
    return () => {
      document.removeEventListener("contextmenu", contextMenu);
      document.removeEventListener("dragstart", dragStart);
      document.removeEventListener("keydown", keyDown);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return <div className={`protection-notice ${notice ? "visible" : ""}`} role="status" aria-live="polite">{notice}</div>;
}
