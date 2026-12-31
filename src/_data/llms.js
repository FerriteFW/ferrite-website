// What llms.txt and llms-full.txt take in: the current release from Console's update feed, and the user guide as
// Markdown (docs/tools/mkguide.py --site writes it). Both change with each release, so the two files keep up.
import { readFileSync } from "node:fs";

const release = JSON.parse(readFileSync("src/releases/latest.json", "utf8")).ferrite;

export default {
  version: release.version,
  notes: release.notes[0].markdown.replace(/^(#+ )/gm, "#$1").trim(),
  guide: readFileSync("src/manual/guide.md", "utf8").replace(/^(#+ )/gm, "#$1").trim(),
};
