export const AUTH_COOKIES = {
  accessToken: "accesstoken",
  refreshToken: "refreshtoken",
} as const;

export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;

  const escaped = name.replace(/[.$?*|{}()[\]\\/+^]/g, "\\$&");
  const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function clearCookie(name: string, path = "/") {
  document.cookie = `${name}=; Path=${path}; Max-Age=0; SameSite=Lax`;
}

export function clearAuthCookies() {
  clearCookie(AUTH_COOKIES.accessToken);
  clearCookie(AUTH_COOKIES.refreshToken);
}

export function getAccessToken(): string | null {
  return getCookie(AUTH_COOKIES.accessToken);
}

export function getRefreshToken(): string | null {
  return getCookie(AUTH_COOKIES.refreshToken);
}

/** User is considered logged in when the access token cookie is present. */
export function isAuthenticated(): boolean {
  return Boolean(getAccessToken());
}
