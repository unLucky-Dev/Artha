import { GOOGLE_SHEETS_SCOPE } from "@/config/constants";

type TokenResponse = { access_token?: string; error?: string };

type TokenClient = {
  requestAccessToken: (opts?: { prompt?: string }) => void;
};

type GoogleOAuth = {
  accounts: {
    oauth2: {
      initTokenClient: (cfg: {
        client_id: string;
        scope: string;
        callback: (resp: TokenResponse) => void;
      }) => TokenClient;
    };
  };
};

declare global {
  interface Window {
    google?: GoogleOAuth;
  }
}

let tokenClient: TokenClient | undefined;

export async function loadGoogleIdentityScript() {
  if (typeof window === "undefined") return;
  if (window.google?.accounts?.oauth2) return;

  await new Promise<void>((resolve, reject) => {
    const existing = document.getElementById("gsi-client");
    if (existing) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.id = "gsi-client";
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Google Identity script"));
    document.head.appendChild(script);
  });
}

export async function requestSheetsToken() {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  if (!clientId) throw new Error("NEXT_PUBLIC_GOOGLE_CLIENT_ID is missing");

  await loadGoogleIdentityScript();

  return new Promise<string>((resolve, reject) => {
    tokenClient = window.google?.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: GOOGLE_SHEETS_SCOPE,
      callback: (resp) => {
        if (resp.error || !resp.access_token) {
          reject(new Error(resp.error || "Google auth failed"));
          return;
        }
        resolve(resp.access_token);
      },
    });

    tokenClient?.requestAccessToken({ prompt: "consent" });
  });
}
