export const site = {
  name: "FlashPic",
  url: "https://www.flashpic.top"
};

export const defaultLocale = "en";

export const locales = [
  {
    code: "en",
    hreflang: "en-US",
    htmlLang: "en",
    dir: "ltr",
    label: "English",
    nativeLabel: "English"
  },
  {
    code: "zh-cn",
    hreflang: "zh-CN",
    htmlLang: "zh-CN",
    dir: "ltr",
    label: "Chinese (Simplified)",
    nativeLabel: "简体中文"
  },
  {
    code: "es-es",
    hreflang: "es-ES",
    htmlLang: "es-ES",
    dir: "ltr",
    label: "Spanish",
    nativeLabel: "Español"
  },
  {
    code: "fr-fr",
    hreflang: "fr-FR",
    htmlLang: "fr-FR",
    dir: "ltr",
    label: "French",
    nativeLabel: "Français"
  },
  {
    code: "de-de",
    hreflang: "de-DE",
    htmlLang: "de-DE",
    dir: "ltr",
    label: "German",
    nativeLabel: "Deutsch"
  },
  {
    code: "pt-br",
    hreflang: "pt-BR",
    htmlLang: "pt-BR",
    dir: "ltr",
    label: "Portuguese (Brazil)",
    nativeLabel: "Português (Brasil)"
  },
  {
    code: "ja-jp",
    hreflang: "ja-JP",
    htmlLang: "ja-JP",
    dir: "ltr",
    label: "Japanese",
    nativeLabel: "日本語"
  },
  {
    code: "ko-kr",
    hreflang: "ko-KR",
    htmlLang: "ko-KR",
    dir: "ltr",
    label: "Korean",
    nativeLabel: "한국어"
  },
  {
    code: "ru-ru",
    hreflang: "ru-RU",
    htmlLang: "ru-RU",
    dir: "ltr",
    label: "Russian",
    nativeLabel: "Русский"
  },
  {
    code: "ar-sa",
    hreflang: "ar-SA",
    htmlLang: "ar-SA",
    dir: "rtl",
    label: "Arabic",
    nativeLabel: "العربية"
  },
  {
    code: "hi-in",
    hreflang: "hi-IN",
    htmlLang: "hi-IN",
    dir: "ltr",
    label: "Hindi",
    nativeLabel: "हिन्दी"
  },
  {
    code: "id-id",
    hreflang: "id-ID",
    htmlLang: "id-ID",
    dir: "ltr",
    label: "Indonesian",
    nativeLabel: "Bahasa Indonesia"
  }
];

export const baseTools = [
  {
    slug: "compress-image",
    navKey: "compress",
    category: "compressGeneral",
    mode: "compress",
    outputFormat: "auto",
    defaultQuality: 0.76,
    accept: "image/jpeg,image/png,image/webp",
    related: ["compress-image-to-100kb", "compress-image-to-200kb", "jpg-to-webp", "resize-image"]
  },
  {
    slug: "compress-image-to-100kb",
    navKey: "compress100",
    category: "compressTarget",
    sizeLabel: "100KB",
    mode: "target-compress",
    outputFormat: "image/jpeg",
    targetBytes: 100 * 1024,
    defaultQuality: 0.82,
    accept: "image/jpeg,image/png,image/webp",
    related: ["compress-image", "compress-image-to-200kb", "resize-image", "jpg-to-webp"]
  },
  {
    slug: "compress-image-to-200kb",
    navKey: "compress200",
    category: "compressTarget",
    sizeLabel: "200KB",
    mode: "target-compress",
    outputFormat: "image/jpeg",
    targetBytes: 200 * 1024,
    defaultQuality: 0.84,
    accept: "image/jpeg,image/png,image/webp",
    related: ["compress-image", "compress-image-to-100kb", "resize-image", "png-to-jpg"]
  },
  {
    slug: "jpg-to-webp",
    navKey: "jpgToWebp",
    category: "jpgToWebp",
    mode: "convert",
    outputFormat: "image/webp",
    defaultQuality: 0.82,
    accept: "image/jpeg",
    related: ["compress-image", "webp-to-jpg", "resize-image", "png-to-jpg"]
  },
  {
    slug: "png-to-jpg",
    navKey: "pngToJpg",
    category: "pngToJpg",
    mode: "convert",
    outputFormat: "image/jpeg",
    defaultQuality: 0.88,
    accept: "image/png",
    related: ["jpg-to-webp", "webp-to-jpg", "compress-image", "remove-exif"]
  },
  {
    slug: "webp-to-jpg",
    navKey: "webpToJpg",
    category: "webpToJpg",
    mode: "convert",
    outputFormat: "image/jpeg",
    defaultQuality: 0.88,
    accept: "image/webp",
    related: ["jpg-to-webp", "png-to-jpg", "compress-image", "resize-image"]
  },
  {
    slug: "resize-image",
    navKey: "resize",
    category: "resize",
    mode: "resize",
    outputFormat: "auto",
    defaultQuality: 0.86,
    defaultMaxWidth: 1200,
    defaultMaxHeight: 1200,
    accept: "image/jpeg,image/png,image/webp",
    related: ["compress-image", "compress-image-to-100kb", "compress-image-to-200kb", "jpg-to-webp"]
  },
  {
    slug: "remove-exif",
    navKey: "removeExif",
    category: "exif",
    mode: "exif",
    outputFormat: "auto",
    defaultQuality: 0.9,
    accept: "image/jpeg,image/png,image/webp",
    related: ["compress-image", "resize-image", "jpg-to-webp", "png-to-jpg"]
  }
];

