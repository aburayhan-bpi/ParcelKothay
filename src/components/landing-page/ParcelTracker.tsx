"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLazyGetTrackingInfoQuery } from "@/redux/api/trackingApi";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  Truck,
} from "lucide-react";
import React, { useState } from "react";

export const ParcelTracker = () => {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [triggerTracking, { data, isFetching, isError }] =
    useLazyGetTrackingInfoQuery();

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      triggerTracking(trackingNumber.trim());
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return {
      date: d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      time: d.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }),
    };
  };

  const formatSidebarDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-background flex flex-col pb-20">
      {/* Enterprise Hero Section */}
      <div className="w-full bg-background py-16 md:py-24 z-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4 tracking-tight">
              Track Your Shipment
            </h1>
            <p className="text-lg text-gray-500 mb-8 max-w-2xl font-medium">
              Real-time updates for over 1,200+ international carriers including
              AliExpress and Amazon.
            </p>

            <form
              onSubmit={handleTrack}
              className="w-full max-w-2xl flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1 shadow-sm rounded-lg">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <Search className="h-5 w-5" />
                </div>
                <Input
                  type="search"
                  placeholder="Enter Tracking Number..."
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="w-full h-14 pl-12 pr-4 bg-white border-gray-300 text-gray-900 text-lg rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary transition-colors shadow-none"
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={isFetching || !trackingNumber.trim()}
                className="h-14 px-8 bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-lg shadow-md w-full sm:w-auto transition-transform active:scale-95 hover:cursor-pointer"
              >
                {isFetching ? (
                  "Tracking..."
                ) : (
                  <span className="flex items-center gap-2">
                    Track <ArrowRight className="w-5 h-5" />
                  </span>
                )}
              </Button>
            </form>

            {/* Error Message */}
            <AnimatePresence>
              {isError && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: 24 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  className="overflow-hidden w-full max-w-2xl"
                >
                  <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-left">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold">Shipment Not Found</h4>
                      <p className="text-sm mt-1 text-red-600">
                        We could not find any tracking information for this
                        number. Please verify the number and try again.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Wireframe Results Section */}
      <AnimatePresence mode="wait">
        {data?.success && data.data && !isFetching && !isError && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="container mx-auto px-4 max-w-6xl mt-10 flex flex-col lg:flex-row gap-6 items-start"
          >
            {/* Left Column: Progress & Timeline */}
            <div className="w-full lg:w-2/3 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              {/* Premium Progress Header */}
              <div className="p-8 md:p-12 border-b border-gray-100 bg-white">
                <div className="flex flex-col items-center justify-center text-center mb-10">
                  <div
                    className={`inline-flex items-center justify-center p-3 rounded-2xl mb-4 ${
                      data.data.status === "Delivered"
                        ? "bg-green-100 text-green-600"
                        : data.data.status === "Exception"
                          ? "bg-destructive/10 text-destructive"
                          : "bg-accent text-primary"
                    }`}
                  >
                    {data.data.status === "Delivered" ? (
                      <CheckCircle2 className="w-8 h-8" />
                    ) : data.data.status === "Exception" ? (
                      <AlertTriangle className="w-8 h-8" />
                    ) : (
                      <Truck className="w-8 h-8" />
                    )}
                  </div>
                  <h2
                    className={`text-3xl font-extrabold tracking-tight ${
                      data.data.status === "Delivered"
                        ? "text-green-600"
                        : data.data.status === "Exception"
                          ? "text-destructive"
                          : "text-primary"
                    }`}
                  >
                    {data.data.status}
                  </h2>
                  <p className="text-gray-500 font-medium mt-2">
                    {data.data.status === "Delivered"
                      ? "Your package has been safely delivered."
                      : data.data.status === "Out for Delivery"
                        ? "Arriving today! Keep an eye out for your courier."
                        : data.data.estimatedDelivery
                          ? `Estimated delivery by ${formatSidebarDate(data.data.estimatedDelivery)}`
                          : data.data.timeInTransit && data.data.timeInTransit !== "-" && data.data.timeInTransit !== "Pending"
                            ? `Time in transit: ${data.data.timeInTransit}`
                            : "Tracking journey in progress..."}
                  </p>
                </div>

                {/* Milestone Stepper */}
                <div className="relative w-full max-w-2xl mx-auto pb-10">
                  {/* Background Track */}
                  <div className="absolute top-[12px] left-0 w-full h-1 bg-gray-100 rounded-full"></div>

                  {/* Active Track */}
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${data.data.progress}%` }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className={`absolute top-[12px] left-0 h-1 rounded-full z-0 ${
                      data.data.status === "Delivered"
                        ? "bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.5)]"
                        : data.data.status === "Exception"
                          ? "bg-destructive shadow-[0_0_6px_rgba(239,68,68,0.5)]"
                          : "bg-primary shadow-[0_0_6px_rgba(37,99,235,0.5)]"
                    }`}
                  />

                  {/* Nodes */}
                  <div className="relative flex justify-between w-full z-10">
                    {[
                      { label: "Picked Up", threshold: 25 },
                      { label: "In Transit", threshold: 50 },
                      { label: "Out for Delivery", threshold: 75 },
                      { label: "Delivered", threshold: 100 },
                    ].map((step, idx) => {
                      const isCompleted = data.data!.progress >= step.threshold;
                      const isCurrent =
                        data.data!.progress >
                          (idx === 0 ? 0 : [25, 50, 75, 100][idx - 1]) &&
                        data.data!.progress <= step.threshold;

                      return (
                        <div
                          key={idx}
                          className="relative flex flex-col items-center"
                        >
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              delay: 0.5 + idx * 0.1,
                              type: "spring",
                            }}
                            className={`w-7 h-7 rounded-full flex items-center justify-center relative z-10 transition-colors duration-500 ${
                              isCompleted
                                ? data.data!.status === "Delivered"
                                  ? "bg-green-500"
                                  : "bg-primary"
                                : "bg-muted border-[4px] border-white"
                            }`}
                          >
                            {isCompleted && (
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            )}
                          </motion.div>
                          
                          <div className="absolute top-9 left-1/2 -translate-x-1/2 w-[75px] sm:w-[100px] text-center">
                            <span
                              className={`text-[9px] sm:text-xs font-bold uppercase tracking-wider leading-tight sm:leading-normal block ${
                                isCompleted || isCurrent
                                  ? "text-gray-900"
                                  : "text-gray-400"
                              }`}
                            >
                              {step.label}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Timeline Section */}
              <div className="p-6 md:p-8">
                <div className="space-y-0 relative">
                  {data.data?.events?.map((event, index) => {
                    const { date, time } = formatDate(event.time);
                    const isFirst = index === 0;
                    const isLast = index === (data.data?.events?.length || 0) - 1;

                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.3 + index * 0.1,
                          ease: "easeOut",
                        }}
                        className="relative flex gap-4 md:gap-6"
                      >
                        {/* Timeline Graphic (Left) */}
                        <div className="relative flex flex-col items-center ml-2">
                          {isFirst ? (
                            <div className="relative mt-2 flex h-4 w-4 items-center justify-center z-10">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                            </div>
                          ) : (
                            <div className="mt-2 h-3 w-3 rounded-full bg-gray-300 border-2 border-white z-10" />
                          )}

                          {/* Connecting Line */}
                          {!isLast && (
                            <div className="w-px h-full bg-gray-200 mt-1 flex-grow min-h-[4rem]" />
                          )}
                        </div>

                        {/* Content (Right Side) */}
                        <div className="flex-1 pb-8 pl-2">
                          <div
                            className={`p-4 md:p-5 rounded-xl border transition-all ${
                              isFirst
                                ? "bg-accent border-accent/50 shadow-sm"
                                : "bg-white border-border hover:border-gray-200 hover:bg-muted/50"
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                              <div className="flex-1">
                                <h4
                                  className={`text-base font-bold ${isFirst ? "text-gray-900" : "text-gray-700"}`}
                                >
                                  {event.status}
                                </h4>
                                <p className="text-sm mt-1 text-gray-600 leading-relaxed">
                                  {event.description}
                                </p>

                                {event.location && (
                                  <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-gray-500">
                                    <MapPin className="w-3.5 h-3.5" />
                                    {event.location}
                                  </div>
                                )}
                              </div>
                              <div className="text-left sm:text-right shrink-0 mt-2 sm:mt-0">
                                <p className="text-sm font-semibold text-gray-900">
                                  {date}
                                </p>
                                <p className="text-xs font-medium text-gray-500 mt-0.5">
                                  {time}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Sidebar Specs */}
            <div className="w-full lg:w-1/3 flex flex-col gap-6">
              {/* Courier Logo Placeholder Box */}
              <div className="w-full bg-gray-100 border border-gray-200 rounded-xl h-32 flex items-center justify-center p-4">
                <span className="text-gray-400 font-semibold text-sm uppercase tracking-widest">
                  Courier Logo
                </span>
              </div>

              {/* Specs List */}
              <div className="w-full bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <ul className="divide-y divide-gray-100 flex flex-col">
                  <li className="py-3 flex items-center justify-between gap-4">
                    <span className="text-sm text-gray-500 font-medium">
                      Tracking number
                    </span>
                    <span className="text-sm font-bold text-gray-900 break-all text-right">
                      {data.data.trackingNumber}
                    </span>
                  </li>

                  <li className="py-3 flex items-center justify-between gap-4">
                    <span className="text-sm text-gray-500 font-medium">
                      Last mile tracking number
                    </span>
                    <span className="text-sm font-semibold text-gray-800 text-right">
                      {data.data.lastMileTrackingNumber || "-"}
                    </span>
                  </li>

                  <li className="py-3 flex items-center justify-between gap-4">
                    <span className="text-sm text-gray-500 font-medium">
                      Origin country
                    </span>
                    <span className="text-sm font-semibold text-gray-800 text-right">
                      {data.data.originCountry || "-"}
                    </span>
                  </li>

                  <li className="py-3 flex items-center justify-between gap-4">
                    <span className="text-sm text-gray-500 font-medium">
                      Destination country
                    </span>
                    <span className="text-sm font-semibold text-gray-800 text-right">
                      {data.data.destinationCountry || "-"}
                    </span>
                  </li>

                  <li className="py-3 flex items-center justify-between gap-4">
                    <span className="text-sm text-gray-500 font-medium">
                      Shipping carrier(s)
                    </span>
                    <span className="text-sm font-semibold text-gray-800 text-right">
                      {data.data.shippingCarriers?.join(", ") || "-"}
                    </span>
                  </li>

                  <li className="py-3 flex items-center justify-between gap-4">
                    <span className="text-sm text-gray-500 font-medium">
                      Time in transit
                    </span>
                    <span className="text-sm font-semibold text-gray-800 text-right">
                      {data.data.timeInTransit || "-"}
                    </span>
                  </li>

                  <li className="py-3 flex items-center justify-between gap-4">
                    <span className="text-sm text-gray-500 font-medium">
                      Shipping date
                    </span>
                    <span className="text-sm font-semibold text-gray-800 text-right text-xs">
                      {formatSidebarDate(data.data.shippingDate)}
                    </span>
                  </li>

                  <li className="py-3 flex items-center justify-between gap-4">
                    <span className="text-sm text-gray-500 font-medium">
                      Delivery date
                    </span>
                    <span className="text-sm font-semibold text-gray-800 text-right text-xs">
                      {formatSidebarDate(data.data.deliveryDate)}
                    </span>
                  </li>

                  <li className="py-3 flex items-center justify-between gap-4">
                    <span className="text-sm text-gray-500 font-medium">
                      Estimated delivery
                    </span>
                    <span className="text-sm font-semibold text-gray-800 text-right text-xs">
                      {formatSidebarDate(data.data.estimatedDelivery)}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
