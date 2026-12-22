import { api } from "../api/index.js";

const SESSION_KEY = "tiparSession";

const normalizeLogin = (login) => login.trim().toLowerCase();

const toHex = (bytes) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(salt + password);
  return toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", data)));
}

const randomSalt = () => toHex(crypto.getRandomValues(new Uint8Array(8)));

function toPublic({ passwordHash: _hash, salt: _salt, ...user }) {
  return user;
}

function saveSession(id) {
  try {
    localStorage.setItem(SESSION_KEY, id);
  } catch {}
}

function readSession() {
  try {
    return localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function signOut() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {}
}

export async function signIn(login, password) {
  const [user] = await api.users.findByLogin(normalizeLogin(login));
  const ok =
    user && (await hashPassword(password, user.salt)) === user.passwordHash;
  if (!ok) throw new Error("Неверный логин или пароль");
  saveSession(user.id);
  return toPublic(user);
}

export async function signUp({ name, login, password }) {
  const normalized = normalizeLogin(login);
  const existing = await api.users.findByLogin(normalized);
  if (existing.length > 0) throw new Error("Этот логин уже занят");

  const salt = randomSalt();
  const user = await api.users.create({
    login: normalized,
    name: name.trim(),
    role: "user",
    salt,
    passwordHash: await hashPassword(password, salt),
    createdAt: new Date().toISOString().slice(0, 10),
  });
  saveSession(user.id);
  return toPublic(user);
}

export async function restoreSession() {
  const id = readSession();
  if (!id) return null;
  try {
    return toPublic(await api.users.getOne(id));
  } catch {
    return null;
  }
}
