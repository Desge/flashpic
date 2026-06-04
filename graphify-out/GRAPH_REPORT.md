# Graph Report - flashpic.top  (2026-06-04)

## Corpus Check
- 4 files · ~138,652 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 80 nodes · 198 edges · 9 communities detected
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]

## God Nodes (most connected - your core abstractions)
1. `homePage()` - 17 edges
2. `toolPage()` - 17 edges
3. `layout()` - 14 edges
4. `getDictionary()` - 11 edges
5. `escapeHtml()` - 9 edges
6. `getLocale()` - 8 edges
7. `generateOgImage()` - 8 edges
8. `buildAbsoluteUrl()` - 8 edges
9. `processImage()` - 8 edges
10. `createZip()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `getLocale()` --calls--> `generateOgImage()`  [INFERRED]
  scripts/i18n-data.js → scripts/generate-site.js
- `getLocale()` --calls--> `layout()`  [INFERRED]
  scripts/i18n-data.js → scripts/generate-site.js
- `getDictionary()` --calls--> `renderLanguageSwitcher()`  [INFERRED]
  scripts/i18n-data.js → scripts/generate-site.js
- `getDictionary()` --calls--> `renderThemeToggle()`  [INFERRED]
  scripts/i18n-data.js → scripts/generate-site.js
- `getDictionary()` --calls--> `layout()`  [INFERRED]
  scripts/i18n-data.js → scripts/generate-site.js

## Communities

### Community 0 - "Community 0"
Cohesion: 0.27
Nodes (10): calculateBoundedSize(), calculateResize(), extensionForMime(), initFlashPicTools(), initThemeToggle(), loadImage(), processImage(), replaceExtension() (+2 more)

### Community 1 - "Community 1"
Cohesion: 0.27
Nodes (7): assetKey(), buildOgImagePath(), buildOgImageUrl(), generateOgImage(), normalizeText(), truncateText(), wrapText()

### Community 2 - "Community 2"
Cohesion: 0.35
Nodes (11): buildLocalizedTools(), buildToolMap(), faqSchema(), faqSection(), homePage(), toolCards(), toolMount(), toolPage() (+3 more)

### Community 3 - "Community 3"
Cohesion: 0.33
Nodes (9): crc32(), createCentralDirectoryHeader(), createEndOfCentralDirectory(), createLocalFileHeader(), createZip(), encodeUtf8(), safeZipName(), writeU16() (+1 more)

### Community 4 - "Community 4"
Cohesion: 0.5
Nodes (8): createTool(), escapeHtml(), formatBytes(), message(), reductionPercent(), renderControls(), renderRow(), statusBadge()

### Community 5 - "Community 5"
Cohesion: 0.38
Nodes (7): brandSvg(), escapeAttribute(), escapeHtml(), layout(), renderLanguageSwitcher(), renderThemeToggle(), themeInitScript()

### Community 6 - "Community 6"
Cohesion: 0.52
Nodes (6): buildLocalizedTool(), buildRuntimeMessages(), fill(), fillFaqItems(), getDictionary(), getToolNavigationLabel()

### Community 7 - "Community 7"
Cohesion: 0.4
Nodes (6): breadcrumbSchema(), buildAbsoluteUrl(), buildAlternateLinks(), buildPagePath(), organizationSchema(), renderAlternateLinkTags()

### Community 8 - "Community 8"
Cohesion: 0.83
Nodes (4): canvasToBlob(), compressToTarget(), drawToCanvas(), renderImage()

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `getDictionary()` connect `Community 6` to `Community 2`, `Community 5`, `Community 7`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Why does `homePage()` connect `Community 2` to `Community 1`, `Community 5`, `Community 6`, `Community 7`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Why does `toolPage()` connect `Community 2` to `Community 1`, `Community 5`, `Community 6`, `Community 7`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `homePage()` (e.g. with `getDictionary()` and `getLocale()`) actually correct?**
  _`homePage()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `toolPage()` (e.g. with `getDictionary()` and `getLocale()`) actually correct?**
  _`toolPage()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `layout()` (e.g. with `getLocale()` and `getDictionary()`) actually correct?**
  _`layout()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 7 inferred relationships involving `getDictionary()` (e.g. with `renderLanguageSwitcher()` and `renderThemeToggle()`) actually correct?**
  _`getDictionary()` has 7 INFERRED edges - model-reasoned connections that need verification._