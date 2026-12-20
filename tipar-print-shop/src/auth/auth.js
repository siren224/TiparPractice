const KEY = "tiparAdmin";
const ADMIN = { login: "admin", password: "admin" };

export const isAdmin = () => {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

export function signIn(login, password) {
  const ok = login === ADMIN.login && password === ADMIN.password;
  if (ok) localStorage.setItem(KEY, "1");
  return ok;
}

export const signOut = () => localStorage.removeItem(KEY);