const localeCopy = {
  en: {
    siteDescription: "Compress, convert, resize, and clean images in your browser with free online image tools from FlashPic.",
    chrome: {
      start: "Start",
      language: "Language",
      themeLight: "Light",
      themeDark: "Dark",
      skipLink: "Skip to content",
      footerDescription: "Free browser-based image tools for compression, conversion, resizing, and privacy cleanup.",
      homeLabel: "Home",
      faqEyebrow: "FAQ",
      faqTitle: "Common Questions",
      benefitsEyebrow: "Benefits",
      benefitsTitle: "Why use this tool",
      workflowEyebrow: "Workflow",
      workflowTitle: "How it works",
      relatedEyebrow: "Related tools",
      relatedTitle: "Keep optimizing",
      featureBody: "Designed for fast browser-based image workflows with clear output details and low friction."
    },
    navigation: {
      compress: "Compress",
      compress100: "100KB",
      compress200: "200KB",
      jpgToWebp: "JPG to WebP",
      pngToJpg: "PNG to JPG",
      webpToJpg: "WebP to JPG",
      resize: "Resize",
      removeExif: "Remove EXIF"
    },
    home: {
      title: "FlashPic - Free Fast Online Image Tools",
      description: "Compress, convert, resize, and remove image metadata with free browser-based image tools from FlashPic.",
      eyebrow: "Free online image tools",
      h1: "Compress, convert, and resize images in your browser.",
      body: "FlashPic helps you reduce file size, change formats, fit dimensions, and clean metadata without accounts, installs, or server storage for supported files.",
      points: ["Local processing", "Batch download"],
      tryEyebrow: "Try it now",
      tryTitle: "Start with image compression",
      tryBody: "Upload a sample JPG, PNG, or WebP file and download the optimized result.",
      toolsEyebrow: "Core tool set",
      toolsTitle: "Core image tools",
      toolsBody: "Each tool has its own URL for search traffic and a real browser-based workflow.",
      whyEyebrow: "Low-cost architecture",
      whyTitle: "Built for static hosting and organic traffic",
      whyCards: [
        {
          title: "No image storage",
          body: "Supported files stay in the user's browser, which keeps infrastructure cost and content moderation risk low."
        },
        {
          title: "Search-focused URLs",
          body: "Target-size compression and format conversion pages map directly to high-intent search queries."
        },
        {
          title: "Ad-ready layout",
          body: "The page structure leaves room for future ad or affiliate blocks without disrupting the upload workflow."
        }
      ],
      faq: [
        {
          question: "Is FlashPic free?",
          answer: "Yes. FlashPic is free to use for browser-based image compression, conversion, resizing, and EXIF cleanup."
        },
        {
          question: "Does FlashPic store my images?",
          answer: "No. FlashPic processes supported images in your browser and does not upload or store your files."
        },
        {
          question: "Can I process multiple images?",
          answer: "Yes. You can queue up to 20 images at once and download individual files or a ZIP archive."
        },
        {
          question: "Which tool should I start with?",
          answer: "Use Compress Image for general optimization, target-size pages for upload limits, and Resize Image when dimensions matter."
        }
      ]
    },
    runtime: {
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
      localProcessing: "Files are processed in your browser. FlashPic does not store your images.",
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
    },
    sharedFaq: {
      privacy: {
        question: "Are my images uploaded to a server?",
        answer: "Basic FlashPic tools run in your browser whenever possible. Your selected files are processed locally and are not stored by FlashPic."
      },
      formats: {
        question: "Which image formats are supported?",
        answer: "FlashPic supports common browser-readable image formats including JPG, PNG, and WebP. HEIC support is planned for a later release."
      }
    },
    tools: {
      compressGeneral: {
        title: "Compress Image Online - Free Fast Image Compressor | FlashPic",
        description: "Compress JPG, PNG, and WebP images online for free. FlashPic reduces image file size directly in your browser.",
        h1: "Compress Image Online",
        kicker: "Free image compressor",
        primaryAction: "Compress images",
        intro: "Reduce image file size for websites, forms, email attachments, and social posts without installing desktop software.",
        benefits: [
          "Process up to 20 images at once",
          "Choose smaller files, balanced output, or higher quality",
          "Download individual files or one ZIP archive"
        ],
        steps: [
          "Upload or drop your JPG, PNG, or WebP images.",
          "Choose the compression level and output format.",
          "Download the optimized images after processing finishes."
        ],
        faq: [
          {
            question: "Will compression reduce image quality?",
            answer: "Compression can reduce visual quality, especially at smaller file sizes. The balanced setting is designed for a practical size and quality tradeoff."
          },
          {
            question: "Can I compress multiple images at once?",
            answer: "Yes. FlashPic supports batch processing and ZIP download for multiple results."
          }
        ]
      },
      compressTarget: {
        title: "Compress Image to {size} Online - Free Image Compressor | FlashPic",
        description: "Compress images to {size} online for free. Resize and optimize JPG, PNG, or WebP files in your browser.",
        h1: "Compress Image to {size}",
        kicker: "Target size compressor",
        primaryAction: "Compress to {size}",
        intro: "Create compact images for upload forms, profile photos, job applications, and documents that require a strict {size} limit.",
        benefits: [
          "Automatic quality search for the target size",
          "Downscales very large images when needed",
          "Shows before and after size for every file"
        ],
        steps: [
          "Upload your image files.",
          "FlashPic tries to reach {size} while preserving visible quality.",
          "Download the compressed files or retry with fewer pixels if needed."
        ],
        faq: [
          {
            question: "Why can some images not reach exactly {size}?",
            answer: "Very detailed or tiny target images can require stronger resizing. FlashPic gets as close as practical while keeping a usable result."
          },
          {
            question: "Does this tool change image dimensions?",
            answer: "It may reduce dimensions only when quality compression alone cannot reach the target size."
          }
        ]
      },
      jpgToWebp: {
        title: "JPG to WebP Converter Online - Free and Fast | FlashPic",
        description: "Convert JPG images to WebP online for free. Create modern smaller image files directly in your browser.",
        h1: "JPG to WebP Converter",
        kicker: "Free image converter",
        primaryAction: "Convert to WebP",
        intro: "Convert JPEG photos into WebP files for smaller website assets and faster page loads.",
        benefits: [
          "Modern WebP output",
          "Batch conversion support",
          "No account, no install, no stored files"
        ],
        steps: [
          "Upload JPG or JPEG files.",
          "FlashPic converts them to WebP in your browser.",
          "Download the converted images."
        ],
        faq: [
          {
            question: "Why convert JPG to WebP?",
            answer: "WebP often creates smaller files than JPEG at similar visual quality, which can help websites load faster."
          },
          {
            question: "Will WebP work everywhere?",
            answer: "Modern browsers support WebP. For older systems, keep a JPG fallback when compatibility is critical."
          }
        ]
      },
      pngToJpg: {
        title: "PNG to JPG Converter Online - Free Image Converter | FlashPic",
        description: "Convert PNG images to JPG online. FlashPic creates JPEG files in your browser with a clean white background.",
        h1: "PNG to JPG Converter",
        kicker: "Free image converter",
        primaryAction: "Convert to JPG",
        intro: "Turn PNG images into lighter JPG files for email attachments, websites, and upload forms.",
        benefits: [
          "White background for transparent PNG areas",
          "Adjusts output quality for practical file size",
          "Batch conversion and ZIP download"
        ],
        steps: [
          "Upload PNG images.",
          "FlashPic renders them to JPG with a white background.",
          "Download the new JPEG files."
        ],
        faq: [
          {
            question: "What happens to transparent PNG areas?",
            answer: "JPG does not support transparency, so FlashPic fills transparent areas with white."
          },
          {
            question: "Can I convert PNG to WebP instead?",
            answer: "Use the Compress Image tool and choose WebP output for smaller files with transparency support in many browsers."
          }
        ]
      },
      webpToJpg: {
        title: "WebP to JPG Converter Online - Free and Fast | FlashPic",
        description: "Convert WebP images to JPG online for free. Create JPEG files from WebP images in your browser.",
        h1: "WebP to JPG Converter",
        kicker: "Free image converter",
        primaryAction: "Convert to JPG",
        intro: "Create JPG files from WebP images when you need broader compatibility with older apps, forms, or editors.",
        benefits: [
          "Fast browser-based conversion",
          "White background for transparent pixels",
          "Simple download controls"
        ],
        steps: [
          "Upload WebP files.",
          "Convert them to JPG locally.",
          "Download the JPEG results."
        ],
        faq: [
          {
            question: "Why convert WebP to JPG?",
            answer: "JPG can be easier to use with legacy apps, older upload forms, and some document workflows."
          },
          {
            question: "Will transparency be preserved?",
            answer: "No. JPG does not support transparency, so transparent pixels are filled with white."
          }
        ]
      },
      resize: {
        title: "Resize Image Online - Free Image Resizer | FlashPic",
        description: "Resize images online for free. Fit JPG, PNG, and WebP files within custom width and height limits.",
        h1: "Resize Image Online",
        kicker: "Free image resizer",
        primaryAction: "Resize images",
        intro: "Fit images within a custom width and height for websites, thumbnails, forms, and social media workflows.",
        benefits: [
          "Keep aspect ratio by default",
          "Works with JPG, PNG, and WebP",
          "Shows output dimensions for every result"
        ],
        steps: [
          "Upload your image files.",
          "Set the maximum width and height.",
          "Download the resized output."
        ],
        faq: [
          {
            question: "Does resizing crop my image?",
            answer: "No. The default setting fits the whole image inside the width and height limits without cropping."
          },
          {
            question: "Can I enlarge a small image?",
            answer: "This tool is mainly designed to resize down or fit images. Enlarging may reduce sharpness."
          }
        ]
      },
      exif: {
        title: "Remove EXIF Data Online - Free Image Privacy Tool | FlashPic",
        description: "Remove EXIF metadata from images online. Clean location, camera, and metadata from JPG, PNG, and WebP files.",
        h1: "Remove EXIF Data Online",
        kicker: "Image privacy tool",
        primaryAction: "Remove EXIF data",
        intro: "Clean image metadata before sharing photos online. Re-exporting through FlashPic removes most common embedded metadata.",
        benefits: [
          "Helps remove camera and location metadata",
          "Keeps the visual image content",
          "Runs locally for supported browser formats"
        ],
        steps: [
          "Upload photos you want to clean.",
          "FlashPic re-renders each image without copying metadata.",
          "Download the cleaned files."
        ],
        faq: [
          {
            question: "What is EXIF data?",
            answer: "EXIF data can include camera model, capture settings, timestamps, and sometimes location information."
          },
          {
            question: "Does this guarantee every metadata field is removed?",
            answer: "The tool re-exports images through the browser canvas, which removes common metadata for supported formats. For highly sensitive files, verify the output with a dedicated metadata inspector."
          }
        ]
      }
    }
  },
  "zh-cn": {
    siteDescription: "使用 FlashPic 免费在线图片工具，在浏览器中压缩、转换、调整尺寸并清理图片。",
    chrome: {
      start: "开始",
      language: "语言",
      themeLight: "白天",
      themeDark: "夜间",
      skipLink: "跳转到正文",
      footerDescription: "免费的浏览器端图片工具，支持压缩、转换、调整尺寸和隐私清理。",
      homeLabel: "首页",
      faqEyebrow: "常见问题",
      faqTitle: "常见问题",
      benefitsEyebrow: "优势",
      benefitsTitle: "为什么使用这个工具",
      workflowEyebrow: "使用流程",
      workflowTitle: "如何使用",
      relatedEyebrow: "相关工具",
      relatedTitle: "继续优化",
      featureBody: "面向高频图片处理场景设计，输出信息清晰，操作阻力低。"
    },
    navigation: {
      compress: "压缩",
      compress100: "100KB",
      compress200: "200KB",
      jpgToWebp: "JPG 转 WebP",
      pngToJpg: "PNG 转 JPG",
      webpToJpg: "WebP 转 JPG",
      resize: "改尺寸",
      removeExif: "移除 EXIF"
    },
    home: {
      title: "FlashPic - 免费高速在线图片工具",
      description: "使用 FlashPic 的浏览器端图片工具，免费压缩、转换、调整尺寸并移除图片元数据。",
      eyebrow: "免费在线图片工具",
      h1: "直接在浏览器中压缩、转换和调整图片尺寸。",
      body: "FlashPic 可以帮你减小文件体积、转换格式、限制尺寸并清理元数据，无需注册、无需安装，也不保存你处理的图片。",
      points: ["本地处理", "批量下载"],
      tryEyebrow: "立即体验",
      tryTitle: "先试试图片压缩",
      tryBody: "上传一张 JPG、PNG 或 WebP 图片，直接下载优化后的结果。",
      toolsEyebrow: "核心工具集",
      toolsTitle: "核心图片工具",
      toolsBody: "每个工具都有独立 URL，既能真实使用，也适合获取搜索流量。",
      whyEyebrow: "低成本架构",
      whyTitle: "为静态部署和自然流量而设计",
      whyCards: [
        {
          title: "不存储图片",
          body: "支持的图片直接在用户浏览器中处理，基础设施成本和内容审核风险都更低。"
        },
        {
          title: "围绕搜索需求建页",
          body: "按指定体积压缩和格式转换页面可以直接覆盖高意图关键词。"
        },
        {
          title: "预留后续变现位",
          body: "页面结构为未来的广告位和联盟推荐留出了空间，不会打断上传流程。"
        }
      ],
      faq: [
        {
          question: "FlashPic 是免费的吗？",
          answer: "是。目前这些基础图片工具都可以免费使用，支持压缩、转换、调整尺寸和清理常见图片元数据。"
        },
        {
          question: "FlashPic 会保存我的图片吗？",
          answer: "不会。支持的图片会直接在浏览器里处理，FlashPic 不会上传或保存你的原文件。"
        },
        {
          question: "可以批量处理多张图片吗？",
          answer: "可以。一次最多可加入 20 张图片，处理完成后可以单独下载，也可以打包成 ZIP 下载。"
        },
        {
          question: "我应该先用哪个工具？",
          answer: "想先减小体积时用图片压缩；有明确大小限制时用 100KB 或 200KB；需要改宽高时用改尺寸；需要换格式时用对应的转换工具。"
        }
      ]
    },
    runtime: {
      dropzoneTitle: "将图片拖到这里，或点击选择文件",
      dropzoneCopy: "支持 JPG、PNG 和 WebP。最多 {count} 个文件，每个 {size}。",
      settings: "设置",
      quality: "质量",
      outputFormat: "输出格式",
      maxWidth: "最大宽度",
      maxHeight: "最大高度",
      keepAspect: "保持宽高比",
      targetSize: "目标大小",
      downloadZip: "下载 ZIP",
      clear: "清空",
      localProcessing: "文件会直接在浏览器中处理。FlashPic 不会存储你的图片。",
      failedFiles: "有 {count} 个文件处理失败，请查看下方状态列。",
      selectedImages: "已选择的图片会显示在这里，并附带体积、状态和下载操作。",
      file: "文件",
      size: "大小",
      result: "结果",
      status: "状态",
      download: "下载",
      pending: "待处理",
      queued: "已加入队列",
      done: "完成",
      processing: "处理中...",
      processingShort: "处理中",
      error: "错误",
      unsupportedFormat: "{name}：格式不支持",
      fileTooLarge: "{name}：文件大于 {size}",
      queueLimit: "一次最多只能加入 {count} 个文件。",
      qualitySmall: "更小文件",
      qualityBalanced: "平衡",
      qualityHigh: "更高质量",
      auto: "自动",
      jpg: "JPG",
      png: "PNG",
      webp: "WebP",
      decodeError: "当前浏览器无法解码这张图片。",
      canvasUnavailable: "当前浏览器不支持所需的 Canvas 渲染能力。",
      outputCreateError: "浏览器无法创建输出图片。",
      processingFailed: "处理失败。"
    },
    sharedFaq: {
      privacy: {
        question: "图片会上传到服务器吗？",
        answer: "FlashPic 的基础工具会尽量在浏览器中运行。你选择的图片在本地处理，不会被 FlashPic 存储。"
      },
      formats: {
        question: "支持哪些图片格式？",
        answer: "当前支持浏览器常见格式，包括 JPG、PNG 和 WebP。HEIC 支持计划在后续版本加入。"
      }
    },
    tools: {
      compressGeneral: {
        title: "在线压缩图片 - 免费高速图片压缩工具 | FlashPic",
        description: "免费在线压缩 JPG、PNG 和 WebP 图片。FlashPic 直接在浏览器中减小图片体积。",
        h1: "在线压缩图片",
        kicker: "免费图片压缩",
        primaryAction: "压缩图片",
        intro: "用于网站、表单、邮件附件和社交媒体时，先把图片体积压小，不需要安装桌面软件。",
        benefits: ["一次最多处理 20 张图片", "可选择更小文件、平衡输出或更高质量", "支持单个下载或一键下载 ZIP"],
        steps: ["上传或拖入 JPG、PNG、WebP 图片。", "选择压缩强度和输出格式。", "处理完成后下载优化结果。"],
        faq: [
          {
            question: "压缩会影响图片质量吗？",
            answer: "会有一定影响，尤其是在目标体积很小时。默认的平衡设置会优先兼顾文件体积和可用画质。"
          },
          {
            question: "可以一次压缩多张图片吗？",
            answer: "可以。当前工具支持批量处理，并可把结果打包成 ZIP 下载。"
          }
        ]
      },
      compressTarget: {
        title: "在线压缩图片到 {size} - 免费图片压缩工具 | FlashPic",
        description: "免费在线把图片压缩到 {size}。在浏览器中优化 JPG、PNG 和 WebP 文件。",
        h1: "压缩图片到 {size}",
        kicker: "目标体积压缩",
        primaryAction: "压缩到 {size}",
        intro: "适合需要严格体积限制的上传场景，比如报名表、头像、证件照或文档系统。",
        benefits: ["自动寻找接近目标体积的质量值", "必要时会适当缩小超大图片尺寸", "逐张显示压缩前后体积"],
        steps: ["上传你的图片文件。", "FlashPic 会尽量在保留可用画质的前提下压到 {size}。", "下载结果，或在必要时改用更小尺寸重试。"],
        faq: [
          {
            question: "为什么有些图片不能精确压到 {size}？",
            answer: "如果图片内容非常复杂，可能需要更强的缩放。FlashPic 会尽量接近目标大小，同时保持结果可用。"
          },
          {
            question: "这个工具会改变图片尺寸吗？",
            answer: "当仅靠质量压缩无法达到目标体积时，工具可能会适度缩小图片尺寸。"
          }
        ]
      },
      jpgToWebp: {
        title: "在线 JPG 转 WebP - 免费快速转换 | FlashPic",
        description: "免费在线把 JPG 转为 WebP。直接在浏览器中生成更现代、体积更小的图片文件。",
        h1: "JPG 转 WebP",
        kicker: "免费图片转换",
        primaryAction: "转换为 WebP",
        intro: "把 JPEG 照片转换为 WebP，用于更小的网站资源和更快的页面加载。",
        benefits: ["输出现代 WebP 格式", "支持批量转换", "无需账号、无需安装、不存储文件"],
        steps: ["上传 JPG 或 JPEG 文件。", "FlashPic 会在浏览器中把它们转换成 WebP。", "下载转换后的图片。"],
        faq: [
          {
            question: "为什么要把 JPG 转成 WebP？",
            answer: "在相近视觉质量下，WebP 往往比 JPEG 更小，更适合网页加载。"
          },
          {
            question: "WebP 能在所有地方使用吗？",
            answer: "现代浏览器普遍支持 WebP。如果你需要兼容旧系统，建议同时保留 JPG 备份。"
          }
        ]
      },
      pngToJpg: {
        title: "在线 PNG 转 JPG - 免费图片转换工具 | FlashPic",
        description: "免费在线把 PNG 转为 JPG。FlashPic 会在浏览器中生成白底 JPEG 文件。",
        h1: "PNG 转 JPG",
        kicker: "免费图片转换",
        primaryAction: "转换为 JPG",
        intro: "把 PNG 图片转成更轻的 JPG，用于邮件附件、网站或上传表单。",
        benefits: ["透明区域会自动补成白底", "可调输出质量以平衡体积", "支持批量转换和 ZIP 下载"],
        steps: ["上传 PNG 图片。", "FlashPic 会在浏览器中将其渲染成白底 JPG。", "下载新的 JPEG 文件。"],
        faq: [
          {
            question: "PNG 里的透明区域会怎样处理？",
            answer: "JPG 不支持透明，所以 FlashPic 会把透明区域填充为白色。"
          },
          {
            question: "能不能把 PNG 转成 WebP？",
            answer: "可以使用图片压缩工具，并把输出格式设置为 WebP，以获得更小文件并保留透明支持。"
          }
        ]
      },
      webpToJpg: {
        title: "在线 WebP 转 JPG - 免费快速转换 | FlashPic",
        description: "免费在线把 WebP 转为 JPG。直接在浏览器中生成 JPEG 文件。",
        h1: "WebP 转 JPG",
        kicker: "免费图片转换",
        primaryAction: "转换为 JPG",
        intro: "当旧应用、旧表单或某些编辑工具不支持 WebP 时，可以把它转回 JPG。",
        benefits: ["浏览器端快速转换", "透明像素会填充为白底", "下载操作简单直接"],
        steps: ["上传 WebP 文件。", "在浏览器中转换为 JPG。", "下载 JPEG 结果。"],
        faq: [
          {
            question: "为什么要把 WebP 转成 JPG？",
            answer: "某些旧软件、老旧上传系统或文档流程对 JPG 的兼容性更好。"
          },
          {
            question: "透明背景会保留吗？",
            answer: "不会。JPG 不支持透明，透明像素会被填充为白色。"
          }
        ]
      },
      resize: {
        title: "在线调整图片尺寸 - 免费图片尺寸工具 | FlashPic",
        description: "免费在线调整图片尺寸。将 JPG、PNG 和 WebP 图片限制在指定宽高内。",
        h1: "在线调整图片尺寸",
        kicker: "免费图片改尺寸",
        primaryAction: "调整尺寸",
        intro: "按指定宽高限制图片尺寸，适合网页、缩略图、表单和社交媒体场景。",
        benefits: ["默认保持宽高比", "支持 JPG、PNG 和 WebP", "逐张显示输出尺寸"],
        steps: ["上传你的图片。", "设置最大宽度和高度。", "下载调整后的结果。"],
        faq: [
          {
            question: "调整尺寸会裁剪图片吗？",
            answer: "不会。默认设置会在不裁剪的情况下，把整张图片缩放到目标范围内。"
          },
          {
            question: "可以把小图片放大吗？",
            answer: "当前工具主要用于缩小或限制尺寸。强行放大通常会降低清晰度。"
          }
        ]
      },
      exif: {
        title: "在线移除 EXIF 数据 - 免费图片隐私工具 | FlashPic",
        description: "免费在线移除图片 EXIF 元数据。清理 JPG、PNG 和 WebP 中的位置、相机和其他元信息。",
        h1: "在线移除 EXIF 数据",
        kicker: "图片隐私工具",
        primaryAction: "移除 EXIF",
        intro: "在分享照片前清理图片元数据。FlashPic 会通过重新导出移除大多数常见嵌入信息。",
        benefits: ["帮助移除相机和位置信息", "保留图片本身的视觉内容", "对支持格式在本地浏览器中运行"],
        steps: ["上传你想清理的照片。", "FlashPic 重新渲染图片，不复制原始元数据。", "下载清理后的文件。"],
        faq: [
          {
            question: "什么是 EXIF 数据？",
            answer: "EXIF 可能包含相机型号、拍摄参数、时间戳，有时还包括地理位置信息。"
          },
          {
            question: "这能保证所有元数据都被删除吗？",
            answer: "该工具通过浏览器 canvas 重新导出图片，会移除支持格式中的常见元数据。高敏感场景下，建议再用专门的元数据检查工具验证。"
          }
        ]
      }
    }
  },
  "es-es": {
    siteDescription: "Comprime, convierte, redimensiona y limpia imagenes en tu navegador con las herramientas gratuitas de FlashPic.",
    chrome: {
      start: "Empezar",
      language: "Idioma",
      themeLight: "Claro",
      themeDark: "Oscuro",
      skipLink: "Saltar al contenido",
      footerDescription: "Herramientas de imagen gratuitas en el navegador para compresion, conversion, cambio de tamano y limpieza de privacidad.",
      homeLabel: "Inicio",
      faqEyebrow: "FAQ",
      faqTitle: "Preguntas frecuentes",
      benefitsEyebrow: "Ventajas",
      benefitsTitle: "Por que usar esta herramienta",
      workflowEyebrow: "Flujo",
      workflowTitle: "Como funciona",
      relatedEyebrow: "Herramientas relacionadas",
      relatedTitle: "Sigue optimizando",
      featureBody: "Pensada para flujos rapidos de imagen en el navegador, con detalles de salida claros y poca friccion."
    },
    navigation: {
      compress: "Comprimir",
      compress100: "100KB",
      compress200: "200KB",
      jpgToWebp: "JPG a WebP",
      pngToJpg: "PNG a JPG",
      webpToJpg: "WebP a JPG",
      resize: "Redimensionar",
      removeExif: "Quitar EXIF"
    },
    home: {
      title: "FlashPic - Herramientas de imagen online gratis y rapidas",
      description: "Comprime, convierte, redimensiona y elimina metadatos de imagen con las herramientas gratuitas en el navegador de FlashPic.",
      eyebrow: "Herramientas de imagen online gratis",
      h1: "Comprime, convierte y redimensiona imagenes en tu navegador.",
      body: "FlashPic te ayuda a reducir peso, cambiar formato, ajustar dimensiones y limpiar metadatos sin cuentas, sin instalaciones y sin guardar tus archivos.",
      points: ["Procesamiento local", "Descarga por lotes"],
      tryEyebrow: "Pruebalo ahora",
      tryTitle: "Empieza con la compresion de imagen",
      tryBody: "Sube una imagen JPG, PNG o WebP y descarga el resultado optimizado.",
      toolsEyebrow: "Herramientas clave",
      toolsTitle: "Herramientas principales",
      toolsBody: "Cada herramienta tiene su propia URL para trafico organico y un flujo real en el navegador.",
      whyEyebrow: "Arquitectura de bajo coste",
      whyTitle: "Pensado para hosting estatico y trafico organico",
      whyCards: [
        {
          title: "Sin almacenamiento de imagenes",
          body: "Los archivos compatibles permanecen en el navegador del usuario, lo que reduce costes de infraestructura y riesgo de moderacion."
        },
        {
          title: "URLs orientadas a busqueda",
          body: "Las paginas de compresion por tamano y conversion de formato encajan con consultas de alta intencion."
        },
        {
          title: "Diseno listo para monetizar",
          body: "La estructura deja espacio para futuros bloques de anuncios o afiliacion sin romper la carga de archivos."
        }
      ],
      faq: [
        {
          question: "FlashPic es gratis?",
          answer: "Si. FlashPic es gratuito y ofrece compresion, conversion, redimensionado y limpieza EXIF en el navegador."
        },
        {
          question: "FlashPic guarda mis imagenes?",
          answer: "No. Las herramientas principales procesan las imagenes compatibles en tu navegador y no suben ni guardan tus archivos."
        },
        {
          question: "Puedo procesar varias imagenes?",
          answer: "Si. Puedes poner hasta 20 imagenes en cola y descargar archivos individuales o un ZIP."
        },
        {
          question: "Con que herramienta empiezo?",
          answer: "Usa Comprimir imagen para optimizacion general, las paginas por tamano para limites de subida y Redimensionar cuando importan las dimensiones."
        }
      ]
    },
    runtime: {
      dropzoneTitle: "Suelta imagenes aqui o selecciona archivos",
      dropzoneCopy: "JPG, PNG y WebP. Hasta {count} archivos, {size} cada uno.",
      settings: "Ajustes",
      quality: "Calidad",
      outputFormat: "Formato de salida",
      maxWidth: "Ancho maximo",
      maxHeight: "Alto maximo",
      keepAspect: "Mantener proporcion",
      targetSize: "Tamano objetivo",
      downloadZip: "Descargar ZIP",
      clear: "Limpiar",
      localProcessing: "Los archivos se procesan en tu navegador. FlashPic no almacena tus imagenes.",
      failedFiles: "{count} archivos no pudieron procesarse. Revisa la columna de estado.",
      selectedImages: "Las imagenes seleccionadas apareceran aqui con tamano, estado y opciones de descarga.",
      file: "Archivo",
      size: "Tamano",
      result: "Resultado",
      status: "Estado",
      download: "Descargar",
      pending: "Pendiente",
      queued: "En cola",
      done: "Listo",
      processing: "Procesando...",
      processingShort: "Procesando",
      error: "Error",
      unsupportedFormat: "{name}: formato no compatible",
      fileTooLarge: "{name}: supera {size}",
      queueLimit: "Solo se pueden poner {count} archivos en cola a la vez.",
      qualitySmall: "Archivo mas pequeno",
      qualityBalanced: "Equilibrado",
      qualityHigh: "Mayor calidad",
      auto: "Auto",
      jpg: "JPG",
      png: "PNG",
      webp: "WebP",
      decodeError: "El navegador no pudo decodificar esta imagen.",
      canvasUnavailable: "El renderizado con Canvas no esta disponible en este navegador.",
      outputCreateError: "El navegador no pudo crear la imagen de salida.",
      processingFailed: "El procesamiento fallo."
    },
    sharedFaq: {
      privacy: {
        question: "Las imagenes se suben a un servidor?",
        answer: "Las herramientas basicas de FlashPic se ejecutan en tu navegador siempre que es posible. Tus archivos se procesan localmente y no se almacenan."
      },
      formats: {
        question: "Que formatos de imagen son compatibles?",
        answer: "FlashPic admite formatos habituales del navegador como JPG, PNG y WebP. El soporte HEIC llegara mas adelante."
      }
    },
    tools: {
      compressGeneral: {
        title: "Comprimir imagen online - Compresor gratis y rapido | FlashPic",
        description: "Comprime imagenes JPG, PNG y WebP online gratis. FlashPic reduce el peso directamente en tu navegador.",
        h1: "Comprimir imagen online",
        kicker: "Compresor de imagen gratis",
        primaryAction: "Comprimir imagenes",
        intro: "Reduce el tamano del archivo para sitios web, formularios, adjuntos de correo y redes sociales sin instalar software.",
        benefits: [
          "Procesa hasta 20 imagenes a la vez",
          "Elige entre archivos mas pequenos, equilibrio o mayor calidad",
          "Descarga archivos sueltos o un ZIP"
        ],
        steps: [
          "Sube o arrastra imagenes JPG, PNG o WebP.",
          "Elige el nivel de compresion y el formato de salida.",
          "Descarga las imagenes optimizadas al terminar."
        ],
        faq: [
          {
            question: "La compresion reduce la calidad?",
            answer: "Puede hacerlo, sobre todo con tamanos muy pequenos. El modo equilibrado busca un punto practico entre peso y calidad."
          },
          {
            question: "Puedo comprimir varias imagenes a la vez?",
            answer: "Si. FlashPic admite procesamiento por lotes y descarga en ZIP."
          }
        ]
      },
      compressTarget: {
        title: "Comprimir imagen a {size} online - Compresor gratis | FlashPic",
        description: "Comprime imagenes a {size} online gratis. Optimiza JPG, PNG o WebP en tu navegador.",
        h1: "Comprimir imagen a {size}",
        kicker: "Compresor por tamano",
        primaryAction: "Comprimir a {size}",
        intro: "Crea imagenes compactas para formularios, fotos de perfil, postulaciones o documentos con limite estricto de {size}.",
        benefits: [
          "Busqueda automatica de calidad para acercarse al objetivo",
          "Reduce dimensiones de imagenes muy grandes cuando hace falta",
          "Muestra el tamano antes y despues de cada archivo"
        ],
        steps: [
          "Sube tus archivos de imagen.",
          "FlashPic intenta llegar a {size} manteniendo una calidad visible util.",
          "Descarga el resultado o vuelve a intentarlo con menos pixeles si hace falta."
        ],
        faq: [
          {
            question: "Por que algunas imagenes no llegan exactamente a {size}?",
            answer: "Las imagenes muy detalladas o los objetivos muy pequenos pueden exigir mas reduccion. FlashPic se acerca lo maximo posible sin inutilizar el resultado."
          },
          {
            question: "Esta herramienta cambia las dimensiones?",
            answer: "Puede reducirlas solo cuando la compresion por calidad no basta para alcanzar el tamano objetivo."
          }
        ]
      },
      jpgToWebp: {
        title: "Convertidor JPG a WebP online - Gratis y rapido | FlashPic",
        description: "Convierte JPG a WebP online gratis. Crea archivos modernos y mas pequenos directamente en tu navegador.",
        h1: "Convertidor JPG a WebP",
        kicker: "Convertidor de imagen gratis",
        primaryAction: "Convertir a WebP",
        intro: "Convierte fotos JPEG a WebP para obtener recursos web mas ligeros y paginas mas rapidas.",
        benefits: ["Salida WebP moderna", "Soporte para conversion por lotes", "Sin cuenta, sin instalacion y sin almacenar archivos"],
        steps: ["Sube archivos JPG o JPEG.", "FlashPic los convierte a WebP en tu navegador.", "Descarga las imagenes convertidas."],
        faq: [
          {
            question: "Por que convertir JPG a WebP?",
            answer: "WebP suele ofrecer archivos mas pequenos que JPEG con una calidad visual similar, algo util para la velocidad web."
          },
          {
            question: "WebP funciona en todas partes?",
            answer: "Los navegadores modernos lo soportan. Si necesitas compatibilidad antigua, conserva tambien una copia JPG."
          }
        ]
      },
      pngToJpg: {
        title: "Convertidor PNG a JPG online - Gratis | FlashPic",
        description: "Convierte PNG a JPG online. FlashPic crea archivos JPEG con fondo blanco en tu navegador.",
        h1: "Convertidor PNG a JPG",
        kicker: "Convertidor de imagen gratis",
        primaryAction: "Convertir a JPG",
        intro: "Convierte PNG en JPG mas ligeros para correos, sitios web y formularios.",
        benefits: ["Fondo blanco para zonas transparentes", "Calidad ajustable para equilibrar peso", "Conversion por lotes y descarga ZIP"],
        steps: ["Sube imagenes PNG.", "FlashPic las renderiza como JPG con fondo blanco.", "Descarga los nuevos archivos JPEG."],
        faq: [
          {
            question: "Que pasa con la transparencia del PNG?",
            answer: "JPG no admite transparencia, por lo que FlashPic rellena esas zonas con blanco."
          },
          {
            question: "Puedo convertir PNG a WebP en su lugar?",
            answer: "Si. Usa la herramienta de compresion y elige WebP como formato de salida."
          }
        ]
      },
      webpToJpg: {
        title: "Convertidor WebP a JPG online - Gratis y rapido | FlashPic",
        description: "Convierte WebP a JPG online gratis. Crea archivos JPEG desde WebP en tu navegador.",
        h1: "Convertidor WebP a JPG",
        kicker: "Convertidor de imagen gratis",
        primaryAction: "Convertir a JPG",
        intro: "Crea archivos JPG desde imagenes WebP cuando necesitas mas compatibilidad con apps o formularios antiguos.",
        benefits: ["Conversion rapida en el navegador", "Fondo blanco para pixeles transparentes", "Controles de descarga sencillos"],
        steps: ["Sube archivos WebP.", "Conviertelos a JPG localmente.", "Descarga los resultados JPEG."],
        faq: [
          {
            question: "Por que convertir WebP a JPG?",
            answer: "JPG sigue siendo mas facil de usar en algunas aplicaciones heredadas, formularios antiguos y flujos documentales."
          },
          {
            question: "Se conserva la transparencia?",
            answer: "No. JPG no soporta transparencia y esos pixeles se rellenan en blanco."
          }
        ]
      },
      resize: {
        title: "Redimensionar imagen online - Gratis | FlashPic",
        description: "Redimensiona imagenes online gratis. Ajusta JPG, PNG y WebP a un ancho y alto maximos.",
        h1: "Redimensionar imagen online",
        kicker: "Redimensionador gratis",
        primaryAction: "Redimensionar imagenes",
        intro: "Ajusta imagenes a un ancho y alto definidos para sitios web, miniaturas, formularios y redes sociales.",
        benefits: ["Mantiene la proporcion por defecto", "Funciona con JPG, PNG y WebP", "Muestra dimensiones de salida por archivo"],
        steps: ["Sube tus imagenes.", "Define el ancho y el alto maximos.", "Descarga el resultado redimensionado."],
        faq: [
          {
            question: "Redimensionar recorta la imagen?",
            answer: "No. La opcion por defecto ajusta toda la imagen dentro del limite sin recortes."
          },
          {
            question: "Puedo ampliar una imagen pequena?",
            answer: "Esta herramienta se centra en reducir o ajustar imagenes. Ampliarlas suele empeorar la nitidez."
          }
        ]
      },
      exif: {
        title: "Quitar datos EXIF online - Herramienta de privacidad gratis | FlashPic",
        description: "Elimina metadatos EXIF online. Limpia ubicacion, camara y otros metadatos en JPG, PNG y WebP.",
        h1: "Quitar datos EXIF online",
        kicker: "Herramienta de privacidad",
        primaryAction: "Quitar EXIF",
        intro: "Limpia los metadatos de la imagen antes de compartir fotos. FlashPic vuelve a exportar la imagen para eliminar la informacion incrustada mas comun.",
        benefits: ["Ayuda a eliminar datos de camara y ubicacion", "Mantiene el contenido visual de la imagen", "Se ejecuta localmente en formatos compatibles"],
        steps: ["Sube las fotos que quieras limpiar.", "FlashPic vuelve a renderizarlas sin copiar metadatos.", "Descarga los archivos limpios."],
        faq: [
          {
            question: "Que son los datos EXIF?",
            answer: "Los datos EXIF pueden incluir modelo de camara, ajustes de captura, fecha y a veces ubicacion."
          },
          {
            question: "Esto garantiza borrar todos los metadatos?",
            answer: "La reexportacion mediante canvas elimina los metadatos comunes en formatos compatibles. Para archivos sensibles, verifica el resultado con una herramienta dedicada."
          }
        ]
      }
    }
  },
  "fr-fr": {
    siteDescription: "Compressez, convertissez, redimensionnez et nettoyez vos images dans le navigateur avec les outils gratuits de FlashPic.",
    chrome: {
      start: "Commencer",
      language: "Langue",
      themeLight: "Clair",
      themeDark: "Sombre",
      skipLink: "Aller au contenu",
      footerDescription: "Outils d'image gratuits dans le navigateur pour la compression, la conversion, le redimensionnement et le nettoyage de la vie privee.",
      homeLabel: "Accueil",
      faqEyebrow: "FAQ",
      faqTitle: "Questions frequentes",
      benefitsEyebrow: "Avantages",
      benefitsTitle: "Pourquoi utiliser cet outil",
      workflowEyebrow: "Flux",
      workflowTitle: "Comment ca marche",
      relatedEyebrow: "Outils lies",
      relatedTitle: "Continuer l'optimisation",
      featureBody: "Concu pour des flux d'image rapides dans le navigateur, avec des sorties lisibles et peu de friction."
    },
    navigation: {
      compress: "Compresser",
      compress100: "100KB",
      compress200: "200KB",
      jpgToWebp: "JPG vers WebP",
      pngToJpg: "PNG vers JPG",
      webpToJpg: "WebP vers JPG",
      resize: "Redimensionner",
      removeExif: "Supprimer EXIF"
    },
    home: {
      title: "FlashPic - Outils d'image en ligne gratuits et rapides",
      description: "Compressez, convertissez, redimensionnez et supprimez les metadonnees d'image avec les outils gratuits dans le navigateur de FlashPic.",
      eyebrow: "Outils d'image en ligne gratuits",
      h1: "Compressez, convertissez et redimensionnez vos images dans le navigateur.",
      body: "FlashPic vous aide a reduire le poids, changer de format, ajuster les dimensions et nettoyer les metadonnees sans compte, sans installation et sans stockage serveur.",
      points: ["Traitement local", "Telechargement par lot"],
      tryEyebrow: "Essayer maintenant",
      tryTitle: "Commencez par la compression d'image",
      tryBody: "Importez une image JPG, PNG ou WebP et telechargez le resultat optimise.",
      toolsEyebrow: "Outils essentiels",
      toolsTitle: "Outils principaux",
      toolsBody: "Chaque outil a sa propre URL pour le trafic organique et un vrai flux de traitement dans le navigateur.",
      whyEyebrow: "Architecture a faible cout",
      whyTitle: "Concu pour l'hebergement statique et le trafic organique",
      whyCards: [
        {
          title: "Aucun stockage d'image",
          body: "Les fichiers pris en charge restent dans le navigateur de l'utilisateur, ce qui reduit les couts d'infrastructure et le risque de moderation."
        },
        {
          title: "URLs orientees recherche",
          body: "Les pages de compression ciblee et de conversion de format correspondent a des requetes a forte intention."
        },
        {
          title: "Mise en page prete a monetiser",
          body: "La structure laisse de la place pour de futurs blocs publicitaires ou d'affiliation sans casser l'import."
        }
      ],
      faq: [
        {
          question: "FlashPic est-il gratuit ?",
          answer: "Oui. FlashPic est gratuit et se concentre sur la compression, la conversion, le redimensionnement et le nettoyage EXIF dans le navigateur."
        },
        {
          question: "FlashPic stocke-t-il mes images ?",
          answer: "Non. Les outils principaux traitent les images compatibles dans votre navigateur et ne televersent ni ne stockent vos fichiers."
        },
        {
          question: "Puis-je traiter plusieurs images ?",
          answer: "Oui. Vous pouvez mettre jusqu'a 20 images en file d'attente et telecharger des fichiers individuels ou une archive ZIP."
        },
        {
          question: "Par quel outil commencer ?",
          answer: "Utilisez Compresser l'image pour l'optimisation generale, les pages par taille cible pour les limites d'upload et Redimensionner quand les dimensions comptent."
        }
      ]
    },
    runtime: {
      dropzoneTitle: "Deposez vos images ici ou parcourez les fichiers",
      dropzoneCopy: "JPG, PNG et WebP. Jusqu'a {count} fichiers, {size} chacun.",
      settings: "Parametres",
      quality: "Qualite",
      outputFormat: "Format de sortie",
      maxWidth: "Largeur max",
      maxHeight: "Hauteur max",
      keepAspect: "Conserver les proportions",
      targetSize: "Taille cible",
      downloadZip: "Telecharger le ZIP",
      clear: "Effacer",
      localProcessing: "Les fichiers sont traites dans votre navigateur. FlashPic ne stocke pas vos images.",
      failedFiles: "{count} fichiers n'ont pas pu etre traites. Verifiez la colonne d'etat ci-dessous.",
      selectedImages: "Les images selectionnees apparaitront ici avec la taille, l'etat et les options de telechargement.",
      file: "Fichier",
      size: "Taille",
      result: "Resultat",
      status: "Statut",
      download: "Telecharger",
      pending: "En attente",
      queued: "En file",
      done: "Termine",
      processing: "Traitement...",
      processingShort: "Traitement",
      error: "Erreur",
      unsupportedFormat: "{name} : format non pris en charge",
      fileTooLarge: "{name} : depasse {size}",
      queueLimit: "Seulement {count} fichiers peuvent etre ajoutes a la fois.",
      qualitySmall: "Fichier plus petit",
      qualityBalanced: "Equilibre",
      qualityHigh: "Qualite plus elevee",
      auto: "Auto",
      jpg: "JPG",
      png: "PNG",
      webp: "WebP",
      decodeError: "Le navigateur n'a pas pu decoder cette image.",
      canvasUnavailable: "Le rendu Canvas n'est pas disponible dans ce navigateur.",
      outputCreateError: "Le navigateur n'a pas pu creer l'image de sortie.",
      processingFailed: "Le traitement a echoue."
    },
    sharedFaq: {
      privacy: {
        question: "Mes images sont-elles envoyees sur un serveur ?",
        answer: "Les outils de base de FlashPic fonctionnent dans votre navigateur quand c'est possible. Les fichiers sont traites localement et ne sont pas stockes."
      },
      formats: {
        question: "Quels formats d'image sont pris en charge ?",
        answer: "FlashPic prend en charge les formats courants du navigateur, notamment JPG, PNG et WebP. Le support HEIC est prevu plus tard."
      }
    },
    tools: {
      compressGeneral: {
        title: "Compresser une image en ligne - Compresseur gratuit et rapide | FlashPic",
        description: "Compressez des images JPG, PNG et WebP gratuitement en ligne. FlashPic reduit la taille des fichiers directement dans votre navigateur.",
        h1: "Compresser une image en ligne",
        kicker: "Compresseur d'image gratuit",
        primaryAction: "Compresser les images",
        intro: "Reduisez la taille des images pour les sites web, formulaires, pieces jointes et publications sociales sans logiciel desktop.",
        benefits: [
          "Traite jusqu'a 20 images a la fois",
          "Choisissez un fichier plus petit, un mode equilibre ou une meilleure qualite",
          "Telechargez chaque fichier ou une archive ZIP"
        ],
        steps: [
          "Importez ou deposez vos images JPG, PNG ou WebP.",
          "Choisissez le niveau de compression et le format de sortie.",
          "Telechargez les images optimisees a la fin."
        ],
        faq: [
          {
            question: "La compression reduit-elle la qualite ?",
            answer: "Oui, surtout quand la taille cible est tres faible. Le mode equilibre recherche un compromis pratique entre poids et qualite."
          },
          {
            question: "Puis-je compresser plusieurs images ?",
            answer: "Oui. FlashPic prend en charge le traitement par lot et le telechargement en ZIP."
          }
        ]
      },
      compressTarget: {
        title: "Compresser une image a {size} en ligne - Gratuit | FlashPic",
        description: "Compressez des images a {size} gratuitement en ligne. Optimisez JPG, PNG ou WebP dans votre navigateur.",
        h1: "Compresser une image a {size}",
        kicker: "Compression a taille cible",
        primaryAction: "Compresser a {size}",
        intro: "Creez des images compactes pour des formulaires, photos de profil, candidatures ou documents avec une limite stricte de {size}.",
        benefits: [
          "Recherche automatique de qualite pour approcher la taille cible",
          "Reduit les dimensions des images tres grandes si necessaire",
          "Affiche la taille avant et apres pour chaque fichier"
        ],
        steps: [
          "Importez vos fichiers image.",
          "FlashPic essaie d'atteindre {size} en preservant une qualite visible utile.",
          "Telechargez le resultat ou recommencez avec moins de pixels si besoin."
        ],
        faq: [
          {
            question: "Pourquoi certaines images n'atteignent-elles pas exactement {size} ?",
            answer: "Les images tres detaillees ou les cibles tres basses peuvent demander plus de reduction. FlashPic se rapproche au maximum sans rendre le resultat inutilisable."
          },
          {
            question: "Cet outil modifie-t-il les dimensions ?",
            answer: "Il peut reduire les dimensions seulement si la compression de qualite ne suffit pas a atteindre la taille cible."
          }
        ]
      },
      jpgToWebp: {
        title: "Convertisseur JPG vers WebP en ligne - Gratuit et rapide | FlashPic",
        description: "Convertissez JPG en WebP gratuitement en ligne. Creez des fichiers plus modernes et plus legers dans votre navigateur.",
        h1: "Convertisseur JPG vers WebP",
        kicker: "Convertisseur d'image gratuit",
        primaryAction: "Convertir en WebP",
        intro: "Convertissez des photos JPEG en WebP pour obtenir des ressources web plus legeres et des pages plus rapides.",
        benefits: ["Sortie WebP moderne", "Conversion par lot", "Sans compte, sans installation, sans stockage"],
        steps: ["Importez des fichiers JPG ou JPEG.", "FlashPic les convertit en WebP dans votre navigateur.", "Telechargez les images converties."],
        faq: [
          {
            question: "Pourquoi convertir JPG en WebP ?",
            answer: "WebP produit souvent des fichiers plus petits que JPEG pour une qualite visuelle proche, ce qui aide au chargement du web."
          },
          {
            question: "WebP fonctionne-t-il partout ?",
            answer: "Les navigateurs modernes le prennent en charge. Conservez aussi un JPG si vous avez besoin d'une compatibilite ancienne."
          }
        ]
      },
      pngToJpg: {
        title: "Convertisseur PNG vers JPG en ligne - Gratuit | FlashPic",
        description: "Convertissez PNG en JPG en ligne. FlashPic cree des fichiers JPEG avec fond blanc dans votre navigateur.",
        h1: "Convertisseur PNG vers JPG",
        kicker: "Convertisseur d'image gratuit",
        primaryAction: "Convertir en JPG",
        intro: "Transformez des PNG en JPG plus legers pour les e-mails, les sites web et les formulaires.",
        benefits: ["Fond blanc pour les zones transparentes", "Qualite ajustable pour equilibrer le poids", "Conversion par lot et telechargement ZIP"],
        steps: ["Importez vos images PNG.", "FlashPic les rend en JPG avec fond blanc.", "Telechargez les nouveaux fichiers JPEG."],
        faq: [
          {
            question: "Que devient la transparence du PNG ?",
            answer: "Le JPG ne gere pas la transparence. FlashPic remplit donc ces zones en blanc."
          },
          {
            question: "Puis-je convertir un PNG en WebP a la place ?",
            answer: "Oui. Utilisez l'outil de compression et choisissez WebP comme format de sortie."
          }
        ]
      },
      webpToJpg: {
        title: "Convertisseur WebP vers JPG en ligne - Gratuit et rapide | FlashPic",
        description: "Convertissez WebP en JPG gratuitement en ligne. Creez des fichiers JPEG a partir de WebP dans votre navigateur.",
        h1: "Convertisseur WebP vers JPG",
        kicker: "Convertisseur d'image gratuit",
        primaryAction: "Convertir en JPG",
        intro: "Creez des fichiers JPG a partir d'images WebP lorsque vous avez besoin d'une compatibilite plus large avec d'anciennes applications ou formulaires.",
        benefits: ["Conversion rapide dans le navigateur", "Fond blanc pour les pixels transparents", "Commandes de telechargement simples"],
        steps: ["Importez des fichiers WebP.", "Convertissez-les localement en JPG.", "Telechargez les resultats JPEG."],
        faq: [
          {
            question: "Pourquoi convertir WebP en JPG ?",
            answer: "Le JPG reste plus simple a utiliser avec certaines applications anciennes, certains formulaires ou certains flux documentaires."
          },
          {
            question: "La transparence est-elle conservee ?",
            answer: "Non. Le JPG ne gere pas la transparence et ces pixels sont remplis en blanc."
          }
        ]
      },
      resize: {
        title: "Redimensionner une image en ligne - Gratuit | FlashPic",
        description: "Redimensionnez des images en ligne gratuitement. Ajustez JPG, PNG et WebP a une largeur et une hauteur maximales.",
        h1: "Redimensionner une image en ligne",
        kicker: "Redimensionneur gratuit",
        primaryAction: "Redimensionner les images",
        intro: "Ajustez vos images a une largeur et une hauteur definies pour les sites web, miniatures, formulaires et reseaux sociaux.",
        benefits: ["Conserve les proportions par defaut", "Fonctionne avec JPG, PNG et WebP", "Affiche les dimensions de sortie pour chaque fichier"],
        steps: ["Importez vos images.", "Definissez la largeur et la hauteur maximales.", "Telechargez le resultat redimensionne."],
        faq: [
          {
            question: "Le redimensionnement recadre-t-il l'image ?",
            answer: "Non. Le reglage par defaut place toute l'image dans la limite sans recadrage."
          },
          {
            question: "Puis-je agrandir une petite image ?",
            answer: "Cet outil se concentre surtout sur la reduction ou l'ajustement. L'agrandissement peut reduire la nettete."
          }
        ]
      },
      exif: {
        title: "Supprimer les donnees EXIF en ligne - Outil de confidentialite gratuit | FlashPic",
        description: "Supprimez les metadonnees EXIF en ligne. Nettoyez les informations de localisation, d'appareil et autres dans JPG, PNG et WebP.",
        h1: "Supprimer les donnees EXIF en ligne",
        kicker: "Outil de confidentialite",
        primaryAction: "Supprimer EXIF",
        intro: "Nettoyez les metadonnees avant de partager des photos. FlashPic reexporte l'image pour retirer les informations integrees les plus courantes.",
        benefits: ["Aide a supprimer les donnees d'appareil et de localisation", "Conserve le contenu visuel de l'image", "Fonctionne localement pour les formats pris en charge"],
        steps: ["Importez les photos a nettoyer.", "FlashPic les rerend sans recopier les metadonnees.", "Telechargez les fichiers nettoyes."],
        faq: [
          {
            question: "Qu'est-ce que les donnees EXIF ?",
            answer: "Les donnees EXIF peuvent inclure le modele de l'appareil, les reglages de prise de vue, l'horodatage et parfois la localisation."
          },
          {
            question: "Cela garantit-il la suppression de tous les champs ?",
            answer: "La reexportation via le canvas supprime les metadonnees courantes dans les formats pris en charge. Pour des fichiers sensibles, verifiez le resultat avec un inspecteur dedie."
          }
        ]
      }
    }
  },
  "de-de": {
    siteDescription: "Komprimiere, konvertiere, skaliere und bereinige Bilder im Browser mit den kostenlosen FlashPic-Tools.",
    chrome: {
      start: "Starten",
      language: "Sprache",
      themeLight: "Hell",
      themeDark: "Dunkel",
      skipLink: "Zum Inhalt springen",
      footerDescription: "Kostenlose Browser-Tools fur Bildkomprimierung, Konvertierung, Groessenanderung und Datenschutz-Bereinigung.",
      homeLabel: "Startseite",
      faqEyebrow: "FAQ",
      faqTitle: "Haufige Fragen",
      benefitsEyebrow: "Vorteile",
      benefitsTitle: "Warum dieses Tool nutzen",
      workflowEyebrow: "Ablauf",
      workflowTitle: "So funktioniert es",
      relatedEyebrow: "Verwandte Tools",
      relatedTitle: "Weiter optimieren",
      featureBody: "Fur schnelle Bild-Workflows im Browser gebaut, mit klaren Ausgabedaten und wenig Reibung."
    },
    navigation: {
      compress: "Komprimieren",
      compress100: "100KB",
      compress200: "200KB",
      jpgToWebp: "JPG zu WebP",
      pngToJpg: "PNG zu JPG",
      webpToJpg: "WebP zu JPG",
      resize: "Groesse andern",
      removeExif: "EXIF entfernen"
    },
    home: {
      title: "FlashPic - Kostenlose schnelle Online-Bildtools",
      description: "Komprimiere, konvertiere, skaliere und entferne Bild-Metadaten mit den kostenlosen Browser-Tools von FlashPic.",
      eyebrow: "Kostenlose Online-Bildtools",
      h1: "Komprimiere, konvertiere und skaliere Bilder direkt im Browser.",
      body: "FlashPic hilft dir dabei, Dateigrosse zu reduzieren, Formate zu wechseln, Abmessungen anzupassen und Metadaten zu bereinigen, ganz ohne Konto, Installation oder Server-Speicherung.",
      points: ["Lokale Verarbeitung", "Batch-Download"],
      tryEyebrow: "Jetzt testen",
      tryTitle: "Starte mit Bildkomprimierung",
      tryBody: "Lade ein JPG-, PNG- oder WebP-Bild hoch und lade das optimierte Ergebnis herunter.",
      toolsEyebrow: "Kern-Tools",
      toolsTitle: "Kernfunktionen",
      toolsBody: "Jedes Tool hat eine eigene URL fur organischen Traffic und einen echten Browser-Workflow.",
      whyEyebrow: "Architektur mit niedrigen Kosten",
      whyTitle: "Fur statisches Hosting und organischen Traffic gebaut",
      whyCards: [
        {
          title: "Keine Bildspeicherung",
          body: "Unterstutzte Dateien bleiben im Browser des Nutzers, was Infrastrukturkosten und Moderationsrisiken reduziert."
        },
        {
          title: "Suchorientierte URLs",
          body: "Seiten fur Zielgroessen und Formatkonvertierung passen direkt zu Suchanfragen mit hoher Absicht."
        },
        {
          title: "Bereit fur Monetarisierung",
          body: "Das Layout lasst spater Platz fur Anzeigen oder Affiliate-Elemente, ohne den Upload-Ablauf zu storen."
        }
      ],
      faq: [
        {
          question: "Ist FlashPic kostenlos?",
          answer: "Ja. FlashPic ist kostenlos und konzentriert sich auf Bildkomprimierung, Konvertierung, Groessenanderung und EXIF-Bereinigung im Browser."
        },
        {
          question: "Speichert FlashPic meine Bilder?",
          answer: "Nein. Die Kern-Tools verarbeiten unterstutzte Bilder im Browser und laden oder speichern deine Dateien nicht."
        },
        {
          question: "Kann ich mehrere Bilder verarbeiten?",
          answer: "Ja. Du kannst bis zu 20 Bilder in die Warteschlange legen und einzelne Dateien oder ein ZIP herunterladen."
        },
        {
          question: "Mit welchem Tool sollte ich anfangen?",
          answer: "Nutze Bild komprimieren fur allgemeine Optimierung, Zielgroessen-Seiten fur Upload-Limits und Groesse andern, wenn Abmessungen wichtig sind."
        }
      ]
    },
    runtime: {
      dropzoneTitle: "Bilder hier ablegen oder Dateien auswahlen",
      dropzoneCopy: "JPG, PNG und WebP. Bis zu {count} Dateien, jeweils {size}.",
      settings: "Einstellungen",
      quality: "Qualitat",
      outputFormat: "Ausgabeformat",
      maxWidth: "Max. Breite",
      maxHeight: "Max. Hohe",
      keepAspect: "Seitenverhaltnis beibehalten",
      targetSize: "Zielgrosse",
      downloadZip: "ZIP herunterladen",
      clear: "Leeren",
      localProcessing: "Dateien werden im Browser verarbeitet. FlashPic speichert deine Bilder nicht.",
      failedFiles: "{count} Dateien konnten nicht verarbeitet werden. Prufe die Statusspalte unten.",
      selectedImages: "Ausgewahlte Bilder erscheinen hier mit Grosse, Status und Download-Steuerung.",
      file: "Datei",
      size: "Grosse",
      result: "Ergebnis",
      status: "Status",
      download: "Download",
      pending: "Ausstehend",
      queued: "In Warteschlange",
      done: "Fertig",
      processing: "Verarbeitung...",
      processingShort: "Verarbeitung",
      error: "Fehler",
      unsupportedFormat: "{name}: Format nicht unterstutzt",
      fileTooLarge: "{name}: grosser als {size}",
      queueLimit: "Es konnen nur {count} Dateien gleichzeitig eingereiht werden.",
      qualitySmall: "Kleinere Datei",
      qualityBalanced: "Ausgewogen",
      qualityHigh: "Hoherer Qualitat",
      auto: "Auto",
      jpg: "JPG",
      png: "PNG",
      webp: "WebP",
      decodeError: "Dieses Bild konnte vom Browser nicht dekodiert werden.",
      canvasUnavailable: "Canvas-Rendering ist in diesem Browser nicht verfugbar.",
      outputCreateError: "Der Browser konnte das Ausgabebild nicht erzeugen.",
      processingFailed: "Verarbeitung fehlgeschlagen."
    },
    sharedFaq: {
      privacy: {
        question: "Werden meine Bilder auf einen Server hochgeladen?",
        answer: "Die Basis-Tools von FlashPic laufen wenn moglich im Browser. Deine Dateien werden lokal verarbeitet und nicht gespeichert."
      },
      formats: {
        question: "Welche Bildformate werden unterstutzt?",
        answer: "FlashPic unterstutzt gängige Browserformate wie JPG, PNG und WebP. HEIC ist fur eine spatere Version geplant."
      }
    },
    tools: {
      compressGeneral: {
        title: "Bild online komprimieren - Kostenloser schneller Bildkompressor | FlashPic",
        description: "Komprimiere JPG-, PNG- und WebP-Bilder kostenlos online. FlashPic reduziert die Dateigrosse direkt im Browser.",
        h1: "Bild online komprimieren",
        kicker: "Kostenloser Bildkompressor",
        primaryAction: "Bilder komprimieren",
        intro: "Reduziere die Dateigrosse fur Websites, Formulare, E-Mail-Anhange und Social Posts ohne Desktop-Software.",
        benefits: [
          "Bis zu 20 Bilder gleichzeitig verarbeiten",
          "Zwischen kleinerer Datei, ausgewogen und hoherer Qualitat wahlen",
          "Einzelne Dateien oder ein ZIP herunterladen"
        ],
        steps: [
          "Lade JPG-, PNG- oder WebP-Bilder hoch oder ziehe sie hinein.",
          "Wahle Kompressionsstufe und Ausgabeformat.",
          "Lade die optimierten Bilder nach der Verarbeitung herunter."
        ],
        faq: [
          {
            question: "Verringert Komprimierung die Bildqualitat?",
            answer: "Ja, besonders bei sehr kleinen Zielgroessen. Die ausgewogene Einstellung sucht einen praktischen Kompromiss zwischen Grosse und Qualitat."
          },
          {
            question: "Kann ich mehrere Bilder gleichzeitig komprimieren?",
            answer: "Ja. FlashPic unterstutzt Stapelverarbeitung und ZIP-Download."
          }
        ]
      },
      compressTarget: {
        title: "Bild auf {size} komprimieren - Kostenlos online | FlashPic",
        description: "Komprimiere Bilder kostenlos online auf {size}. Optimiere JPG, PNG oder WebP im Browser.",
        h1: "Bild auf {size} komprimieren",
        kicker: "Komprimierung nach Zielgrosse",
        primaryAction: "Auf {size} komprimieren",
        intro: "Erstelle kompakte Bilder fur Formulare, Profilfotos, Bewerbungen oder Dokumente mit strikter {size}-Grenze.",
        benefits: [
          "Automatische Qualitatssuche fur die Zielgrosse",
          "Verkleinert sehr grosse Bilder bei Bedarf",
          "Zeigt Vorher/Nachher-Grosse pro Datei"
        ],
        steps: [
          "Lade deine Bilddateien hoch.",
          "FlashPic versucht, {size} bei nutzbarer sichtbarer Qualitat zu erreichen.",
          "Lade die Ergebnisse herunter oder versuche es mit weniger Pixeln erneut."
        ],
        faq: [
          {
            question: "Warum erreichen manche Bilder nicht exakt {size}?",
            answer: "Sehr detailreiche Bilder oder sehr kleine Ziele brauchen eventuell mehr Verkleinerung. FlashPic kommt dem Ziel so nah wie sinnvoll."
          },
          {
            question: "Andert dieses Tool die Bildabmessungen?",
            answer: "Nur wenn Qualitatskompression allein nicht reicht, um die Zielgrosse zu erreichen, werden Abmessungen reduziert."
          }
        ]
      },
      jpgToWebp: {
        title: "JPG zu WebP Konverter online - Kostenlos und schnell | FlashPic",
        description: "Konvertiere JPG kostenlos online in WebP. Erzeuge moderne kleinere Bilddateien direkt im Browser.",
        h1: "JPG zu WebP Konverter",
        kicker: "Kostenloser Bildkonverter",
        primaryAction: "In WebP konvertieren",
        intro: "Konvertiere JPEG-Fotos in WebP fur kleinere Web-Assets und schnellere Seiten.",
        benefits: ["Modernes WebP-Ausgabeformat", "Batch-Konvertierung", "Kein Konto, keine Installation, keine Speicherung"],
        steps: ["Lade JPG- oder JPEG-Dateien hoch.", "FlashPic konvertiert sie im Browser in WebP.", "Lade die konvertierten Bilder herunter."],
        faq: [
          {
            question: "Warum JPG in WebP umwandeln?",
            answer: "WebP erzeugt oft kleinere Dateien als JPEG bei ahnlicher visueller Qualitat und hilft so bei der Ladezeit."
          },
          {
            question: "Funktioniert WebP uberall?",
            answer: "Moderne Browser unterstutzen WebP. Fur alte Systeme solltest du zusatzlich eine JPG-Version behalten."
          }
        ]
      },
      pngToJpg: {
        title: "PNG zu JPG Konverter online - Kostenlos | FlashPic",
        description: "Konvertiere PNG kostenlos online in JPG. FlashPic erstellt JPEG-Dateien mit weissem Hintergrund im Browser.",
        h1: "PNG zu JPG Konverter",
        kicker: "Kostenloser Bildkonverter",
        primaryAction: "In JPG konvertieren",
        intro: "Wandle PNG-Bilder in leichtere JPG-Dateien fur E-Mails, Websites und Upload-Formulare um.",
        benefits: ["Weisser Hintergrund fur transparente PNG-Bereiche", "Anpassbare Qualitat fur praktikable Dateigrosse", "Batch-Konvertierung und ZIP-Download"],
        steps: ["Lade PNG-Bilder hoch.", "FlashPic rendert sie im Browser als JPG mit weissem Hintergrund.", "Lade die neuen JPEG-Dateien herunter."],
        faq: [
          {
            question: "Was passiert mit transparenten PNG-Bereichen?",
            answer: "JPG unterstutzt keine Transparenz, daher fullt FlashPic diese Bereiche mit Weiss."
          },
          {
            question: "Kann ich PNG stattdessen in WebP umwandeln?",
            answer: "Ja. Nutze das Komprimierungs-Tool und wähle WebP als Ausgabeformat."
          }
        ]
      },
      webpToJpg: {
        title: "WebP zu JPG Konverter online - Kostenlos und schnell | FlashPic",
        description: "Konvertiere WebP kostenlos online in JPG. Erstelle JPEG-Dateien aus WebP direkt im Browser.",
        h1: "WebP zu JPG Konverter",
        kicker: "Kostenloser Bildkonverter",
        primaryAction: "In JPG konvertieren",
        intro: "Erstelle JPG-Dateien aus WebP-Bildern, wenn du breitere Kompatibilitat mit alteren Apps oder Formularen brauchst.",
        benefits: ["Schnelle Browser-Konvertierung", "Weisser Hintergrund fur transparente Pixel", "Einfache Download-Steuerung"],
        steps: ["Lade WebP-Dateien hoch.", "Konvertiere sie lokal in JPG.", "Lade die JPEG-Ergebnisse herunter."],
        faq: [
          {
            question: "Warum WebP in JPG umwandeln?",
            answer: "JPG ist in manchen alteren Anwendungen, Upload-Formularen und Dokument-Workflows weiterhin einfacher zu nutzen."
          },
          {
            question: "Bleibt Transparenz erhalten?",
            answer: "Nein. JPG unterstutzt keine Transparenz, daher werden transparente Pixel mit Weiss gefullt."
          }
        ]
      },
      resize: {
        title: "Bildgrosse online andern - Kostenlos | FlashPic",
        description: "Aendere Bildgrossen kostenlos online. Passe JPG, PNG und WebP an maximale Breite und Hohe an.",
        h1: "Bildgrosse online andern",
        kicker: "Kostenloser Bild-Resizer",
        primaryAction: "Bilder skalieren",
        intro: "Passe Bilder an eine definierte Breite und Hohe an, fur Websites, Vorschaubilder, Formulare und Social Media.",
        benefits: ["Behalt standardmassig das Seitenverhaltnis bei", "Funktioniert mit JPG, PNG und WebP", "Zeigt Ausgabemasse pro Datei"],
        steps: ["Lade deine Bilder hoch.", "Lege maximale Breite und Hohe fest.", "Lade das skalierte Ergebnis herunter."],
        faq: [
          {
            question: "Wird das Bild beim Skalieren beschnitten?",
            answer: "Nein. Die Standardeinstellung passt das komplette Bild in die gesetzten Grenzen, ohne Beschnitt."
          },
          {
            question: "Kann ich ein kleines Bild vergroessern?",
            answer: "Dieses Tool konzentriert sich auf Verkleinerung oder Begrenzung. Eine Vergrosserung kann die Scharfe reduzieren."
          }
        ]
      },
      exif: {
        title: "EXIF-Daten online entfernen - Kostenloses Datenschutz-Tool | FlashPic",
        description: "Entferne EXIF-Metadaten online. Bereinige Standort-, Kamera- und andere Daten aus JPG, PNG und WebP.",
        h1: "EXIF-Daten online entfernen",
        kicker: "Datenschutz-Tool",
        primaryAction: "EXIF entfernen",
        intro: "Bereinige Bildmetadaten vor dem Teilen. FlashPic exportiert das Bild neu und entfernt die meisten eingebetteten Informationen.",
        benefits: ["Hilft beim Entfernen von Kamera- und Standortdaten", "Behalt den visuellen Bildinhalt bei", "Lauft lokal fur unterstutzte Formate"],
        steps: ["Lade die Fotos hoch, die du bereinigen mochtest.", "FlashPic rendert sie neu, ohne Metadaten zu kopieren.", "Lade die bereinigten Dateien herunter."],
        faq: [
          {
            question: "Was sind EXIF-Daten?",
            answer: "EXIF-Daten konnen Kameramodell, Aufnahmeparameter, Zeitstempel und manchmal Standortinformationen enthalten."
          },
          {
            question: "Werden damit garantiert alle Metadaten entfernt?",
            answer: "Der Export uber Canvas entfernt die ublichen Metadaten in unterstutzten Formaten. Fur sensible Dateien solltest du das Ergebnis zusatzlich prufen."
          }
        ]
      }
    }
  },
  "pt-br": {
    siteDescription: "Comprima, converta, redimensione e limpe imagens no navegador com as ferramentas gratuitas do FlashPic.",
    chrome: {
      start: "Comecar",
      language: "Idioma",
      themeLight: "Claro",
      themeDark: "Escuro",
      skipLink: "Ir para o conteudo",
      footerDescription: "Ferramentas gratuitas de imagem no navegador para compressao, conversao, redimensionamento e limpeza de privacidade.",
      homeLabel: "Inicio",
      faqEyebrow: "FAQ",
      faqTitle: "Perguntas frequentes",
      benefitsEyebrow: "Vantagens",
      benefitsTitle: "Por que usar esta ferramenta",
      workflowEyebrow: "Fluxo",
      workflowTitle: "Como funciona",
      relatedEyebrow: "Ferramentas relacionadas",
      relatedTitle: "Continue otimizando",
      featureBody: "Feita para fluxos rapidos de imagem no navegador, com saidas claras e pouca friccao."
    },
    navigation: {
      compress: "Comprimir",
      compress100: "100KB",
      compress200: "200KB",
      jpgToWebp: "JPG para WebP",
      pngToJpg: "PNG para JPG",
      webpToJpg: "WebP para JPG",
      resize: "Redimensionar",
      removeExif: "Remover EXIF"
    },
    home: {
      title: "FlashPic - Ferramentas de imagem online gratis e rapidas",
      description: "Comprima, converta, redimensione e remova metadados de imagem com as ferramentas gratuitas do FlashPic no navegador.",
      eyebrow: "Ferramentas gratuitas de imagem online",
      h1: "Comprima, converta e redimensione imagens no navegador.",
      body: "O FlashPic ajuda voce a reduzir tamanho de arquivo, trocar formato, ajustar dimensoes e limpar metadados sem conta, sem instalacao e sem guardar seus arquivos.",
      points: ["Processamento local", "Download em lote"],
      tryEyebrow: "Teste agora",
      tryTitle: "Comece pela compressao de imagem",
      tryBody: "Envie uma imagem JPG, PNG ou WebP e baixe o resultado otimizado.",
      toolsEyebrow: "Ferramentas essenciais",
      toolsTitle: "Ferramentas principais",
      toolsBody: "Cada ferramenta tem sua propria URL para trafego organico e um fluxo real no navegador.",
      whyEyebrow: "Arquitetura de baixo custo",
      whyTitle: "Pensado para hospedagem estatica e trafego organico",
      whyCards: [
        {
          title: "Sem armazenamento de imagens",
          body: "Os arquivos suportados permanecem no navegador do usuario, o que reduz custo de infraestrutura e risco de moderacao."
        },
        {
          title: "URLs focadas em busca",
          body: "Paginas de compressao por tamanho e conversao de formato combinam com buscas de alta intencao."
        },
        {
          title: "Layout pronto para monetizacao",
          body: "A estrutura deixa espaco para anuncios e afiliados no futuro sem atrapalhar o envio de arquivos."
        }
      ],
      faq: [
        {
          question: "O FlashPic e gratis?",
          answer: "Sim. FlashPic e gratuito e foca em compressao, conversao, redimensionamento e limpeza EXIF no navegador."
        },
        {
          question: "O FlashPic armazena minhas imagens?",
          answer: "Nao. As ferramentas principais processam imagens suportadas no navegador e nao enviam nem armazenam seus arquivos."
        },
        {
          question: "Posso processar varias imagens?",
          answer: "Sim. Voce pode colocar ate 20 imagens na fila e baixar arquivos individuais ou um ZIP."
        },
        {
          question: "Com qual ferramenta devo comecar?",
          answer: "Use Comprimir imagem para otimizacao geral, as paginas por tamanho para limites de upload e Redimensionar quando as dimensoes importam."
        }
      ]
    },
    runtime: {
      dropzoneTitle: "Solte as imagens aqui ou escolha arquivos",
      dropzoneCopy: "JPG, PNG e WebP. Ate {count} arquivos, {size} cada.",
      settings: "Configuracoes",
      quality: "Qualidade",
      outputFormat: "Formato de saida",
      maxWidth: "Largura maxima",
      maxHeight: "Altura maxima",
      keepAspect: "Manter proporcao",
      targetSize: "Tamanho alvo",
      downloadZip: "Baixar ZIP",
      clear: "Limpar",
      localProcessing: "Os arquivos sao processados no seu navegador. O FlashPic nao armazena suas imagens.",
      failedFiles: "{count} arquivos nao puderam ser processados. Verifique a coluna de status abaixo.",
      selectedImages: "As imagens selecionadas aparecerao aqui com tamanho, status e opcoes de download.",
      file: "Arquivo",
      size: "Tamanho",
      result: "Resultado",
      status: "Status",
      download: "Baixar",
      pending: "Pendente",
      queued: "Na fila",
      done: "Concluido",
      processing: "Processando...",
      processingShort: "Processando",
      error: "Erro",
      unsupportedFormat: "{name}: formato nao suportado",
      fileTooLarge: "{name}: maior que {size}",
      queueLimit: "Somente {count} arquivos podem ficar na fila ao mesmo tempo.",
      qualitySmall: "Arquivo menor",
      qualityBalanced: "Equilibrado",
      qualityHigh: "Maior qualidade",
      auto: "Auto",
      jpg: "JPG",
      png: "PNG",
      webp: "WebP",
      decodeError: "O navegador nao conseguiu decodificar esta imagem.",
      canvasUnavailable: "A renderizacao com Canvas nao esta disponivel neste navegador.",
      outputCreateError: "O navegador nao conseguiu criar a imagem de saida.",
      processingFailed: "Falha no processamento."
    },
    sharedFaq: {
      privacy: {
        question: "Minhas imagens sao enviadas para um servidor?",
        answer: "As ferramentas basicas do FlashPic rodam no seu navegador sempre que possivel. Seus arquivos sao processados localmente e nao sao armazenados."
      },
      formats: {
        question: "Quais formatos de imagem sao suportados?",
        answer: "FlashPic suporta formatos comuns do navegador como JPG, PNG e WebP. O suporte a HEIC esta planejado para depois."
      }
    },
    tools: {
      compressGeneral: {
        title: "Comprimir imagem online - Compressor gratis e rapido | FlashPic",
        description: "Comprima imagens JPG, PNG e WebP online gratis. O FlashPic reduz o tamanho do arquivo direto no navegador.",
        h1: "Comprimir imagem online",
        kicker: "Compressor de imagem gratis",
        primaryAction: "Comprimir imagens",
        intro: "Reduza o tamanho de imagens para sites, formularios, anexos de e-mail e redes sociais sem instalar software.",
        benefits: ["Processa ate 20 imagens por vez", "Escolha entre arquivo menor, equilibrio ou maior qualidade", "Baixe arquivos individuais ou um ZIP"],
        steps: ["Envie ou arraste imagens JPG, PNG ou WebP.", "Escolha o nivel de compressao e o formato de saida.", "Baixe as imagens otimizadas ao final."],
        faq: [
          {
            question: "A compressao reduz a qualidade?",
            answer: "Pode reduzir, principalmente em tamanhos muito pequenos. O modo equilibrado busca um ponto pratico entre tamanho e qualidade."
          },
          {
            question: "Posso comprimir varias imagens ao mesmo tempo?",
            answer: "Sim. FlashPic suporta processamento em lote e download em ZIP."
          }
        ]
      },
      compressTarget: {
        title: "Comprimir imagem para {size} online - Gratis | FlashPic",
        description: "Comprima imagens para {size} online gratis. Otimize JPG, PNG ou WebP no navegador.",
        h1: "Comprimir imagem para {size}",
        kicker: "Compressor por tamanho",
        primaryAction: "Comprimir para {size}",
        intro: "Crie imagens compactas para formularios, fotos de perfil, candidaturas ou documentos com limite estrito de {size}.",
        benefits: ["Busca automatica de qualidade para atingir o alvo", "Reduz dimensoes de imagens muito grandes quando necessario", "Mostra o tamanho antes e depois de cada arquivo"],
        steps: ["Envie seus arquivos de imagem.", "O FlashPic tenta chegar a {size} mantendo qualidade visivel util.", "Baixe o resultado ou tente novamente com menos pixels."],
        faq: [
          {
            question: "Por que algumas imagens nao chegam exatamente a {size}?",
            answer: "Imagens muito detalhadas ou metas muito pequenas podem exigir mais reducao. O FlashPic chega o mais perto possivel sem inutilizar o resultado."
          },
          {
            question: "Esta ferramenta altera as dimensoes?",
            answer: "Ela pode reduzir dimensoes apenas quando a compressao por qualidade nao e suficiente para atingir o tamanho alvo."
          }
        ]
      },
      jpgToWebp: {
        title: "Conversor JPG para WebP online - Gratis e rapido | FlashPic",
        description: "Converta JPG para WebP online gratis. Crie arquivos modernos e menores direto no navegador.",
        h1: "Conversor JPG para WebP",
        kicker: "Conversor de imagem gratis",
        primaryAction: "Converter para WebP",
        intro: "Converta fotos JPEG em WebP para obter arquivos menores e paginas mais rapidas.",
        benefits: ["Saida moderna em WebP", "Suporte a conversao em lote", "Sem conta, sem instalacao e sem armazenamento"],
        steps: ["Envie arquivos JPG ou JPEG.", "O FlashPic converte para WebP no navegador.", "Baixe as imagens convertidas."],
        faq: [
          {
            question: "Por que converter JPG para WebP?",
            answer: "O WebP costuma gerar arquivos menores do que JPEG com qualidade visual parecida, o que ajuda no carregamento do site."
          },
          {
            question: "WebP funciona em todo lugar?",
            answer: "Navegadores modernos suportam WebP. Se voce precisa de compatibilidade antiga, mantenha tambem uma copia em JPG."
          }
        ]
      },
      pngToJpg: {
        title: "Conversor PNG para JPG online - Gratis | FlashPic",
        description: "Converta PNG para JPG online. O FlashPic cria arquivos JPEG com fundo branco no navegador.",
        h1: "Conversor PNG para JPG",
        kicker: "Conversor de imagem gratis",
        primaryAction: "Converter para JPG",
        intro: "Transforme PNG em JPG mais leves para e-mails, sites e formularios.",
        benefits: ["Fundo branco para areas transparentes", "Qualidade ajustavel para equilibrar tamanho", "Conversao em lote e download em ZIP"],
        steps: ["Envie imagens PNG.", "O FlashPic renderiza como JPG com fundo branco.", "Baixe os novos arquivos JPEG."],
        faq: [
          {
            question: "O que acontece com a transparencia do PNG?",
            answer: "JPG nao suporta transparencia, entao o FlashPic preenche essas areas com branco."
          },
          {
            question: "Posso converter PNG para WebP no lugar?",
            answer: "Sim. Use a ferramenta de compressao e escolha WebP como formato de saida."
          }
        ]
      },
      webpToJpg: {
        title: "Conversor WebP para JPG online - Gratis e rapido | FlashPic",
        description: "Converta WebP para JPG online gratis. Crie arquivos JPEG a partir de WebP no navegador.",
        h1: "Conversor WebP para JPG",
        kicker: "Conversor de imagem gratis",
        primaryAction: "Converter para JPG",
        intro: "Crie arquivos JPG a partir de imagens WebP quando precisar de compatibilidade mais ampla com apps ou formularios antigos.",
        benefits: ["Conversao rapida no navegador", "Fundo branco para pixels transparentes", "Controles simples de download"],
        steps: ["Envie arquivos WebP.", "Converta-os localmente para JPG.", "Baixe os resultados JPEG."],
        faq: [
          {
            question: "Por que converter WebP para JPG?",
            answer: "O JPG ainda e mais facil de usar em alguns apps legados, formularios antigos e fluxos documentais."
          },
          {
            question: "A transparencia sera preservada?",
            answer: "Nao. O JPG nao suporta transparencia e os pixels transparentes sao preenchidos com branco."
          }
        ]
      },
      resize: {
        title: "Redimensionar imagem online - Gratis | FlashPic",
        description: "Redimensione imagens online gratis. Ajuste JPG, PNG e WebP para largura e altura maximas.",
        h1: "Redimensionar imagem online",
        kicker: "Redimensionador gratis",
        primaryAction: "Redimensionar imagens",
        intro: "Ajuste imagens para uma largura e altura definidas para sites, miniaturas, formularios e redes sociais.",
        benefits: ["Mantem a proporcao por padrao", "Funciona com JPG, PNG e WebP", "Mostra as dimensoes de saida para cada arquivo"],
        steps: ["Envie suas imagens.", "Defina a largura e a altura maximas.", "Baixe o resultado redimensionado."],
        faq: [
          {
            question: "Redimensionar corta a imagem?",
            answer: "Nao. A configuracao padrao encaixa a imagem inteira dentro do limite sem recorte."
          },
          {
            question: "Posso ampliar uma imagem pequena?",
            answer: "Esta ferramenta foca em reduzir ou limitar dimensoes. A ampliacao pode diminuir a nitidez."
          }
        ]
      },
      exif: {
        title: "Remover dados EXIF online - Ferramenta gratuita de privacidade | FlashPic",
        description: "Remova metadados EXIF online. Limpe localizacao, camera e outros dados de JPG, PNG e WebP.",
        h1: "Remover dados EXIF online",
        kicker: "Ferramenta de privacidade",
        primaryAction: "Remover EXIF",
        intro: "Limpe metadados antes de compartilhar fotos. O FlashPic reexporta a imagem para remover as informacoes incorporadas mais comuns.",
        benefits: ["Ajuda a remover dados de camera e localizacao", "Mantem o conteudo visual da imagem", "Roda localmente para formatos suportados"],
        steps: ["Envie as fotos que voce quer limpar.", "O FlashPic renderiza novamente sem copiar metadados.", "Baixe os arquivos limpos."],
        faq: [
          {
            question: "O que sao dados EXIF?",
            answer: "Os dados EXIF podem incluir modelo da camera, configuracoes de captura, data e hora e as vezes localizacao."
          },
          {
            question: "Isso garante a remocao de todos os metadados?",
            answer: "A reexportacao via canvas remove metadados comuns em formatos suportados. Para arquivos sensiveis, confirme o resultado com uma ferramenta dedicada."
          }
        ]
      }
    }
  },
  "ja-jp": {
    siteDescription: "FlashPic の無料画像ツールで、ブラウザ上で画像の圧縮、変換、サイズ変更、メタデータ削除を行えます。",
    chrome: {
      start: "開始",
      language: "言語",
      themeLight: "ライト",
      themeDark: "ダーク",
      skipLink: "本文へ移動",
      footerDescription: "圧縮、変換、サイズ変更、プライバシー保護に対応した無料のブラウザ画像ツールです。",
      homeLabel: "ホーム",
      faqEyebrow: "FAQ",
      faqTitle: "よくある質問",
      benefitsEyebrow: "特長",
      benefitsTitle: "このツールを使う理由",
      workflowEyebrow: "手順",
      workflowTitle: "使い方",
      relatedEyebrow: "関連ツール",
      relatedTitle: "他の最適化も続ける",
      featureBody: "ブラウザ内で素早く画像を処理できるように設計され、出力情報も分かりやすく整理されています。"
    },
    navigation: {
      compress: "圧縮",
      compress100: "100KB",
      compress200: "200KB",
      jpgToWebp: "JPG から WebP",
      pngToJpg: "PNG から JPG",
      webpToJpg: "WebP から JPG",
      resize: "サイズ変更",
      removeExif: "EXIF 削除"
    },
    home: {
      title: "FlashPic - 高速で無料のオンライン画像ツール",
      description: "FlashPic のブラウザ画像ツールで、画像の圧縮、変換、サイズ変更、メタデータ削除を無料で行えます。",
      eyebrow: "無料のオンライン画像ツール",
      h1: "画像をブラウザの中で圧縮、変換、サイズ変更。",
      body: "FlashPic は、ファイルサイズの削減、形式変換、寸法調整、メタデータ削除を、アカウント登録やインストールなしで行えます。対応ファイルは保存されません。",
      points: ["ローカル処理", "一括ダウンロード"],
      tryEyebrow: "今すぐ試す",
      tryTitle: "まずは画像圧縮から",
      tryBody: "JPG、PNG、WebP の画像をアップロードして、最適化された結果をダウンロードしてください。",
      toolsEyebrow: "主要ツール",
      toolsTitle: "主要な画像ツール",
      toolsBody: "各ツールは独立した URL を持ち、検索流入にも実利用にも対応します。",
      whyEyebrow: "低コストな構成",
      whyTitle: "静的ホスティングと自然検索流入を前提に設計",
      whyCards: [
        {
          title: "画像を保存しない",
          body: "対応ファイルはユーザーのブラウザ内にとどまるため、インフラコストとコンテンツ審査リスクを抑えられます。"
        },
        {
          title: "検索意図に沿った URL",
          body: "指定サイズ圧縮や形式変換のページは、意図の強い検索キーワードにそのまま対応できます。"
        },
        {
          title: "将来の収益導線を確保",
          body: "ページ構造は、後から広告やアフィリエイト枠を入れてもアップロード体験を壊しにくい設計です。"
        }
      ],
      faq: [
        {
          question: "FlashPic は無料ですか？",
          answer: "はい。FlashPic は無料で、ブラウザ上での画像圧縮、変換、サイズ変更、EXIF 削除に対応しています。"
        },
        {
          question: "FlashPic は画像を保存しますか？",
          answer: "いいえ。主要ツールは対応画像をブラウザ内で処理し、アップロードも保存も行いません。"
        },
        {
          question: "複数画像をまとめて処理できますか？",
          answer: "はい。一度に最大 20 枚をキューに入れ、個別ダウンロードまたは ZIP で一括ダウンロードできます。"
        },
        {
          question: "最初に使うべきツールはどれですか？",
          answer: "一般的な最適化なら画像圧縮、アップロード容量制限があるなら 100KB / 200KB ページ、寸法制限があるならサイズ変更を使ってください。"
        }
      ]
    },
    runtime: {
      dropzoneTitle: "ここに画像をドロップするか、ファイルを選択してください",
      dropzoneCopy: "JPG、PNG、WebP に対応。最大 {count} ファイル、各 {size} まで。",
      settings: "設定",
      quality: "品質",
      outputFormat: "出力形式",
      maxWidth: "最大幅",
      maxHeight: "最大高さ",
      keepAspect: "縦横比を保持",
      targetSize: "目標サイズ",
      downloadZip: "ZIP をダウンロード",
      clear: "クリア",
      localProcessing: "ファイルはブラウザ内で処理されます。FlashPic は画像を保存しません。",
      failedFiles: "{count} 件のファイルを処理できませんでした。下の状態列を確認してください。",
      selectedImages: "選択した画像はここに表示され、サイズ、状態、ダウンロード操作を確認できます。",
      file: "ファイル",
      size: "サイズ",
      result: "結果",
      status: "状態",
      download: "ダウンロード",
      pending: "保留中",
      queued: "待機中",
      done: "完了",
      processing: "処理中...",
      processingShort: "処理中",
      error: "エラー",
      unsupportedFormat: "{name}: 非対応の形式です",
      fileTooLarge: "{name}: {size} を超えています",
      queueLimit: "同時にキューへ追加できるのは {count} ファイルまでです。",
      qualitySmall: "より小さいファイル",
      qualityBalanced: "バランス",
      qualityHigh: "より高画質",
      auto: "自動",
      jpg: "JPG",
      png: "PNG",
      webp: "WebP",
      decodeError: "この画像は現在のブラウザで読み込めませんでした。",
      canvasUnavailable: "このブラウザでは必要な Canvas 描画が利用できません。",
      outputCreateError: "ブラウザで出力画像を作成できませんでした。",
      processingFailed: "処理に失敗しました。"
    },
    sharedFaq: {
      privacy: {
        question: "画像はサーバーにアップロードされますか？",
        answer: "FlashPic の基本ツールは可能な限りブラウザ内で動作します。選択したファイルはローカルで処理され、保存されません。"
      },
      formats: {
        question: "どの画像形式に対応していますか？",
        answer: "現在 FlashPic は JPG、PNG、WebP など、ブラウザで一般的に扱える形式に対応しています。HEIC は今後対応予定です。"
      }
    },
    tools: {
      compressGeneral: {
        title: "画像をオンラインで圧縮 - 無料で高速な画像圧縮ツール | FlashPic",
        description: "JPG、PNG、WebP 画像を無料でオンライン圧縮。FlashPic はブラウザ内で画像サイズを削減します。",
        h1: "画像をオンラインで圧縮",
        kicker: "無料画像圧縮ツール",
        primaryAction: "画像を圧縮",
        intro: "Web サイト、フォーム、メール添付、SNS 投稿向けに、デスクトップソフトなしで画像容量を減らせます。",
        benefits: ["一度に最大 20 枚まで処理", "小さいファイル、バランス、高画質から選択可能", "個別ダウンロードまたは ZIP 一括ダウンロードに対応"],
        steps: ["JPG、PNG、WebP 画像をアップロードまたはドラッグします。", "圧縮レベルと出力形式を選びます。", "処理後に最適化された画像をダウンロードします。"],
        faq: [
          {
            question: "圧縮すると画質は落ちますか？",
            answer: "特に小さな目標サイズでは画質が下がる場合があります。標準のバランス設定は、容量と見た目の両立を狙っています。"
          },
          {
            question: "複数画像をまとめて圧縮できますか？",
            answer: "はい。FlashPic では一括処理と ZIP ダウンロードに対応しています。"
          }
        ]
      },
      compressTarget: {
        title: "画像を {size} に圧縮 - 無料オンライン圧縮 | FlashPic",
        description: "{size} まで画像を無料でオンライン圧縮。JPG、PNG、WebP をブラウザで最適化できます。",
        h1: "画像を {size} に圧縮",
        kicker: "目標サイズ圧縮",
        primaryAction: "{size} に圧縮",
        intro: "申請フォーム、プロフィール画像、証明写真、文書提出など、厳密な {size} 制限がある場面に向いています。",
        benefits: ["目標サイズに近づける自動品質探索", "必要に応じて大きな画像は縮小", "各ファイルの前後サイズを表示"],
        steps: ["画像ファイルをアップロードします。", "FlashPic が見た目を保ちながら {size} に近づけます。", "結果をダウンロードし、必要ならより小さな寸法で再試行します。"],
        faq: [
          {
            question: "なぜ一部の画像はぴったり {size} にならないのですか？",
            answer: "細部の多い画像や非常に小さな目標サイズでは、より強い縮小が必要になることがあります。FlashPic は実用的な範囲で最も近い結果を目指します。"
          },
          {
            question: "このツールは画像の寸法も変えますか？",
            answer: "画質圧縮だけで目標サイズに届かない場合に限り、寸法を少し小さくすることがあります。"
          }
        ]
      },
      jpgToWebp: {
        title: "JPG から WebP へ変換 - 無料で高速 | FlashPic",
        description: "JPG を無料でオンラインで WebP に変換。より新しく、軽量な画像ファイルをブラウザで作成できます。",
        h1: "JPG から WebP へ変換",
        kicker: "無料画像変換",
        primaryAction: "WebP に変換",
        intro: "JPEG 写真を WebP に変換し、Web 用アセットを軽くしてページ表示を速くします。",
        benefits: ["最新の WebP 出力", "一括変換に対応", "アカウント不要、インストール不要、保存なし"],
        steps: ["JPG または JPEG ファイルをアップロードします。", "FlashPic がブラウザ内で WebP に変換します。", "変換後の画像をダウンロードします。"],
        faq: [
          {
            question: "なぜ JPG を WebP に変換するのですか？",
            answer: "WebP は同程度の見た目で JPEG より小さくなることが多く、Web の表示速度改善に役立ちます。"
          },
          {
            question: "WebP はどこでも使えますか？",
            answer: "主要なブラウザは WebP をサポートしています。古い環境も必要なら JPG を併用してください。"
          }
        ]
      },
      pngToJpg: {
        title: "PNG から JPG へ変換 - 無料画像変換 | FlashPic",
        description: "PNG を無料でオンラインで JPG に変換。FlashPic は白背景の JPEG をブラウザで作成します。",
        h1: "PNG から JPG へ変換",
        kicker: "無料画像変換",
        primaryAction: "JPG に変換",
        intro: "PNG 画像を、メール添付や Web サイト、フォーム送信向けの軽い JPG に変換します。",
        benefits: ["透明部分は白背景で出力", "実用的な容量に合わせて品質調整可能", "一括変換と ZIP ダウンロードに対応"],
        steps: ["PNG 画像をアップロードします。", "FlashPic が白背景の JPG としてレンダリングします。", "新しい JPEG ファイルをダウンロードします。"],
        faq: [
          {
            question: "PNG の透明部分はどうなりますか？",
            answer: "JPG は透明をサポートしないため、FlashPic は透明部分を白で埋めます。"
          },
          {
            question: "PNG を WebP に変換できますか？",
            answer: "できます。画像圧縮ツールで出力形式を WebP に変更してください。"
          }
        ]
      },
      webpToJpg: {
        title: "WebP から JPG へ変換 - 無料で高速 | FlashPic",
        description: "WebP を無料でオンラインで JPG に変換。JPEG ファイルをブラウザ内で作成できます。",
        h1: "WebP から JPG へ変換",
        kicker: "無料画像変換",
        primaryAction: "JPG に変換",
        intro: "古いアプリやフォーム、編集ツールとの互換性が必要なときに WebP を JPG に変換できます。",
        benefits: ["ブラウザ内で高速変換", "透明ピクセルは白で補完", "シンプルなダウンロード操作"],
        steps: ["WebP ファイルをアップロードします。", "ローカルで JPG に変換します。", "JPEG 結果をダウンロードします。"],
        faq: [
          {
            question: "なぜ WebP を JPG に変換するのですか？",
            answer: "古いアプリ、旧式フォーム、文書ワークフローでは JPG の方が扱いやすい場合があります。"
          },
          {
            question: "透明背景は保持されますか？",
            answer: "いいえ。JPG は透明をサポートしないため、透明部分は白で埋められます。"
          }
        ]
      },
      resize: {
        title: "画像サイズをオンラインで変更 - 無料 | FlashPic",
        description: "画像サイズを無料でオンライン変更。JPG、PNG、WebP を指定の最大幅・最大高さに合わせます。",
        h1: "画像サイズをオンラインで変更",
        kicker: "無料リサイズツール",
        primaryAction: "画像サイズを変更",
        intro: "Web サイト、サムネイル、フォーム、SNS 用に画像を指定の幅と高さに収めます。",
        benefits: ["初期設定で縦横比を維持", "JPG、PNG、WebP に対応", "各ファイルの出力寸法を表示"],
        steps: ["画像をアップロードします。", "最大幅と最大高さを設定します。", "サイズ変更後の画像をダウンロードします。"],
        faq: [
          {
            question: "サイズ変更で画像は切り抜かれますか？",
            answer: "いいえ。初期設定では画像全体を切り抜かずに指定範囲へ収めます。"
          },
          {
            question: "小さい画像を拡大できますか？",
            answer: "このツールは主に縮小や寸法制限を目的としています。拡大すると鮮明さが下がることがあります。"
          }
        ]
      },
      exif: {
        title: "EXIF データをオンラインで削除 - 無料プライバシーツール | FlashPic",
        description: "画像の EXIF メタデータをオンラインで削除。JPG、PNG、WebP の位置情報やカメラ情報などを消去します。",
        h1: "EXIF データをオンラインで削除",
        kicker: "画像プライバシーツール",
        primaryAction: "EXIF を削除",
        intro: "写真を共有する前に画像メタデータを整理します。FlashPic は再書き出しによって一般的な埋め込み情報を取り除きます。",
        benefits: ["カメラ情報や位置情報の削除を補助", "画像自体の見た目は維持", "対応形式ならローカル処理"],
        steps: ["削除したい写真をアップロードします。", "FlashPic がメタデータを引き継がずに再描画します。", "クリーンなファイルをダウンロードします。"],
        faq: [
          {
            question: "EXIF データとは何ですか？",
            answer: "EXIF にはカメラ機種、撮影設定、撮影日時、場合によっては位置情報が含まれることがあります。"
          },
          {
            question: "すべてのメタデータが必ず消えますか？",
            answer: "Canvas を使った再書き出しで、対応形式の一般的なメタデータは削除されます。機密性が高い場合は専用ツールで結果を確認してください。"
          }
        ]
      }
    }
  },
  "ko-kr": {
    siteDescription: "FlashPic 무료 이미지 도구로 브라우저 안에서 이미지 압축, 변환, 크기 조정, 메타데이터 정리를 할 수 있습니다.",
    chrome: {
      start: "시작",
      language: "언어",
      themeLight: "라이트",
      themeDark: "다크",
      skipLink: "본문으로 건너뛰기",
      footerDescription: "압축, 변환, 크기 조정, 개인정보 정리에 대응하는 무료 브라우저 이미지 도구입니다.",
      homeLabel: "홈",
      faqEyebrow: "FAQ",
      faqTitle: "자주 묻는 질문",
      benefitsEyebrow: "장점",
      benefitsTitle: "이 도구를 써야 하는 이유",
      workflowEyebrow: "작업 흐름",
      workflowTitle: "사용 방법",
      relatedEyebrow: "관련 도구",
      relatedTitle: "계속 최적화하기",
      featureBody: "브라우저 안에서 빠르게 이미지를 처리할 수 있도록 설계되었으며, 결과 정보도 명확하게 보여줍니다."
    },
    navigation: {
      compress: "압축",
      compress100: "100KB",
      compress200: "200KB",
      jpgToWebp: "JPG 를 WebP 로",
      pngToJpg: "PNG 를 JPG 로",
      webpToJpg: "WebP 를 JPG 로",
      resize: "크기 조정",
      removeExif: "EXIF 제거"
    },
    home: {
      title: "FlashPic - 빠르고 무료인 온라인 이미지 도구",
      description: "FlashPic 브라우저 이미지 도구로 이미지 압축, 변환, 크기 조정, 메타데이터 삭제를 무료로 수행할 수 있습니다.",
      eyebrow: "무료 온라인 이미지 도구",
      h1: "브라우저 안에서 이미지 압축, 변환, 크기 조정.",
      body: "FlashPic 은 파일 크기 축소, 형식 변환, 크기 조정, 메타데이터 정리를 계정 등록이나 설치 없이 처리하며, 지원 파일을 저장하지 않습니다.",
      points: ["로컬 처리", "일괄 다운로드"],
      tryEyebrow: "바로 사용해 보기",
      tryTitle: "이미지 압축부터 시작",
      tryBody: "JPG, PNG, WebP 이미지를 업로드하고 최적화된 결과를 다운로드하세요.",
      toolsEyebrow: "핵심 도구 모음",
      toolsTitle: "핵심 이미지 도구",
      toolsBody: "각 도구는 독립 URL 을 가지며 검색 유입과 실제 사용 모두를 고려했습니다.",
      whyEyebrow: "저비용 구조",
      whyTitle: "정적 호스팅과 자연 검색 유입을 위한 설계",
      whyCards: [
        {
          title: "이미지를 저장하지 않음",
          body: "지원 파일은 사용자 브라우저 안에 머물러 인프라 비용과 콘텐츠 심사 위험을 낮출 수 있습니다."
        },
        {
          title: "검색 의도와 맞는 URL",
          body: "목표 용량 압축과 형식 변환 페이지는 높은 의도의 검색어와 직접 맞닿아 있습니다."
        },
        {
          title: "향후 수익화 여지 확보",
          body: "페이지 구조가 업로드 흐름을 망치지 않으면서 광고나 제휴 영역을 나중에 넣기 쉽습니다."
        }
      ],
      faq: [
        {
          question: "FlashPic 은 무료인가요?",
          answer: "네. FlashPic은 무료이며 브라우저 기반 이미지 압축, 변환, 크기 조정, EXIF 정리를 지원합니다."
        },
        {
          question: "FlashPic 이 이미지를 저장하나요?",
          answer: "아니요. 핵심 도구는 지원 이미지를 브라우저에서 처리하며 업로드하거나 저장하지 않습니다."
        },
        {
          question: "여러 이미지를 한 번에 처리할 수 있나요?",
          answer: "네. 한 번에 최대 20개 이미지를 대기열에 넣고 개별 파일 또는 ZIP 으로 다운로드할 수 있습니다."
        },
        {
          question: "어떤 도구부터 쓰면 되나요?",
          answer: "일반 최적화는 이미지 압축, 업로드 용량 제한이 있으면 100KB 또는 200KB 페이지, 크기 제한이 있으면 크기 조정을 사용하세요."
        }
      ]
    },
    runtime: {
      dropzoneTitle: "여기에 이미지를 놓거나 파일을 선택하세요",
      dropzoneCopy: "JPG, PNG, WebP 지원. 최대 {count}개 파일, 각 {size}까지.",
      settings: "설정",
      quality: "품질",
      outputFormat: "출력 형식",
      maxWidth: "최대 너비",
      maxHeight: "최대 높이",
      keepAspect: "비율 유지",
      targetSize: "목표 크기",
      downloadZip: "ZIP 다운로드",
      clear: "비우기",
      localProcessing: "파일은 브라우저 안에서 처리됩니다. FlashPic은 이미지를 저장하지 않습니다.",
      failedFiles: "{count}개의 파일을 처리하지 못했습니다. 아래 상태 열을 확인하세요.",
      selectedImages: "선택한 이미지는 여기에서 크기, 상태, 다운로드 동작과 함께 표시됩니다.",
      file: "파일",
      size: "크기",
      result: "결과",
      status: "상태",
      download: "다운로드",
      pending: "대기 중",
      queued: "대기열",
      done: "완료",
      processing: "처리 중...",
      processingShort: "처리 중",
      error: "오류",
      unsupportedFormat: "{name}: 지원하지 않는 형식",
      fileTooLarge: "{name}: {size} 초과",
      queueLimit: "한 번에 {count}개 파일만 대기열에 넣을 수 있습니다.",
      qualitySmall: "더 작은 파일",
      qualityBalanced: "균형",
      qualityHigh: "더 높은 품질",
      auto: "자동",
      jpg: "JPG",
      png: "PNG",
      webp: "WebP",
      decodeError: "현재 브라우저에서 이 이미지를 디코딩할 수 없습니다.",
      canvasUnavailable: "현재 브라우저에서 필요한 Canvas 렌더링을 사용할 수 없습니다.",
      outputCreateError: "브라우저에서 출력 이미지를 만들 수 없습니다.",
      processingFailed: "처리에 실패했습니다."
    },
    sharedFaq: {
      privacy: {
        question: "이미지가 서버로 업로드되나요?",
        answer: "FlashPic 기본 도구는 가능한 한 브라우저 안에서 실행됩니다. 선택한 파일은 로컬에서 처리되며 저장되지 않습니다."
      },
      formats: {
        question: "어떤 이미지 형식을 지원하나요?",
        answer: "현재 FlashPic은 JPG, PNG, WebP 같은 일반적인 브라우저 형식을 지원합니다. HEIC 는 이후 버전에서 지원할 예정입니다."
      }
    },
    tools: {
      compressGeneral: {
        title: "온라인 이미지 압축 - 무료 고속 이미지 압축기 | FlashPic",
        description: "JPG, PNG, WebP 이미지를 무료로 온라인 압축합니다. FlashPic 이 브라우저에서 바로 파일 크기를 줄입니다.",
        h1: "온라인 이미지 압축",
        kicker: "무료 이미지 압축기",
        primaryAction: "이미지 압축",
        intro: "웹사이트, 폼, 이메일 첨부, 소셜 업로드용 이미지를 데스크톱 앱 없이 가볍게 만들 수 있습니다.",
        benefits: ["한 번에 최대 20개 처리", "더 작은 파일, 균형, 높은 품질 중 선택", "개별 다운로드 또는 ZIP 일괄 다운로드"],
        steps: ["JPG, PNG, WebP 이미지를 업로드하거나 드래그합니다.", "압축 강도와 출력 형식을 선택합니다.", "처리가 끝나면 최적화된 이미지를 다운로드합니다."],
        faq: [
          {
            question: "압축하면 화질이 떨어지나요?",
            answer: "특히 작은 목표 크기에서는 그럴 수 있습니다. 기본 균형 모드는 용량과 화질 사이의 실용적인 균형을 노립니다."
          },
          {
            question: "여러 이미지를 한 번에 압축할 수 있나요?",
            answer: "네. FlashPic은 일괄 처리와 ZIP 다운로드를 지원합니다."
          }
        ]
      },
      compressTarget: {
        title: "이미지를 {size} 로 압축 - 무료 온라인 압축 | FlashPic",
        description: "이미지를 {size} 로 무료 온라인 압축합니다. JPG, PNG, WebP 를 브라우저에서 최적화하세요.",
        h1: "이미지를 {size} 로 압축",
        kicker: "목표 용량 압축",
        primaryAction: "{size} 로 압축",
        intro: "엄격한 {size} 제한이 있는 폼, 프로필 사진, 지원서, 문서 제출에 적합합니다.",
        benefits: ["목표 용량에 맞추는 자동 품질 탐색", "필요하면 큰 이미지를 축소", "각 파일의 전후 용량 표시"],
        steps: ["이미지 파일을 업로드합니다.", "FlashPic 이 보이는 품질을 유지하면서 {size} 에 가깝게 맞춥니다.", "결과를 다운로드하고 필요하면 더 작은 크기로 다시 시도합니다."],
        faq: [
          {
            question: "왜 어떤 이미지는 정확히 {size} 가 되지 않나요?",
            answer: "세부 정보가 많은 이미지나 매우 작은 목표 용량은 더 강한 축소가 필요할 수 있습니다. FlashPic 은 실용적인 범위에서 최대한 가깝게 맞춥니다."
          },
          {
            question: "이 도구가 이미지 크기도 바꾸나요?",
            answer: "품질 압축만으로 목표 용량에 도달하지 못할 때만 크기를 줄일 수 있습니다."
          }
        ]
      },
      jpgToWebp: {
        title: "JPG 를 WebP 로 변환 - 무료 고속 변환 | FlashPic",
        description: "JPG 를 무료로 온라인에서 WebP 로 변환합니다. 더 최신이고 가벼운 이미지를 브라우저에서 생성하세요.",
        h1: "JPG 를 WebP 로 변환",
        kicker: "무료 이미지 변환",
        primaryAction: "WebP 로 변환",
        intro: "JPEG 사진을 WebP 로 바꿔 더 작은 웹 자산과 더 빠른 페이지 로딩을 얻을 수 있습니다.",
        benefits: ["최신 WebP 출력", "일괄 변환 지원", "계정 없음, 설치 없음, 저장 없음"],
        steps: ["JPG 또는 JPEG 파일을 업로드합니다.", "FlashPic 이 브라우저에서 WebP 로 변환합니다.", "변환된 이미지를 다운로드합니다."],
        faq: [
          {
            question: "왜 JPG 를 WebP 로 바꾸나요?",
            answer: "WebP 는 비슷한 시각 품질에서 JPEG 보다 더 작은 파일이 되는 경우가 많아 웹 속도 개선에 유리합니다."
          },
          {
            question: "WebP 는 어디서나 사용할 수 있나요?",
            answer: "현대 브라우저는 WebP 를 지원합니다. 오래된 환경까지 필요하면 JPG 사본도 함께 유지하세요."
          }
        ]
      },
      pngToJpg: {
        title: "PNG 를 JPG 로 변환 - 무료 이미지 변환 | FlashPic",
        description: "PNG 를 무료로 온라인에서 JPG 로 변환합니다. FlashPic 은 브라우저에서 흰 배경 JPEG 를 생성합니다.",
        h1: "PNG 를 JPG 로 변환",
        kicker: "무료 이미지 변환",
        primaryAction: "JPG 로 변환",
        intro: "PNG 이미지를 이메일 첨부, 웹사이트, 업로드 폼에 적합한 더 가벼운 JPG 로 바꿉니다.",
        benefits: ["투명 영역은 흰 배경으로 출력", "실용적인 파일 크기를 위한 품질 조절", "일괄 변환과 ZIP 다운로드 지원"],
        steps: ["PNG 이미지를 업로드합니다.", "FlashPic 이 브라우저에서 흰 배경 JPG 로 렌더링합니다.", "새 JPEG 파일을 다운로드합니다."],
        faq: [
          {
            question: "PNG 의 투명 영역은 어떻게 되나요?",
            answer: "JPG 는 투명도를 지원하지 않기 때문에 FlashPic 이 해당 영역을 흰색으로 채웁니다."
          },
          {
            question: "PNG 를 WebP 로 바꿀 수도 있나요?",
            answer: "네. 이미지 압축 도구에서 출력 형식을 WebP 로 설정하세요."
          }
        ]
      },
      webpToJpg: {
        title: "WebP 를 JPG 로 변환 - 무료 고속 변환 | FlashPic",
        description: "WebP 를 무료로 온라인에서 JPG 로 변환합니다. 브라우저에서 JPEG 파일을 만들 수 있습니다.",
        h1: "WebP 를 JPG 로 변환",
        kicker: "무료 이미지 변환",
        primaryAction: "JPG 로 변환",
        intro: "구형 앱, 폼, 편집 도구와의 호환성이 필요할 때 WebP 를 JPG 로 변환할 수 있습니다.",
        benefits: ["브라우저 내 빠른 변환", "투명 픽셀은 흰색으로 채움", "단순한 다운로드 조작"],
        steps: ["WebP 파일을 업로드합니다.", "로컬에서 JPG 로 변환합니다.", "JPEG 결과를 다운로드합니다."],
        faq: [
          {
            question: "왜 WebP 를 JPG 로 바꾸나요?",
            answer: "일부 구형 앱, 오래된 업로드 폼, 문서 워크플로에서는 JPG 가 더 다루기 쉽습니다."
          },
          {
            question: "투명 배경이 유지되나요?",
            answer: "아니요. JPG 는 투명도를 지원하지 않아 투명 픽셀이 흰색으로 채워집니다."
          }
        ]
      },
      resize: {
        title: "온라인 이미지 크기 조정 - 무료 | FlashPic",
        description: "이미지 크기를 무료로 온라인 조정합니다. JPG, PNG, WebP 를 지정한 최대 너비와 높이에 맞춥니다.",
        h1: "온라인 이미지 크기 조정",
        kicker: "무료 리사이즈 도구",
        primaryAction: "크기 조정",
        intro: "웹사이트, 썸네일, 폼, 소셜 미디어용으로 이미지를 지정한 너비와 높이에 맞춥니다.",
        benefits: ["기본적으로 비율 유지", "JPG, PNG, WebP 지원", "각 파일의 출력 크기 표시"],
        steps: ["이미지를 업로드합니다.", "최대 너비와 높이를 설정합니다.", "조정된 결과를 다운로드합니다."],
        faq: [
          {
            question: "크기 조정 시 이미지가 잘리나요?",
            answer: "아니요. 기본 설정은 자르지 않고 전체 이미지를 제한 안에 맞춥니다."
          },
          {
            question: "작은 이미지를 확대할 수 있나요?",
            answer: "이 도구는 주로 축소나 제한에 초점을 둡니다. 확대하면 선명도가 떨어질 수 있습니다."
          }
        ]
      },
      exif: {
        title: "온라인 EXIF 데이터 제거 - 무료 개인정보 도구 | FlashPic",
        description: "이미지 EXIF 메타데이터를 온라인에서 제거합니다. JPG, PNG, WebP 의 위치, 카메라, 기타 정보를 정리합니다.",
        h1: "온라인 EXIF 데이터 제거",
        kicker: "이미지 개인정보 도구",
        primaryAction: "EXIF 제거",
        intro: "사진을 공유하기 전에 이미지 메타데이터를 정리하세요. FlashPic 은 다시 내보내기를 통해 일반적인 내장 정보를 제거합니다.",
        benefits: ["카메라 및 위치 정보 제거에 도움", "이미지의 시각적 내용은 유지", "지원 형식은 로컬에서 실행"],
        steps: ["정리할 사진을 업로드합니다.", "FlashPic 이 메타데이터를 복사하지 않고 다시 렌더링합니다.", "정리된 파일을 다운로드합니다."],
        faq: [
          {
            question: "EXIF 데이터란 무엇인가요?",
            answer: "EXIF 데이터에는 카메라 모델, 촬영 설정, 시간 정보, 경우에 따라 위치 정보가 포함될 수 있습니다."
          },
          {
            question: "모든 메타데이터가 반드시 삭제되나요?",
            answer: "Canvas 를 통한 재내보내기는 지원 형식의 일반적인 메타데이터를 제거합니다. 민감한 파일은 별도 검사 도구로 결과를 확인하세요."
          }
        ]
      }
    }
  },
  "ru-ru": {
    siteDescription: "Сжимайте, конвертируйте, изменяйте размер и очищайте изображения в браузере с помощью бесплатных инструментов FlashPic.",
    chrome: {
      start: "Начать",
      language: "Язык",
      themeLight: "Светлая",
      themeDark: "Темная",
      skipLink: "Перейти к содержимому",
      footerDescription: "Бесплатные браузерные инструменты для сжатия, конвертации, изменения размера и очистки метаданных изображений.",
      homeLabel: "Главная",
      faqEyebrow: "FAQ",
      faqTitle: "Частые вопросы",
      benefitsEyebrow: "Преимущества",
      benefitsTitle: "Зачем использовать этот инструмент",
      workflowEyebrow: "Процесс",
      workflowTitle: "Как это работает",
      relatedEyebrow: "Похожие инструменты",
      relatedTitle: "Продолжить оптимизацию",
      featureBody: "Сделано для быстрых браузерных сценариев работы с изображениями, с понятной выдачей и минимальным трением."
    },
    navigation: {
      compress: "Сжать",
      compress100: "100KB",
      compress200: "200KB",
      jpgToWebp: "JPG в WebP",
      pngToJpg: "PNG в JPG",
      webpToJpg: "WebP в JPG",
      resize: "Изменить размер",
      removeExif: "Удалить EXIF"
    },
    home: {
      title: "FlashPic - Быстрые бесплатные онлайн-инструменты для изображений",
      description: "Сжимайте, конвертируйте, меняйте размер и удаляйте метаданные изображений с бесплатными браузерными инструментами FlashPic.",
      eyebrow: "Бесплатные онлайн-инструменты для изображений",
      h1: "Сжимайте, конвертируйте и меняйте размер изображений прямо в браузере.",
      body: "FlashPic помогает уменьшать размер файлов, менять формат, подгонять размеры и очищать метаданные без аккаунта, установки и серверного хранения файлов.",
      points: ["Локальная обработка", "Пакетная загрузка"],
      tryEyebrow: "Попробовать сейчас",
      tryTitle: "Начните со сжатия изображения",
      tryBody: "Загрузите JPG, PNG или WebP и скачайте оптимизированный результат.",
      toolsEyebrow: "Основные инструменты",
      toolsTitle: "Основные инструменты",
      toolsBody: "У каждого инструмента есть отдельный URL для поискового трафика и реальный рабочий сценарий в браузере.",
      whyEyebrow: "Недорогая архитектура",
      whyTitle: "Сделано под статический хостинг и органический трафик",
      whyCards: [
        {
          title: "Без хранения изображений",
          body: "Поддерживаемые файлы остаются в браузере пользователя, что снижает инфраструктурные расходы и риски модерации."
        },
        {
          title: "URL под поисковый спрос",
          body: "Страницы сжатия под размер и конвертации форматов прямо соответствуют запросам с высокой намеренностью."
        },
        {
          title: "Готово к будущей монетизации",
          body: "Структура страницы оставляет место под рекламу или партнерские блоки, не ломая сценарий загрузки."
        }
      ],
      faq: [
        {
          question: "FlashPic бесплатный?",
          answer: "Да. FlashPic бесплатен и помогает сжимать, конвертировать, менять размер и очищать EXIF прямо в браузере."
        },
        {
          question: "FlashPic хранит мои изображения?",
          answer: "Нет. Основные инструменты обрабатывают поддерживаемые изображения в браузере и не загружают и не сохраняют ваши файлы."
        },
        {
          question: "Можно обработать несколько изображений сразу?",
          answer: "Да. Можно поставить в очередь до 20 изображений и скачать их по отдельности или одним ZIP."
        },
        {
          question: "С какого инструмента лучше начать?",
          answer: "Для общей оптимизации используйте сжатие изображения, для ограничений по размеру - страницы на 100KB и 200KB, для ограничений по габаритам - изменение размера."
        }
      ]
    },
    runtime: {
      dropzoneTitle: "Перетащите изображения сюда или выберите файлы",
      dropzoneCopy: "JPG, PNG и WebP. До {count} файлов, по {size} каждый.",
      settings: "Настройки",
      quality: "Качество",
      outputFormat: "Формат вывода",
      maxWidth: "Макс. ширина",
      maxHeight: "Макс. высота",
      keepAspect: "Сохранять пропорции",
      targetSize: "Целевой размер",
      downloadZip: "Скачать ZIP",
      clear: "Очистить",
      localProcessing: "Файлы обрабатываются в вашем браузере. FlashPic не хранит изображения.",
      failedFiles: "Не удалось обработать {count} файлов. Проверьте столбец статуса ниже.",
      selectedImages: "Выбранные изображения появятся здесь вместе с размером, статусом и кнопками загрузки.",
      file: "Файл",
      size: "Размер",
      result: "Результат",
      status: "Статус",
      download: "Скачать",
      pending: "Ожидание",
      queued: "В очереди",
      done: "Готово",
      processing: "Обработка...",
      processingShort: "Обработка",
      error: "Ошибка",
      unsupportedFormat: "{name}: неподдерживаемый формат",
      fileTooLarge: "{name}: больше {size}",
      queueLimit: "Одновременно можно поставить в очередь только {count} файлов.",
      qualitySmall: "Меньший файл",
      qualityBalanced: "Баланс",
      qualityHigh: "Более высокое качество",
      auto: "Авто",
      jpg: "JPG",
      png: "PNG",
      webp: "WebP",
      decodeError: "Браузер не смог декодировать это изображение.",
      canvasUnavailable: "В этом браузере недоступен необходимый рендеринг Canvas.",
      outputCreateError: "Браузер не смог создать выходное изображение.",
      processingFailed: "Не удалось обработать файл."
    },
    sharedFaq: {
      privacy: {
        question: "Изображения загружаются на сервер?",
        answer: "Базовые инструменты FlashPic по возможности работают прямо в браузере. Ваши файлы обрабатываются локально и не сохраняются."
      },
      formats: {
        question: "Какие форматы изображений поддерживаются?",
        answer: "FlashPic поддерживает распространенные браузерные форматы, включая JPG, PNG и WebP. Поддержка HEIC запланирована позже."
      }
    },
    tools: {
      compressGeneral: {
        title: "Сжать изображение онлайн - Быстрый бесплатный компрессор | FlashPic",
        description: "Сжимайте JPG, PNG и WebP бесплатно онлайн. FlashPic уменьшает размер изображения прямо в браузере.",
        h1: "Сжать изображение онлайн",
        kicker: "Бесплатный компрессор изображений",
        primaryAction: "Сжать изображения",
        intro: "Уменьшайте размер изображений для сайтов, форм, вложений и соцсетей без установки настольных программ.",
        benefits: ["До 20 изображений за раз", "Выбор между меньшим файлом, балансом и более высоким качеством", "Скачивание по одному или одним ZIP"],
        steps: ["Загрузите или перетащите JPG, PNG или WebP.", "Выберите уровень сжатия и формат вывода.", "Скачайте оптимизированные изображения после завершения."],
        faq: [
          {
            question: "Сжатие ухудшает качество?",
            answer: "Может ухудшать, особенно при очень маленькой целевой массе. Режим баланса рассчитан на практичное соотношение размера и качества."
          },
          {
            question: "Можно сжимать несколько изображений сразу?",
            answer: "Да. FlashPic поддерживает пакетную обработку и скачивание ZIP."
          }
        ]
      },
      compressTarget: {
        title: "Сжать изображение до {size} онлайн - Бесплатно | FlashPic",
        description: "Сжимайте изображения до {size} бесплатно онлайн. Оптимизируйте JPG, PNG и WebP прямо в браузере.",
        h1: "Сжать изображение до {size}",
        kicker: "Сжатие под целевой размер",
        primaryAction: "Сжать до {size}",
        intro: "Подходит для форм, аватаров, заявок и документов со строгим лимитом {size}.",
        benefits: ["Автоматический подбор качества для целевого размера", "При необходимости уменьшает слишком большие изображения", "Показывает размер до и после для каждого файла"],
        steps: ["Загрузите изображения.", "FlashPic постарается приблизиться к {size}, сохранив приемлемое качество.", "Скачайте результат или попробуйте еще раз с меньшими размерами."],
        faq: [
          {
            question: "Почему некоторые изображения не удается сжать ровно до {size}?",
            answer: "Очень детализированные изображения или слишком маленькие цели могут потребовать более сильного уменьшения. FlashPic старается подойти максимально близко без потери практической пригодности."
          },
          {
            question: "Этот инструмент меняет размеры изображения?",
            answer: "Да, но только если одной настройки качества недостаточно для достижения целевого размера."
          }
        ]
      },
      jpgToWebp: {
        title: "Конвертер JPG в WebP онлайн - Бесплатно и быстро | FlashPic",
        description: "Конвертируйте JPG в WebP бесплатно онлайн. Создавайте более современные и легкие файлы прямо в браузере.",
        h1: "Конвертер JPG в WebP",
        kicker: "Бесплатный конвертер изображений",
        primaryAction: "Конвертировать в WebP",
        intro: "Преобразуйте JPEG-фотографии в WebP, чтобы получить более легкие веб-ресурсы и ускорить загрузку страниц.",
        benefits: ["Современный вывод в WebP", "Поддержка пакетной конвертации", "Без аккаунта, без установки, без хранения файлов"],
        steps: ["Загрузите JPG или JPEG.", "FlashPic конвертирует их в WebP в браузере.", "Скачайте конвертированные изображения."],
        faq: [
          {
            question: "Зачем переводить JPG в WebP?",
            answer: "WebP часто дает меньшие файлы при похожем визуальном качестве, что полезно для скорости сайта."
          },
          {
            question: "WebP работает везде?",
            answer: "Современные браузеры поддерживают WebP. Для старых систем лучше сохранить и JPG-версию."
          }
        ]
      },
      pngToJpg: {
        title: "Конвертер PNG в JPG онлайн - Бесплатно | FlashPic",
        description: "Конвертируйте PNG в JPG онлайн. FlashPic создает JPEG с белым фоном прямо в браузере.",
        h1: "Конвертер PNG в JPG",
        kicker: "Бесплатный конвертер изображений",
        primaryAction: "Конвертировать в JPG",
        intro: "Преобразуйте PNG в более легкие JPG для почты, сайтов и форм загрузки.",
        benefits: ["Белый фон для прозрачных областей", "Регулируемое качество для разумного размера файла", "Пакетная конвертация и ZIP-скачивание"],
        steps: ["Загрузите PNG-файлы.", "FlashPic отрисует их в JPG с белым фоном.", "Скачайте новые JPEG-файлы."],
        faq: [
          {
            question: "Что будет с прозрачными областями PNG?",
            answer: "JPG не поддерживает прозрачность, поэтому FlashPic заполняет такие области белым цветом."
          },
          {
            question: "Можно вместо этого конвертировать PNG в WebP?",
            answer: "Да. Используйте инструмент сжатия и выберите WebP в качестве формата вывода."
          }
        ]
      },
      webpToJpg: {
        title: "Конвертер WebP в JPG онлайн - Бесплатно и быстро | FlashPic",
        description: "Конвертируйте WebP в JPG бесплатно онлайн. Создавайте JPEG из WebP прямо в браузере.",
        h1: "Конвертер WebP в JPG",
        kicker: "Бесплатный конвертер изображений",
        primaryAction: "Конвертировать в JPG",
        intro: "Создавайте JPG из изображений WebP, когда нужна более широкая совместимость со старыми приложениями и формами.",
        benefits: ["Быстрая конвертация в браузере", "Прозрачные пиксели заполняются белым", "Простое управление загрузкой"],
        steps: ["Загрузите WebP-файлы.", "Конвертируйте их локально в JPG.", "Скачайте JPEG-результат."],
        faq: [
          {
            question: "Зачем переводить WebP в JPG?",
            answer: "JPG удобнее для некоторых старых приложений, устаревших форм загрузки и документных процессов."
          },
          {
            question: "Прозрачность сохранится?",
            answer: "Нет. JPG не поддерживает прозрачность, поэтому прозрачные области будут залиты белым."
          }
        ]
      },
      resize: {
        title: "Изменить размер изображения онлайн - Бесплатно | FlashPic",
        description: "Меняйте размер изображений онлайн бесплатно. Подгоняйте JPG, PNG и WebP под нужную ширину и высоту.",
        h1: "Изменить размер изображения онлайн",
        kicker: "Бесплатный ресайзер",
        primaryAction: "Изменить размер",
        intro: "Подгоняйте изображения под заданную ширину и высоту для сайтов, миниатюр, форм и соцсетей.",
        benefits: ["По умолчанию сохраняет пропорции", "Работает с JPG, PNG и WebP", "Показывает размеры результата для каждого файла"],
        steps: ["Загрузите изображения.", "Укажите максимальную ширину и высоту.", "Скачайте изображения после изменения размера."],
        faq: [
          {
            question: "Изменение размера обрезает изображение?",
            answer: "Нет. Настройка по умолчанию помещает все изображение в заданные пределы без обрезки."
          },
          {
            question: "Можно увеличить маленькое изображение?",
            answer: "Этот инструмент в первую очередь рассчитан на уменьшение или ограничение размеров. Увеличение может снизить резкость."
          }
        ]
      },
      exif: {
        title: "Удалить EXIF онлайн - Бесплатный инструмент приватности | FlashPic",
        description: "Удаляйте EXIF-метаданные онлайн. Очищайте данные о местоположении, камере и другое в JPG, PNG и WebP.",
        h1: "Удалить EXIF онлайн",
        kicker: "Инструмент приватности",
        primaryAction: "Удалить EXIF",
        intro: "Очищайте метаданные перед публикацией фото. FlashPic повторно экспортирует изображение и убирает наиболее типичные встроенные данные.",
        benefits: ["Помогает удалить данные камеры и местоположения", "Сохраняет визуальное содержимое изображения", "Работает локально для поддерживаемых форматов"],
        steps: ["Загрузите фотографии, которые хотите очистить.", "FlashPic заново отрисует их без копирования метаданных.", "Скачайте очищенные файлы."],
        faq: [
          {
            question: "Что такое EXIF-данные?",
            answer: "EXIF может содержать модель камеры, параметры съемки, время снимка и иногда данные о местоположении."
          },
          {
            question: "Это точно удалит все метаданные?",
            answer: "Переэкспорт через canvas удаляет типичные метаданные в поддерживаемых форматах. Для чувствительных файлов дополнительно проверьте результат специализированным инструментом."
          }
        ]
      }
    }
  },
  "ar-sa": {
    siteDescription: "اضغط الصور وحولها وغير ابعادها ونظف بياناتها الوصفية داخل المتصفح باستخدام ادوات FlashPic المجانية.",
    chrome: {
      start: "ابدأ",
      language: "اللغة",
      themeLight: "نهاري",
      themeDark: "ليلي",
      skipLink: "انتقل الى المحتوى",
      footerDescription: "ادوات صور مجانية داخل المتصفح للضغط والتحويل وتغيير المقاس وتنظيف بيانات الخصوصية.",
      homeLabel: "الرئيسية",
      faqEyebrow: "الاسئلة الشائعة",
      faqTitle: "الاسئلة الشائعة",
      benefitsEyebrow: "المزايا",
      benefitsTitle: "لماذا تستخدم هذه الاداة",
      workflowEyebrow: "طريقة العمل",
      workflowTitle: "كيف تعمل",
      relatedEyebrow: "ادوات مرتبطة",
      relatedTitle: "واصل التحسين",
      featureBody: "مصممة لسير عمل سريع للصور داخل المتصفح مع مخرجات واضحة واحتكاك قليل."
    },
    navigation: {
      compress: "ضغط",
      compress100: "100KB",
      compress200: "200KB",
      jpgToWebp: "JPG الى WebP",
      pngToJpg: "PNG الى JPG",
      webpToJpg: "WebP الى JPG",
      resize: "تغيير المقاس",
      removeExif: "حذف EXIF"
    },
    home: {
      title: "FlashPic - ادوات صور مجانية وسريعة عبر الويب",
      description: "اضغط الصور وحولها وغير ابعادها واحذف بياناتها الوصفية باستخدام ادوات FlashPic المجانية داخل المتصفح.",
      eyebrow: "ادوات صور مجانية عبر الويب",
      h1: "اضغط الصور وحولها وغير حجمها داخل المتصفح.",
      body: "يساعدك FlashPic على تقليل حجم الملفات وتغيير الصيغة وضبط الابعاد وتنظيف البيانات الوصفية بدون حساب او تثبيت وبدون تخزين ملفاتك على الخادم.",
      points: ["معالجة محلية", "تنزيل دفعي"],
      tryEyebrow: "جرب الان",
      tryTitle: "ابدأ بضغط الصور",
      tryBody: "ارفع صورة بصيغة JPG او PNG او WebP ثم نزّل النتيجة المحسنة.",
      toolsEyebrow: "مجموعة الأدوات الأساسية",
      toolsTitle: "ادوات الصور الاساسية",
      toolsBody: "لكل اداة رابط مستقل مناسب للزيارات العضوية ويقدم استخداما فعليا داخل المتصفح.",
      whyEyebrow: "بنية منخفضة التكلفة",
      whyTitle: "مصمم للاستضافة الثابتة والزيارات العضوية",
      whyCards: [
        {
          title: "بدون تخزين للصور",
          body: "الملفات المدعومة تبقى داخل متصفح المستخدم، مما يقلل تكلفة البنية التحتية ومخاطر المراجعة."
        },
        {
          title: "روابط موجهة للبحث",
          body: "صفحات الضغط حسب الحجم وتحويل الصيغ تتوافق مباشرة مع كلمات بحث عالية النية."
        },
        {
          title: "جاهز لتحقيق الدخل لاحقا",
          body: "هيكل الصفحة يترك مساحة للاعلانات او التوصيات لاحقا بدون تعطيل تجربة الرفع."
        }
      ],
      faq: [
        {
          question: "هل FlashPic مجاني؟",
          answer: "نعم. النسخة الحالية مجانية وتركز على ضغط الصور وتحويلها وتغيير مقاسها وتنظيف EXIF داخل المتصفح."
        },
        {
          question: "هل يحفظ FlashPic صوري؟",
          answer: "لا. الادوات الاساسية تعالج الصور المدعومة داخل المتصفح ولا ترفع ملفاتك او تخزنها."
        },
        {
          question: "هل يمكن معالجة عدة صور دفعة واحدة؟",
          answer: "نعم. يمكنك اضافة حتى 20 صورة الى قائمة الانتظار وتنزيل كل ملف منفردا او كملف ZIP."
        },
        {
          question: "بأي اداة ابدأ؟",
          answer: "استخدم ضغط الصور للتحسين العام، وصفحات 100KB و200KB لقيود الرفع، واداة تغيير المقاس عندما تكون الابعاد مهمة."
        }
      ]
    },
    runtime: {
      dropzoneTitle: "اسحب الصور هنا او اختر الملفات",
      dropzoneCopy: "يدعم JPG وPNG وWebP. حتى {count} ملفات، بحجم {size} لكل ملف.",
      settings: "الاعدادات",
      quality: "الجودة",
      outputFormat: "صيغة الخرج",
      maxWidth: "العرض الاقصى",
      maxHeight: "الارتفاع الاقصى",
      keepAspect: "الحفاظ على التناسب",
      targetSize: "الحجم المستهدف",
      downloadZip: "تنزيل ZIP",
      clear: "مسح",
      localProcessing: "تتم معالجة الملفات داخل متصفحك في هذه النسخة. لا يقوم FlashPic بتخزين صورك.",
      failedFiles: "تعذر معالجة {count} ملفات. راجع عمود الحالة بالاسفل.",
      selectedImages: "ستظهر الصور المحددة هنا مع الحجم والحالة وخيارات التنزيل.",
      file: "الملف",
      size: "الحجم",
      result: "النتيجة",
      status: "الحالة",
      download: "تنزيل",
      pending: "قيد الانتظار",
      queued: "في القائمة",
      done: "تم",
      processing: "جار المعالجة...",
      processingShort: "جار المعالجة",
      error: "خطا",
      unsupportedFormat: "{name}: صيغة غير مدعومة",
      fileTooLarge: "{name}: اكبر من {size}",
      queueLimit: "يمكن اضافة {count} ملفات فقط في المرة الواحدة.",
      qualitySmall: "ملف اصغر",
      qualityBalanced: "متوازن",
      qualityHigh: "جودة اعلى",
      auto: "تلقائي",
      jpg: "JPG",
      png: "PNG",
      webp: "WebP",
      decodeError: "تعذر على المتصفح قراءة هذه الصورة.",
      canvasUnavailable: "ميزة Canvas المطلوبة غير متاحة في هذا المتصفح.",
      outputCreateError: "تعذر على المتصفح انشاء صورة الخرج.",
      processingFailed: "فشلت المعالجة."
    },
    sharedFaq: {
      privacy: {
        question: "هل يتم رفع الصور الى خادم؟",
        answer: "تعمل ادوات FlashPic الاساسية داخل المتصفح متى كان ذلك ممكنا. تتم معالجة ملفاتك محليا ولا يتم تخزينها."
      },
      formats: {
        question: "ما هي صيغ الصور المدعومة؟",
        answer: "تدعم النسخة الحالية الصيغ الشائعة في المتصفح مثل JPG وPNG وWebP. دعم HEIC مخطط له لاحقا."
      }
    },
    tools: {
      compressGeneral: {
        title: "ضغط الصور عبر الويب - اداة مجانية وسريعة | FlashPic",
        description: "اضغط صور JPG وPNG وWebP مجانا عبر الويب. يقوم FlashPic بتقليل حجم الملف مباشرة داخل المتصفح.",
        h1: "ضغط الصور عبر الويب",
        kicker: "اداة ضغط صور مجانية",
        primaryAction: "ضغط الصور",
        intro: "قلل حجم الصور للمواقع والنماذج والمرفقات والبريد والمنشورات الاجتماعية بدون تثبيت برامج سطح مكتب.",
        benefits: ["معالجة حتى 20 صورة دفعة واحدة", "اختر بين ملف اصغر او توازن او جودة اعلى", "تنزيل كل ملف او تنزيل ZIP واحد"],
        steps: ["ارفع صور JPG او PNG او WebP او اسحبها.", "اختر مستوى الضغط وصيغة الخرج.", "نزّل الصور المحسنة بعد انتهاء المعالجة."],
        faq: [
          {
            question: "هل يؤدي الضغط الى تقليل الجودة؟",
            answer: "قد يحدث ذلك خصوصا عند الاحجام الصغيرة جدا. الوضع المتوازن يحاول تقديم توازن عملي بين الحجم والجودة."
          },
          {
            question: "هل يمكن ضغط عدة صور دفعة واحدة؟",
            answer: "نعم. تدعم النسخة الحالية المعالجة الدفعية وتنزيل ZIP."
          }
        ]
      },
      compressTarget: {
        title: "ضغط الصورة الى {size} عبر الويب - مجاني | FlashPic",
        description: "اضغط الصور الى {size} مجانا عبر الويب. حسّن ملفات JPG وPNG وWebP داخل المتصفح.",
        h1: "ضغط الصورة الى {size}",
        kicker: "ضغط حسب الحجم المستهدف",
        primaryAction: "ضغط الى {size}",
        intro: "مناسب للنماذج والصور الشخصية والطلبات والمستندات التي تفرض حدا صارما عند {size}.",
        benefits: ["بحث تلقائي عن الجودة المناسبة للحجم المطلوب", "تقليل ابعاد الصور الكبيرة عند الحاجة", "عرض الحجم قبل وبعد لكل ملف"],
        steps: ["ارفع ملفات الصور.", "يحاول FlashPic الوصول الى {size} مع الحفاظ على جودة مرئية عملية.", "نزّل النتيجة او اعد المحاولة بمقاس اصغر عند الحاجة."],
        faq: [
          {
            question: "لماذا لا تصل بعض الصور الى {size} بالضبط؟",
            answer: "الصور شديدة التفاصيل او الاهداف الصغيرة جدا قد تحتاج الى تصغير اقوى. يحاول FlashPic الاقتراب قدر الامكان مع الحفاظ على نتيجة قابلة للاستخدام."
          },
          {
            question: "هل تغير هذه الاداة ابعاد الصورة؟",
            answer: "قد تقلل الابعاد فقط اذا لم يكن ضغط الجودة وحده كافيا للوصول الى الحجم المستهدف."
          }
        ]
      },
      jpgToWebp: {
        title: "تحويل JPG الى WebP عبر الويب - مجاني وسريع | FlashPic",
        description: "حوّل JPG الى WebP مجانا عبر الويب. انشئ ملفات صور احدث واصغر مباشرة داخل المتصفح.",
        h1: "تحويل JPG الى WebP",
        kicker: "اداة تحويل صور مجانية",
        primaryAction: "تحويل الى WebP",
        intro: "حوّل صور JPEG الى WebP للحصول على ملفات ويب اخف وصفحات اسرع.",
        benefits: ["خرج WebP حديث", "دعم التحويل الدفعي", "بدون حساب او تثبيت او تخزين"],
        steps: ["ارفع ملفات JPG او JPEG.", "يقوم FlashPic بتحويلها الى WebP داخل المتصفح.", "نزّل الصور المحولة."],
        faq: [
          {
            question: "لماذا احول JPG الى WebP؟",
            answer: "غالبا ما ينتج WebP ملفات اصغر من JPEG مع جودة بصرية قريبة، وهذا يساعد في سرعة الموقع."
          },
          {
            question: "هل يعمل WebP في كل مكان؟",
            answer: "المتصفحات الحديثة تدعمه. اذا كنت تحتاج توافقا اقدم فاحتفظ ايضا بنسخة JPG."
          }
        ]
      },
      pngToJpg: {
        title: "تحويل PNG الى JPG عبر الويب - مجاني | FlashPic",
        description: "حوّل PNG الى JPG عبر الويب. ينشئ FlashPic ملفات JPEG بخلفية بيضاء داخل المتصفح.",
        h1: "تحويل PNG الى JPG",
        kicker: "اداة تحويل صور مجانية",
        primaryAction: "تحويل الى JPG",
        intro: "حوّل صور PNG الى JPG اخف للبريد والمواقع ونماذج الرفع.",
        benefits: ["خلفية بيضاء للمناطق الشفافة", "امكانية ضبط الجودة لموازنة الحجم", "تحويل دفعي وتنزيل ZIP"],
        steps: ["ارفع صور PNG.", "يقوم FlashPic بتحويلها الى JPG بخلفية بيضاء.", "نزّل ملفات JPEG الجديدة."],
        faq: [
          {
            question: "ماذا يحدث للمناطق الشفافة في PNG؟",
            answer: "صيغة JPG لا تدعم الشفافية، لذلك يملؤها FlashPic باللون الابيض."
          },
          {
            question: "هل يمكن تحويل PNG الى WebP بدلا من ذلك؟",
            answer: "نعم. استخدم اداة ضغط الصور واختر WebP كصيغة خرج."
          }
        ]
      },
      webpToJpg: {
        title: "تحويل WebP الى JPG عبر الويب - مجاني وسريع | FlashPic",
        description: "حوّل WebP الى JPG مجانا عبر الويب. انشئ ملفات JPEG من WebP داخل المتصفح.",
        h1: "تحويل WebP الى JPG",
        kicker: "اداة تحويل صور مجانية",
        primaryAction: "تحويل الى JPG",
        intro: "انشئ ملفات JPG من صور WebP عندما تحتاج الى توافق اوسع مع التطبيقات او النماذج القديمة.",
        benefits: ["تحويل سريع داخل المتصفح", "ملء البكسلات الشفافة بخلفية بيضاء", "عناصر تنزيل بسيطة"],
        steps: ["ارفع ملفات WebP.", "حوّلها محليا الى JPG.", "نزّل نتائج JPEG."],
        faq: [
          {
            question: "لماذا احول WebP الى JPG؟",
            answer: "يبقى JPG اسهل للاستخدام في بعض التطبيقات القديمة ونماذج الرفع وسير العمل المستندي."
          },
          {
            question: "هل سيتم الحفاظ على الشفافية؟",
            answer: "لا. صيغة JPG لا تدعم الشفافية، لذلك يتم ملء المناطق الشفافة باللون الابيض."
          }
        ]
      },
      resize: {
        title: "تغيير مقاس الصورة عبر الويب - مجاني | FlashPic",
        description: "غيّر مقاس الصور مجانا عبر الويب. اضبط JPG وPNG وWebP ضمن حد اقصى للعرض والارتفاع.",
        h1: "تغيير مقاس الصورة عبر الويب",
        kicker: "اداة مجانية لتغيير المقاس",
        primaryAction: "تغيير المقاس",
        intro: "اضبط الصور على عرض وارتفاع محددين للمواقع والصور المصغرة والنماذج ووسائل التواصل.",
        benefits: ["يحافظ على التناسب افتراضيا", "يدعم JPG وPNG وWebP", "يعرض ابعاد الخرج لكل ملف"],
        steps: ["ارفع الصور.", "حدد الحد الاقصى للعرض والارتفاع.", "نزّل النتيجة بعد تغيير المقاس."],
        faq: [
          {
            question: "هل يؤدي تغيير المقاس الى قص الصورة؟",
            answer: "لا. الاعداد الافتراضي يضع الصورة كاملة داخل الحدود بدون قص."
          },
          {
            question: "هل يمكن تكبير صورة صغيرة؟",
            answer: "تركز النسخة الحالية على التصغير او التقييد. تكبير الصور قد يقلل من الحدة."
          }
        ]
      },
      exif: {
        title: "حذف بيانات EXIF عبر الويب - اداة خصوصية مجانية | FlashPic",
        description: "احذف بيانات EXIF الوصفية عبر الويب. نظف بيانات الموقع والكاميرا وغيرها من ملفات JPG وPNG وWebP.",
        h1: "حذف بيانات EXIF عبر الويب",
        kicker: "اداة خصوصية للصور",
        primaryAction: "حذف EXIF",
        intro: "نظف البيانات الوصفية قبل مشاركة الصور. يعيد FlashPic تصدير الصورة لازالة اكثر البيانات المضمنة شيوعا.",
        benefits: ["يساعد على حذف بيانات الكاميرا والموقع", "يحافظ على المحتوى البصري للصورة", "يعمل محليا للامتدادات المدعومة"],
        steps: ["ارفع الصور التي تريد تنظيفها.", "يعيد FlashPic رسمها بدون نسخ البيانات الوصفية.", "نزّل الملفات النظيفة."],
        faq: [
          {
            question: "ما هي بيانات EXIF؟",
            answer: "قد تتضمن بيانات EXIF نوع الكاميرا واعدادات الالتقاط والوقت واحيانا بيانات الموقع."
          },
          {
            question: "هل يضمن هذا حذف كل البيانات الوصفية؟",
            answer: "تؤدي اعادة التصدير عبر Canvas الى حذف البيانات الشائعة في الصيغ المدعومة. للملفات الحساسة تحقق من النتيجة باداة فحص مخصصة."
          }
        ]
      }
    }
  },
  "hi-in": {
    siteDescription: "FlashPic के मुफ्त टूल्स के साथ ब्राउज़र में ही इमेज compress करें, format बदलें, size adjust करें और metadata साफ़ करें।",
    chrome: {
      start: "शुरू करें",
      language: "भाषा",
      themeLight: "हल्का",
      themeDark: "गहरा",
      skipLink: "मुख्य सामग्री पर जाएं",
      footerDescription: "compression, conversion, size change और privacy cleanup के लिए मुफ्त browser-based image tools.",
      homeLabel: "होम",
      faqEyebrow: "सवाल",
      faqTitle: "अक्सर पूछे जाने वाले सवाल",
      benefitsEyebrow: "फायदे",
      benefitsTitle: "यह टूल क्यों उपयोग करें",
      workflowEyebrow: "प्रक्रिया",
      workflowTitle: "कैसे काम करता है",
      relatedEyebrow: "संबंधित टूल",
      relatedTitle: "आगे भी optimize करें",
      featureBody: "तेज़ browser image workflow के लिए बनाया गया है, ताकि output साफ़ दिखे और काम बिना रुकावट पूरा हो।"
    },
    navigation: {
      compress: "कंप्रेस",
      compress100: "100KB",
      compress200: "200KB",
      jpgToWebp: "JPG से WebP",
      pngToJpg: "PNG से JPG",
      webpToJpg: "WebP से JPG",
      resize: "आकार बदलें",
      removeExif: "EXIF हटाएं"
    },
    home: {
      title: "FlashPic - तेज़ और मुफ्त ऑनलाइन इमेज टूल्स",
      description: "FlashPic के browser-based tools से इमेज compress करें, convert करें, resize करें और metadata हटाएं।",
      eyebrow: "मुफ्त ऑनलाइन इमेज टूल्स",
      h1: "ब्राउज़र में ही इमेज compress, convert और resize करें।",
      body: "FlashPic आपको file size कम करने, format बदलने, dimensions adjust करने और metadata साफ़ करने में मदद करता है। इसमें account, install या server storage की जरूरत नहीं है।",
      points: ["लोकल प्रोसेसिंग", "बैच डाउनलोड"],
      tryEyebrow: "अभी आज़माएं",
      tryTitle: "इमेज compression से शुरू करें",
      tryBody: "JPG, PNG या WebP इमेज upload करें और optimized result डाउनलोड करें।",
      toolsEyebrow: "मुख्य टूल सेट",
      toolsTitle: "मुख्य इमेज टूल्स",
      toolsBody: "हर tool का अपना URL है, जिससे organic traffic और real usage दोनों मिलते हैं।",
      whyEyebrow: "कम लागत वाला architecture",
      whyTitle: "static hosting और organic traffic के लिए बनाया गया",
      whyCards: [
        {
          title: "इमेज store नहीं होतीं",
          body: "समर्थित files user के browser में ही रहती हैं, जिससे infrastructure cost और moderation risk कम होता है।"
        },
        {
          title: "search-focused URLs",
          body: "target-size compression और format conversion pages high-intent search queries को सीधे cover करती हैं।"
        },
        {
          title: "future monetization ready",
          body: "layout में आगे ads या affiliate blocks जोड़ने की जगह है, बिना upload workflow बिगाड़े।"
        }
      ],
      faq: [
        {
          question: "क्या FlashPic मुफ्त है?",
          answer: "हाँ। FlashPic मुफ्त है और browser-based compression, conversion, resize और EXIF cleanup के लिए उपलब्ध है।"
        },
        {
          question: "क्या FlashPic मेरी इमेज store करता है?",
          answer: "नहीं। मुख्य tools supported images को browser में process करते हैं और आपकी files upload या store नहीं करते।"
        },
        {
          question: "क्या मैं कई इमेज एक साथ process कर सकता हूं?",
          answer: "हाँ। आप एक बार में 20 images तक queue में डाल सकते हैं और individual files या ZIP डाउनलोड कर सकते हैं।"
        },
        {
          question: "मुझे किस tool से शुरू करना चाहिए?",
          answer: "सामान्य optimization के लिए Compress Image, upload limits के लिए 100KB या 200KB pages, और dimensions के लिए आकार बदलें tool उपयोग करें।"
        }
      ]
    },
    runtime: {
      dropzoneTitle: "इमेज यहां छोड़ें या files चुनें",
      dropzoneCopy: "JPG, PNG और WebP. अधिकतम {count} files, हर एक {size} तक.",
      settings: "सेटिंग्स",
      quality: "गुणवत्ता",
      outputFormat: "output format",
      maxWidth: "अधिकतम चौड़ाई",
      maxHeight: "अधिकतम ऊंचाई",
      keepAspect: "aspect ratio बनाए रखें",
      targetSize: "target size",
      downloadZip: "ZIP डाउनलोड करें",
      clear: "साफ़ करें",
      localProcessing: "Files आपके browser में process होती हैं। FlashPic आपकी इमेज store नहीं करता।",
      failedFiles: "{count} files process नहीं हो सकीं। नीचे status column देखें।",
      selectedImages: "चुनी गई इमेज यहां size, status और download controls के साथ दिखाई देंगी।",
      file: "फाइल",
      size: "आकार",
      result: "परिणाम",
      status: "स्थिति",
      download: "डाउनलोड",
      pending: "लंबित",
      queued: "queue में",
      done: "पूर्ण",
      processing: "प्रोसेस हो रहा है...",
      processingShort: "प्रोसेस हो रहा है",
      error: "त्रुटि",
      unsupportedFormat: "{name}: यह format supported नहीं है",
      fileTooLarge: "{name}: {size} से बड़ा है",
      queueLimit: "एक बार में केवल {count} files queue में डाली जा सकती हैं।",
      qualitySmall: "छोटी file",
      qualityBalanced: "संतुलित",
      qualityHigh: "उच्च गुणवत्ता",
      auto: "Auto",
      jpg: "JPG",
      png: "PNG",
      webp: "WebP",
      decodeError: "यह इमेज इस browser में decode नहीं हो सकी।",
      canvasUnavailable: "इस browser में जरूरी Canvas rendering उपलब्ध नहीं है।",
      outputCreateError: "browser output image नहीं बना सका।",
      processingFailed: "processing failed."
    },
    sharedFaq: {
      privacy: {
        question: "क्या इमेज server पर upload होती हैं?",
        answer: "FlashPic के basic tools जहां संभव हो browser में ही चलते हैं। आपकी files local processing से गुजरती हैं और store नहीं होतीं।"
      },
      formats: {
        question: "कौन-कौन से image formats supported हैं?",
        answer: "FlashPic JPG, PNG और WebP जैसे आम browser-readable formats को support करता है। HEIC support बाद में जोड़ा जाएगा।"
      }
    },
    tools: {
      compressGeneral: {
        title: "इमेज को ऑनलाइन compress करें - मुफ्त और तेज़ image compressor | FlashPic",
        description: "JPG, PNG और WebP images को मुफ्त में ऑनलाइन compress करें। FlashPic browser में ही file size कम करता है।",
        h1: "इमेज को ऑनलाइन compress करें",
        kicker: "मुफ्त image compressor",
        primaryAction: "इमेज compress करें",
        intro: "Websites, forms, email attachments और social posts के लिए image size कम करें, बिना desktop software के.",
        benefits: ["एक बार में 20 images तक process करें", "छोटी file, balanced output या higher quality चुनें", "single files या एक ZIP डाउनलोड करें"],
        steps: ["JPG, PNG या WebP images upload या drop करें।", "compression level और output format चुनें।", "processing खत्म होने पर optimized images डाउनलोड करें।"],
        faq: [
          {
            question: "क्या compression से quality कम होगी?",
            answer: "हो सकती है, खासकर बहुत छोटे target size पर। balanced mode size और visual quality के बीच व्यावहारिक संतुलन देता है।"
          },
          {
            question: "क्या मैं कई images एक साथ compress कर सकता हूं?",
            answer: "हाँ। FlashPic batch processing और ZIP download दोनों support करता है।"
          }
        ]
      },
      compressTarget: {
        title: "इमेज को {size} तक compress करें - मुफ्त ऑनलाइन tool | FlashPic",
        description: "Images को {size} तक मुफ्त ऑनलाइन compress करें। JPG, PNG और WebP files को browser में optimize करें।",
        h1: "इमेज को {size} तक compress करें",
        kicker: "target size compressor",
        primaryAction: "{size} तक compress करें",
        intro: "Forms, profile photos, applications या documents के लिए उपयोगी, जहां {size} जैसी सख्त सीमा होती है।",
        benefits: ["target size के लिए automatic quality search", "जरूरत पड़ने पर बहुत बड़ी images को downscale करता है", "हर file का before/after size दिखाता है"],
        steps: ["अपनी image files upload करें।", "FlashPic visible quality बचाते हुए {size} के करीब पहुंचने की कोशिश करेगा।", "compressed files डाउनलोड करें या जरूरत हो तो छोटे dimensions के साथ फिर कोशिश करें।"],
        faq: [
          {
            question: "कुछ images ठीक {size} तक क्यों नहीं पहुंचतीं?",
            answer: "बहुत detailed images या बहुत छोटे target के लिए अधिक reduction चाहिए होती है। FlashPic उपयोगी result बनाए रखते हुए जितना संभव हो उतना करीब लाता है।"
          },
          {
            question: "क्या यह tool image dimensions भी बदलता है?",
            answer: "हाँ, लेकिन तभी जब सिर्फ quality compression से target size हासिल नहीं हो पाता।"
          }
        ]
      },
      jpgToWebp: {
        title: "JPG to WebP converter online - मुफ्त और तेज़ | FlashPic",
        description: "JPG images को मुफ्त में WebP में बदलें। browser में ही छोटे और आधुनिक image files बनाएं।",
        h1: "JPG to WebP converter",
        kicker: "मुफ्त image converter",
        primaryAction: "WebP में बदलें",
        intro: "JPEG photos को WebP में बदलें ताकि web assets हल्के हों और pages तेज़ load हों।",
        benefits: ["Modern WebP output", "Batch conversion support", "कोई account नहीं, कोई install नहीं, कोई storage नहीं"],
        steps: ["JPG या JPEG files upload करें।", "FlashPic उन्हें browser में WebP में बदलेगा।", "converted images डाउनलोड करें।"],
        faq: [
          {
            question: "JPG को WebP में क्यों बदलें?",
            answer: "WebP अक्सर JPEG जैसी visual quality पर छोटी files देता है, जो website speed के लिए बेहतर है।"
          },
          {
            question: "क्या WebP हर जगह काम करता है?",
            answer: "Modern browsers WebP support करते हैं। पुराने systems के लिए JPG copy भी रखें।"
          }
        ]
      },
      pngToJpg: {
        title: "PNG to JPG converter online - मुफ्त | FlashPic",
        description: "PNG images को JPG में बदलें। FlashPic browser में white background के साथ JPEG file बनाता है।",
        h1: "PNG to JPG converter",
        kicker: "मुफ्त image converter",
        primaryAction: "JPG में बदलें",
        intro: "PNG images को हल्के JPG में बदलें ताकि email, websites और upload forms में आसानी हो।",
        benefits: ["transparent areas के लिए white background", "practical file size के लिए adjustable quality", "Batch conversion और ZIP download"],
        steps: ["PNG images upload करें।", "FlashPic उन्हें white background के साथ JPG में render करेगा।", "नई JPEG files डाउनलोड करें।"],
        faq: [
          {
            question: "PNG की transparency का क्या होगा?",
            answer: "JPG transparency support नहीं करता, इसलिए FlashPic transparent areas को सफेद रंग से भर देता है।"
          },
          {
            question: "क्या PNG को WebP में बदल सकते हैं?",
            answer: "हाँ। Image compression tool में output format को WebP चुनें।"
          }
        ]
      },
      webpToJpg: {
        title: "WebP to JPG converter online - मुफ्त और तेज़ | FlashPic",
        description: "WebP images को मुफ्त में JPG में बदलें। browser में ही JPEG files बनाएं।",
        h1: "WebP to JPG converter",
        kicker: "मुफ्त image converter",
        primaryAction: "JPG में बदलें",
        intro: "जब पुराने apps, forms या editors के साथ बेहतर compatibility चाहिए हो, तब WebP को JPG में बदलें।",
        benefits: ["तेज़ browser conversion", "transparent pixels के लिए white background", "Simple download controls"],
        steps: ["WebP files upload करें।", "उन्हें local रूप से JPG में convert करें।", "JPEG results डाउनलोड करें।"],
        faq: [
          {
            question: "WebP को JPG में क्यों बदलें?",
            answer: "कुछ पुराने apps, forms और document workflows में JPG अभी भी ज्यादा आसानी से काम करता है।"
          },
          {
            question: "क्या transparency बनी रहेगी?",
            answer: "नहीं। JPG transparency support नहीं करता, इसलिए transparent हिस्से सफेद हो जाएंगे।"
          }
        ]
      },
      resize: {
        title: "Image resize online - मुफ्त | FlashPic",
        description: "Images को मुफ्त में resize करें। JPG, PNG और WebP files को custom width और height limits में फिट करें।",
        h1: "Image resize online",
        kicker: "मुफ्त image resizer",
        primaryAction: "इमेज resize करें",
        intro: "Websites, thumbnails, forms और social media workflows के लिए images को custom width और height में फिट करें।",
        benefits: ["डिफ़ॉल्ट रूप से aspect ratio बनाए रखता है", "JPG, PNG और WebP के साथ काम करता है", "हर result के output dimensions दिखाता है"],
        steps: ["अपनी images upload करें।", "अधिकतम width और height सेट करें।", "resized output डाउनलोड करें।"],
        faq: [
          {
            question: "क्या resize करने से image crop होगी?",
            answer: "नहीं। डिफ़ॉल्ट mode बिना crop किए पूरी image को limit के अंदर फिट करता है।"
          },
          {
            question: "क्या छोटी image को बड़ा कर सकता हूं?",
            answer: "यह tool मुख्य रूप से shrink या fit करने के लिए है। बहुत ज्यादा enlarge करने से sharpness कम हो सकती है।"
          }
        ]
      },
      exif: {
        title: "EXIF data ऑनलाइन हटाएं - मुफ्त privacy tool | FlashPic",
        description: "Image EXIF metadata को ऑनलाइन हटाएं। JPG, PNG और WebP से location, camera और अन्य जानकारी साफ़ करें।",
        h1: "EXIF data ऑनलाइन हटाएं",
        kicker: "image privacy tool",
        primaryAction: "EXIF हटाएं",
        intro: "फोटो शेयर करने से पहले metadata साफ़ करें। FlashPic image को दुबारा export करके आम embedded data हटाता है।",
        benefits: ["camera और location metadata हटाने में मदद", "image का visual content बरकरार", "supported formats पर local browser processing"],
        steps: ["वे photos upload करें जिन्हें साफ़ करना है।", "FlashPic metadata कॉपी किए बिना image को फिर से render करेगा।", "cleaned files डाउनलोड करें।"],
        faq: [
          {
            question: "EXIF data क्या है?",
            answer: "EXIF data में camera model, capture settings, timestamps और कभी-कभी location information शामिल हो सकती है।"
          },
          {
            question: "क्या इससे हर metadata field हट जाएगी?",
            answer: "Canvas आधारित re-export supported formats में आम metadata हटा देता है। संवेदनशील files के लिए dedicated metadata inspector से result verify करें।"
          }
        ]
      }
    }
  },
  "id-id": {
    siteDescription: "Kompres, konversi, ubah ukuran, dan bersihkan gambar langsung di browser dengan alat gratis dari FlashPic.",
    chrome: {
      start: "Mulai",
      language: "Bahasa",
      themeLight: "Terang",
      themeDark: "Gelap",
      skipLink: "Lompat ke konten",
      footerDescription: "Alat gambar gratis di browser untuk kompresi, konversi, ubah ukuran, dan pembersihan privasi.",
      homeLabel: "Beranda",
      faqEyebrow: "FAQ",
      faqTitle: "Pertanyaan umum",
      benefitsEyebrow: "Manfaat",
      benefitsTitle: "Mengapa memakai alat ini",
      workflowEyebrow: "Alur kerja",
      workflowTitle: "Cara kerjanya",
      relatedEyebrow: "Alat terkait",
      relatedTitle: "Lanjutkan optimasi",
      featureBody: "Dibuat untuk alur kerja gambar yang cepat di browser, dengan keluaran yang jelas dan minim hambatan."
    },
    navigation: {
      compress: "Kompres",
      compress100: "100KB",
      compress200: "200KB",
      jpgToWebp: "JPG ke WebP",
      pngToJpg: "PNG ke JPG",
      webpToJpg: "WebP ke JPG",
      resize: "Ubah ukuran",
      removeExif: "Hapus EXIF"
    },
    home: {
      title: "FlashPic - Alat gambar online gratis dan cepat",
      description: "Kompres, konversi, ubah ukuran, dan hapus metadata gambar dengan alat browser gratis dari FlashPic.",
      eyebrow: "Alat gambar online gratis",
      h1: "Kompres, konversi, dan ubah ukuran gambar di browser.",
      body: "FlashPic membantu Anda mengecilkan ukuran file, mengganti format, menyesuaikan dimensi, dan membersihkan metadata tanpa akun, tanpa instalasi, dan tanpa penyimpanan server.",
      points: ["Pemrosesan lokal", "Unduh batch"],
      tryEyebrow: "Coba sekarang",
      tryTitle: "Mulai dari kompres gambar",
      tryBody: "Unggah gambar JPG, PNG, atau WebP lalu unduh hasil yang sudah dioptimalkan.",
      toolsEyebrow: "Alat utama",
      toolsTitle: "Alat inti gambar",
      toolsBody: "Setiap alat punya URL sendiri untuk trafik organik dan alur kerja nyata di browser.",
      whyEyebrow: "Arsitektur biaya rendah",
      whyTitle: "Dibangun untuk hosting statis dan trafik organik",
      whyCards: [
        {
          title: "Tanpa penyimpanan gambar",
          body: "File yang didukung tetap berada di browser pengguna, sehingga biaya infrastruktur dan risiko moderasi lebih rendah."
        },
        {
          title: "URL berorientasi pencarian",
          body: "Halaman kompresi berdasarkan ukuran dan konversi format cocok dengan pencarian berintensi tinggi."
        },
        {
          title: "Siap dimonetisasi nanti",
          body: "Struktur halaman menyisakan ruang untuk iklan atau afiliasi di masa depan tanpa merusak alur unggah."
        }
      ],
      faq: [
        {
          question: "Apakah FlashPic gratis?",
          answer: "Ya. FlashPic gratis dan fokus pada kompresi, konversi, ubah ukuran, dan pembersihan EXIF di browser."
        },
        {
          question: "Apakah FlashPic menyimpan gambar saya?",
          answer: "Tidak. Alat inti memproses gambar yang didukung langsung di browser dan tidak mengunggah atau menyimpan file Anda."
        },
        {
          question: "Bisakah saya memproses banyak gambar sekaligus?",
          answer: "Ya. Anda bisa memasukkan hingga 20 gambar ke antrean dan mengunduhnya satu per satu atau sebagai ZIP."
        },
        {
          question: "Alat mana yang sebaiknya saya gunakan dulu?",
          answer: "Gunakan Compress Image untuk optimasi umum, halaman 100KB atau 200KB untuk batas unggah, dan Resize jika dimensi penting."
        }
      ]
    },
    runtime: {
      dropzoneTitle: "Taruh gambar di sini atau pilih file",
      dropzoneCopy: "JPG, PNG, dan WebP. Maksimal {count} file, masing-masing {size}.",
      settings: "Pengaturan",
      quality: "Kualitas",
      outputFormat: "Format keluaran",
      maxWidth: "Lebar maksimum",
      maxHeight: "Tinggi maksimum",
      keepAspect: "Pertahankan rasio",
      targetSize: "Ukuran target",
      downloadZip: "Unduh ZIP",
      clear: "Bersihkan",
      localProcessing: "File diproses langsung di browser Anda. FlashPic tidak menyimpan gambar Anda.",
      failedFiles: "{count} file tidak dapat diproses. Lihat kolom status di bawah.",
      selectedImages: "Gambar yang dipilih akan muncul di sini dengan ukuran, status, dan tombol unduh.",
      file: "File",
      size: "Ukuran",
      result: "Hasil",
      status: "Status",
      download: "Unduh",
      pending: "Menunggu",
      queued: "Dalam antrean",
      done: "Selesai",
      processing: "Memproses...",
      processingShort: "Memproses",
      error: "Error",
      unsupportedFormat: "{name}: format tidak didukung",
      fileTooLarge: "{name}: lebih besar dari {size}",
      queueLimit: "Hanya {count} file yang bisa masuk antrean sekaligus.",
      qualitySmall: "File lebih kecil",
      qualityBalanced: "Seimbang",
      qualityHigh: "Kualitas lebih tinggi",
      auto: "Otomatis",
      jpg: "JPG",
      png: "PNG",
      webp: "WebP",
      decodeError: "Browser tidak dapat membaca gambar ini.",
      canvasUnavailable: "Rendering Canvas yang dibutuhkan tidak tersedia di browser ini.",
      outputCreateError: "Browser tidak dapat membuat gambar keluaran.",
      processingFailed: "Pemrosesan gagal."
    },
    sharedFaq: {
      privacy: {
        question: "Apakah gambar saya diunggah ke server?",
        answer: "Alat dasar FlashPic berjalan di browser jika memungkinkan. File Anda diproses secara lokal dan tidak disimpan."
      },
      formats: {
        question: "Format gambar apa saja yang didukung?",
        answer: "FlashPic mendukung format umum yang bisa dibaca browser seperti JPG, PNG, dan WebP. Dukungan HEIC direncanakan nanti."
      }
    },
    tools: {
      compressGeneral: {
        title: "Kompres gambar online - Kompresor gratis dan cepat | FlashPic",
        description: "Kompres gambar JPG, PNG, dan WebP secara gratis online. FlashPic mengecilkan ukuran file langsung di browser.",
        h1: "Kompres gambar online",
        kicker: "Kompresor gambar gratis",
        primaryAction: "Kompres gambar",
        intro: "Kecilkan ukuran gambar untuk situs, formulir, lampiran email, dan media sosial tanpa software desktop.",
        benefits: ["Proses hingga 20 gambar sekaligus", "Pilih file lebih kecil, seimbang, atau kualitas lebih tinggi", "Unduh satuan atau satu arsip ZIP"],
        steps: ["Unggah atau tarik gambar JPG, PNG, atau WebP.", "Pilih tingkat kompresi dan format keluaran.", "Unduh gambar yang sudah dioptimalkan setelah selesai."],
        faq: [
          {
            question: "Apakah kompresi menurunkan kualitas?",
            answer: "Bisa, terutama pada target ukuran yang kecil. Mode seimbang dirancang untuk kompromi yang praktis antara ukuran file dan kualitas visual."
          },
          {
            question: "Bisakah saya mengompres banyak gambar sekaligus?",
            answer: "Ya. FlashPic mendukung pemrosesan batch dan unduhan ZIP."
          }
        ]
      },
      compressTarget: {
        title: "Kompres gambar ke {size} online - Gratis | FlashPic",
        description: "Kompres gambar ke {size} secara gratis online. Optimalkan file JPG, PNG, dan WebP di browser.",
        h1: "Kompres gambar ke {size}",
        kicker: "Kompresor ukuran target",
        primaryAction: "Kompres ke {size}",
        intro: "Cocok untuk formulir, foto profil, lamaran, atau dokumen dengan batas ketat {size}.",
        benefits: ["Pencarian kualitas otomatis untuk mendekati ukuran target", "Mengecilkan dimensi gambar yang terlalu besar bila perlu", "Menampilkan ukuran sebelum dan sesudah untuk tiap file"],
        steps: ["Unggah file gambar Anda.", "FlashPic mencoba mendekati {size} sambil menjaga kualitas visual yang masih layak.", "Unduh hasilnya atau coba lagi dengan dimensi lebih kecil jika perlu."],
        faq: [
          {
            question: "Mengapa beberapa gambar tidak bisa tepat {size}?",
            answer: "Gambar yang sangat detail atau target yang terlalu kecil bisa membutuhkan pengurangan lebih agresif. FlashPic akan mendekati ukuran target sebisa mungkin tanpa merusak hasil."
          },
          {
            question: "Apakah alat ini mengubah dimensi gambar?",
            answer: "Bisa, tetapi hanya jika kompresi kualitas saja tidak cukup untuk mencapai ukuran target."
          }
        ]
      },
      jpgToWebp: {
        title: "Konverter JPG ke WebP online - Gratis dan cepat | FlashPic",
        description: "Ubah JPG ke WebP secara gratis online. Buat file gambar modern yang lebih kecil langsung di browser.",
        h1: "Konverter JPG ke WebP",
        kicker: "Konverter gambar gratis",
        primaryAction: "Ubah ke WebP",
        intro: "Konversi foto JPEG ke WebP untuk aset web yang lebih ringan dan halaman yang lebih cepat.",
        benefits: ["Keluaran WebP modern", "Dukungan konversi batch", "Tanpa akun, tanpa instalasi, tanpa penyimpanan file"],
        steps: ["Unggah file JPG atau JPEG.", "FlashPic mengonversinya ke WebP di browser.", "Unduh gambar yang sudah dikonversi."],
        faq: [
          {
            question: "Mengapa mengubah JPG ke WebP?",
            answer: "WebP sering menghasilkan file yang lebih kecil dibanding JPEG dengan kualitas visual yang mirip, sehingga bagus untuk kecepatan web."
          },
          {
            question: "Apakah WebP bisa dipakai di semua tempat?",
            answer: "Browser modern mendukung WebP. Jika butuh kompatibilitas lama, simpan juga salinan JPG."
          }
        ]
      },
      pngToJpg: {
        title: "Konverter PNG ke JPG online - Gratis | FlashPic",
        description: "Ubah PNG ke JPG online. FlashPic membuat file JPEG dengan latar putih langsung di browser.",
        h1: "Konverter PNG ke JPG",
        kicker: "Konverter gambar gratis",
        primaryAction: "Ubah ke JPG",
        intro: "Ubah gambar PNG menjadi JPG yang lebih ringan untuk email, situs, dan formulir unggah.",
        benefits: ["Latar putih untuk area transparan", "Kualitas bisa disesuaikan untuk ukuran file yang praktis", "Konversi batch dan unduhan ZIP"],
        steps: ["Unggah gambar PNG.", "FlashPic merendernya menjadi JPG dengan latar putih.", "Unduh file JPEG baru."],
        faq: [
          {
            question: "Apa yang terjadi pada area transparan PNG?",
            answer: "JPG tidak mendukung transparansi, jadi FlashPic mengisi area transparan dengan warna putih."
          },
          {
            question: "Bisakah PNG diubah ke WebP sebagai gantinya?",
            answer: "Bisa. Gunakan alat kompresi gambar dan pilih WebP sebagai format keluaran."
          }
        ]
      },
      webpToJpg: {
        title: "Konverter WebP ke JPG online - Gratis dan cepat | FlashPic",
        description: "Ubah WebP ke JPG secara gratis online. Buat file JPEG dari WebP langsung di browser.",
        h1: "Konverter WebP ke JPG",
        kicker: "Konverter gambar gratis",
        primaryAction: "Ubah ke JPG",
        intro: "Buat file JPG dari gambar WebP saat Anda memerlukan kompatibilitas yang lebih luas dengan aplikasi atau formulir lama.",
        benefits: ["Konversi cepat di browser", "Piksel transparan diisi latar putih", "Kontrol unduh yang sederhana"],
        steps: ["Unggah file WebP.", "Ubah menjadi JPG secara lokal.", "Unduh hasil JPEG."],
        faq: [
          {
            question: "Mengapa mengubah WebP ke JPG?",
            answer: "JPG masih lebih mudah dipakai di beberapa aplikasi lama, formulir lama, dan alur dokumen tertentu."
          },
          {
            question: "Apakah transparansi dipertahankan?",
            answer: "Tidak. JPG tidak mendukung transparansi, jadi area transparan akan diisi putih."
          }
        ]
      },
      resize: {
        title: "Ubah ukuran gambar online - Gratis | FlashPic",
        description: "Ubah ukuran gambar secara gratis online. Sesuaikan JPG, PNG, dan WebP ke batas lebar dan tinggi yang diinginkan.",
        h1: "Ubah ukuran gambar online",
        kicker: "Pengubah ukuran gratis",
        primaryAction: "Ubah ukuran gambar",
        intro: "Sesuaikan gambar ke lebar dan tinggi tertentu untuk situs, thumbnail, formulir, dan media sosial.",
        benefits: ["Secara default menjaga rasio aspek", "Bekerja dengan JPG, PNG, dan WebP", "Menampilkan dimensi hasil untuk setiap file"],
        steps: ["Unggah gambar Anda.", "Atur lebar dan tinggi maksimum.", "Unduh hasil yang sudah diubah ukurannya."],
        faq: [
          {
            question: "Apakah ubah ukuran akan memotong gambar?",
            answer: "Tidak. Pengaturan default menyesuaikan seluruh gambar ke dalam batas tanpa crop."
          },
          {
            question: "Bisakah saya memperbesar gambar kecil?",
            answer: "Alat ini terutama fokus pada pengecilan atau pembatasan ukuran. Memperbesar dapat menurunkan ketajaman."
          }
        ]
      },
      exif: {
        title: "Hapus data EXIF online - Alat privasi gratis | FlashPic",
        description: "Hapus metadata EXIF secara online. Bersihkan data lokasi, kamera, dan informasi lain dari JPG, PNG, dan WebP.",
        h1: "Hapus data EXIF online",
        kicker: "Alat privasi gambar",
        primaryAction: "Hapus EXIF",
        intro: "Bersihkan metadata gambar sebelum berbagi foto. FlashPic mengekspor ulang gambar untuk menghapus data tertanam yang paling umum.",
        benefits: ["Membantu menghapus data kamera dan lokasi", "Menjaga konten visual gambar", "Berjalan secara lokal untuk format yang didukung"],
        steps: ["Unggah foto yang ingin dibersihkan.", "FlashPic merender ulang tanpa menyalin metadata.", "Unduh file yang sudah dibersihkan."],
        faq: [
          {
            question: "Apa itu data EXIF?",
            answer: "Data EXIF bisa mencakup model kamera, pengaturan pemotretan, waktu pengambilan, dan kadang informasi lokasi."
          },
          {
            question: "Apakah ini menjamin semua metadata terhapus?",
            answer: "Ekspor ulang lewat canvas menghapus metadata umum pada format yang didukung. Untuk file sensitif, verifikasi lagi dengan alat inspeksi metadata."
          }
        ]
      }
    }
  }
};

