"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { createSession, deleteSession } from "@/lib/auth/session";

export type LoginState = { error?: string } | undefined;

export async function login(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const validUsername = process.env.ADMIN_USERNAME;
  const validPasswordHashB64 = process.env.ADMIN_PASSWORD_HASH_B64;

  if (!validUsername || !validPasswordHashB64) {
    return { error: "Admin account is not configured yet." };
  }

  const validPasswordHash = Buffer.from(validPasswordHashB64, "base64").toString(
    "utf-8"
  );

  if (username !== validUsername) {
    return { error: "Invalid username or password." };
  }

  const passwordMatches = await bcrypt.compare(password, validPasswordHash);
  if (!passwordMatches) {
    return { error: "Invalid username or password." };
  }

  await createSession();
  redirect("/admin");
}

export async function logout() {
  await deleteSession();
  redirect("/admin/login");
}
