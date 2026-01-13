"use client";

import React from "react";

import { AcmLogo } from "@/ui/branding/AcmLogo";
import { useLoginForm } from "@/ui/auth/useLoginForm";
import { Button } from "@/Components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";

export default function LoginPage() {
  const {
    username,
    password,
    isSubmitting,
    canSubmit,
    onSubmit,
    onUsernameChange,
    onPasswordChange,
  } = useLoginForm({ redirectTo: "/motm" });

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <Card className="w-full max-w-md border-white/10">
        <CardHeader>
          <div className="flex flex-col items-center gap-3 text-center">
            <AcmLogo width={44} height={44} aria-hidden="true" focusable="false" />
            <div>
              <CardTitle>Login</CardTitle>
              <CardDescription>
                Sign in to access the backoffice.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={onSubmit}>
            <div className="grid gap-2">
              <Label htmlFor="username">Login</Label>
              <Input
                id="username"
                autoComplete="username"
                value={username}
                onChange={onUsernameChange}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={onPasswordChange}
              />
            </div>
            <Button type="submit" disabled={!canSubmit}>
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
