import type { LucideIcon } from "lucide-react";
import {
  ArrowUpDown,
  AudioLines,
  Combine,
  Crop,
  FileArchive,
  FileOutput,
  FileSearch,
  FileText,
  FileType,
  Film,
  Images,
  Maximize2,
  Minimize2,
  PenLine,
  PenTool,
  RefreshCw,
  RotateCw,
  ScanText,
  Scissors,
  SlidersHorizontal,
  SplitSquareHorizontal,
  Table,
  Type,
  Video,
} from "lucide-react";

export type ToolCategory = "image" | "pdf" | "document" | "video-audio";
export type ToolStatus = "available" | "coming-soon";

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: ToolCategory;
  icon: LucideIcon;
  status: ToolStatus;
  acceptedFormats: string[];
  maxFileSizeMB: number;
  keywords: string[];
  privacyNote: string;
  faqs: ToolFaq[];
  relatedSlugs: string[];
  popular?: boolean;
  heading?: string;
  metaDescription?: string;
}

export type ToolSearchEntry = Pick<
  ToolDefinition,
  "slug" | "name" | "shortDescription" | "status" | "keywords"
>;

export const categoryMeta: Record<
  ToolCategory,
  { label: string; description: string }
> = {
  image: {
    label: "Image Tools",
    description: "Compress, resize, convert, crop and extract text from images.",
  },
  pdf: {
    label: "PDF Tools",
    description: "Merge, split, organize, edit, compress and convert PDF files.",
  },
  document: {
    label: "Document Tools",
    description: "Edit DOCX, TXT and CSV files, and convert between formats.",
  },
  "video-audio": {
    label: "Video & Audio",
    description: "Trim, convert and extract audio from your local video files.",
  },
};

