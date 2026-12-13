export const NO_SITE_CHROME = [
  "/connexion",
  "/inscription",
  "/mot-de-passe-oublie",
  "/reinitialiser-mot-de-passe",
  "/dashboard",
  "/publications",
  "/comptes",
  "/feedback",
];

export function isSiteChromeHidden(pathname: string | null): boolean {
  return (
    pathname !== null &&
    NO_SITE_CHROME.some((p) => pathname === p || pathname.startsWith(p + "/"))
  );
}
