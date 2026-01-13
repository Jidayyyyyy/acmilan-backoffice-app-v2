"use client";

import React from "react";
import Link from "next/link";

import { AcmLogo } from "@/ui/branding/AcmLogo";
import { useLogout } from "@/ui/auth/useLogout";
import { Button } from "@/Components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";

export function AppHeader() {
  const onLogout = useLogout();

  return (
    <header className="h-14 border-b border-white/10 bg-black text-white flex items-center justify-between px-4">
      <Link href="/motm" className="flex items-center gap-3 min-w-0">
        <span className="bg-white rounded-full p-1 flex items-center justify-center shrink-0">
          <AcmLogo
            width={28}
            height={28}
            aria-hidden="true"
            focusable="false"
          />
        </span>
        <span className="font-semibold truncate">AC Milan Management Console</span>
      </Link>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:text-white hover:bg-white/10"
          >
            Account
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={onLogout}>Logout</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
