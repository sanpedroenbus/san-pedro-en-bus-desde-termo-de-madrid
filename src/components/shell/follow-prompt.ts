import { toast } from "sonner";
import { FEEDBACK_TOKENS } from "@/lib/design/tokens";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { INSTAGRAM_URL } from "@/lib/social";

// Asked right after a report, when the rider is most invested. It stops for
// good once they tap either button, and gives up after MAX_FOLLOW_PROMPTS
// unanswered showings so it never becomes a nag.
const ANSWERED_KEY = "sanpedroenbus:followPromptAnswered";
const SHOWN_COUNT_KEY = "sanpedroenbus:followPromptShownCount";
export const MAX_FOLLOW_PROMPTS = 3;

export function shouldOfferFollow() {
  return readStorage(ANSWERED_KEY) !== "1" && getShownCount() < MAX_FOLLOW_PROMPTS;
}

export function offerFollow(dictionary: Dictionary): boolean {
  if (!shouldOfferFollow()) return false;
  writeStorage(SHOWN_COUNT_KEY, String(getShownCount() + 1));
  const copy = dictionary.followPrompt;
  toast(copy.title, {
    description: copy.description,
    action: {
      label: copy.follow,
      onClick: () => {
        markAnswered();
        window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer");
      },
    },
    cancel: { label: copy.dismiss, onClick: markAnswered },
    duration: FEEDBACK_TOKENS.followToastDurationMs,
  });
  return true;
}

function markAnswered() {
  writeStorage(ANSWERED_KEY, "1");
}

function getShownCount() {
  const count = Number.parseInt(readStorage(SHOWN_COUNT_KEY) ?? "0", 10);
  return Number.isFinite(count) ? count : 0;
}

function readStorage(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Without storage the prompt may reappear after later reports; harmless.
  }
}
