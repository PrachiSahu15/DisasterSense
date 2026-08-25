import {
  LayoutDashboard,
  MapPinned,
  TriangleAlert,
  Brain,
  Hospital,
  Bell,
  FileText,
  Settings,
  Activity,
  Radio,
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
    title: "Disaster Intelligence",
    href: "/intelligence",
    icon: Radio,
  },
  {
    title: "Early Detection",
    href: "/early-detection",
    icon: Activity,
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