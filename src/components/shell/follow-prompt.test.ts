import { beforeEach, describe, expect, it, vi } from "vitest";

const toast = vi.fn();
vi.mock("sonner", () => ({ toast }));

const { messages: esMessages } = await import("@/lib/i18n/messages/es");
const { MAX_FOLLOW_PROMPTS, offerFollow } = await import("./follow-prompt");
const { INSTAGRAM_URL } = await import("@/lib/social");

type ToastOptions = { action: { onClick: () => void }; cancel: { onClick: () => void } };
const lastOptions = () => toast.mock.calls.at(-1)?.[1] as ToastOptions;

describe("follow prompt", () => {
  beforeEach(() => {
    localStorage.clear();
    toast.mockReset();
  });

  it("shows the Instagram follow toast with dictionary copy", () => {
    expect(offerFollow(esMessages)).toBe(true);
    expect(toast).toHaveBeenCalledWith(esMessages.followPrompt.title, expect.objectContaining({ description: esMessages.followPrompt.description }));
  });

  it("opens Instagram on follow and never asks again", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    offerFollow(esMessages);
    lastOptions().action.onClick();
    expect(open).toHaveBeenCalledWith(INSTAGRAM_URL, "_blank", "noopener,noreferrer");
    expect(offerFollow(esMessages)).toBe(false);
    open.mockRestore();
  });

  it("stops after the rider says no", () => {
    offerFollow(esMessages);
    lastOptions().cancel.onClick();
    expect(offerFollow(esMessages)).toBe(false);
  });

  it("gives up after a few unanswered showings", () => {
    for (let i = 0; i < MAX_FOLLOW_PROMPTS; i += 1) expect(offerFollow(esMessages)).toBe(true);
    expect(offerFollow(esMessages)).toBe(false);
    expect(toast).toHaveBeenCalledTimes(MAX_FOLLOW_PROMPTS);
  });
});
