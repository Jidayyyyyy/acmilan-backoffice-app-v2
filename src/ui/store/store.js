"use client";

import { combineReducers, compose, createStore } from "redux";

import { authReducer } from "@/ui/store/authReducer";

const rootReducer = combineReducers({
  auth: authReducer,
});

export function createAppStore() {
  const composeEnhancers =
    typeof window !== "undefined" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
      ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
      : compose;

  return createStore(rootReducer, composeEnhancers());
}

