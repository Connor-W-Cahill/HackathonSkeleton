"use client";

import { useState, useEffect } from "react";
import { healthCheck } from "@/lib/api";

export default function Home() {
  const [status, setStatus] = useState<{
    api: "checking" | "connected" | "error";
    db: "checking" | "connected" | "error";
  }>({ api: "checking", db: "checking" });

  useEffect(() => {
    healthCheck()
      .then((data) => {
        setStatus({
          api: "connected",
          db: data.database === "connected" ? "connected" : "error",
        });
      })
      .catch(() => {
        setStatus({ api: "error", db: "error" });
      });
  }, []);

  const dot = (s: "checking" | "connected" | "error") =>
    s === "connected"
      ? "bg-green-500"
      : s === "error"
        ? "bg-red-500"
        : "bg-yellow-500 animate-pulse";

  return (
    <div className="flex flex-col items-center py-16">
      <h1 className="text-5xl font-bold tracking-tight mb-2 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
        RevolutionUC 2026
      </h1>
      <p className="text-gray-400 mb-12 text-lg">Stack is ready. Start building.</p>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 w-full max-w-md">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Service Status
        </h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Frontend (Next.js)</span>
            <span className="flex items-center gap-2 text-sm text-green-400">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Connected
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Backend (FastAPI)</span>
            <span className="flex items-center gap-2 text-sm">
              <span className={`w-2 h-2 rounded-full ${dot(status.api)}`} />
              <span
                className={
                  status.api === "connected"
                    ? "text-green-400"
                    : status.api === "error"
                      ? "text-red-400"
                      : "text-yellow-400"
                }
              >
                {status.api === "connected"
                  ? "Connected"
                  : status.api === "error"
                    ? "Not reachable"
                    : "Checking..."}
              </span>
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Database (Postgres)</span>
            <span className="flex items-center gap-2 text-sm">
              <span className={`w-2 h-2 rounded-full ${dot(status.db)}`} />
              <span
                className={
                  status.db === "connected"
                    ? "text-green-400"
                    : status.db === "error"
                      ? "text-red-400"
                      : "text-yellow-400"
                }
              >
                {status.db === "connected"
                  ? "Connected"
                  : status.db === "error"
                    ? "Not reachable"
                    : "Checking..."}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
