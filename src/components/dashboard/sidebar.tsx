"use client";

import type React from "react";

import { SIDEBAR_ITEMS, WEBSITE_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Icons } from "@/utils/icons";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoutButton } from "./LogoutButton";

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, isCollapsed, onClose }: SidebarProps) {
  const pathname = usePathname();
  const userFromPathname = pathname.split("/")[2];

  const user = {
    role: userFromPathname?.toUpperCase() || "ADMIN",
  };

  const visibleItems = SIDEBAR_ITEMS.filter((item) =>
    item.roles.includes(user?.role || ""),
  );

  const getIcon = (iconName: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      // Admin Dashboard
      HiUserGroup: <Icons.HiUserGroup className="w-5 h-5" />, // Page: User Management
      IoWallet: <Icons.IoWallet className="w-5 h-5" />, // Page: Plan Management
      HiNewspaper: <Icons.HiNewspaper className="w-5 h-5" />, // Page: Revenue & Billing Info
      HiClipboardDocumentList: (
        <Icons.HiClipboardDocumentList className="w-5 h-5" />
      ), // Page: Edit Policy & Agreement
      IoSettingsSharp: <Icons.IoSettingsSharp className="w-5 h-5" />, // Page: Admin Settings - User Dashboard + Admin Dashboard

      // User Dashboard
      TbLayoutDashboardFilled: (
        <Icons.TbLayoutDashboardFilled className="w-5 h-5" />
      ), // Page: User Home
      FaBookmark: <Icons.FaBookmark className="w-5 h-5" />, // Page: User Watchlist
      TbBellRingingFilled: <Icons.TbBellRingingFilled className="w-5 h-5" />, // Page: User Alerts
      //   IoSettingsSharp: <Icons.IoSettingsSharp className="w-5 h-5" />, // Page: User Settings
    };
    return iconMap[iconName];
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm lg:hidden z-30 hover:cursor-pointer"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 h-screen bg-sidebar",
          "transition-all duration-300 z-40",
          "lg:relative lg:z-0 border-r border-sidebar-border shadow-[2px_0_8px_rgba(0,0,0,0.01)]",
          isOpen ? "w-64" : "-translate-x-full lg:translate-x-0",
          isCollapsed ? "lg:w-20" : "lg:w-64",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo area */}
          <div className="h-20 flex flex-col items-center justify-center gap-2 px-6 border-b border-sidebar-border">
            <Link
              href="/dashboard/admin"
              className="flex flex-col items-center justify-center cursor-pointer"
            >
              <Image
                src={WEBSITE_DETAILS.SITE_LOGO}
                alt={WEBSITE_DETAILS.SITE_NAME}
                width={isCollapsed ? 36 : 70}
                height={isCollapsed ? 36 : 70}
                priority
                draggable={false}
                className="object-contain transition-all duration-300"
              />
            </Link>
          </div>

          {/* Nav links */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-4 custom-scrollbar">
            <div className="space-y-0.5">
              {visibleItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      onClose();
                    }}
                    title={isCollapsed ? item.label : undefined}
                    className={cn(
                      "group flex items-center mb-1 gap-3.5 px-4 py-2.5 rounded-xl transition-all duration-200 ease-out cursor-pointer relative overflow-hidden border-0",
                      "text-sm font-medium",
                      isActive
                        ? "bg-brand/20 border-l border-foreground/50 backdrop-blur-lg text-brand shadow-md shadow-brand/20"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                      isCollapsed && "lg:justify-center lg:px-0",
                    )}
                  >
                    <span
                      className={cn(
                        "shrink-0 transition-all duration-200 group-hover:scale-105",
                        isActive
                          ? "text-brand"
                          : "text-muted-foreground group-hover:text-foreground",
                      )}
                    >
                      {getIcon(item.icon)}
                    </span>
                    {!isCollapsed && (
                      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                        {item.label}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* User profile / Active Workspace details */}
          <div className="p-3 mt-auto border-t border-sidebar-border bg-sidebar-accent/20 flex flex-col gap-3">
            {user.role === "USER" && (
              <Link
                href="/dashboard/user/subscription"
                onClick={onClose}
                className={cn(
                  "flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-semibold transition-all cursor-pointer shadow-[0_0_15px_rgba(255,212,81,0.2)]",
                  "golden-gradient-card border-none! text-background hover:opacity-90 transition-all duration-200",
                  isCollapsed ? "px-2" : "px-4",
                )}
                title={isCollapsed ? "Get Premium" : undefined}
              >
                <Icons.PiCrownSimpleFill className="w-5 h-5 shrink-0" />
                {!isCollapsed && <span>Get Premium</span>}
              </Link>
            )}
            <LogoutButton isCollapsed={isCollapsed} />
          </div>
        </div>
      </aside>
    </>
  );
}
