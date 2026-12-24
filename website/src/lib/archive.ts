import { existsSync } from "node:fs";
import path from "node:path";

// A sibling of the worktrees, never part of the Pages build or public/.
export function archiveUrl(key: string) {
  if (!import.meta.env.DEV) return;
  const [file] = key.split("#");
  if (!existsSync(path.resolve("../../brightwaterbog-archive", file))) return;
  return (import.meta.env.PUBLIC_DEV_IMG ?? "http://localhost:8788") + "/archive/" + key;
}
