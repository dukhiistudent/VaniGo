import type { VercelConfig } from "@vercel/config/v1";

export const config: VercelConfig = {
  // Skip a build only when nothing but docs changed since the last one that went live.
  ignoreCommand:
    "S=$VERCEL_GIT_PREVIOUS_SHA; if [ -n \"$S\" ] && git cat-file -e $S && ! git diff --name-only $S HEAD | grep -qEv '(\\.md$|LICENSE$|\\.env\\.example$|^\\.github/|^\\.vscode/)'; then exit 0; else exit 1; fi",
  trailingSlash: false,
};
