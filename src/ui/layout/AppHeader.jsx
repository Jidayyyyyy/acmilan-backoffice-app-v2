"use client";

import React from "react";
import { useDispatch } from "react-redux";

import { clearAuthToken } from "@/infrastructure/storage/tokenStorage";
import { clearToken } from "@/ui/store/authReducer";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AppHeader() {
  const dispatch = useDispatch();

  function onLogout() {
    clearAuthToken();
    dispatch(clearToken());
  }

  return (
    <header className="h-14 border-b bg-background flex items-center justify-between px-4">
      <div className="font-semibold">AC Milan Management Console</div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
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

