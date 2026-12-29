// Shared by the subscribe Server Action and the form. A "use server" module may only export async functions.

export type SubscribeState = {
  status: "idle" | "success" | "error";
  message: string;
  email?: string;
};

// Where a signup came from. Only these values are accepted, so the form can't be used to inject arbitrary tags.
export const sources = {
  "aws-audit-kit": "AWS Cost & Secrets Audit Kit waitlist",
  newsletter: "Newsletter",
} as const;

export type Source = keyof typeof sources;

export const isSource = (value: string): value is Source => Object.hasOwn(sources, value);

export function signupNotification(email: string, source: Source) {
  const when = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }).format(new Date());
  return {
    subject: `New signup · ${sources[source]}`,
    text: `${email} joined: ${sources[source]}\n${when} IST`,
  };
}
