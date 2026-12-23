import { readFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import {
  baseTools,
  buildLocalizedTool,
  buildRuntimeMessages,
  defaultLocale,
  getDictionary,
  getLocale,
  locales,
  site
} from "./i18n-data.js";

const primarySlugs = [
  "compress-image",
  "compress-image-to-100kb",
  "compress-image-to-200kb",
  "jpg-to-webp",
  "png-to-jpg",
  "resize-image"
];
const buildTimestamp = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
const organizationId = `${site.url}#organization`;

function versionedAssetPath(assetPath) {
  const absolutePath = join(process.cwd(), assetPath.replace(/^\//, ""));
  const digest = createHash("sha1").update(readFileSync(absolutePath)).digest("hex").slice(0, 8);
  return `${assetPath}?v=${digest}`;
}

const stylesPath = versionedAssetPath("/assets/styles.css");
const appScriptPath = versionedAssetPath("/assets/app.js");

function normalizeText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function truncateText(value, maxLength) {
  if (value.length <= maxLength) {
    return value;
  }

  return `${value.slice(0, Math.max(0, maxLength - 1)).trim()}...`;
}

function wrapText(value, maxCharsPerLine, maxLines) {
  const text = normalizeText(value);

  if (!text) {
    return [];
  }

  const words = text.split(" ");
  const lines = [];

  if (words.length === 1) {
    const chars = Array.from(text);
    for (let index = 0; index < chars.length && lines.length < maxLines; index += maxCharsPerLine) {
      lines.push(chars.slice(index, index + maxCharsPerLine).join(""));
    }

    if (chars.length > maxCharsPerLine * maxLines && lines.length) {
      lines[lines.length - 1] = truncateText(lines[lines.length - 1], maxCharsPerLine);
    }

    return lines;
  }

  let currentLine = "";
  let consumedWords = 0;

  for (const word of words) {
    const candidate = currentLine ? `${currentLine} ${word}` : word;
    if (candidate.length <= maxCharsPerLine || !currentLine) {
      currentLine = candidate;
      consumedWords += 1;
      continue;
    }

    lines.push(currentLine);
    currentLine = word;
    consumedWords += 1;

    if (lines.length === maxLines - 1) {
      break;
    }
  }

  if (lines.length < maxLines && currentLine) {
    lines.push(currentLine);
  }

  if (consumedWords < words.length && lines.length) {
    lines[lines.length - 1] = truncateText(lines[lines.length - 1], maxCharsPerLine);
  }

  return lines.slice(0, maxLines);
}

function assetKey(localeCode, currentSlug = "") {
  return `${localeCode}-${currentSlug || "home"}`;
}

function buildOgImagePath(localeCode, currentSlug = "") {
  return `/og/${assetKey(localeCode, currentSlug)}.png`;
}

function buildOgImageUrl(localeCode, currentSlug = "") {
  return buildAbsoluteUrl(buildOgImagePath(localeCode, currentSlug));
}

function generateOgImage({ localeCode, currentSlug = "", title, subtitle, kicker = "" }) {
  const locale = getLocale(localeCode);
  const outputDir = join(process.cwd(), "og");
  const fileKey = assetKey(localeCode, currentSlug);
  const svgPath = join(outputDir, `${fileKey}.svg`);
  const pngPath = join(outputDir, `${fileKey}.png`);
  const compactTitle = normalizeText(title);
  const compactSubtitle = normalizeText(subtitle);
  const titleLines = wrapText(compactTitle, compactTitle.includes(" ") ? 24 : 12, 3);
  const subtitleLines = wrapText(compactSubtitle, compactSubtitle.includes(" ") ? 40 : 22, 2);
  const eyebrowLabel = normalizeText(kicker || locale.nativeLabel || locale.label);
  const titleFontSize = titleLines.length > 2 ? 56 : 64;
  const titleLineHeight = titleLines.length > 2 ? 68 : 76;
  const titleStartY = titleLines.length > 2 ? 284 : 314;
  const eyebrowY = titleStartY - 54;
  const subtitleStartY = titleStartY + titleLines.length * titleLineHeight + 24;

  mkdirSync(outputDir, { recursive: true });

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-labelledby="title desc">
  <title id="title">${escapeHtml(compactTitle)}</title>
  <desc id="desc">${escapeHtml(compactSubtitle)}</desc>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f7fbff" />
      <stop offset="100%" stop-color="#eef6ff" />
    </linearGradient>
    <linearGradient id="card" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#f8fbff" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)" />
  <rect x="70" y="70" width="1060" height="490" rx="32" fill="url(#card)" stroke="#d7e6f7" />
  <rect x="70" y="70" width="1060" height="490" rx="32" fill="none" stroke="#ffffff" opacity="0.72" />
  <rect x="110" y="120" width="60" height="60" rx="16" fill="#0f172a" />
  <path d="M124 166l11-13 9 9 7-7 15 18h-42z" fill="#ccfbf1" />
  <path d="M149 132h12l-13 15 3-10h-10l12-13-4 8z" fill="#f59e0b" />
  <text x="190" y="160" fill="#0f172a" font-family="Arial, 'PingFang SC', 'Hiragino Sans', 'Noto Sans', sans-serif" font-size="44" font-weight="800">FlashPic</text>
  <text x="110" y="${eyebrowY}" fill="#0f766e" font-family="Arial, 'PingFang SC', 'Hiragino Sans', 'Noto Sans', sans-serif" font-size="20" font-weight="700">${escapeHtml(
    eyebrowLabel
  )}</text>
  ${titleLines
    .map(
      (line, index) =>
        `<text x="110" y="${titleStartY + index * titleLineHeight}" fill="#0f172a" font-family="Arial, 'PingFang SC', 'Hiragino Sans', 'Noto Sans', sans-serif" font-size="${titleFontSize}" font-weight="800">${escapeHtml(
          line
        )}</text>`
    )
    .join("\n  ")}
  ${subtitleLines
    .map(
      (line, index) =>
        `<text x="110" y="${subtitleStartY + index * 38}" fill="#475569" font-family="Arial, 'PingFang SC', 'Hiragino Sans', 'Noto Sans', sans-serif" font-size="30" font-weight="500">${escapeHtml(
          line
        )}</text>`
    )
    .join("\n  ")}
  <rect x="780" y="136" width="278" height="358" rx="28" fill="#f8fbff" stroke="#d7e6f7" />
  <rect x="812" y="170" width="214" height="150" rx="22" fill="#ffffff" stroke="#d7e6f7" />
  <rect x="844" y="204" width="96" height="72" rx="16" fill="#dbe7f5" />
  <circle cx="918" cy="224" r="16" fill="#f59e0b" />
  <path d="M856 284l32-36 28 30 22-22 46 52H856z" fill="#22c55e" />
  <rect x="968" y="205" width="124" height="18" rx="9" fill="#0f172a" />
  <rect x="968" y="238" width="104" height="14" rx="7" fill="#64748b" />
  <rect x="968" y="266" width="116" height="14" rx="7" fill="#94a3b8" />
  <rect x="812" y="346" width="214" height="114" rx="22" fill="#ffffff" stroke="#d7e6f7" />
  <rect x="844" y="378" width="126" height="38" rx="12" fill="#0f766e" />
  <rect x="990" y="378" width="64" height="38" rx="12" fill="#dbe7f5" />
  <rect x="844" y="430" width="64" height="12" rx="6" fill="#64748b" />
  <rect x="922" y="430" width="44" height="12" rx="6" fill="#94a3b8" />
  <rect x="980" y="430" width="46" height="12" rx="6" fill="#22c55e" />
</svg>`;

  writeFileSync(svgPath, svg);
  execFileSync("sips", ["-s", "format", "png", svgPath, "--out", pngPath], { stdio: "ignore" });
}

function buildPagePath(localeCode, slug = "") {
  if (localeCode === defaultLocale) {
    return slug ? `/${slug}` : "/";
  }

  return slug ? `/${localeCode}/${slug}` : `/${localeCode}`;
}

function buildOutputPath(localeCode, slug = "") {
  if (localeCode === defaultLocale) {
    return slug ? `${slug}/index.html` : "index.html";
  }

  return slug ? `${localeCode}/${slug}/index.html` : `${localeCode}/index.html`;
}

function buildAbsoluteUrl(path) {
  return `${site.url}${path}`;
}

function buildAlternateLinks(currentSlug) {
  const links = locales.map((locale) => ({
    hreflang: locale.hreflang,
    href: buildAbsoluteUrl(buildPagePath(locale.code, currentSlug))
  }));

  links.push({
    hreflang: "x-default",
    href: buildAbsoluteUrl(buildPagePath(defaultLocale, currentSlug))
  });

  return links;
}

function buildLocalizedTools(localeCode) {
  return baseTools.map((baseTool) => buildLocalizedTool(localeCode, baseTool));
}

function buildToolMap(localeCode) {
  const localizedTools = buildLocalizedTools(localeCode);
  return new Map(localizedTools.map((tool) => [tool.slug, tool]));
}

function renderAlternateLinkTags(currentSlug) {
  return buildAlternateLinks(currentSlug)
    .map(
      (link) =>
        `<link rel="alternate" hreflang="${escapeHtml(link.hreflang)}" href="${escapeHtml(link.href)}" />`
    )
    .join("\n    ");
}

function renderLanguageSwitcher(localeCode, currentSlug) {
  const currentDictionary = getDictionary(localeCode);

  return `<label class="language-switcher">
    <span>${escapeHtml(currentDictionary.chrome.language)}</span>
    <select aria-label="${escapeHtml(currentDictionary.chrome.language)}" onchange="window.location.href=this.value">
      ${locales
        .map((locale) => {
          const selected = locale.code === localeCode ? " selected" : "";
          return `<option value="${escapeHtml(buildPagePath(locale.code, currentSlug))}"${selected}>${escapeHtml(
            locale.nativeLabel
          )}</option>`;
        })
        .join("")}
    </select>
  </label>`;
}

function renderThemeToggle(localeCode) {
  const dictionary = getDictionary(localeCode);
  return `<button
    class="theme-toggle"
    type="button"
    data-theme-toggle
    data-label-light="${escapeHtml(dictionary.chrome.themeLight || "Light")}"
    data-label-dark="${escapeHtml(dictionary.chrome.themeDark || "Dark")}"
    aria-live="polite"
  ></button>`;
}

function themeInitScript() {
  return `(function(){try{var key="flashpic-theme";var stored=localStorage.getItem(key);var theme=(stored==="dark"||stored==="light")?stored:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=theme;}catch(e){document.documentElement.dataset.theme="light";}})();`;
}

function layout({ localeCode, currentSlug = "", title, description, ogImageUrl, structuredData = [], main }) {
  const locale = getLocale(localeCode);
  const dictionary = getDictionary(localeCode);
  const canonicalPath = buildPagePath(localeCode, currentSlug);
  const canonicalUrl = buildAbsoluteUrl(canonicalPath);
  const currentPath = buildPagePath(localeCode, currentSlug);
  const toolMap = buildToolMap(localeCode);
  const ogLocale = locale.hreflang.replace("-", "_");

  return `<!doctype html>
<html lang="${escapeHtml(locale.htmlLang)}" dir="${escapeHtml(locale.dir)}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="index,follow,max-image-preview:large" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
    ${renderAlternateLinkTags(currentSlug)}
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <script>${themeInitScript()}</script>
    <link rel="stylesheet" href="${escapeHtml(stylesPath)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${escapeHtml(site.name)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:image" content="${escapeHtml(ogImageUrl)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(title)}" />
    <meta property="og:locale" content="${escapeHtml(ogLocale)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />
    ${structuredData
      .map((schema) => `<script type="application/ld+json">${escapeScriptJson(schema)}</script>`)
      .join("\n    ")}
  </head>
  <body>
    <a class="skip-link" href="#main">${escapeHtml(dictionary.chrome.skipLink || "Skip to content")}</a>
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="${escapeHtml(buildPagePath(localeCode))}" aria-label="${escapeHtml(site.name)}">
          <span class="brand-mark" aria-hidden="true">${brandSvg()}</span>
          <span>${escapeHtml(site.name)}</span>
        </a>
        <nav class="primary-nav">
          ${primarySlugs
            .map((slug) => {
              const tool = toolMap.get(slug);
              const href = buildPagePath(localeCode, slug);
              const active = currentPath === href ? " active" : "";
              return `<a class="${active.trim()}" href="${escapeHtml(href)}">${escapeHtml(tool.navLabel)}</a>`;
            })
            .join("\n          ")}
        </nav>
        <div class="header-actions">
          ${renderLanguageSwitcher(localeCode, currentSlug)}
          ${renderThemeToggle(localeCode)}
        </div>
      </div>
    </header>
    <main id="main">
      ${main}
    </main>
    <footer class="site-footer">
      <div class="footer-inner">
        <div>
          <a class="brand footer-brand" href="${escapeHtml(buildPagePath(localeCode))}" aria-label="${escapeHtml(
            site.name
          )}">
            <span class="brand-mark" aria-hidden="true">${brandSvg()}</span>
            <span>${escapeHtml(site.name)}</span>
          </a>
          <p>${escapeHtml(dictionary.chrome.footerDescription)}</p>
        </div>
        <div class="footer-links" aria-label="Footer tools">
          ${primarySlugs
            .map((slug) => {
              const tool = toolMap.get(slug);
              return `<a href="${escapeHtml(buildPagePath(localeCode, slug))}">${escapeHtml(tool.navLabel)}</a>`;
            })
            .join("")}
          <a href="${escapeHtml(buildPagePath(localeCode, "remove-exif"))}">${escapeHtml(
            toolMap.get("remove-exif").navLabel
          )}</a>
        </div>
      </div>
    </footer>
    <script src="${escapeHtml(appScriptPath)}" defer></script>
  </body>
</html>
`;
}

function homePage(localeCode) {
  const dictionary = getDictionary(localeCode);
  const locale = getLocale(localeCode);
  const toolMap = buildToolMap(localeCode);
  const home = dictionary.home;
  const compressTool = toolMap.get("compress-image");
  const ogImageUrl = buildOgImageUrl(localeCode);
  generateOgImage({
    localeCode,
    title: home.h1,
    subtitle: home.body,
    kicker: home.toolsTitle
  });
  const structuredData = [
    organizationSchema(),
    websiteSchema(localeCode, buildAbsoluteUrl(buildPagePath(localeCode)), dictionary.siteDescription),
    webApplicationSchema({
      name: site.name,
      url: buildAbsoluteUrl(buildPagePath(localeCode)),
      description: dictionary.siteDescription,
      image: ogImageUrl,
      localeCode
    }),
    faqSchema(home.faq, locale.htmlLang)
  ];

  return layout({
    localeCode,
    title: home.title,
    description: home.description,
    ogImageUrl,
    structuredData,
    main: `
      <section class="hero-section">
        <div class="hero-grid">
          <div class="hero-copy">
            <span class="eyebrow">${escapeHtml(home.eyebrow)}</span>
            <h1>${escapeHtml(home.h1)}</h1>
            <p>${escapeHtml(home.body)}</p>
            <div class="hero-points">
              ${home.points.map((point) => `<span>${escapeHtml(point)}</span>`).join("")}
            </div>
          </div>
          <div class="hero-visual">
            <img src="/flashpic-preview.svg" alt="" width="560" height="360" />
          </div>
        </div>
      </section>

      <section class="interactive-section">
        <div class="content-narrow">
          <div class="section-heading">
            <span class="eyebrow">${escapeHtml(home.tryEyebrow)}</span>
            <h2>${escapeHtml(home.tryTitle)}</h2>
            <p>${escapeHtml(home.tryBody)}</p>
          </div>
          ${toolMount(localeCode, compressTool)}
        </div>
      </section>

      <section class="content-section" aria-labelledby="tools-title">
        <div class="section-heading">
          <span class="eyebrow">${escapeHtml(home.toolsEyebrow)}</span>
          <h2 id="tools-title">${escapeHtml(home.toolsTitle)}</h2>
        </div>
        ${toolCards(localeCode, Array.from(toolMap.values()))}
      </section>

      ${faqSection(localeCode, home.faq)}
    `
  });
}

function toolPage(localeCode, baseTool) {
  const dictionary = getDictionary(localeCode);
  const locale = getLocale(localeCode);
  const toolMap = buildToolMap(localeCode);
  const tool = toolMap.get(baseTool.slug);
  const relatedTools = tool.related.map((slug) => toolMap.get(slug)).filter(Boolean);
  const ogImageUrl = buildOgImageUrl(localeCode, tool.slug);
  generateOgImage({
    localeCode,
    currentSlug: tool.slug,
    title: tool.h1,
    subtitle: tool.intro,
    kicker: tool.kicker
  });
  const structuredData = [
    organizationSchema(),
    webApplicationSchema({
      name: tool.h1,
      url: buildAbsoluteUrl(buildPagePath(localeCode, tool.slug)),
      description: tool.description,
      image: ogImageUrl,
      localeCode
    }),
    breadcrumbSchema(localeCode, tool),
    faqSchema(tool.faq, locale.htmlLang)
  ];

  return layout({
    localeCode,
    currentSlug: tool.slug,
    title: tool.title,
    description: tool.description,
    ogImageUrl,
    structuredData,
    main: `
      <section class="tool-hero">
        <div class="content-narrow">
          <div class="tool-title-block">
            <span class="eyebrow">${escapeHtml(tool.kicker)}</span>
            <h1>${escapeHtml(tool.h1)}</h1>
            <p>${escapeHtml(tool.intro)}</p>
          </div>
          ${toolMount(localeCode, tool)}
        </div>
      </section>

      <section class="content-section split-section" aria-labelledby="benefits-title">
        <div class="section-heading">
          <span class="eyebrow">${escapeHtml(dictionary.chrome.benefitsEyebrow)}</span>
          <h2 id="benefits-title">${escapeHtml(dictionary.chrome.benefitsTitle)}</h2>
        </div>
        <div class="feature-list">
          ${tool.benefits
            .map(
              (benefit) => `<article>
                <h3>${escapeHtml(benefit)}</h3>
                <p>${escapeHtml(dictionary.chrome.featureBody)}</p>
              </article>`
            )
            .join("")}
        </div>
      </section>

      <section class="content-section split-section" aria-labelledby="steps-title">
        <div class="section-heading">
          <span class="eyebrow">${escapeHtml(dictionary.chrome.workflowEyebrow)}</span>
          <h2 id="steps-title">${escapeHtml(dictionary.chrome.workflowTitle)}</h2>
        </div>
        <ol class="step-list">
          ${tool.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
        </ol>
      </section>

      ${faqSection(localeCode, tool.faq)}

      <section class="content-section" aria-labelledby="related-title">
        <div class="section-heading">
          <span class="eyebrow">${escapeHtml(dictionary.chrome.relatedEyebrow)}</span>
          <h2 id="related-title">${escapeHtml(dictionary.chrome.relatedTitle)}</h2>
        </div>
        ${toolCards(localeCode, relatedTools)}
      </section>
    `
  });
}

function toolMount(localeCode, tool) {
  const locale = getLocale(localeCode);
  const runtimeConfig = {
    slug: tool.slug,
    h1: tool.h1,
    mode: tool.mode,
    outputFormat: tool.outputFormat,
    targetBytes: tool.targetBytes,
    defaultQuality: tool.defaultQuality,
    defaultMaxWidth: tool.defaultMaxWidth,
    defaultMaxHeight: tool.defaultMaxHeight,
    accept: tool.accept,
    primaryAction: tool.primaryAction,
    locale: locale.code,
    dir: locale.dir,
    messages: buildRuntimeMessages(localeCode)
  };

  return `<div data-flashpic-tool data-tool="${escapeAttribute(JSON.stringify(runtimeConfig))}"></div>`;
}

function toolCards(localeCode, items) {
  return `<div class="tool-card-grid">
    ${items
      .map(
        (tool) => `<a class="tool-card" href="${escapeHtml(buildPagePath(localeCode, tool.slug))}">
          <span class="tool-card-kicker">${escapeHtml(tool.kicker)}</span>
          <strong>${escapeHtml(tool.h1)}</strong>
          <span>${escapeHtml(tool.description)}</span>
        </a>`
      )
      .join("")}
  </div>`;
}

function faqSection(localeCode, items) {
  const dictionary = getDictionary(localeCode);

  return `<section class="content-section" aria-labelledby="faq-title">
    <div class="section-heading">
      <span class="eyebrow">${escapeHtml(dictionary.chrome.faqEyebrow)}</span>
      <h2 id="faq-title">${escapeHtml(dictionary.chrome.faqTitle)}</h2>
    </div>
    <div class="faq-list">
      ${items
        .map(
          (item) => `<details>
            <summary>${escapeHtml(item.question)}</summary>
            <p>${escapeHtml(item.answer)}</p>
          </details>`
        )
        .join("")}
    </div>
  </section>`;
}

function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    url: site.url,
    logo: buildAbsoluteUrl("/favicon.svg")
  };
}

function websiteSchema(localeCode, url, description) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${url}#website`,
    url,
    name: site.name,
    description,
    inLanguage: getLocale(localeCode).htmlLang,
    publisher: {
      "@id": organizationId
    }
  };
}

function webApplicationSchema({ name, url, description, image, localeCode }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name,
    url,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any modern browser",
    description,
    inLanguage: getLocale(localeCode).htmlLang,
    image,
    isAccessibleForFree: true,
    browserRequirements: "Requires JavaScript and a modern browser.",
    publisher: {
      "@id": organizationId
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    }
  };
}

