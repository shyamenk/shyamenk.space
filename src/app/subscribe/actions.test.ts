import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { subscribe } from "@/app/subscribe/actions";
import type { SubscribeState } from "@/lib/subscribe";

const idle: SubscribeState = { status: "idle", message: "" };

function form(fields: Record<string, string> = {}) {
  const data = new FormData();
  const values = { email: "asha@example.com", source: "aws-audit-kit", startedAt: String(Date.now() - 10_000), ...fields };
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

const fetchMock = vi.fn();

beforeEach(() => {
  fetchMock.mockReset().mockResolvedValue(new Response("{}", { status: 200 }));
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("RESEND_API_KEY", "test-key");
  vi.stubEnv("RESEND_AUDIENCE_ID", "");
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("subscribe", () => {
  it("emails the owner about a valid signup", async () => {
    const state = await subscribe(idle, form());
    expect(state.status).toBe("success");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    const body = JSON.parse(init.body);
    expect(body.subject).toBe("New signup · AWS Cost & Secrets Audit Kit waitlist");
    expect(body.reply_to).toBe("asha@example.com");
  });

  it("also adds the contact to the Resend audience when one is configured", async () => {
    vi.stubEnv("RESEND_AUDIENCE_ID", "aud_123");
    await subscribe(idle, form());
    expect(fetchMock.mock.calls.map((c) => c[0])).toEqual([
      "https://api.resend.com/audiences/aud_123/contacts",
      "https://api.resend.com/emails",
    ]);
  });

  it.each(["", "not-an-email", "a@b", `${"x".repeat(200)}@example.com`])("rejects the email %j", async (email) => {
    const state = await subscribe(idle, form({ email }));
    expect(state.status).toBe("error");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects an unknown source", async () => {
    const state = await subscribe(idle, form({ source: "anything-else" }));
    expect(state.status).toBe("error");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each<Record<string, string>>([{ website: "https://spam.example" }, { startedAt: String(Date.now()) }, { startedAt: "" }])(
    "silently drops bots %j",
    async (fields) => {
      const state = await subscribe(idle, form(fields));
      expect(state.status).toBe("success");
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  it("reports an error when Resend fails and there is no audience", async () => {
    fetchMock.mockResolvedValue(new Response("{}", { status: 500 }));
    const state = await subscribe(idle, form());
    expect(state.status).toBe("error");
    expect(state.email).toBe("asha@example.com");
  });

  it("reports an error when the API key is missing", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const state = await subscribe(idle, form());
    expect(state.status).toBe("error");
  });
});
