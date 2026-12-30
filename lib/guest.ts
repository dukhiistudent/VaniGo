import { randomUUID } from "node:crypto";

import { cookies } from "next/headers";

/**
 * People can play without an account. Their progress is saved under a private
 * id kept in a cookie, and moves into their account if they make one.
 */
const COOKIE = "vanigo-guest";
export const GUEST = "guest-";

export const getGuestId = async (): Promise<string | null> => {
  const id = (await cookies()).get(COOKIE)?.value;
  return id && /^guest-[0-9a-f-]{36}$/.test(id) ? id : null;
};

/** Only works in a server action, where cookies can be set. */
export const startGuest = async (): Promise<string> => {
  const id = (await getGuestId()) ?? `${GUEST}${randomUUID()}`;
  (await cookies()).set(COOKIE, id, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 365 });
  return id;
};
export const endGuest = async () => (await cookies()).delete(COOKIE);
