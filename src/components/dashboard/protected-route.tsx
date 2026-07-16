"use client";

import type React from "react";

import { hasRole } from "@/lib/auth";
import { useRouter } from "next/navigation";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRoles?: string[];
}

export function ProtectedRoute({
  children,
  requiredRoles = [],
}: ProtectedRouteProps) {
  const router = useRouter();
  //   const { user, isLoading } = useAuth()
  const user = {
    id: "3",
    name: "Abu Rayhan",
    email: "user@example.com",
    role: "provider",
    password: "user123",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=user",
  };
  const isLoading = false;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    router.push("/login");
    return null;
  }

  if (requiredRoles.length > 0 && !hasRole(user.role, requiredRoles)) {
    router.push("/dashboard/unauthorized");
    return null;
  }

  return <>{children}</>;
}
