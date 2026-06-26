"use client";

import React, { createContext, useContext, useState, useRef, useEffect } from "react";

const TooltipContext = createContext<{ open: boolean; setOpen: (v: boolean) => void } | null>(null);

export function TooltipProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function Tooltip({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <TooltipContext.Provider value={{ open, setOpen }}>
      <div style={{ position: "relative", display: "inline-block" }} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
        {children}
      </div>
    </TooltipContext.Provider>
  );
}

export function TooltipTrigger({ children, asChild }: { children: React.ReactNode; asChild?: boolean }) {
  return <>{children}</>;
}

export function TooltipContent({ children, className }: { children: React.ReactNode; className?: string }) {
  const ctx = useContext(TooltipContext);
  if (!ctx || !ctx.open) return null;
  return (
    <div className={className} style={{ position: "absolute", bottom: "calc(100% + 6px)", left: "50%", transform: "translateX(-50%)", background: "#1f2937", color: "#fff", fontSize: 12, padding: "4px 8px", borderRadius: 4, whiteSpace: "nowrap", zIndex: 50, pointerEvents: "none" }}>
      {children}
      <div style={{ position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)", width: 0, height: 0, borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderTop: "4px solid #1f2937" }} />
    </div>
  );
}
