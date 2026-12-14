// Which guides explain how to use which tool. Slugs must exist in lib/blog (checked at render time:
// anything missing is skipped), so a typo here can never produce a broken link.
export const toolGuides: Record<string, string[]> = {
  "merge-pdf": ["how-to-merge-pdf-files", "are-online-pdf-tools-safe", "free-pdf-tool-limits-compared"],
  "compress-pdf": ["how-to-reduce-pdf-file-size", "how-to-compress-pdf-for-email-and-applications"],
  "split-pdf": ["how-to-split-a-pdf"],
  "word-counter": ["word-count-and-character-limits"],
  "invoice-generator": ["how-to-write-an-invoice", "invoice-vs-quotation-vs-proposal"],
  "quotation-generator": ["how-to-write-a-quotation-or-estimate", "invoice-vs-quotation-vs-proposal"],
  "proposal-generator": ["how-to-write-a-business-proposal", "invoice-vs-quotation-vs-proposal"],
  "flip-image": ["how-to-rotate-or-flip-an-image"],
  "rotate-image": ["how-to-rotate-or-flip-an-image"],
  "resize-image": ["how-to-resize-a-photo", "resize-photo-for-passport-photo-upload"],
  "vat-calculator": ["how-to-add-vat-or-sales-tax"],
};
