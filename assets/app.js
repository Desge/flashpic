const maxFiles = 20;
const maxFileSize = 18 * 1024 * 1024;
const supportedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

const defaultMessages = {
  dropzoneTitle: "Drop images here or browse files",
  dropzoneCopy: "JPG, PNG, and WebP. Up to {count} files, {size} each.",
  settings: "Settings",
  quality: "Quality",
  outputFormat: "Output format",
  maxWidth: "Max width",
  maxHeight: "Max height",
  keepAspect: "Keep aspect ratio",
  targetSize: "Target size",
  downloadZip: "Download ZIP",
  clear: "Clear",
  localProcessing: "Files are processed in your browser for this MVP. FlashPic does not store your images.",
  failedFiles: "{count} files could not be processed. Check the status column below.",
  selectedImages: "Selected images will appear here with size, status, and download controls.",
  file: "File",
  size: "Size",
  result: "Result",
  status: "Status",
  download: "Download",
  pending: "Pending",
  queued: "Queued",
  done: "Done",
  processing: "Processing...",
  processingShort: "Processing",
  error: "Error",
  unsupportedFormat: "{name}: unsupported format",
  fileTooLarge: "{name}: larger than {size}",
  queueLimit: "Only {count} files can be queued at once.",
  qualitySmall: "Smaller file",
  qualityBalanced: "Balanced",
  qualityHigh: "Higher quality",
  auto: "Auto",
  jpg: "JPG",
  png: "PNG",
  webp: "WebP",
  decodeError: "The image could not be decoded by this browser.",
  canvasUnavailable: "Canvas rendering is not available in this browser.",
  outputCreateError: "The browser could not create the output image.",
  processingFailed: "Processing failed."
};

const icons = {
  sun:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3a6 6 0 1 0 9 9 9 9 0 1 1-9-9z"/></svg>',
  upload:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M20 16.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3.5"/></svg>',
  settings:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.73l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
  refresh:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15.2-6.5"/><path d="M18 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.2 6.5"/><path d="M6 21v-5h5"/></svg>',
  archive:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>',
  lock:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  file:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><path d="M14 2v6h6"/><path d="m10 15 2-2 4 4"/><path d="m8 17 2-2"/></svg>',
  download:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  error:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
  loader:
    '<svg class="spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a9 9 0 0 1-9 9"/></svg>'
};

function initFlashPicTools() {
  initThemeToggle();
  document.querySelectorAll("[data-flashpic-tool]").forEach((root) => {
    const config = JSON.parse(root.dataset.tool || "{}");
    createTool(root, config);
  });
}

function initThemeToggle() {
  const root = document.documentElement;
  const button = document.querySelector("[data-theme-toggle]");

  if (!button) {
    return;
  }

  const storageKey = "flashpic-theme";
  const labels = {
    light: button.dataset.labelLight || "Light",
    dark: button.dataset.labelDark || "Dark"
  };
  const systemThemeQuery =
    typeof window.matchMedia === "function" ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function currentTheme() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }

  function storedTheme() {
    try {
      const stored = localStorage.getItem(storageKey);
      return stored === "dark" || stored === "light" ? stored : "";
    } catch (error) {
      return "";
    }
  }

  function renderThemeButton() {
    const theme = currentTheme();
    const nextTheme = theme === "dark" ? "light" : "dark";
    button.dataset.theme = theme;
    button.innerHTML = `
      <span class="theme-toggle-track" aria-hidden="true">
        <span class="theme-toggle-icon theme-toggle-icon-light">${icons.sun}</span>
        <span class="theme-toggle-icon theme-toggle-icon-dark">${icons.moon}</span>
        <span class="theme-toggle-thumb">
          <span class="theme-toggle-thumb-icon theme-toggle-thumb-icon-light">${icons.sun}</span>
          <span class="theme-toggle-thumb-icon theme-toggle-thumb-icon-dark">${icons.moon}</span>
        </span>
      </span>
      <span class="visually-hidden">${escapeHtml(`${labels[theme]} / ${labels[nextTheme]}`)}</span>
    `;
    button.setAttribute("aria-pressed", String(theme === "dark"));
    button.setAttribute("aria-label", labels[nextTheme]);
    button.setAttribute("title", labels[nextTheme]);
  }

  button.addEventListener("click", () => {
    const nextTheme = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch (error) {
      // Ignore storage failures and keep the in-memory theme.
    }
    renderThemeButton();
  });

  if (systemThemeQuery) {
    const syncWithSystemTheme = (event) => {
      if (storedTheme()) {
        return;
      }
      root.dataset.theme = event.matches ? "dark" : "light";
      renderThemeButton();
    };

    if (typeof systemThemeQuery.addEventListener === "function") {
      systemThemeQuery.addEventListener("change", syncWithSystemTheme);
    } else if (typeof systemThemeQuery.addListener === "function") {
      systemThemeQuery.addListener(syncWithSystemTheme);
    }
  }

  renderThemeButton();
}

