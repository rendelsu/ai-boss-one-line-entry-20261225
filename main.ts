import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

// A timed-out payment call is ambiguous: it may already have landed.
// Checking before retrying is what keeps the customer charged once.
const line =
  "Hire me: when a payment call times out, I check whether it landed before retrying — your customers get charged once, not twice with an apology.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
