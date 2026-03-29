import type { JacketUser, UserProfile } from "./integrations";

const STORAGE_KEY = "jacket71.usuario";

function readBrowserStorage(storage: Storage | null) {
  if (!storage) return null;

  const rawValue = storage.getItem(STORAGE_KEY);
  if (!rawValue) return null;

  try {
    return JSON.parse(rawValue) as JacketUser;
  } catch {
    storage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function getCurrentUser() {
  if (typeof window === "undefined") return null;
  return readBrowserStorage(window.sessionStorage) || readBrowserStorage(window.localStorage);
}

export function saveCurrentUser(user: JacketUser, remember = false) {
  if (typeof window === "undefined") return;

  clearCurrentUser();
  const targetStorage = remember ? window.localStorage : window.sessionStorage;
  targetStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function clearCurrentUser() {
  if (typeof window === "undefined") return;

  window.sessionStorage.removeItem(STORAGE_KEY);
  window.localStorage.removeItem(STORAGE_KEY);
}

export function getRouteForRole(profile: UserProfile) {
  switch (profile) {
    case "admin":
      return "/administracao";
    case "planejamento":
      return "/planejamento";
    default:
      return "/operacao";
  }
}

export function getRoleLabel(profile?: UserProfile | null) {
  switch (profile) {
    case "admin":
      return "Administrador";
    case "planejamento":
      return "Planejamento";
    case "operador":
      return "Operador";
    default:
      return "Usuário";
  }
}

export function getUserInitials(name?: string | null) {
  if (!name) return "J7";

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((chunk) => chunk.charAt(0).toUpperCase())
    .join("");

  return initials || "J7";
}
