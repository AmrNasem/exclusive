import type {
  AuthResponse,
  AuthUser,
  LoginCredentials,
} from "@/types/auth.type";

export type AuthServiceErrorCode =
  | "invalidCredentials"
  | "networkError"
  | "unexpectedError";

export class AuthServiceError extends Error {
  constructor(public readonly code: AuthServiceErrorCode) {
    super(code);
    this.name = "AuthServiceError";
  }
}

function isAuthUser(value: unknown): value is AuthUser {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const user = value as Partial<AuthUser>;

  return (
    typeof user.id === "number" &&
    typeof user.username === "string" &&
    typeof user.email === "string" &&
    typeof user.firstName === "string" &&
    typeof user.lastName === "string" &&
    typeof user.gender === "string" &&
    typeof user.image === "string"
  );
}

function isAuthResponse(value: unknown): value is AuthResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const response = value as Partial<AuthResponse>;

  return (
    typeof response.accessToken === "string" &&
    typeof response.refreshToken === "string" &&
    isAuthUser(response)
  );
}

export async function login(
  credentials: LoginCredentials,
): Promise<AuthResponse> {
  let response: Response;

  try {
    response = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
      credentials: "include",
    });
  } catch {
    throw new AuthServiceError("networkError");
  }

  if (!response.ok) {
    if ([400, 401, 403].includes(response.status)) {
      throw new AuthServiceError("invalidCredentials");
    }

    throw new AuthServiceError("unexpectedError");
  }

  let data: unknown;

  try {
    data = await response.json();
  } catch {
    throw new AuthServiceError("unexpectedError");
  }

  if (!isAuthResponse(data)) {
    throw new AuthServiceError("unexpectedError");
  }

  return data;
}

export async function getMe(accessToken: string): Promise<AuthUser> {
  try {
    const response = await fetch("https://dummyjson.com/auth/me", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      if ([400, 401, 403].includes(response.status)) {
        throw new AuthServiceError("invalidCredentials");
      }

      throw new AuthServiceError("unexpectedError");
    }

    const data = await response.json();

    if (!isAuthUser(data)) {
      console.log("not a valid user: ", data)
      throw new AuthServiceError("unexpectedError");
    }

    return data;
  } catch {
    throw new AuthServiceError("unexpectedError");
  }
}
