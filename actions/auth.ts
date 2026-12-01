"use server";

import {
  AuthServiceError,
  AuthServiceErrorCode,
  getMe,
  login,
} from "@/services/auth.service";
import {
  AuthResponse,
  AuthUser,
  LoginCredentials,
  SignupCredentials,
} from "@/types/auth.type";
import { cookies } from "next/headers";

type AuthActionResponse<T> =
  | { success: true; data: T }
  | { success: false; error?: AuthServiceErrorCode };

export async function loginAction(
  credentials: LoginCredentials,
): Promise<AuthActionResponse<AuthResponse>> {
  try {
    const data = await login({
      ...credentials,
      expiresInMins: credentials.expiresInMins,
    });

    const cookieStore = await cookies();

    cookieStore.set("accessToken", data.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: credentials.expiresInMins
        ? credentials.expiresInMins * 60
        : 60 * 60, // 1 hour
    });

    cookieStore.set("refreshToken", data.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof AuthServiceError
          ? (error.message as AuthServiceErrorCode)
          : ("unexpectedError" as AuthServiceErrorCode),
    };
  }
}

export async function signupAction(credentials?: SignupCredentials) {
  console.log(credentials);
  return loginAction({ username: "emilys", password: "emilyspass" });
}

export async function logoutAction(): Promise<{ success: true }> {
  const cookieStore = await cookies();
  cookieStore.delete({ name: "accessToken", path: "/" });
  cookieStore.delete({ name: "refreshToken", path: "/" });
  return { success: true };
}

export async function getMeAction(): Promise<AuthActionResponse<AuthUser>> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  if (!accessToken)
    return {
      success: false,
      error: "invalidCredentials" as AuthServiceErrorCode,
    };
  try {
    const user = await getMe(accessToken);
    return { success: true, data: user };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof AuthServiceError
          ? (error.message as AuthServiceErrorCode)
          : ("unexpectedError" as AuthServiceErrorCode),
    };
  }
}
