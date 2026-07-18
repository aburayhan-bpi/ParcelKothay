"use client";

import {
  useGetAnalyticsQuery,
  usePingAnalyticsMutation,
  useVisitAnalyticsMutation,
} from "@/redux/api/analyticsApi";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function LiveCounter() {
  const [isMounted, setIsMounted] = useState(false);

  // Setup mutations
  const [pingAnalytics] = usePingAnalyticsMutation();
  const [visitAnalytics] = useVisitAnalyticsMutation();

  // RTK Query with automatic polling every 10 seconds!
  const { data } = useGetAnalyticsQuery(undefined, {
    pollingInterval: 10000,
  });

  useEffect(() => {
    // Avoid synchronous setState warning by pushing to next tick
    const timer = setTimeout(() => setIsMounted(true), 0);

    // 1. Generate or retrieve a unique visitor ID for this browser
    let vId = localStorage.getItem("pk_visitor_id");
    if (!vId) {
      vId = Math.random().toString(36).substring(2, 15);
      localStorage.setItem("pk_visitor_id", vId);

      // 2. Register a new unique visit if they didn't have an ID
      visitAnalytics({ visitorId: vId }).catch(console.error);
    }

    // 3. Immediately ping active status
    pingAnalytics({ visitorId: vId }).catch(console.error);

    // 4. Ping every 10s using interval
    const pingInterval = setInterval(() => {
      pingAnalytics({ visitorId: vId as string }).catch(console.error);
    }, 10000);

    return () => {
      clearTimeout(timer);
      clearInterval(pingInterval);
    };
  }, [pingAnalytics, visitAnalytics]);

  // Fallbacks if data hasn't loaded yet
  const activeUsers = data?.activeUsers ? Math.max(1, data.activeUsers) : 1;
  const totalVisits = data?.totalVisits || 0;
  const todayVisits = data?.todayVisits || 0;

  if (!isMounted) return null;

  return (
    <div className="flex items-center justify-center space-x-4 py-1 text-[11px] sm:text-xs font-medium text-slate-500 w-fit opacity-80 hover:opacity-100 transition-opacity">
      {/* Active Users */}
      <div className="flex items-center space-x-2">
        <span className="relative flex h-2 w-2">
          <motion.span
            animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
          ></motion.span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
        </span>
        <span className="tracking-wide whitespace-nowrap">
          <strong className="text-slate-800 font-bold">{activeUsers}</strong> Active
        </span>
      </div>

      <div className="w-[1px] h-3 bg-slate-300"></div>

      {/* Today Visits */}
      <div className="flex items-center space-x-1.5 whitespace-nowrap">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-3.5 h-3.5 text-blue-500"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
        <span className="tracking-wide">
          <strong className="text-slate-800 font-bold">{todayVisits.toLocaleString()}</strong> Today
        </span>
      </div>

      <div className="w-[1px] h-3 bg-slate-300"></div>

      {/* Total Visits */}
      <div className="flex items-center space-x-1.5 whitespace-nowrap">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-3.5 h-3.5 text-purple-500"
        >
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <span className="tracking-wide">
          <strong className="text-slate-800 font-bold">{totalVisits.toLocaleString()}</strong> Total
        </span>
      </div>
    </div>
  );
}
