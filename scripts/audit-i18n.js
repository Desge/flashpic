import {
  baseTools,
  buildLocalizedTool,
  buildRuntimeMessages,
  defaultLocale,
  getDictionary,
  locales
} from "./i18n-data.js";

const scriptPrimaryLocales = new Set(["zh-cn", "ja-jp", "ko-kr", "ru-ru", "ar-sa", "hi-in"]);
const allowedLatinTokens = new Set([
  "flashpic",
  "jpg",
  "jpeg",
  "png",
  "webp",
  "zip",
  "seo",
  "exif",
  "mvp",
  "heic",
  "canvas",
  "auto",
  "rtl",
  "ltr",
  "og",
  "url",
  "id",
  "count",
  "size",
  "name",
  "faq",
  "web",
  "sns"
]);

function flatten(value, prefix = "", result = {}) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      flatten(item, `${prefix}[${index}]`, result);
    });
    return result;
  }

  if (value && typeof value === "object") {
    for (const [key, nested] of Object.entries(value)) {
      flatten(nested, prefix ? `${prefix}.${key}` : key, result);
    }
    return result;
  }

  result[prefix] = value;
  return result;
}

function extractSuspiciousLatinTokens(text) {
  const matches = String(text).match(/\b[A-Za-z][A-Za-z-]{2,}\b/g) ?? [];
  return [...new Set(matches.filter((token) => !allowedLatinTokens.has(token.toLowerCase())))];
}

const englishDictionary = flatten(getDictionary(defaultLocale));
const englishRuntime = Object.keys(buildRuntimeMessages(defaultLocale));

let hasBlockingIssues = false;

console.log("i18n audit");
console.log(`Locales: ${locales.length}`);
console.log("");

for (const locale of locales) {
  const dict = getDictionary(locale.code);
  const flat = flatten(dict);
  const missingDictionaryKeys = Object.keys(englishDictionary).filter((key) => !(key in flat));
  const runtimeKeys = Object.keys(buildRuntimeMessages(locale.code));
  const missingRuntimeKeys = englishRuntime.filter((key) => !runtimeKeys.includes(key));
  const toolGaps = [];

  for (const tool of baseTools) {
    const localizedTool = buildLocalizedTool(locale.code, tool);
    const requiredFields = ["title", "description", "h1", "kicker", "primaryAction", "intro"];
    const missingFields = requiredFields.filter((field) => !localizedTool[field]);
    if (missingFields.length) {
      toolGaps.push(`${tool.slug}: ${missingFields.join(", ")}`);
    }
  }

  const suspiciousStrings = [];

  if (scriptPrimaryLocales.has(locale.code)) {
    for (const [key, value] of Object.entries(flat)) {
      if (typeof value !== "string") {
        continue;
      }

      const tokens = extractSuspiciousLatinTokens(value);
      if (tokens.length) {
        suspiciousStrings.push({ key, tokens, value });
      }
    }
  }

  const status =
    missingDictionaryKeys.length || missingRuntimeKeys.length || toolGaps.length
      ? "FAIL"
      : suspiciousStrings.length
        ? "WARN"
        : "PASS";

  if (status === "FAIL") {
    hasBlockingIssues = true;
  }

  console.log(`${locale.code}: ${status}`);

  if (missingDictionaryKeys.length) {
    console.log(`  missing dictionary keys: ${missingDictionaryKeys.length}`);
  }

  if (missingRuntimeKeys.length) {
    console.log(`  missing runtime keys: ${missingRuntimeKeys.join(", ")}`);
  }

  if (toolGaps.length) {
    console.log(`  tool gaps: ${toolGaps.join(" | ")}`);
  }

  if (suspiciousStrings.length) {
    const preview = suspiciousStrings.slice(0, 8);
    for (const item of preview) {
      console.log(`  suspicious latin text: ${item.key} -> ${item.tokens.join(", ")}`);
    }

    if (suspiciousStrings.length > preview.length) {
      console.log(`  ... plus ${suspiciousStrings.length - preview.length} more suspicious entries`);
    }
  }

  console.log("");
}

if (hasBlockingIssues) {
  process.exitCode = 1;
}