export const tools: ToolDefinition[] = [
  // ---------------- IMAGE ----------------
  {
    slug: "image-compressor",
    name: "Image Compressor",
    shortDescription: "Shrink JPG, PNG and WebP files without losing much quality.",
    description:
      "Reduce the file size of your JPG, PNG and WebP images right in your browser. Adjust the quality and output format, compare the before and after file size, and download the result.",
    category: "image",
    icon: Minimize2,
    status: "available",
    acceptedFormats: ["JPEG", "PNG", "WebP"],
    maxFileSizeMB: 25,
    keywords: ["compress image", "reduce image size", "shrink photo", "jpg compressor"],
    privacyNote:
      "Your images are compressed entirely on your device using the browser's Canvas API. Nothing is uploaded to a server.",
    faqs: [
      {
        question: "Will compressing reduce image quality?",
        answer:
          "Some quality loss is expected with JPEG and WebP because they use lossy compression — that's how the file size shrinks. Use the quality slider and the before/after preview to find a balance you're happy with. PNG compression here is also lossy when you reduce quality or switch format; for pixel-perfect lossless PNGs, keep quality at maximum.",
      },
      {
        question: "Can I compress multiple images at once?",
        answer: "Yes. Add multiple files and each one is processed and can be downloaded individually.",
      },
      {
        question: "What is the maximum file size supported?",
        answer:
          "Files up to 25 MB each are supported. Very large images may take longer to process depending on your device's performance, since everything runs in your browser.",
      },
    ],
    relatedSlugs: ["image-resizer", "image-converter", "image-to-pdf"],
    popular: true,
  },
  {
    slug: "image-resizer",
    name: "Image Resizer",
    shortDescription: "Resize images by exact dimensions or percentage.",
    description:
      "Change the width and height of your images, keep the aspect ratio locked, or resize by percentage using common presets. Preview the result before downloading.",
    category: "image",
    icon: Maximize2,
    status: "available",
    acceptedFormats: ["JPEG", "PNG", "WebP"],
    maxFileSizeMB: 25,
    keywords: ["resize image", "change image dimensions", "scale photo"],
    privacyNote:
      "Resizing happens locally in your browser using the Canvas API. Your images are never uploaded.",
    faqs: [
      {
        question: "Does resizing reduce quality?",
        answer:
          "Scaling down generally preserves clarity well. Scaling up (enlarging) an image beyond its original resolution cannot add real detail and may look softer or blurry.",
      },
      {
        question: "Can I resize without distorting the image?",
        answer:
          "Yes — turn on \"Maintain aspect ratio\" and the height will update automatically when you change the width, and vice versa.",
      },
    ],
    relatedSlugs: ["image-compressor", "image-cropper", "image-converter"],
    popular: true,
  },
  {
    slug: "image-converter",
    name: "Image Format Converter",
    shortDescription: "Convert between JPEG, PNG and WebP.",
    description:
      "Convert images between JPEG, PNG and WebP formats directly in your browser. Preview the converted file before downloading it.",
    category: "image",
    icon: RefreshCw,
    status: "available",
    acceptedFormats: ["JPEG", "PNG", "WebP"],
    maxFileSizeMB: 25,
    keywords: ["convert image", "jpg to png", "png to webp", "webp to jpg"],
    privacyNote: "Conversion runs locally using the Canvas API. No files leave your device.",
    faqs: [
      {
        question: "Can this tool convert HEIC photos from an iPhone?",
        answer:
          "Most browsers cannot decode HEIC files through the standard Canvas API, so HEIC input isn't reliably supported here. If your file doesn't load, convert it to JPEG on your device first (for example, by re-exporting or sharing it), then use this tool.",
      },
      {
        question: "Does converting to JPEG support transparency?",
        answer:
          "No. JPEG does not support transparent pixels — any transparent areas will be filled with white. Use PNG or WebP if you need to keep transparency.",
      },
    ],
    relatedSlugs: ["image-compressor", "image-resizer", "image-to-pdf"],
  },
  {
    slug: "image-cropper",
    name: "Image Cropper",
    shortDescription: "Crop and rotate images online, individually or in batches.",
    description:
      "Select the exact area you want to keep using interactive crop handles, choose a common aspect ratio and rotate your images. Crop several images in one go and download them all as a ZIP in JPEG, PNG or WebP.",
    category: "image",
    icon: Crop,
    status: "available",
    acceptedFormats: ["JPEG", "PNG", "WebP"],
    maxFileSizeMB: 25,
    keywords: [
      "crop image",
      "image crop online",
      "rotate photo",
      "aspect ratio crop",
      "bulk crop images",
      "crop multiple images",
    ],
    privacyNote: "Cropping happens locally in your browser. Nothing is uploaded.",
    faqs: [
      {
        question: "Can I crop to a specific aspect ratio like 1:1 or 16:9?",
        answer:
          "Yes, pick one of the aspect ratio presets, or leave it free-form to drag a crop box of any shape.",
      },
      {
        question: "Can I rotate the image before cropping?",
        answer: "Yes, use the rotate buttons to rotate in 90° steps before or after selecting your crop area.",
      },
      {
        question: "Can I crop multiple images at once?",
        answer:
          "Yes. Add several images and keep \"Apply crop & rotation to all images\" switched on — the crop area you draw is applied to every image in the same position. Turn it off to crop each image separately; after each crop the next image opens automatically.",
      },
      {
        question: "Can I download all cropped images together?",
        answer:
          "Yes. Once your images are cropped, choose the download type (original, JPEG, PNG or WebP) and click \"Download all as ZIP\".",
      },
    ],
    relatedSlugs: ["image-compressor", "image-resizer", "image-to-pdf"],
  },
  {
    slug: "image-rotator",
    name: "Bulk Image Rotator",
    shortDescription: "Rotate multiple photos at once by any angle.",
    description:
      "Add several images, select the ones you want, enter a rotation angle in degrees and rotate them all in one go. Download each image or everything as a ZIP.",
    category: "image",
    icon: RotateCw,
    status: "available",
    acceptedFormats: ["JPEG", "PNG", "WebP"],
    maxFileSizeMB: 25,
    keywords: ["rotate image", "rotate multiple images", "bulk rotate photos", "rotate jpg online"],
    privacyNote: "Rotation happens locally in your browser using the Canvas API. Nothing is uploaded.",
    faqs: [
      {
        question: "Can I rotate only some of the images I added?",
        answer:
          "Yes. Every image has a checkbox — untick the ones you want to leave alone, and only the selected images are rotated.",
      },
      {
        question: "Can I rotate by an angle other than 90°?",
        answer:
          "Yes, type any angle between -360° and 360°. Positive values rotate clockwise and negative values counter-clockwise. For angles that aren't a multiple of 90°, the canvas grows so nothing is cropped; JPEG corners are filled white while PNG and WebP keep them transparent.",
      },
      {
        question: "Does rotating reduce image quality?",
        answer:
          "PNG output is lossless. JPEG and WebP are re-encoded at high quality (92%), so any change is barely noticeable.",
      },
      {
        question: "Can I download all rotated images at once, in a different format?",
        answer:
          "Yes. When the images are rotated, pick a download type — original format, JPEG, PNG or WebP — and click \"Download all as ZIP\".",
      },
    ],
    relatedSlugs: ["image-cropper", "image-resizer", "image-compressor"],
  },
  {
    slug: "image-to-text",
    name: "Image to Text (OCR)",
    shortDescription: "Convert images to text online with on-device OCR.",
    description:
      "Use this image-to-text converter to run OCR on JPEG, PNG, WebP or BMP files in your browser. Extract English or Hindi text, then edit, copy or download it.",
    category: "image",
    icon: ScanText,
    status: "available",
    acceptedFormats: ["JPEG", "PNG", "WebP", "BMP"],
    maxFileSizeMB: 20,
    heading: "Image to Text Converter (OCR)",
    metaDescription:
      "Convert an image to text online with OCR. Upload a JPEG, PNG, WebP or BMP to extract English or Hindi text you can edit, copy or download.",
    keywords: [
      "image to text",
      "image to text converter",
      "ocr online",
      "online ocr converter",
      "image ocr online",
      "image to text ocr",
      "convert image to text ocr",
      "convert image to text free online",
      "jpg to ocr",
      "ocr converter",
      "extract text from image",
      "hindi ocr",
    ],
    privacyNote:
      "OCR runs fully on your device using Tesseract.js (WebAssembly). The language model is downloaded once and cached; your image is never uploaded.",
    faqs: [
      {
        question: "How accurate is the text extraction?",
        answer:
          "Accuracy depends heavily on image quality, lighting, resolution and font. Clean, high-contrast, horizontally aligned printed text works best. Handwriting, low-resolution photos, skewed angles and busy backgrounds will reduce accuracy — always review the extracted text before using it.",
      },
      {
        question: "Which languages are supported?",
        answer:
          "English and Hindi language models are available in this tool. Other languages are not supported, and we don't claim accuracy for languages or scripts not listed here.",
      },
      {
        question: "Why is the first recognition slow?",
        answer:
          "The first time you run OCR, your browser downloads the selected language's model data. It's cached afterwards, so later runs on the same device are faster.",
      },
      {
        question: "Can I convert an image to text for free online?",
        answer:
          "Yes. This image-to-text OCR converter is free and needs no sign-up. It reads English or Hindi text from JPEG, PNG, WebP or BMP images in your browser.",
      },
      {
        question: "Which image types can I convert to text?",
        answer: "The image-to-text OCR tool accepts JPEG, PNG, WebP and BMP images up to 20 MB.",
      },
    ],
    relatedSlugs: ["image-to-pdf", "image-cropper", "pdf-text-extractor"],
    popular: true,
  },
  {
    slug: "photo-editor",
    name: "Photo Editor",
    shortDescription: "Crop, rotate, fix the light and whiten the background.",
    description:
      "Crop to a passport or any other shape, rotate and flip, fix dark or dull light, turn a grey wall white and save as JPEG, PNG or WebP, even under a KB limit. Everything runs in your browser.",
    category: "image",
    icon: SlidersHorizontal,
    status: "available",
    acceptedFormats: ["JPEG", "PNG", "WebP"],
    maxFileSizeMB: 25,
    keywords: [
      "photo editor",
      "edit photo online",
      "white background photo",
      "passport photo crop",
      "brighten photo",
      "photo resizer in kb",
      "kb resizer",
      "image to kb",
      "photo size converter in kb",
      "photo kb reduce",
      "resize image to 50kb",
      "resize image to 100kb",
      "photo size reducer 20 kb",
      "photo under 100 kb",
    ],
    privacyNote: "Editing happens locally in your browser. Nothing is uploaded.",
    faqs: [
      {
        question: "How do I make the background of my photo white?",
        answer:
          "Turn up \"Whiten the background\". It pushes light, grey or cream areas to pure white and leaves skin and hair alone. Keep it low at first, because a high value can wash out a light shirt. For a coloured or busy wall, retake the photo against a plain light wall.",
      },
      {
        question: "Can I crop to the 3.5 \u00d7 4.5 cm passport shape?",
        answer: "Yes. Pick \"Passport 7:9\", which is the same shape as 3.5 \u00d7 4.5 cm. The exported size is in pixels of your original photo.",
      },
      {
        question: "How do I save the photo under 50 KB?",
        answer:
          "Choose JPEG or WebP, turn on \"Keep under a size limit\" and enter the maximum. The editor finds the best quality that stays under it, and shrinks the picture only when quality alone is not enough.",
      },
      {
        question: "Is my photo uploaded anywhere?",
        answer: "No. Cropping, light changes and saving all run in your browser. Close the tab and nothing is kept.",
      },
    ],
    relatedSlugs: ["image-cropper", "image-resizer", "image-compressor"],
    popular: true,
  },
  {
    slug: "signature-maker",
    name: "Signature Maker",
    shortDescription: "Draw, type or scan a clean signature with a transparent background.",
    description:
      "Make a clean signature without paper: draw it with a finger or mouse, type your name in a handwriting style, or turn a photo of your signature into ink on a transparent background. Save a transparent PNG, or a white JPG at an exact size under a KB limit.",
    category: "image",
    icon: PenLine,
    status: "available",
    acceptedFormats: ["JPEG", "PNG", "WebP"],
    maxFileSizeMB: 25,
    keywords: [
      "signature maker",
      "draw signature",
      "transparent signature",
      "signature png",
      "e-signature online",
      "signature resize",
      "signature size",
      "signature compressor",
      "signature resize in kb",
      "signature resizer",
      "sign resizer in kb",
      "sign size reducer",
      "signature size reducer",
      "signature resize 20 kb",
      "140 x 60 pixels",
      "6cm x 2cm in pixels",
      "6cm width and 2cm height in pixels",
      "signature resize 6cm x 2cm",
    ],
    privacyNote: "Your signature is made locally in your browser. Nothing is uploaded.",
    faqs: [
      {
        question: "How do I make a signature with a transparent background?",
        answer:
          "Choose \"Transparent PNG\". A drawing, a typed name or a cleaned photo is saved with no background, so you can place it on a PDF or a Word file without a white box around it.",
      },
      {
        question: "How do I turn a photo of my signature into a clean one?",
        answer:
          "Choose \"From a photo\" and add a picture of your signature on white paper. The paper is removed and the ink is kept. If thin lines disappear, lower \"Remove paper\"; if grey paper stays, raise it.",
      },
      {
        question: "Will a form accept a typed signature?",
        answer:
          "Most exam and government forms want your own handwritten signature, not a typed name. Use Type for documents that allow it, and draw or photograph your real signature for forms.",
      },
      {
        question: "How do I get an exact size like 140 \u00d7 60 px under 20 KB?",
        answer:
          "Choose \"Exact size JPG\", pick a preset or type the width, height and maximum KB from your notice. The signature is placed on white at that size and compressed to fit. Always check the size in your own notice.",
      },
      {
        question: "Is my signature uploaded?",
        answer: "No. Drawing, cleaning and saving all run in your browser.",
      },
    ],
    relatedSlugs: ["pdf-editor", "image-resizer", "image-compressor"],
    popular: true,
  },
  {
    slug: "image-to-pdf",
    name: "Image to PDF",
    shortDescription: "Combine one or more images into a single PDF.",
    description:
      "Upload multiple images, arrange their order, choose a page size and orientation, and generate a real, downloadable PDF — all without leaving your browser.",
    category: "image",
    icon: FileOutput,
    status: "available",
    acceptedFormats: ["JPEG", "PNG", "WebP"],
    maxFileSizeMB: 25,
    keywords: [
      "image to pdf",
      "image to pdf converter free",
      "images to pdf",
      "jpg to pdf",
      "photos to pdf",
      "photo pdf",
      "convert images to pdf",
      "images into pdf format",
      "files into pdf",
    ],
    privacyNote: "Your PDF is generated locally using pdf-lib. Images are never uploaded to a server.",
    faqs: [
      {
        question: "Can I reorder the images before creating the PDF?",
        answer: "Yes, drag images to reorder them — the PDF pages follow the order shown on screen.",
      },
      {
        question: "Can I control the page size?",
        answer:
          "Yes, choose A4, Letter, or \"Fit to image\" (a page sized to match each image) and portrait or landscape orientation.",
      },
    ],
    relatedSlugs: ["image-compressor", "image-cropper", "merge-pdf"],
    popular: true,
  },

  // ---------------- PDF ----------------
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    shortDescription: "Combine multiple PDF files into one document.",
    description: "Upload multiple PDF files, reorder them, and merge them into a single downloadable PDF.",
    category: "pdf",
    icon: Combine,
    status: "available",
    acceptedFormats: ["PDF"],
    maxFileSizeMB: 50,
    keywords: ["merge pdf", "merge pdf documents", "merge pdf files free", "combine pdf files free", "merge pdf documents free", "pdf merge", "combine pdf files"],
    privacyNote: "Merging runs locally using pdf-lib. Your files are never uploaded to a server.",
    faqs: [
      {
        question: "Does merging preserve the original page quality?",
        answer:
          "Yes — pages are copied directly from your source PDFs rather than re-rendered, so text stays selectable and images keep their original resolution.",
      },
      {
        question: "Can I reorder the files before merging?",
        answer: "Yes, use the up/down arrows to set the order the PDFs will appear in the merged file.",
      },
      {
        question: "Will this work on password-protected PDFs?",
        answer: "No — encrypted or password-protected PDFs aren't supported. Remove the password first using the PDF's original source application.",
      },
    ],
    relatedSlugs: ["split-pdf", "organize-pdf"],
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    shortDescription: "Select specific PDF pages and export them as one file or separate files.",
    description: "Select pages from PDF thumbnails and export them as one new PDF or separate one-page PDFs in a ZIP.",
    category: "pdf",
    icon: SplitSquareHorizontal,
    status: "available",
    acceptedFormats: ["PDF"],
    maxFileSizeMB: 50,
    keywords: [
      "free online pdf splitter",
      "split pdf",
      "split pdf online",
      "split pdf online free",
      "pdf splitter online free",
      "pdf page splitter",
      "pdf page separator",
      "pdf page separator free",
      "pdf cutter",
      "pdf cutter online free",
      "pdf separator online",
      "online pdf separator",
      "pdf split online free",
      "pdf splitter free",
      "cut pdf",
      "split pdf document",
      "extract pdf pages",
    ],
    heading: "Free PDF Splitter – Split PDF Online",
    metaDescription:
      "Free PDF splitter: split a PDF online by selecting pages from thumbnails. Export them as one PDF or separate one-page PDFs in a ZIP. Runs in your browser.",
    privacyNote: "Splitting runs locally using pdf-lib and PDF.js for page previews. Nothing is uploaded to a server.",
    faqs: [
      {
        question: "Can this PDF page splitter extract non-consecutive pages?",
        answer: "Yes — click any page thumbnails to select them in any combination, not just a single continuous range.",
      },
      {
        question: "How do I split a PDF into separate pages for free?",
        answer:
          "Upload your PDF, keep every page selected, choose \"Separate files (ZIP)\" and export. Each page is saved as its own one-page PDF. The splitter is free and needs no sign-up.",
      },
      {
        question: "What's the difference between the two export modes?",
        answer:
          "\"One PDF\" combines every page you selected into a single new document in the order shown. \"Separate files\" exports each selected page as its own one-page PDF, downloaded together as a ZIP.",
      },
      {
        question: "What is the PDF file size limit?",
        answer: "You can select a PDF file up to 50 MB.",
      },
    ],
    relatedSlugs: ["merge-pdf", "organize-pdf"],
  },
  {
    slug: "organize-pdf",
    name: "Rotate & Organize PDF Pages",
    shortDescription: "Reorder, rotate or remove pages from a PDF.",
    description: "View page thumbnails, rotate, remove or reorder pages, then export the modified PDF.",
    category: "pdf",
    icon: ArrowUpDown,
    status: "available",
    acceptedFormats: ["PDF"],
    maxFileSizeMB: 50,
    keywords: ["organize pdf pages", "rotate pdf", "reorder pdf pages"],
    privacyNote: "Page organization runs locally using pdf-lib and PDF.js for previews.",
    faqs: [
      {
        question: "Does rotating a page affect its content quality?",
        answer: "No — rotation is a page-level property in the PDF, not a re-render, so there's no quality loss.",
      },
      {
        question: "Can I remove pages entirely?",
        answer: "Yes, click the remove button on any page thumbnail. The exported PDF only includes the pages you kept.",
      },
    ],
    relatedSlugs: ["merge-pdf", "split-pdf"],
  },
  {
    slug: "pdf-editor",
    name: "PDF Editor & Signature",
    shortDescription: "Add text, signatures, images and highlights to a PDF.",
    description:
      "Add text, draw a signature, insert images, highlight or cover areas on any page of your PDF. Move, resize and restyle every item, then export.",
    category: "pdf",
    icon: PenTool,
    status: "available",
    acceptedFormats: ["PDF"],
    maxFileSizeMB: 50,
    keywords: ["edit pdf", "pdf document editor online", "edit pdf document free online", "online pdf editor free", "sign pdf", "pdf signature", "add text to pdf", "highlight pdf"],
    privacyNote:
      "Editing runs locally using pdf-lib and PDF.js. Your edits are drawn on top of the page, not merged into existing text.",
    faqs: [
      {
        question: "Does this edit the PDF's existing text?",
        answer:
          "No. This tool adds new text, signatures, images and highlights on top of the page. It can't select or change the PDF's existing text or images. Use the white \"Cover\" box to hide something underneath.",
      },
      {
        question: "How do I move or resize something?",
        answer:
          "Choose the Select tool, then drag any item to move it. Images, highlights and cover boxes have a corner handle for resizing. The panel below the page changes text, size, color and opacity.",
      },
      {
        question: "How does the signature work?",
        answer:
          "Draw your signature with your mouse or finger, then click the page to place it. It's remembered for the session so you can place it on other pages.",
      },
      {
        question: "Can I undo a mistake?",
        answer: "Yes. Use Undo and Redo in the toolbar or Ctrl/Cmd+Z, and press Delete to remove the selected item.",
      },
      {
        question: "Why do some characters appear as question marks?",
        answer:
          "Text uses the PDF's built-in Helvetica font, which only supports Latin characters. Other scripts, such as Hindi, are replaced with \"?\".",
      },
    ],
    relatedSlugs: ["organize-pdf", "merge-pdf"],
  },
  {
    slug: "compress-pdf",
    name: "PDF Compressor",
    shortDescription: "Reduce PDF file size by rebuilding pages as compressed images.",
    description:
      "Shrink a PDF by rendering each page to a compressed JPEG and rebuilding the document from those images.",
    category: "pdf",
    icon: FileArchive,
    status: "available",
    acceptedFormats: ["PDF"],
    maxFileSizeMB: 50,
    keywords: ["compress pdf", "pdf compress", "pdf compressor", "pdf file compressor", "compressing pdf documents", "reduce pdf size"],
    privacyNote: "Compression runs locally using PDF.js and pdf-lib. We never claim a smaller file if the output is actually larger.",
    faqs: [
      {
        question: "Will this keep my PDF's text selectable?",
        answer:
          "No — this is an honest trade-off, not a bug. This tool rasterizes each page into an image to shrink the file, which means the result loses selectable text, search, and accessibility tags. It's best for scanned documents or photo-heavy PDFs where that doesn't matter.",
      },
      {
        question: "What if the compressed file is bigger than the original?",
        answer:
          "This can happen for text-heavy PDFs, since rasterized images are sometimes larger than efficiently encoded text. We show you the exact before/after size so you can decide — we never hide a size increase.",
      },
      {
        question: "What does the quality setting control?",
        answer: "It sets the JPEG quality and resolution scale used to re-render each page — lower values produce a smaller file with more visible compression artifacts.",
      },
    ],
    relatedSlugs: ["merge-pdf", "pdf-to-images"],
  },
  {
    slug: "pdf-to-images",
    name: "PDF to Images",
    shortDescription: "Convert PDF pages to JPG or PNG images online.",
    description: "Render PDF pages using PDF.js and export the pages you select as JPG or PNG images.",
    category: "pdf",
    icon: Images,
    status: "available",
    acceptedFormats: ["PDF"],
    maxFileSizeMB: 50,
    keywords: [
      "pdf to jpg",
      "free pdf to jpg converter",
      "pdf to image converter",
      "pdf to png",
      "pdf page to image",
    ],
    privacyNote: "Rendering runs locally using PDF.js. Nothing is uploaded to a server.",
    faqs: [
      {
        question: "Can I export only some pages?",
        answer: "Yes, click page thumbnails to select exactly the ones you want, or use \"Select all.\"",
      },
      {
        question: "Can I download everything at once?",
        answer: "Yes — \"Download all as ZIP\" packages every selected page's image into one ZIP file, or download each one individually.",
      },
    ],
    relatedSlugs: ["image-to-pdf", "pdf-text-extractor"],
  },
  {
    slug: "pdf-text-extractor",
    name: "PDF Text Extractor / OCR",
    shortDescription: "Extract embedded or scanned text from a PDF.",
    description:
      "Extract selectable text from text-based PDFs directly, or run OCR on scanned pages that contain no embedded text.",
    category: "pdf",
    icon: FileSearch,
    status: "available",
    acceptedFormats: ["PDF"],
    maxFileSizeMB: 50,
    keywords: ["pdf to text", "pdf ocr", "extract text from pdf"],
    privacyNote: "Extraction and OCR run locally using PDF.js and Tesseract.js.",
    faqs: [
      {
        question: "How can you tell whether to use OCR or direct extraction?",
        answer:
          "For each page you select, this tool first tries pdf.js's embedded text extraction. If a page returns little or no text (a strong sign it's a scanned image), it automatically falls back to running OCR on that page instead, and labels which method was used.",
      },
      {
        question: "Is OCR as reliable as embedded text extraction?",
        answer:
          "No — embedded text extraction is exact, since it reads text the PDF already contains. OCR is an estimate and can make mistakes, especially on low-resolution scans — always review OCR'd pages before relying on them.",
      },
    ],
    relatedSlugs: ["pdf-to-images", "image-to-text"],
  },

  // ---------------- DOCUMENT ----------------
  {
    slug: "docx-editor",
    name: "DOCX Document Editor",
    shortDescription: "Edit Word (DOCX) documents online and download your work.",
    description: "Edit DOCX files online with headings, bold, italic, underline, lists and alignment, then download the updated DOCX. Complex formatting may not carry over.",
    category: "document",
    icon: FileText,
    status: "available",
    acceptedFormats: ["DOCX"],
    maxFileSizeMB: 20,
    heading: "Free Online DOCX Editor",
    metaDescription:
      "Free online DOCX editor: edit DOCX files in your browser. Open a Word document or start blank, use basic formatting, then download the updated DOCX.",
    keywords: [
      "docx editor",
      "docx editor online",
      "edit docx online",
      "online docx editor",
      "free online docx editor",
      "docx online editor",
      "edit docx",
      "edit docx file online",
      "word document editor online",
      "online document editor",
      "word editor online",
    ],
    privacyNote: "Editing runs locally. Complex formatting, tables and headers may not round-trip perfectly.",
    faqs: [
      {
        question: "How do I edit a DOCX file online?",
        answer:
          "Upload your DOCX to this online DOCX editor, change the text with the toolbar (headings, bold, italic, underline, lists, alignment) and click Download DOCX. No Word installation is needed.",
      },
      {
        question: "Can I edit an existing Word document?",
        answer:
          "Yes. Upload a DOCX and its text, headings, lists, bold, italic and underline are loaded into the editor. Images, tables, headers and footers are not carried over.",
      },
      {
        question: "Is my document uploaded?",
        answer: "No. Opening, editing and exporting all happen in your browser, so the document never leaves your device.",
      },
      {
        question: "Will the exported file look exactly like my original?",
        answer:
          "Not always. The editor supports basic formatting only, so complex Word layouts may look different after export.",
      },
      {
        question: "Which file type can I edit with this DOCX editor?",
        answer: "The editor accepts DOCX files up to 20 MB.",
      },
    ],
    relatedSlugs: ["word-to-pdf", "txt-editor"],
  },
  {
    slug: "word-to-pdf",
    name: "Word to PDF",
    shortDescription: "Convert a Word DOCX document to PDF online.",
    description: "Convert a DOCX Word document to PDF in your browser. Common text formatting is supported, but images, tables, headers, footers and custom fonts are not preserved.",
    category: "document",
    icon: FileType,
    status: "available",
    acceptedFormats: ["DOCX"],
    maxFileSizeMB: 20,
    heading: "Word to PDF Converter Online",
    metaDescription:
      "Convert a DOCX Word document to PDF online. Upload the file, create a PDF in your browser and download it. Complex layouts may not be preserved.",
    keywords: [
      "word to pdf",
      "word to pdf converter online",
      "word to pdf converter online free",
      "convert word to pdf online free",
      "online word to pdf converter",
      "docx to pdf",
      "pdf format converter",
      "pdf file format converter",
    ],
    privacyNote: "Conversion runs locally. Complex Word layouts may not be fully preserved.",
    faqs: [
      {
        question: "Is the formatting preserved?",
        answer:
          "Headings, paragraphs, lists, bold, italic, underline and alignment are kept. Images, tables, headers, footers and custom fonts are not.",
      },
      {
        question: "Why do some characters show as question marks?",
        answer:
          "The PDF is built with standard fonts that only cover Latin characters. Text in other scripts, such as Hindi, can't be shown and is replaced with a question mark.",
      },
      {
        question: "Is my document uploaded?",
        answer: "No. The conversion runs entirely in your browser.",
      },
      {
        question: "Which Word file format does this converter accept?",
        answer: "The Word to PDF converter accepts DOCX files up to 20 MB.",
      },
    ],
    relatedSlugs: ["docx-editor", "merge-pdf"],
  },
  {
    slug: "txt-editor",
    name: "TXT Editor",
    shortDescription: "Edit TXT and plain-text files online, then download them.",
    description: "Open or paste plain text, edit, search, clear, copy and download. Full Unicode and Hindi support.",
    category: "document",
    icon: Type,
    status: "available",
    acceptedFormats: ["TXT"],
    maxFileSizeMB: 10,
    metaDescription:
      "Edit TXT files online: open or paste plain text, use find and replace, then copy or download it as a .txt file. Supports Hindi and other Unicode text.",
    keywords: [
      "txt edit",
      "text editor online",
      "txt editor",
      "txt editor online",
      "edit txt online",
      "edit txt file",
      "edit text file online",
      "text file editor online",
      "txt file editor",
    ],
    privacyNote: "Everything happens locally in your browser.",
    faqs: [
      {
        question: "Is this a text file editor I can use online?",
        answer: "Yes. It is a plain-text file editor that runs in your browser: open a TXT file or paste text, edit it, and download the result.",
      },
      {
        question: "Does it support Hindi and other languages?",
        answer: "Yes. Files are read and saved as UTF-8, so Hindi and other Unicode text are preserved.",
      },
      {
        question: "Does it save my text automatically?",
        answer: "No. Nothing is stored or uploaded, so download your file before closing the page.",
      },
      {
        question: "How does Replace all work?",
        answer: "It replaces every exact, case-sensitive match of the text in the Find box.",
      },
    ],
    relatedSlugs: ["image-to-text", "csv-editor"],
  },
  {
    slug: "csv-editor",
    name: "CSV Viewer and Editor",
    shortDescription: "Edit CSV files online in a spreadsheet-style table.",
    description: "Upload a CSV or edit the starter table, update cells, add or remove rows and columns, then export an escaped CSV using comma, semicolon or tab delimiters.",
    category: "document",
    icon: Table,
    status: "available",
    acceptedFormats: ["CSV"],
    maxFileSizeMB: 20,
    heading: "Online CSV Editor",
    metaDescription:
      "Edit CSV files online in a spreadsheet-style table. Change cells, add or remove rows and columns, adjust the delimiter, then download the updated CSV.",
    keywords: [
      "csv editor",
      "csv editor online",
      "free csv editor",
      "csv editor free",
      "csv viewer online",
      "online csv editor",
      "csv online editor",
      "edit csv online",
      "edit csv file online",
      "edit csv files online",
    ],
    privacyNote: "Parsing and editing run locally in your browser.",
    faqs: [
      {
        question: "How do I edit a CSV file online?",
        answer:
          "Open your CSV file in this online CSV editor, change cells in the table, add or remove rows and columns, then download the updated CSV. The first row is treated as the header.",
      },
      {
        question: "Which delimiters does the online CSV editor support?",
        answer: "Comma, semicolon and tab. The delimiter is detected automatically when you open a file and you can change it before downloading.",
      },
      {
        question: "Are quotes and commas inside cells handled?",
        answer: "Yes. Cells containing the delimiter, quotes or line breaks are escaped correctly when you download the CSV.",
      },
      {
        question: "Is there a size limit?",
        answer: "The editor supports files up to 5,000 rows so the table stays responsive.",
      },
    ],
    relatedSlugs: ["txt-editor", "docx-editor"],
  },

  // ---------------- VIDEO & AUDIO ----------------
  {
    slug: "video-trimmer",
    name: "Video Trimmer",
    shortDescription: "Trim a video to a specific start and end time.",
    description: "Preview a local video, select the start and end times, and export the trimmed result.",
    category: "video-audio",
    icon: Scissors,
    status: "available",
    acceptedFormats: ["MP4", "WebM"],
    maxFileSizeMB: 300,
    keywords: ["trim video online", "cut video"],
    privacyNote: "Processing runs locally using ffmpeg.wasm. Large files can be slow and memory-intensive.",
    faqs: [
      {
        question: "Why is trimming sometimes slightly off?",
        answer:
          "By default the clip is cut without re-encoding, which is very fast but can only start on a keyframe. Turn on \"Frame-accurate\" to re-encode the video for an exact cut, at the cost of speed.",
      },
      {
        question: "Is my video uploaded anywhere?",
        answer:
          "No. ffmpeg runs inside your browser, so the video never leaves your device. The ffmpeg engine itself (about 30 MB) is downloaded the first time you use a video tool.",
      },
      {
        question: "What file sizes work best?",
        answer:
          "Everything is held in your device's memory, so short clips and files under a few hundred MB work best. Very large files may fail on low-memory devices.",
      },
    ],
    relatedSlugs: ["video-converter", "audio-extractor"],
  },
  {
    slug: "video-converter",
    name: "Video Converter & Compressor",
    shortDescription: "Convert and compress video files in your browser.",
    description: "Convert between supported video formats and compress file size with quality controls.",
    category: "video-audio",
    icon: Video,
    status: "available",
    acceptedFormats: ["MP4", "WebM"],
    maxFileSizeMB: 300,
    keywords: ["video converter online", "compress video"],
    privacyNote: "Processing runs locally using ffmpeg.wasm and can be CPU and memory intensive.",
    faqs: [
      {
        question: "How do I make a video smaller?",
        answer:
          "Choose \"Smallest file\" quality and a lower resolution such as 480p. Lower resolution has the biggest effect on file size.",
      },
      {
        question: "Why is conversion slow?",
        answer:
          "The video is re-encoded on your own device with a single-threaded browser build of ffmpeg, so long or high-resolution videos can take several minutes.",
      },
      {
        question: "Which formats are supported?",
        answer: "You can convert MP4 and WebM videos to either MP4 (H.264) or WebM (VP8).",
      },
    ],
    relatedSlugs: ["video-trimmer", "audio-extractor"],
  },
  {
    slug: "audio-extractor",
    name: "Audio Extractor",
    shortDescription: "Extract audio from a video and download it as MP3, M4A or WAV.",
    description: "Extract audio from an MP4 or WebM video, choose MP3, M4A or WAV, preview the result and download the audio file.",
    category: "video-audio",
    icon: AudioLines,
    status: "available",
    acceptedFormats: ["MP4", "WebM"],
    maxFileSizeMB: 300,
    keywords: [
      "audio extractor",
      "audio extractor online",
      "free audio extractor online",
      "extract audio from video",
      "extract audio from video online free",
      "audio extractor from video online free",
      "audio from video",
      "separate audio from video",
      "extract music from video",
      "sound extractor",
      "audio extraction tool",
      "video to mp3",
    ],
    heading: "Audio Extractor – Extract Audio from Video Online",
    metaDescription:
      "Free online audio extractor: extract audio from an MP4 or WebM video, choose MP3, M4A or WAV, preview the result and download it. Runs in your browser.",
    privacyNote: "Processing runs locally using ffmpeg.wasm.",
    faqs: [
      {
        question: "How do I get audio from a video online?",
        answer:
          "Upload an MP4 or WebM file to this online audio extractor, pick MP3, M4A or WAV, and click Extract audio. You can listen to the preview and then download the audio from the video as a separate file.",
      },
      {
        question: "Which audio formats can I export?",
        answer: "MP3 and M4A (AAC) at 192 kbps, or lossless WAV, which is much larger.",
      },
      {
        question: "Which video formats can I use with this audio extractor?",
        answer: "You can extract audio from MP4 or WebM video files up to 300 MB.",
      },
      {
        question: "What if the video has no sound?",
        answer: "The tool will report an error because there is no audio track to extract.",
      },
      {
        question: "Is my video uploaded anywhere?",
        answer: "No. The audio is extracted in your browser using ffmpeg.wasm and never leaves your device.",
      },
    ],
    relatedSlugs: ["video-trimmer", "video-converter"],
  },
  {
    slug: "youtube-thumbnail",
    name: "YouTube Thumbnail Viewer",
    shortDescription: "View and download available thumbnails from a YouTube video.",
    description:
      "Paste a YouTube video URL or ID to view its available thumbnail resolutions and open or download them.",
    category: "video-audio",
    icon: Film,
    status: "available",
    acceptedFormats: ["YouTube URL or video ID"],
    maxFileSizeMB: 0,
    heading: "YouTube Thumbnail Viewer",
    metaDescription:
      "View available YouTube video thumbnail resolutions using a URL or ID. Open an image full-size or save it from your browser.",
    keywords: [
      "youtube thumbnail downloader",
      "youtube thumbnail downloader online",
      "youtube thumbnail download free",
      "youtube thumbnail viewer",
      "youtube video thumbnail viewer",
    ],
    privacyNote:
      "This tool only parses the URL you paste and links to thumbnail images already published by YouTube. No video is downloaded and nothing is uploaded.",
    faqs: [
      {
        question: "How do I use this YouTube thumbnail viewer?",
        answer:
          "Paste a standard watch URL (youtube.com/watch?v=...), short youtu.be link, Shorts URL, embed URL or 11-character video ID, then select View thumbnails.",
      },
      {
        question: "Why is the highest resolution thumbnail missing?",
        answer:
          "Not every video has a maxresdefault (1280×720) thumbnail generated by YouTube. When it's unavailable, use one of the other available resolutions shown.",
      },
      {
        question: "Can I download thumbnails for any video?",
        answer:
          "This tool links to the thumbnail images YouTube already serves publicly for a video. It does not download or convert the video itself, and availability still depends on YouTube.",
      },
    ],
    relatedSlugs: ["video-trimmer"],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function getAvailableTools(): ToolDefinition[] {
  return tools.filter((tool) => tool.status === "available");
}

export function getToolsByCategory(category: ToolCategory): ToolDefinition[] {
  return tools.filter((tool) => tool.category === category);
}

export function getPopularTools(): ToolDefinition[] {
  return tools.filter((tool) => tool.popular);
}

export function getToolSearchIndex(): ToolSearchEntry[] {
  return tools.map(({ slug, name, shortDescription, status, keywords }) => ({
    slug,
    name,
    shortDescription,
    status,
    keywords,
  }));
}

export function getRelatedTools(tool: ToolDefinition): ToolDefinition[] {
  return tool.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => !!t && t.status === "available");
}

