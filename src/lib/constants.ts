export const SIDEBAR_ITEMS = [
  // --------------------------------------------------------------------------
  // ADMIN DASHBOARD -  Dashboard(Root), User Management, Plan Management,  Revenue & Billing Info, Edit Policy & Agreement, Admin Settings
  // --------------------------------------------------------------------------

  {
    id: "admin-users",
    label: "User Management",
    href: "/dashboard/admin/users",
    icon: "HiUserGroup", // Page: User Management
    roles: ["ADMIN"],
  },
  {
    id: "admin-dashboard",
    label: "Plan Management",
    href: "/dashboard/admin/plan-management",
    icon: "IoWallet", // Page: Plan Management
    roles: ["ADMIN"],
  },
  {
    id: "admin-subscriptions",
    label: "Revenue & Billing Info",
    href: "/dashboard/admin/revenue-billing-info",
    icon: "HiNewspaper", // Page: Revenue & Billing Info
    roles: ["ADMIN"],
  },
  {
    id: "admin-policy",
    label: "Edit Policy & Agreement",
    href: "/dashboard/admin/edit-policy-agreement",
    icon: "HiClipboardDocumentList", // Page: Edit Policy & Agreement
    roles: ["ADMIN"],
  },
  {
    id: "admin-settings",
    label: "Admin Settings",
    href: "/dashboard/admin/settings",
    icon: "IoSettingsSharp", // Page: Admin Settings
    roles: ["ADMIN"],
  },

  // --------------------------------------------------------------------------
  // USER DASHBOARD -  Dashboard(Root), Watchlist, Alerts, Settings, etc
  // --------------------------------------------------------------------------
  {
    id: "user-dashboard",
    label: "Dashboard",
    href: "/dashboard/user",
    icon: "TbLayoutDashboardFilled", // Page: User Home
    roles: ["USER"],
  },
  {
    id: "user-watchlist",
    label: "Watchlist",
    href: "/dashboard/user/watchlist",
    icon: "FaBookmark", // Page: User Watchlist
    roles: ["USER"],
  },
  {
    id: "user-alerts",
    label: "Alerts",
    href: "/dashboard/user/alerts",
    icon: "TbBellRingingFilled", // Page: User Alerts
    roles: ["USER"],
  },
  {
    id: "user-settings",
    label: "Settings",
    href: "/dashboard/user/settings",
    icon: "IoSettingsSharp", // Page: User Settings
    roles: ["USER"],
  },
];

// website details like name, url, logo , etc
// THIS IS A WORKFLOW-DRIVEN B2B SAAS PLATFORM FOR AUDIT, COMPLIANCE AND SCORING.
export const WEBSITE_DETAILS = {
  SITE_NAME: "ParcelKothay",
  SITE_SHORTNAME: "ParcelKothay",
  SITE_ONLY_NAME: "ParcelKothay",
  SITE_DESCRIPTION: "Global Logistics and Package Tracking Platform",
  SITE_DESC: "Parcel Tracking Platform",
  SITE_DASHBOARD_TITLE: "ParcelKothay — Tracker",
  SITE_DASHBOARD_SUBTITLE: "REAL-TIME PARCEL TRACKING",
  SITE_LOGO: "/brand-logo.png",
  SITE_FAVICON: "/logo.png",
  AVATAR1: "/placeholder/avatar1.jpg",
  AVATAR2: "/placeholder/avatar2.jpg",
};

export const paginationLimit = 25;

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Feature", href: "/#feature" },
  { name: "Review", href: "/#review" },
  { name: "Pricing", href: "/#pricing" },
  { name: "Contact", href: "/contact" },
];
