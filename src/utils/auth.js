const AUTH_STORAGE_KEY = "auth";
const REGISTERED_USERS_STORAGE_KEY = "registeredUsers";
const LEGACY_REGISTERED_USER_STORAGE_KEY = "registeredUser";

function safeParseAuth(rawValue) {
  if (!rawValue) {
    return null;
  }

  try {
    const parsedValue = JSON.parse(rawValue);
    if (typeof parsedValue?.token !== "string" || !parsedValue.token) {
      return null;
    }

    return {
      token: parsedValue.token,
      fullName:
        typeof parsedValue.fullName === "string" && parsedValue.fullName
          ? parsedValue.fullName
          : "",
      email:
        typeof parsedValue.email === "string" && parsedValue.email
          ? parsedValue.email
          : "",
    };
  } catch {
    return null;
  }
}

function toValidRegisteredUser(candidate) {
  if (
    typeof candidate?.name !== "string" ||
    !candidate.name ||
    typeof candidate?.email !== "string" ||
    !candidate.email ||
    typeof candidate?.password !== "string" ||
    !candidate.password
  ) {
    return null;
  }

  return {
    name: candidate.name,
    email: candidate.email,
    password: candidate.password,
  };
}

function safeParseRegisteredUsers(rawValue) {
  if (!rawValue) {
    return [];
  }

  try {
    const parsedValue = JSON.parse(rawValue);
    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue
      .map((entry) => toValidRegisteredUser(entry))
      .filter(Boolean);
  } catch {
    return [];
  }
}

function safeParseLegacyRegisteredUser(rawValue) {
  if (!rawValue) {
    return null;
  }

  try {
    const parsedValue = JSON.parse(rawValue);
    return toValidRegisteredUser(parsedValue);
  } catch {
    return null;
  }
}

export function getAuth() {
  if (typeof window === "undefined") {
    return null;
  }

  return safeParseAuth(window.localStorage.getItem(AUTH_STORAGE_KEY));
}

export function isAuthenticated() {
  return Boolean(getAuth()?.token);
}

export function setAuth({ token, fullName, email }) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    AUTH_STORAGE_KEY,
    JSON.stringify({ token, fullName, email }),
  );
}

export function getRegisteredUsers() {
  if (typeof window === "undefined") {
    return [];
  }

  const usersFromArrayStorage = safeParseRegisteredUsers(
    window.localStorage.getItem(REGISTERED_USERS_STORAGE_KEY),
  );

  if (usersFromArrayStorage.length > 0) {
    return usersFromArrayStorage;
  }

  const legacyUser = safeParseLegacyRegisteredUser(
    window.localStorage.getItem(LEGACY_REGISTERED_USER_STORAGE_KEY),
  );

  return legacyUser ? [legacyUser] : [];
}

export function addRegisteredUser({ name, email, password }) {
  if (typeof window === "undefined") {
    return;
  }

  const existingUsers = getRegisteredUsers();
  const nextUser = { name, email, password };

  window.localStorage.setItem(
    REGISTERED_USERS_STORAGE_KEY,
    JSON.stringify([...existingUsers, nextUser]),
  );
}

export function clearAuth() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}

export { AUTH_STORAGE_KEY, REGISTERED_USERS_STORAGE_KEY };
