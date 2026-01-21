"use client";

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import { login as loginUseCase, loginToMotmVotes } from "@/application/auth/login";
import {
  clearAuthToken,
  clearMotmVotesToken,
  setAuthToken,
  setMotmVotesToken,
} from "@/infrastructure/storage/tokenStorage";
import { setToken } from "@/ui/store/authReducer";
import { toast } from "@/Components/ui/use-toast";

export function useLoginForm({ redirectTo = "/motm" } = {}) {
  const dispatch = useDispatch();
  const router = useRouter();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (isAuthenticated) router.replace(redirectTo);
  }, [isAuthenticated, redirectTo, router]);

  const canSubmit = React.useMemo(() => {
    return (
      username.trim().length > 0 &&
      password.trim().length > 0 &&
      !isSubmitting
    );
  }, [username, password, isSubmitting]);

  const onUsernameChange = React.useCallback((e) => {
    setUsername(e.target.value);
  }, []);

  const onPasswordChange = React.useCallback((e) => {
    setPassword(e.target.value);
  }, []);

  const onSubmit = React.useCallback(
    async (e) => {
      e.preventDefault();
      if (!canSubmit) return;

      setIsSubmitting(true);
      try {
        const session = await loginUseCase({ username, password });
        const motmVotesToken = await loginToMotmVotes({ username, password });
        setAuthToken(session.token);
        setMotmVotesToken(motmVotesToken);
        dispatch(setToken(session.token));
        router.replace(redirectTo);
      } catch (error) {
        clearAuthToken();
        clearMotmVotesToken();
        toast({
          variant: "destructive",
          title: "Login failed",
          description:
            error instanceof Error ? error.message : "Something went wrong.",
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [canSubmit, dispatch, password, redirectTo, router, username]
  );

  return {
    username,
    password,
    isSubmitting,
    canSubmit,
    onSubmit,
    onUsernameChange,
    onPasswordChange,
  };
}

