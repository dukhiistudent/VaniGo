import { cookies } from "next/headers";

/** The learner's own calendar day, so streaks turn over at their midnight. */
export const getToday = async (): Promise<string> => {
  const zone = (await cookies()).get("tz")?.value;
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: zone || "UTC" }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "UTC" }).format(new Date());
  }
};

export const addDays = (day: string, n: number): string => {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
