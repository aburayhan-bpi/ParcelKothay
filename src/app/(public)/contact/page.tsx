/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, Mail, MapPin, Send } from "lucide-react";
import React, { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    trackingNumber: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        setIsSuccess(true);
      } else {
        setErrorMsg(data.message || "Failed to send message.");
      }
    } catch (err) {
      setErrorMsg("An unexpected error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-background flex flex-col pb-20">
      {/* Header Section */}
      <div className="w-full bg-background py-16 z-10 border-b border-border">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight mb-4 tracking-tight">
              Get in Touch
            </h1>
            <p className="text-lg text-slate-500 mb-2 max-w-2xl font-medium">
              Having trouble with a tracking number or need enterprise support?
            </p>
            <p className="text-md text-primary font-semibold">
              Our support team is here to help you 24/7.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 max-w-6xl mt-12 flex flex-col lg:flex-row gap-10 items-start">
        {/* Contact Form (Left) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full lg:w-2/3 bg-white border border-border rounded-xl shadow-sm p-8 md:p-10"
        >
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Message Sent Successfully!
                </h2>
                <p className="text-slate-500 mb-8 max-w-md">
                  Thank you for reaching out. A member of the ParcelKothay
                  support team will get back to you shortly.
                </p>
                <Button
                  onClick={() => {
                    setIsSuccess(false);
                    setFormData({
                      name: "",
                      email: "",
                      trackingNumber: "",
                      message: "",
                    });
                  }}
                  variant="outline"
                  className="hover:cursor-pointer"
                >
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">
                      Full Name
                    </label>
                    <Input
                      name="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-background h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-background h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground flex items-center justify-between">
                    <span>Tracking Number</span>
                    <span className="text-xs text-slate-400 font-normal">
                      (Optional)
                    </span>
                  </label>
                  <Input
                    name="trackingNumber"
                    placeholder="e.g. BR005659890MG"
                    value={formData.trackingNumber}
                    onChange={handleChange}
                    className="bg-background h-12 font-mono uppercase"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">
                    Your Message
                  </label>
                  <Textarea
                    name="message"
                    placeholder="How can we help you today?"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="bg-background min-h-[150px] resize-y p-4"
                  />
                </div>

                {errorMsg && (
                  <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm font-medium border border-red-100">
                    {errorMsg}
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-14 bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-lg shadow-md hover:cursor-pointer mt-2"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-5 h-5" /> Send Message
                    </span>
                  )}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Sidebar Information (Right) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full lg:w-1/3 flex flex-col gap-6"
        >
          {/* Card 1: Email */}
          <div className="bg-white border border-border p-6 rounded-xl shadow-sm flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg shrink-0">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-1">Email Support</h3>
              <p className="text-sm text-slate-500 mb-2">
                Our team usually responds within 2 hours during business days.
              </p>
              <a
                href="mailto:hello@parcelkothay.com"
                className="text-primary font-semibold text-sm hover:underline hover:cursor-pointer"
              >
                hello@parcelkothay.com
              </a>
            </div>
          </div>

          {/* Card 2: Location */}
          <div className="bg-white border border-border p-6 rounded-xl shadow-sm flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg shrink-0">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-1">Headquarters</h3>
              <p className="text-sm text-slate-500">
                123 Logistics Avenue, Tech District
                <br />
                Dhaka, Bangladesh 1212
              </p>
            </div>
          </div>

          {/* Card 3: Hours */}
          <div className="bg-white border border-border p-6 rounded-xl shadow-sm flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg shrink-0">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-1">Business Hours</h3>
              <p className="text-sm text-slate-500">
                Monday - Friday: 9:00 AM - 6:00 PM
                <br />
                Saturday - Sunday: Closed
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
