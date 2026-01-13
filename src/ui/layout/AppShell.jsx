"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { navItems } from "@/ui/navigation/navItems";
import { AppHeader } from "@/ui/layout/AppHeader";
import { AppSidebar } from "@/ui/layout/AppSidebar";
import { cn } from "@/lib/utils";

function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden border-b bg-background px-2 py-2">
      <div className="flex gap-2 overflow-auto">
        {navItems.map(({ href, label }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "whitespace-nowrap rounded-md px-3 py-2 text-sm",
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function AppShell({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader />
      <div className="flex flex-1">
        <AppSidebar />
        <div className="flex-1">
          <MobileNav />
          <main className="p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

