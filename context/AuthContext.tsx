"use client";

import React, { createContext, useReducer } from "react";
import Cookies from "universal-cookie";

const cookies = new Cookies();

export const AuthContext = createContext<any>(null);

const initialState = {
  isAuthenticated: false,
  user: null,
  token: null,
};

const reducer = (state: any, action: any) => {
  switch (action.type) {
    case "LOGIN":
    case "LOGIN_SUCCESS": {
      const expires = new Date();
      expires.setDate(expires.getDate() + 30);

      // Save token in cookies (for 30 days)
      cookies.set("token", action.payload.token, { path: "/", expires });

      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
      };
    }

    case "LOGOUT": {
      cookies.remove("token", { path: "/" });
      localStorage.clear();
      return {
        ...initialState,
      };
    }

    default:
      return state;
  }
};

export const AuthContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AuthContext.Provider value={[state, dispatch]}>
      {children}
    </AuthContext.Provider>
  );
};