function createTool(root, config) {
  const messages = { ...defaultMessages, ...(config.messages || {}) };
  const state = {
    items: [],
    isProcessing: false,
    quality: Number(config.defaultQuality || 0.76),
    outputFormat: config.outputFormat || "auto",
    maxWidth: Number(config.defaultMaxWidth || 1200),
    maxHeight: Number(config.defaultMaxHeight || 1200),
    preserveAspect: true,
    notice: ""
  };

  root.setAttribute("dir", config.dir || "ltr");
  root.innerHTML = `
    <section class="tool-shell" aria-label="${escapeHtml(config.h1 || "Image tool")}">
      <div class="tool-panel">
        <div class="dropzone" role="button" tabindex="0">
          <input class="visually-hidden" type="file" accept="${escapeHtml(config.accept)}" multiple />
          <span class="dropzone-icon">${icons.upload}</span>
          <span class="dropzone-title">${escapeHtml(message(messages, "dropzoneTitle"))}</span>
          <span class="dropzone-copy">${escapeHtml(
            message(messages, "dropzoneCopy", { count: maxFiles, size: formatBytes(maxFileSize) })
          )}</span>
        </div>
        <div class="tool-controls" aria-label="${escapeHtml(message(messages, "settings"))}"></div>
        <div class="action-row">
          <button class="button button-primary" type="button" data-action="process">${icons.refresh}<span>${escapeHtml(
            config.primaryAction || "Process images"
          )}</span></button>
          <button class="button button-secondary" type="button" data-action="download-all" disabled>${icons.archive}<span>${escapeHtml(
            message(messages, "downloadZip")
          )}</span></button>
          <button class="button button-ghost" type="button" data-action="clear" disabled>${escapeHtml(
            message(messages, "clear")
          )}</button>
        </div>
        <div class="privacy-line">${icons.lock}<span>${escapeHtml(message(messages, "localProcessing"))}</span></div>
        <p class="notice notice-warning" hidden></p>
        <p class="notice notice-error" hidden></p>
        <div class="result-area" aria-live="polite"></div>
      </div>
    </section>
  `;

  const dropzone = root.querySelector(".dropzone");
  const fileInput = root.querySelector('input[type="file"]');
  const controls = root.querySelector(".tool-controls");
  const processButton = root.querySelector('[data-action="process"]');
  const downloadAllButton = root.querySelector('[data-action="download-all"]');
  const clearButton = root.querySelector('[data-action="clear"]');

  renderControls(controls, config, state, messages, render);

  function invalidateProcessedItems() {
    let changed = false;

    state.items.forEach((item) => {
      if (item.status === "processing") {
        return;
      }

      if (item.status !== "queued" || item.result || item.error) {
        item.status = "queued";
        item.result = null;
        item.error = "";
        changed = true;
      }
    });

    return changed;
  }

  function updateProcessingOptions(updateState) {
    updateState();
    invalidateProcessedItems();
    render();
  }

  controls.querySelector('[data-control="quality"]')?.addEventListener("change", (event) => {
    updateProcessingOptions(() => {
      state.quality = Number(event.target.value);
    });
  });
  controls.querySelector('[data-control="format"]')?.addEventListener("change", (event) => {
    updateProcessingOptions(() => {
      state.outputFormat = event.target.value;
    });
  });
  controls.querySelector('[data-control="max-width"]')?.addEventListener("change", (event) => {
    updateProcessingOptions(() => {
      state.maxWidth = Number(event.target.value);
    });
  });
  controls.querySelector('[data-control="max-height"]')?.addEventListener("change", (event) => {
    updateProcessingOptions(() => {
      state.maxHeight = Number(event.target.value);
    });
  });
  controls.querySelector('[data-control="preserve-aspect"]')?.addEventListener("change", (event) => {
    updateProcessingOptions(() => {
      state.preserveAspect = event.target.checked;
    });
  });

  dropzone.addEventListener("click", () => fileInput.click());
  dropzone.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      fileInput.click();
    }
  });
  dropzone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropzone.classList.add("is-dragging");
  });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-dragging"));
  dropzone.addEventListener("drop", (event) => {
    event.preventDefault();
    dropzone.classList.remove("is-dragging");
    handleFiles(event.dataTransfer.files);
  });
  fileInput.addEventListener("change", (event) => {
    handleFiles(event.target.files);
    fileInput.value = "";
  });
  processButton.addEventListener("click", () => processQueue());
  clearButton.addEventListener("click", () => {
    state.items = [];
    state.notice = "";
    render();
  });
  downloadAllButton.addEventListener("click", () => downloadAll());

  function handleFiles(fileList) {
    const incoming = Array.from(fileList || []);
    const availableSlots = Math.max(0, maxFiles - state.items.length);
    const rejected = [];

    incoming.slice(0, availableSlots).forEach((file) => {
      if (!isSupportedImage(file, config.accept)) {
        rejected.push(message(messages, "unsupportedFormat", { name: file.name }));
        return;
      }

      if (file.size > maxFileSize) {
        rejected.push(message(messages, "fileTooLarge", { name: file.name, size: formatBytes(maxFileSize) }));
        return;
      }

      state.items.push({
        id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2)}`,
        file,
        status: "queued",
        result: null,
        error: ""
      });
    });

    if (incoming.length > availableSlots) {
      rejected.push(message(messages, "queueLimit", { count: maxFiles }));
    }

    state.notice = rejected.slice(0, 3).join(" | ");
    render();
  }

  async function processQueue() {
    if (!state.items.length || state.isProcessing) {
      return;
    }

    state.isProcessing = true;
    state.notice = "";
    render();

    for (const item of state.items) {
      if (item.status === "done") {
        continue;
      }

      item.status = "processing";
      item.error = "";
      render();

      try {
        item.result = await processImage(item.file, {
          mode: config.mode,
          outputFormat: state.outputFormat,
          quality: state.quality,
          targetBytes: config.targetBytes,
          maxWidth: state.maxWidth,
          maxHeight: state.maxHeight,
          preserveAspect: state.preserveAspect,
          messages
        });
        item.status = "done";
      } catch (error) {
        item.status = "error";
        item.error = error instanceof Error ? error.message : message(messages, "processingFailed");
      }

      render();
      await new Promise((resolve) => window.setTimeout(resolve, 20));
    }

    state.isProcessing = false;
    render();
  }

  async function downloadAll() {
    const completed = state.items.filter((item) => item.status === "done" && item.result);

    if (!completed.length) {
      return;
    }

    const zipBlob = await createZip(
      completed.map((item) => ({
        name: item.result.fileName,
        blob: item.result.blob
      }))
    );

    downloadBlob(zipBlob, `flashpic-${config.slug || "images"}.zip`);
  }

  function render() {
    const completedCount = state.items.filter((item) => item.status === "done" && item.result).length;
    const failedCount = state.items.filter((item) => item.status === "error").length;
    const warning = root.querySelector(".notice-warning");
    const error = root.querySelector(".notice-error");
    const resultArea = root.querySelector(".result-area");

    processButton.disabled = !state.items.length || state.isProcessing;
    downloadAllButton.disabled = !completedCount;
    clearButton.disabled = !state.items.length || state.isProcessing;
    controls
      .querySelectorAll("select, input")
      .forEach((element) => {
        element.disabled = state.isProcessing;
      });
    processButton.innerHTML = state.isProcessing
      ? `${icons.loader}<span>${escapeHtml(message(messages, "processing"))}</span>`
      : `${icons.refresh}<span>${escapeHtml(config.primaryAction || "Process images")}</span>`;

    warning.hidden = !state.notice;
    warning.textContent = state.notice;
    error.hidden = !failedCount;
    error.textContent = failedCount ? message(messages, "failedFiles", { count: failedCount }) : "";

    if (!state.items.length) {
      resultArea.innerHTML = `<div class="empty-state">${icons.file}<p>${escapeHtml(
        message(messages, "selectedImages")
      )}</p></div>`;
      return;
    }

    resultArea.innerHTML = `
      <div class="table-wrap">
        <table class="result-table">
          <thead>
            <tr>
              <th scope="col">${escapeHtml(message(messages, "file"))}</th>
              <th scope="col">${escapeHtml(message(messages, "size"))}</th>
              <th scope="col">${escapeHtml(message(messages, "result"))}</th>
              <th scope="col">${escapeHtml(message(messages, "status"))}</th>
              <th scope="col">${escapeHtml(message(messages, "download"))}</th>
            </tr>
          </thead>
          <tbody>
            ${state.items.map((item) => renderRow(item, messages)).join("")}
          </tbody>
        </table>
      </div>
    `;

    resultArea.querySelectorAll("[data-download-id]").forEach((button) => {
      button.addEventListener("click", () => {
        const item = state.items.find((entry) => entry.id === button.dataset.downloadId);

        if (item && item.result) {
          downloadBlob(item.result.blob, item.result.fileName);
        }
      });
    });
  }

  render();
}

function renderControls(controls, config, state, messages, render) {
  const qualityOptions = [
    ["0.62", message(messages, "qualitySmall")],
    ["0.76", message(messages, "qualityBalanced")],
    ["0.88", message(messages, "qualityHigh")]
  ];
  const formatOptions = [
    ["auto", message(messages, "auto")],
    ["image/jpeg", message(messages, "jpg")],
    ["image/png", message(messages, "png")],
    ["image/webp", message(messages, "webp")]
  ];
  const controlsHtml = [`<div class="control-heading">${icons.settings}<span>${escapeHtml(message(messages, "settings"))}</span></div>`];

  if (["compress", "convert", "exif"].includes(config.mode)) {
    controlsHtml.push(`
      <label class="field">
        <span>${escapeHtml(message(messages, "quality"))}</span>
        <select data-control="quality">
          ${qualityOptions
            .map(
              ([value, label]) =>
                `<option value="${value}" ${Number(value) === state.quality ? "selected" : ""}>${escapeHtml(label)}</option>`
            )
            .join("")}
        </select>
      </label>
    `);
  }

  if (config.mode === "compress") {
    controlsHtml.push(`
      <label class="field">
        <span>${escapeHtml(message(messages, "outputFormat"))}</span>
        <select data-control="format">
          ${formatOptions
            .map(
              ([value, label]) =>
                `<option value="${value}" ${value === state.outputFormat ? "selected" : ""}>${escapeHtml(label)}</option>`
            )
            .join("")}
        </select>
      </label>
    `);
  }

  if (config.mode === "resize") {
    controlsHtml.push(`
      <label class="field">
        <span>${escapeHtml(message(messages, "maxWidth"))}</span>
        <input data-control="max-width" type="number" min="1" max="12000" value="${state.maxWidth}" />
      </label>
      <label class="field">
        <span>${escapeHtml(message(messages, "maxHeight"))}</span>
        <input data-control="max-height" type="number" min="1" max="12000" value="${state.maxHeight}" />
      </label>
      <label class="check-field">
        <input data-control="preserve-aspect" type="checkbox" checked />
        <span>${escapeHtml(message(messages, "keepAspect"))}</span>
      </label>
    `);
  }

  if (config.mode === "target-compress" && config.targetBytes) {
    controlsHtml.push(
      `<div class="target-note">${escapeHtml(message(messages, "targetSize"))}:&nbsp;<strong>${formatBytes(
        config.targetBytes
      )}</strong></div>`
    );
  }

  controls.innerHTML = controlsHtml.join("");
}

function renderRow(item, messages) {
  const result = item.result
    ? `${formatBytes(item.result.outputBytes)} / ${item.result.width}x${item.result.height} / ${reductionPercent(
        item.result.originalBytes,
        item.result.outputBytes
      )}`
    : `<span class="muted">${escapeHtml(message(messages, "pending"))}</span>`;
  const downloadTitle = item.result ? `${message(messages, "download")} ${item.result.fileName}` : "";
  const download = item.result
    ? `<button class="icon-button" type="button" data-download-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(
        downloadTitle
      )}" title="${escapeHtml(downloadTitle)}">${icons.download}</button>`
    : '<span class="muted">-</span>';

  return `
    <tr>
      <td data-label="${escapeHtml(message(messages, "file"))}"><span class="file-name">${escapeHtml(item.file.name)}</span></td>
      <td data-label="${escapeHtml(message(messages, "size"))}">${formatBytes(item.file.size)}</td>
      <td data-label="${escapeHtml(message(messages, "result"))}">${result}</td>
      <td data-label="${escapeHtml(message(messages, "status"))}">${statusBadge(item, messages)}</td>
      <td data-label="${escapeHtml(message(messages, "download"))}">${download}</td>
    </tr>
  `;
}

function statusBadge(item, messages) {
  if (item.status === "done") {
    return `<span class="status status-done">${icons.check}${escapeHtml(message(messages, "done"))}</span>`;
  }

  if (item.status === "processing") {
    return `<span class="status status-processing">${icons.loader}${escapeHtml(
      message(messages, "processingShort")
    )}</span>`;
  }

  if (item.status === "error") {
    return `<span class="status status-error" title="${escapeHtml(item.error)}">${icons.error}${escapeHtml(
      message(messages, "error")
    )}</span>`;
  }

  return `<span class="status status-queued">${escapeHtml(message(messages, "queued"))}</span>`;
}

function message(messages, key, values = {}) {
  const template = messages[key] ?? defaultMessages[key] ?? key;
  return String(template).replace(/\{(\w+)\}/g, (_, token) => String(values[token] ?? ""));
}

function isSupportedImage(file, accept) {
  if (!supportedTypes.has(file.type)) {
    return false;
  }

  const accepted = String(accept || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return !accepted.length || accepted.includes(file.type);
}

async function processImage(file, options) {
  const image = await loadImage(file, options.messages);
  const outputMime = resolveOutputMime(file, options.outputFormat);

  if (options.mode === "target-compress" && options.targetBytes) {
    return compressToTarget(file, image, outputMime, options);
  }

  if (options.mode === "resize") {
    const dimensions = calculateResize(image.width, image.height, options.maxWidth, options.maxHeight, options.preserveAspect);
    const blob = await renderImage(
      image.element,
      dimensions.width,
      dimensions.height,
      outputMime,
      options.quality,
      options.messages
    );
    return toResult(file, blob, outputMime, dimensions.width, dimensions.height);
  }

  const dimensions =
    options.mode === "compress"
      ? calculateBoundedSize(image.width, image.height, 2400, 2400)
      : { width: image.width, height: image.height };
  const blob = await renderImage(
    image.element,
    dimensions.width,
    dimensions.height,
    outputMime,
    options.quality,
    options.messages
  );
  return toResult(file, blob, outputMime, dimensions.width, dimensions.height);
}

async function loadImage(file, messages) {
  const url = URL.createObjectURL(file);

  try {
    const element = await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(message(messages, "decodeError")));
      img.src = url;
    });

    return {
      element,
      width: element.naturalWidth || element.width,
      height: element.naturalHeight || element.height
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

function resolveOutputMime(file, outputFormat) {
  if (outputFormat && outputFormat !== "auto") {
    return outputFormat;
  }

  if (file.type === "image/png" || file.type === "image/webp") {
    return "image/webp";
  }

  return "image/jpeg";
}

function calculateResize(sourceWidth, sourceHeight, maxWidth = sourceWidth, maxHeight = sourceHeight, preserveAspect = true) {
  const safeMaxWidth = Math.max(1, Math.round(maxWidth || sourceWidth));
  const safeMaxHeight = Math.max(1, Math.round(maxHeight || sourceHeight));

  if (!preserveAspect) {
    return { width: safeMaxWidth, height: safeMaxHeight };
  }

  return calculateBoundedSize(sourceWidth, sourceHeight, safeMaxWidth, safeMaxHeight);
}

function calculateBoundedSize(sourceWidth, sourceHeight, maxWidth, maxHeight) {
  const scale = Math.min(1, maxWidth / sourceWidth, maxHeight / sourceHeight);
  return {
    width: Math.max(1, Math.round(sourceWidth * scale)),
    height: Math.max(1, Math.round(sourceHeight * scale))
  };
}

async function compressToTarget(file, image, outputMime, options) {
  const targetBytes = options.targetBytes || file.size;
  let width = image.width;
  let height = image.height;
  let bestBlob = null;
  let bestWidth = width;
  let bestHeight = height;

  for (let scaleRound = 0; scaleRound < 9; scaleRound += 1) {
    const canvas = drawToCanvas(image.element, width, height, outputMime, options.messages);
    let low = 0.32;
    let high = Math.min(0.95, Math.max(0.5, options.quality));

    for (let attempt = 0; attempt < 8; attempt += 1) {
      const quality = (low + high) / 2;
      const blob = await canvasToBlob(canvas, outputMime, quality, options.messages);

      if (!bestBlob || Math.abs(blob.size - targetBytes) < Math.abs(bestBlob.size - targetBytes)) {
        bestBlob = blob;
        bestWidth = width;
        bestHeight = height;
      }

      if (blob.size > targetBytes) {
        high = quality;
      } else {
        low = quality;
      }
    }

    if (bestBlob && bestBlob.size <= targetBytes) {
      break;
    }

    width = Math.max(1, Math.round(width * 0.88));
    height = Math.max(1, Math.round(height * 0.88));
  }

  const blob =
    bestBlob ||
    (await renderImage(image.element, bestWidth, bestHeight, outputMime, options.quality, options.messages));
  return toResult(file, blob, outputMime, bestWidth, bestHeight);
}

async function renderImage(image, width, height, outputMime, quality, messages) {
  const canvas = drawToCanvas(image, width, height, outputMime, messages);
  return canvasToBlob(canvas, outputMime, quality, messages);
}

function drawToCanvas(image, width, height, outputMime, messages) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { alpha: outputMime !== "image/jpeg" });

  if (!context) {
    throw new Error(message(messages, "canvasUnavailable"));
  }

  if (outputMime === "image/jpeg") {
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
  }

  context.drawImage(image, 0, 0, width, height);
  return canvas;
}

