import { createClient, OAuthStrategy, type Tokens } from "@wix/sdk";

const TOKEN_STORAGE_KEY = "perkins-wix-session";
const clientId = import.meta.env.VITE_WIX_CLIENT_ID?.trim();

function readStoredTokens(): Tokens | undefined {
  if (typeof window === "undefined") return undefined;

  try {
    const value = window.localStorage.getItem(TOKEN_STORAGE_KEY);
    return value ? JSON.parse(value) as Tokens : undefined;
  } catch {
    return undefined;
  }
}

const storedTokens = readStoredTokens();

export const wixClient = clientId
  ? createClient({
      auth: OAuthStrategy({ clientId, tokens: storedTokens }),
    })
  : null;

/**
 * Establishes an anonymous Wix visitor session once and reuses it across visits.
 * Domain modules (CMS, CRM, Bookings, and so on) can be added to wixClient later.
 */
let session: Promise<boolean> | undefined;
export async function initializeWixSession() {
  if (!wixClient || typeof window === "undefined") return false;
  if (!session) session = (async () => {
    const tokens = await wixClient.auth.generateVisitorTokens(storedTokens);
    wixClient.auth.setTokens(tokens);
    try { window.localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(tokens)); } catch { /* Session still works in memory when storage is unavailable. */ }
    return true;
  })().catch(error => { session = undefined; throw error; });
  return session;
}
