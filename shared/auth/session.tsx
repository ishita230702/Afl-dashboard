export type Role = "ADMIN" | "COACH" | "FAN";

export type Session = {
  isAuthenticated: boolean;
  email: string | null;
  role: Role;
  name?: string | null;
};

export function roleFromEmail(email: string): Role {
  const e = (email || "").toLowerCase();
  if (e.startsWith("admin@")) return "ADMIN";
  if (e.startsWith("coach@")) return "COACH";
  return "FAN"; // demo and everyone else default to FAN
}

export function getSession(): Session {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  const email = localStorage.getItem("userEmail");
  const storedRole = localStorage.getItem("role") as Role | null;
  const role: Role = storedRole || (email ? roleFromEmail(email) : "FAN");
  if (!storedRole) localStorage.setItem("role", role);
  return {
    isAuthenticated,
    email,
    role,
    name: localStorage.getItem("userName"),
  };
}

export function setSession(email: string, role?: Role, name?: string) {
  localStorage.setItem("isAuthenticated", "true");
  localStorage.setItem("userEmail", email);
  if (name) localStorage.setItem("userName", name);
  const resolved: Role = role || roleFromEmail(email);
  localStorage.setItem("role", resolved);
}

export function clearSession() {
  localStorage.removeItem("isAuthenticated");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userName");
  localStorage.removeItem("role");
}
