import React from "react";
import { useDispatch } from "react-redux";

import { logout } from "@/application/auth/logout";
import { clearToken } from "@/ui/store/authReducer";

export function useLogout() {
  const dispatch = useDispatch();

  return React.useCallback(() => {
    logout();
    dispatch(clearToken());
  }, [dispatch]);
}

