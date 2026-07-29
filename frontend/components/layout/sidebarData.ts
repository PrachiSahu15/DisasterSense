import {
  LayoutDashboard,
  MapPinned,
  TriangleAlert,
  Brain,
  Hospital,
  Bell,
  FileText,
  Settings,
} from "lucide-react";

export const sidebarItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Live Map",
    href: "/map",
    icon: MapPinned,
  },
  {
    title: "Incidents",
    href: "/incidents",
    icon: TriangleAlert,
  },
  {
    title: "AI Analysis",
    href: "/ai-analysis",
    icon: Brain,
  },
  {
    title: "Resources",
    href: "/resources",
    icon: Hospital,
  },
  {
    title: "Alerts",
    href: "/alerts",
    icon: Bell,
  },
  {
    title: "Reports",
    href: "/reports",
    icon: FileText,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];