function fill(template, values) {
  return String(template).replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
}

function fillFaqItems(items, values) {
  return items.map((item) => ({
    question: fill(item.question, values),
    answer: fill(item.answer, values)
  }));
}

export function getLocale(code) {
  return locales.find((locale) => locale.code === code) ?? locales[0];
}

export function getDictionary(code) {
  return localeCopy[code] ?? localeCopy[defaultLocale];
}

export function getToolNavigationLabel(code, baseTool) {
  const dict = getDictionary(code);
  return dict.navigation[baseTool.navKey];
}

export function buildRuntimeMessages(code) {
  return getDictionary(code).runtime;
}

export function buildLocalizedTool(code, baseTool) {
  const dict = getDictionary(code);
  const copy = dict.tools[baseTool.category];
  const values = {
    size: baseTool.sizeLabel ?? "",
    from: baseTool.fromLabel ?? "",
    to: baseTool.toLabel ?? ""
  };

  const faq = [dict.sharedFaq.privacy];

  if (baseTool.category === "compressGeneral" || baseTool.category === "resize") {
    faq.push(dict.sharedFaq.formats);
  }

  faq.push(...fillFaqItems(copy.faq, values));

  return {
    slug: baseTool.slug,
    navLabel: dict.navigation[baseTool.navKey],
    title: fill(copy.title, values),
    description: fill(copy.description, values),
    h1: fill(copy.h1, values),
    kicker: fill(copy.kicker, values),
    primaryAction: fill(copy.primaryAction, values),
    intro: fill(copy.intro, values),
    benefits: copy.benefits.map((item) => fill(item, values)),
    steps: copy.steps.map((item) => fill(item, values)),
    faq,
    mode: baseTool.mode,
    outputFormat: baseTool.outputFormat,
    targetBytes: baseTool.targetBytes,
    defaultQuality: baseTool.defaultQuality,
    defaultMaxWidth: baseTool.defaultMaxWidth,
    defaultMaxHeight: baseTool.defaultMaxHeight,
    accept: baseTool.accept,
    related: baseTool.related
  };
}
