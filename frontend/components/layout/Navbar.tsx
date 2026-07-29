"use client";

import { Bell, Search, UserCircle } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-20 bg-white border-b flex items-center justify-between px-8">

      <h1 className="text-3xl font-bold">

        Dashboard

      </h1>

      <div className="flex items-center gap-6">

        <Search className="cursor-pointer" />

        <Bell className="cursor-pointer" />

        <UserCircle size={34} />

      </div>
    </header>
  );
}