import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getSession } from "./session";

export const verifySession = cache(async () => {
  const session = await getSession();
  if (!session) {
    redirect("/admin/login");
  }
  return { isAuth: true };
});

export const requireAdmin = cache(async (): Promise<boolean> => {
  const session = await getSession();
  return session !== null;
});
