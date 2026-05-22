"use client";

import { requestSheetsToken } from "@/lib/google";
import { useAppStore } from "@/store/use-app-store";

export function useAuth() {
  const { token, setToken } = useAppStore();

  async function login() {
    const accessToken = await requestSheetsToken();
    setToken(accessToken);
    localStorage.setItem("artha_token", accessToken);
    return accessToken;
  }

  function restore() {
    const t = localStorage.getItem("artha_token");
    if (t) setToken(t);
  }

  function logout() {
    localStorage.removeItem("artha_token");
    localStorage.removeItem("artha_sheet_id");
    localStorage.removeItem("artha_sheet_name");
    setToken(null);
  }

  return { token, login, restore, logout };
}