function breadcrumbSchema(localeCode, tool) {
  const dictionary = getDictionary(localeCode);

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: dictionary.chrome.homeLabel,
        item: buildAbsoluteUrl(buildPagePath(localeCode))
      },
      {
        "@type": "ListItem",
        position: 2,
        name: tool.h1,
        item: buildAbsoluteUrl(buildPagePath(localeCode, tool.slug))
      }
    ]
  };
}

function faqSchema(items, htmlLang) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: htmlLang,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

function brandSvg() {
  return `<svg viewBox="0 0 32 32" aria-hidden="true">
    <rect x="4" y="5" width="24" height="22" rx="5" fill="currentColor"></rect>
    <path d="M9 21l4.5-5 3.5 3.8 2.7-3.1L24 21H9z" fill="#ccfbf1"></path>
    <path d="M20.5 10.8h3.8l-4.7 5.7 1.1-4h-3.5l4.6-5.2-1.3 3.5z" fill="#f59e0b"></path>
  </svg>`;
}

function writePage(path, content) {
  const outputPath = join(process.cwd(), path);
  mkdirSync(join(outputPath, ".."), { recursive: true });
  writeFileSync(outputPath, content);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

function escapeScriptJson(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

let generatedPageCount = 0;
rmSync(join(process.cwd(), "og"), { recursive: true, force: true });

for (const locale of locales) {
  writePage(buildOutputPath(locale.code), homePage(locale.code));
  generatedPageCount += 1;

  for (const baseTool of baseTools) {
    writePage(buildOutputPath(locale.code, baseTool.slug), toolPage(locale.code, baseTool));
    generatedPageCount += 1;
  }
}

writePage(
  "robots.txt",
  `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`
);

const sitemapUrls = locales.flatMap((locale) => [
  buildAbsoluteUrl(buildPagePath(locale.code)),
  ...baseTools.map((tool) => buildAbsoluteUrl(buildPagePath(locale.code, tool.slug)))
]);

const sitemapEntries = locales.flatMap((locale) => [
  {
    localeCode: locale.code,
    currentSlug: "",
    url: buildAbsoluteUrl(buildPagePath(locale.code))
  },
  ...baseTools.map((tool) => ({
    localeCode: locale.code,
    currentSlug: tool.slug,
    url: buildAbsoluteUrl(buildPagePath(locale.code, tool.slug))
  }))
]);

writePage(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${entry.url}</loc>
    <lastmod>${buildTimestamp}</lastmod>
    ${buildAlternateLinks(entry.currentSlug)
      .map(
        (link) =>
          `<xhtml:link rel="alternate" hreflang="${escapeHtml(link.hreflang)}" href="${escapeHtml(link.href)}" />`
      )
      .join("\n    ")}
  </url>`
  )
  .join("\n")}
</urlset>
`
);

// 生成面向 AI 检索的 llms.txt 与 llms-full.txt（仅描述站内真实已实现的功能与 URL）
function buildLlmsTxt() {
  const englishTools = buildLocalizedTools(defaultLocale);
  const homeUrl = buildAbsoluteUrl(buildPagePath(defaultLocale));
  const toolLines = englishTools.map(
    (tool) => `- [${tool.h1}](${buildAbsoluteUrl(buildPagePath(defaultLocale, tool.slug))}): ${tool.description}`
  );
  const localeLines = locales.map(
    (locale) =>
      `- [${locale.label} (${locale.nativeLabel})](${buildAbsoluteUrl(buildPagePath(locale.code))}): \`${locale.hreflang}\`${locale.dir === "rtl" ? " (RTL)" : ""}`
  );

  return `# ${site.name}

> Free, browser-based image utility site (${locales.length} locales × ${baseTools.length + 1} pages = ${generatedPageCount} static URLs) for compressing, converting, resizing, and cleaning common EXIF metadata from JPG, PNG, and WebP images.

All supported image files are processed locally inside the user's browser with no account, no installation, and no server-side upload or storage. Batch processing supports up to 20 files per queue (up to 18 MB per file) with individual downloads or a single ZIP archive.

## Core Tools (English)
- [Home](${homeUrl}): ${getDictionary(defaultLocale).home.description}
${toolLines.join("\n")}

## Supported Locales (${locales.length})
${localeLines.join("\n")}

## Full Index & Machine-Readable Files
- [llms-full.txt](${buildAbsoluteUrl("/llms-full.txt")}): Full tool specifications, workflow/FAQ details, privacy notes, and all ${generatedPageCount} localized URLs
- [sitemap.xml](${buildAbsoluteUrl("/sitemap.xml")}): XML sitemap with hreflang alternates for all ${generatedPageCount} canonical URLs
- [robots.txt](${buildAbsoluteUrl("/robots.txt")}): Crawler directives
`;
}

function buildLlmsFullTxt() {
  const englishDictionary = getDictionary(defaultLocale);
  const englishTools = buildLocalizedTools(defaultLocale);

  const toolSections = englishTools.map((tool) => {
    const url = buildAbsoluteUrl(buildPagePath(defaultLocale, tool.slug));
    const benefits = tool.benefits.map((item) => `- ${item}`).join("\n");
    const steps = tool.steps.map((item, idx) => `${idx + 1}. ${item}`).join("\n");
    const faq = tool.faq.map((item) => `- **Q:** ${item.question}\n  **A:** ${item.answer}`).join("\n");
    return `### ${tool.h1}
- URL: ${url}
- Slug: \`${tool.slug}\`
- Mode: \`${tool.mode}\`
- Accepted MIME types: \`${tool.accept}\`
- Output format: \`${tool.outputFormat}\`${tool.targetBytes ? `\n- Target size: ${Math.round(tool.targetBytes / 1024)} KB (${tool.targetBytes} bytes)` : ""}
- Summary: ${tool.intro}

Benefits:
${benefits}

Steps:
${steps}

FAQ:
${faq}`;
  });

  const homeFaq = englishDictionary.home.faq
    .map((item) => `- **Q:** ${item.question}\n  **A:** ${item.answer}`)
    .join("\n");

  const localizedUrlSections = locales.map((locale) => {
    const localeTools = buildLocalizedTools(locale.code);
    const urls = [
      `- [${locale.label} Home](${buildAbsoluteUrl(buildPagePath(locale.code))})`,
      ...localeTools.map(
        (tool) => `- [${tool.h1}](${buildAbsoluteUrl(buildPagePath(locale.code, tool.slug))})`
      )
    ];
    return `### ${locale.label} (${locale.nativeLabel}, \`${locale.hreflang}\`${locale.dir === "rtl" ? ", RTL" : ""})
${urls.join("\n")}`;
  });

  return `# ${site.name} — Full Documentation for LLMs

> Canonical origin: ${site.url}
> Coverage: ${locales.length} locales × ${baseTools.length + 1} pages (1 home page + ${baseTools.length} image tools) = ${generatedPageCount} static URLs (no trailing slashes).

## Overview
FlashPic is a static, browser-based image utility site designed for fast everyday image tasks:
- General image compression for JPG, PNG, and WebP
- Target-size compression to 100KB and 200KB (JPEG output, optional downscaling when needed)
- Format conversion: JPG to WebP, PNG to JPG (white background for transparent areas), WebP to JPG (white background for transparent areas)
- Image resizing within custom maximum width and height limits (keeps aspect ratio by default without cropping)
- Common EXIF/metadata cleanup by re-exporting supported images through the browser canvas

## Privacy & Processing Model
- **Local browser processing**: Supported images are processed directly in the user's browser.
- **No server storage**: FlashPic does not upload or store user image files on a server.
- **No account or install required**: All tools run directly in a modern browser with JavaScript enabled.
- **Metadata note**: The EXIF cleanup tool removes common embedded metadata for supported formats via browser canvas re-export. For highly sensitive files, users should verify output with a dedicated metadata inspector.

## Supported Formats & Limits
- Supported formats: JPG (\`image/jpeg\`), PNG (\`image/png\`), WebP (\`image/webp\`)
- Batch queue limit: Up to 20 files per batch
- Maximum file size: 18 MB per file
- Downloads: Individual processed files or a combined ZIP archive

## Tool Details (English)

${toolSections.join("\n\n")}

## General FAQ

${homeFaq}

## All Canonical Localized URLs (${generatedPageCount})

${localizedUrlSections.join("\n\n")}

## Discovery Files
- [llms.txt](${buildAbsoluteUrl("/llms.txt")})
- [llms-full.txt](${buildAbsoluteUrl("/llms-full.txt")})
- [sitemap.xml](${buildAbsoluteUrl("/sitemap.xml")})
- [robots.txt](${buildAbsoluteUrl("/robots.txt")})
`;
}

writePage("llms.txt", buildLlmsTxt());
writePage("llms-full.txt", buildLlmsFullTxt());

console.log(`Generated ${generatedPageCount} HTML pages across ${locales.length} locales.`);
