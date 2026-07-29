"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarItems } from "./sidebarData";
import { Activity } from "lucide-react";
import clsx from "clsx";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 h-screen bg-slate-900 text-white flex flex-col border-r border-slate-800">

      {/* Logo */}
      <div className="p-6 border-b border-slate-800">

        <h1 className="text-3xl font-bold">

          🌍 DisasterSense

        </h1>

        <p className="text-sm text-slate-400 mt-2">

          AI Disaster Monitoring

        </p>

      </div>

      {/* Navigation */}

      <nav className="flex-1 p-4 space-y-2">

        {sidebarItems.map((item) => {

          const Icon = item.icon;

          return (

            <Link
              key={item.title}
              href={item.href}
              className={clsx(
                "flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-300",
                pathname === item.href
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
            >
              <Icon size={22} />

              <span className="font-medium">

                {item.title}

              </span>

            </Link>

          );

        })}

      </nav>

      {/* Footer */}

      <div className="border-t border-slate-800 p-5">

        <div className="flex items-center gap-3">

          <Activity className="text-green-400" />

          <div>

            <p className="font-medium">

              Backend Online

            </p>

            <p className="text-xs text-slate-400">

              Version 1.0.0

            </p>

          </div>

        </div>

      </div>

    </aside>
  );
}