function canvasToBlob(canvas, outputMime, quality, messages) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error(message(messages, "outputCreateError")));
          return;
        }

        resolve(blob);
      },
      outputMime,
      quality
    );
  });
}

function toResult(file, blob, outputMime, width, height) {
  return {
    blob,
    fileName: replaceExtension(file.name, extensionForMime(outputMime)),
    originalBytes: file.size,
    outputBytes: blob.size,
    width,
    height,
    mime: outputMime
  };
}

function replaceExtension(fileName, extension) {
  const cleanName = fileName.replace(/\.[^.]+$/, "");
  return `${cleanName || "flashpic-image"}.${extension}`;
}

function extensionForMime(mime) {
  if (mime === "image/png") {
    return "png";
  }
  if (mime === "image/webp") {
    return "webp";
  }
  return "jpg";
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "0 KB";
  }

  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  const precision = value >= 10 || unitIndex === 0 ? 0 : 1;
  return `${value.toFixed(precision)} ${units[unitIndex]}`;
}

function reductionPercent(original, output) {
  if (!original || output >= original) {
    return "0%";
  }

  return `${Math.round(((original - output) / original) * 100)}%`;
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function createZip(files) {
  const entries = [];
  const chunks = [];
  let offset = 0;

  for (const file of files) {
    const bytes = new Uint8Array(await file.blob.arrayBuffer());
    const nameBytes = encodeUtf8(safeZipName(file.name));
    const crc = crc32(bytes);
    const localHeader = createLocalFileHeader(nameBytes, bytes.length, crc);
    chunks.push(localHeader, bytes);
    entries.push({ nameBytes, crc, size: bytes.length, offset });
    offset += localHeader.length + bytes.length;
  }

  const centralStart = offset;

  for (const entry of entries) {
    const central = createCentralDirectoryHeader(entry);
    chunks.push(central);
    offset += central.length;
  }

  chunks.push(createEndOfCentralDirectory(entries.length, offset - centralStart, centralStart));

  return new Blob(chunks, { type: "application/zip" });
}

function createLocalFileHeader(nameBytes, size, crc) {
  const buffer = new ArrayBuffer(30 + nameBytes.length);
  const view = new DataView(buffer);
  writeU32(view, 0, 0x04034b50);
  writeU16(view, 4, 20);
  writeU16(view, 6, 0);
  writeU16(view, 8, 0);
  writeU16(view, 10, 0);
  writeU16(view, 12, 0);
  writeU32(view, 14, crc);
  writeU32(view, 18, size);
  writeU32(view, 22, size);
  writeU16(view, 26, nameBytes.length);
  writeU16(view, 28, 0);
  new Uint8Array(buffer, 30).set(nameBytes);
  return new Uint8Array(buffer);
}

function createCentralDirectoryHeader(entry) {
  const buffer = new ArrayBuffer(46 + entry.nameBytes.length);
  const view = new DataView(buffer);
  writeU32(view, 0, 0x02014b50);
  writeU16(view, 4, 20);
  writeU16(view, 6, 20);
  writeU16(view, 8, 0);
  writeU16(view, 10, 0);
  writeU16(view, 12, 0);
  writeU16(view, 14, 0);
  writeU32(view, 16, entry.crc);
  writeU32(view, 20, entry.size);
  writeU32(view, 24, entry.size);
  writeU16(view, 28, entry.nameBytes.length);
  writeU16(view, 30, 0);
  writeU16(view, 32, 0);
  writeU16(view, 34, 0);
  writeU16(view, 36, 0);
  writeU32(view, 38, 0);
  writeU32(view, 42, entry.offset);
  new Uint8Array(buffer, 46).set(entry.nameBytes);
  return new Uint8Array(buffer);
}

function createEndOfCentralDirectory(entryCount, centralSize, centralStart) {
  const buffer = new ArrayBuffer(22);
  const view = new DataView(buffer);
  writeU32(view, 0, 0x06054b50);
  writeU16(view, 4, 0);
  writeU16(view, 6, 0);
  writeU16(view, 8, entryCount);
  writeU16(view, 10, entryCount);
  writeU32(view, 12, centralSize);
  writeU32(view, 16, centralStart);
  writeU16(view, 20, 0);
  return new Uint8Array(buffer);
}

function writeU16(view, offset, value) {
  view.setUint16(offset, value, true);
}

function writeU32(view, offset, value) {
  view.setUint32(offset, value >>> 0, true);
}

function encodeUtf8(value) {
  return new TextEncoder().encode(value);
}

function safeZipName(name) {
  return String(name || "flashpic-image").replace(/[\\/:*?"<>|]+/g, "-");
}

let crcTable = null;

function crc32(bytes) {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let index = 0; index < 256; index += 1) {
      let crc = index;
      for (let bit = 0; bit < 8; bit += 1) {
        crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
      }
      crcTable[index] = crc >>> 0;
    }
  }

  let crc = 0xffffffff;
  for (let index = 0; index < bytes.length; index += 1) {
    crc = crcTable[(crc ^ bytes[index]) & 0xff] ^ (crc >>> 8);
  }

  return (crc ^ 0xffffffff) >>> 0;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

document.addEventListener("DOMContentLoaded", initFlashPicTools);
