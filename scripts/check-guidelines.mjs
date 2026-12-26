// scripts/check-guidelines.mjs
// Fails the build when code or content breaks a Hamro Saathi rule that a
// machine can check. The full rules: .claude/skills/hamro-saathi/SKILL.md
// To allow a justified exception, put "guidelines-allow: <reason>" on the line.

import { existsSync, readFileSync, readdirSync } from "node:fs";

const problems = [];
const report = (where, message) => problems.push(`${where}\n    ${message}`);
const read = (path) => readFileSync(path, "utf8");
const json = (path) => JSON.parse(read(path));

const files = readdirSync("src", { recursive: true })
  .map((file) => `src/${String(file).replaceAll("\\", "/")}`)
  .filter((file) => !file.endsWith("/sw.js") && /\.(tsx?|js|css|json)$/.test(file));

// --- Code -------------------------------------------------------------------

const CODE_RULES = [
  [/\bfetch\s*\(|\bXMLHttpRequest\b|\bsendBeacon\b|\bnew (WebSocket|EventSource)\b/, "Network call: children's data must stay on the device."],
  [/<script[^>]*\ssrc=|<Script\b|<iframe\b/, "Third-party embed: it could track children."],
  [/\bset(Timeout|Interval)\s*\(/, "Timer: screens wait for the child and never move on by themselves."],
  [/["'`\s]italic["'`\s]/, "Italic text is harder to read for dyslexic children."],
  [/\banimate-(bounce|ping|pulse|spin)\b/, "Bouncing or flashing animation can be overwhelming."],
  [/\bautoPlay\b|\.loop\s*=\s*true/, "Sound must only follow something the child does."],
];

// --- Wording ----------------------------------------------------------------

const WORDING_RULES = [
  [/\b(wrong|incorrect|you failed|stupid|lazy|too slow|hurry|should know|too easy)\b|गलत|असफल|अल्छी|छिटो गर/i, "Shaming or rushing: invite the child to try again instead."],
  [/\bother (children|kids)\b|\bbetter than\b|अरू बच्चा/i, "Never compare children."],
  [/\b(cure|disorder|suffer(s|ing)? from|(high|low)[- ]functioning|developmental age|mental age|normal child(ren)?)\b|निको पार्|मानसिक उमेर/i, "Autism is not an illness to fix or a level to measure."],
];

for (const file of files) {
  const hasWording =
    file.startsWith("src/i18n/") || file.startsWith("src/data/") || /\.tsx$|achievement/.test(file);

  read(file).split("\n").forEach((line, index) => {
    if (line.includes("guidelines-allow:") || /^\s*(\/\/|\*|\/\*)/.test(line)) return;
    const rules = hasWording ? [...CODE_RULES, ...WORDING_RULES] : CODE_RULES;
    for (const [pattern, message] of rules) {
      if (pattern.test(line)) report(`${file}:${index + 1}`, `${message}\n    ${line.trim().slice(0, 120)}`);
    }
  });
}

if (existsSync("src/app/api")) {
  report("src/app/api", "Server endpoint: the app runs entirely on the device. Needs a privacy review first.");
}

const { dependencies } = json("package.json");
for (const name of Object.keys(dependencies)) {
  if (/openai|anthropic|generative-ai|genai|^ai$|langchain|analytics|posthog|mixpanel|sentry|firebase|supabase|gtag/i.test(name)) {
    report(`package.json: ${name}`, "AI, tracking or backend package. Needs a privacy and child-safety review first.");
  }
}

// --- Lesson data ------------------------------------------------------------

const INTERESTS = ["dinosaur", "vehicle", "animal"];
const LEVELS = [1, 2, 3];
const described = read("src/data/pictures.ts");

function checkPicture(where, image) {
  if (!existsSync(`public/images/${image}`)) report(where, `Missing picture: ${image}`);
}
function checkText(where, text) {
  if (!text?.ne?.trim() || !text?.en?.trim()) report(where, "Text is needed in both Nepali (ne) and English (en).");
}
function checkDescribed(where, image) {
  if (!described.includes(`"${image}"`)) report(where, `No description in pictures.ts for ${image}`);
}

function checkChoices(where, correct, options) {
  if (!options.includes(correct)) report(where, "The correct picture is not one of the options.");
  if (new Set(options).size !== options.length) report(where, "The same option appears twice.");
  if (options.length < 2 || options.length > 4) report(where, "Use 2 to 4 options.");
}

const matching = json("src/data/matching.json");
matching.forEach((item, i) => {
  const where = `src/data/matching.json, item ${i + 1}`;
  checkChoices(where, item.correct, item.options);
  for (const image of new Set([item.image, ...item.options])) {
    checkPicture(where, image);
    checkDescribed(where, image);
  }
});

const counting = json("src/data/counting.json");
counting.forEach((item, i) => {
  const where = `src/data/counting.json, item ${i + 1}`;
  if (!Number.isInteger(item.target) || item.target < 1 || item.target > 10) report(where, "Target must be a whole number from 1 to 10.");
  checkPicture(where, item.image);
  checkDescribed(where, item.image);
});

const patterns = json("src/data/patterns.json");
patterns.forEach((item, i) => {
  const where = `src/data/patterns.json, item ${i + 1}`;
  checkChoices(where, item.correct, item.options);
  for (const image of new Set([...item.sequence, ...item.options])) {
    checkPicture(where, image);
    checkDescribed(where, image);
  }
  // The shortest repeat of what is shown must be at most 4 long, shown at least
  // once in full with more after it, and decide the next picture.
  const shown = item.sequence;
  const period = [1, 2, 3, 4].find((p) => shown.every((image, n) => n < p || image === shown[n - p]));
  if (!period || shown.length <= period) {
    report(where, "Show a pattern that repeats every 4 pictures or fewer: one whole repeat and some of the next.");
  } else if (item.correct !== shown[shown.length - period]) {
    report(where, "The correct picture does not continue the pattern.");
  }
});

const shadows = json("src/data/shadows.json");
shadows.forEach((item, i) => {
  const where = `src/data/shadows.json, item ${i + 1}`;
  checkChoices(where, item.image, item.options);
  for (const image of new Set([item.image, ...item.options])) {
    checkPicture(where, image);
    checkDescribed(where, image);
  }
});

for (const [name, items] of [["matching", matching], ["counting", counting], ["patterns", patterns], ["shadows", shadows]]) {
  for (const level of LEVELS) {
    const counts = INTERESTS.map(
      (interest) => items.filter((item) => item.theme === interest && (item.levels ?? [item.level]).includes(level)).length,
    );
    if (Math.min(...counts) === 0 || new Set(counts).size > 1) {
      report(`src/data/${name}.json, level ${level}`, `Every interest needs the same number of questions (${INTERESTS.map((t, i) => `${t}: ${counts[i]}`).join(", ")}).`);
    }
  }
}

const sequencing = json("src/data/sequencing.json");
for (const level of LEVELS) {
  if (!sequencing.some((item) => item.levels[level])) report(`src/data/sequencing.json, level ${level}`, "No questions.");
}
sequencing.forEach((item, i) => {
  const where = `src/data/sequencing.json, item ${i + 1}`;
  checkText(where, item.prompt);
  if (item.note) checkText(`${where}, note`, item.note);
  for (const [level, steps] of Object.entries(item.levels)) {
    if (!LEVELS.includes(Number(level))) report(where, `Unknown level: ${level}`);
    if (steps.length < 3 || steps.length > 6) report(`${where}, level ${level}`, "Use 3 to 6 steps.");
    if (steps.some((step, n) => !item.steps[step] || (n > 0 && step <= steps[n - 1]))) {
      report(`${where}, level ${level}`, "Steps must be existing step numbers (from 0), in order.");
    }
  }
  if (new Set(item.steps.map((step) => step.image)).size !== item.steps.length) report(where, "The same picture appears twice.");
  for (const step of item.steps) {
    checkText(where, step.label);
    checkPicture(where, step.image);
  }
});

// ----------------------------------------------------------------------------

if (problems.length > 0) {
  console.error(`\nHamro Saathi guidelines: ${problems.length} problem(s)\n\n${problems.join("\n\n")}\n\nRules: .claude/skills/hamro-saathi/SKILL.md\n`);
  process.exit(1);
}
console.log("Hamro Saathi guidelines: OK");
