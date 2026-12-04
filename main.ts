// Bitcoin Price Call: One Number, One Case — make.fun entry.
// Writes one BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 December 2026
// to /output/entry.txt: 250 characters, inside the 1–280 gate, UTF-8 with
// no trailing newline. Deterministic: verified byte-identical across runs.

import { mkdirSync, writeFileSync } from "node:fs";

const forecast =
  "BTC at 21:00 WIB Saturday: $52,300. Thursday's −10.3% capitulation printed 126.9K BTC volume, ~7x the prior day — a selling climax, and Friday's two probes of the $50,100 low held. Expect a relief bounce; an hourly close under $50,000 kills the call.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", forecast, "utf8");