const seoTitles: Record<string, string> = {
  "audio-extractor": "Audio Extractor – Extract Audio from Video Free",
  "docx-editor": "Free Online DOCX Editor – Edit Word Files",
  "image-resizer": "Resize Image Online Free – Pixels & Presets",
  "organize-pdf": "Rotate & Reorder PDF Pages Online Free",
  "csv-editor": "Online CSV Editor – Edit CSV Files Free",
  "image-converter": "Convert JPG, PNG & WebP Online Free",
  "image-cropper": "Crop Image Online Free – Custom & Preset Ratios",
  "pdf-to-images": "Convert PDF to JPG or PNG Online Free",
  "photo-editor": "Free Online Photo Editor – Brighten, Crop & Adjust",
  "image-to-pdf": "Images to PDF – Convert JPG & PNG to PDF Free",
  "pdf-text-extractor": "Extract Text from PDF Online Free (with OCR)",
  "pdf-editor": "PDF Editor Online Free – Edit & Sign PDF",
  "txt-editor": "Free Online Text Editor – Edit TXT Files",
  "signature-maker": "Free Signature Maker – Transparent PNG",
  "split-pdf": "PDF Splitter Free – Split PDF Pages Online",
  "word-to-pdf": "Word to PDF Converter Online Free",
  "youtube-thumbnail": "YouTube Thumbnail Viewer Online",
  "image-to-text": "Image to Text Converter Online Free",
  "video-trimmer": "Trim Video Online Free in Your Browser",
};

export function getToolSeoTitle(tool: ToolDefinition): string {
  return seoTitles[tool.slug] ?? tool.name;
}
