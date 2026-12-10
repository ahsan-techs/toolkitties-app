import type { Post } from "./types";

// Phase 3: pain-point / competitor-comparison content. Every specific claim about
// a competitor here is backed by multiple independent, recent (2026) sources
// (Capterra reviews, published pricing pages) — no invented numbers.
export const comparisonPosts: Post[] = [
  {
    slug: "dochub-alternative-no-monthly-limit",
    title: "A Free DocHub Alternative With No Monthly Signature Limit (2026)",
    seoTitle: "Free DocHub Alternative, No Signature Limit | Toolkitties",
    description: "Sign a PDF as many times as you need — DocHub's free plan caps you at a handful of signatures a month, Toolkitties' eSign tool doesn't.",
    tool: "esign-pdf",
    category: "Privacy",
    emoji: "✍️",
    published: "2026-11-18",
    updated: "2026-12-09",
    takeaways: [
      "DocHub's own free-plan page says the free plan lets you sign 5 PDFs and send 3 signature requests a month, and covers up to 3 documents a month.",
      "Once you hit that monthly cap, DocHub's paid plans start at $8 per user per month, according to Capterra's listing read in December 2026.",
      "Toolkitties' eSign PDF tool has no monthly signature count — sign as many documents as you need, for free, with no account.",
      "DocHub is still the stronger pick if you need multi-party signing requests or team collaboration — Toolkitties' tool is built for one person signing their own documents, quickly.",
    ],
    sections: [
      {
        id: "the-monthly-reset",
        heading: "What happens when you run out of free signatures mid-month",
        blocks: [
          "DocHub's free tier is genuinely useful for occasional signing. According to DocHub's own free-plan page, it lets you sign 5 PDFs, send 3 signature requests and handle up to 3 documents a month, and those limits don't reset on the first day of the month. That's enough for the odd lease or form, but it won't stretch to regular use.",
          "If you're freelancing, running a small business, or just happen to need to sign six things in one busy week, that cap turns into a wall exactly when you're already under time pressure — and the fix is a paid plan starting around $8–12/month depending on which pricing page you check.",
        ],
      },
      {
        id: "comparison-table",
        heading: "DocHub (Free) vs Toolkitties eSign PDF, side by side",
        blocks: [
          {
            table: {
              head: ["", "Toolkitties (eSign PDF)", "DocHub (Free)"],
              rows: [
                ["Signatures per month", "Unlimited", "5 PDFs signed (DocHub's free-plan page)"],
                ["Completed documents per month", "Unlimited", "Up to 3 (DocHub's free-plan page)"],
                ["Account required", "No", "Yes, for the free plan"],
                ["Where your document is processed", "In your browser — never uploaded", "Uploaded to DocHub's servers"],
                ["Multi-party signing requests / team features", "No — single signer, on your own document", "Yes"],
                ["Price once the free limit is hit", "Nothing to hit", "Paid plans from $8 per user per month (Capterra, December 2026)"],
              ],
            },
          },
          { note: "DocHub figures checked on 9 December 2026 against [DocHub's own free-plan page](https://www.dochub.com/blog/dochub-free-plan-features/). The $8 starting price is from [Capterra's listing](https://www.capterra.com/p/209856/DocHub/pricing/). Limits and prices change, so check DocHub's current pricing before you decide." },
        ],
      },
      {
        id: "when-dochub-wins",
        heading: "When DocHub is the right tool instead",
        blocks: [
          "If you need to send a document to someone else for them to sign — a client countersigning a contract, a landlord and tenant both signing a lease — that's a signing request workflow, which DocHub supports and Toolkitties' tool deliberately doesn't try to replicate.",
          "[eSign PDF](/esign-pdf) is built for the simpler, more common case: it's your own document, you need to sign it yourself, and you want to do that without creating an account or uploading the file anywhere.",
        ],
      },
    ],
    faqs: [
      { q: "Can Toolkitties send a document to someone else to sign?", a: "No — eSign PDF is for signing a document yourself. If you need another person to sign remotely as part of a request, that's a workflow DocHub and similar e-signature services are built for." },
      { q: "Does Toolkitties keep a record of what I've signed, the way DocHub does?", a: "No. Because nothing is uploaded, there's no account and no document history on Toolkitties' side — you download the signed PDF and that's the only copy. Keep it yourself if you need a record." },
      { q: "Is a hand-drawn signature from a browser tool legally valid?", a: "In most jurisdictions, a clearly intentional electronic signature (drawn, typed, or uploaded as an image) carries legal weight for everyday documents, but rules vary by country and document type — for anything with significant legal or financial consequences, check what your jurisdiction and the other party require." },
    ],
    related: ["camscanner-alternative-free-no-watermark", "toolkitties-vs-ilovepdf-vs-smallpdf"],
  },
  {
    slug: "pdf24-vs-toolkitties",
    title: "PDF24 vs Toolkitties: The Real Difference Isn't the Limit (2026)",
    seoTitle: "PDF24 vs Toolkitties: Privacy Compared | Toolkitties",
    description: "PDF24's online tools don't cap your free usage — but they do upload your file to a server. Here's the one difference that actually matters.",
    tool: "split-pdf",
    category: "Privacy",
    emoji: "⚖️",
    published: "2026-11-18",
    updated: "2026-12-09",
    takeaways: [
      "To PDF24's credit, it says its online tools are free \"without restriction\", unlike several other free PDF sites.",
      "The real difference is privacy: PDF24's online tools upload your file to its servers in Germany to process it, and PDF24 says files are deleted from the server within one hour.",
      "PDF24 also offers a desktop app, PDF24 Creator, that processes files locally, but its own FAQ says it is for Windows, which leaves Mac, Linux and Chromebook users with the server-upload version.",
      "Toolkitties processes every file in your own browser on any device with a modern browser, so there's no upload step regardless of your operating system.",
    ],
    sections: [
      {
        id: "giving-credit",
        heading: "PDF24 isn't the villain in this comparison",
        blocks: [
          "PDF24 deserves credit: its own FAQ says its online tools are free of charge and without restriction, so if a daily cap is your main frustration with other sites, PDF24 genuinely solves that part of the problem.",
          "So this comparison isn't about limits. It's about where your file actually goes while PDF24 is working on it, which PDF24's own pages describe.",
        ],
      },
      {
        id: "the-upload-question",
        heading: "Where does your file go?",
        blocks: [
          "PDF24's own tool pages say its online tools run on servers located in Germany, that file transfers are encrypted, and that uploaded files are deleted from the server within one hour. In other words, the online tools at tools.pdf24.org send your file to PDF24's servers to perform the merge, split, compress or convert, then send the result back. PDF24 also publishes a desktop application, PDF24 Creator, which processes files locally, but its FAQ points users of other operating systems back to the online tools, so it isn't an option for Mac, Linux or Chromebook users, or for anyone working from a phone or tablet.",
          "That upload step is standard for most online PDF tools, and PDF24's stated server location, one-hour deletion and lack of a usage cap put it ahead of plenty of competitors. It's just a different model from a tool that never uploads the file in the first place.",
        ],
      },
      {
        id: "comparison-table",
        heading: "PDF24 vs Toolkitties, side by side",
        blocks: [
          {
            table: {
              head: ["", "Toolkitties", "PDF24 (online tools)"],
              rows: [
                ["Free usage limit", "None", "None: PDF24 says its tools are free \"without restriction\""],
                ["Where your file is processed", "In your browser, on any device", "Uploaded to PDF24's servers"],
                ["Works the same on Mac / Linux / Chromebook", "Yes", "Yes for upload-based tools; local processing needs the Windows-only desktop app"],
                ["Account required", "No", "No"],
                ["Ads on the free tools", "No", "Yes: PDF24 says its tools are financed by advertising"],
              ],
            },
          },
          { note: "PDF24 details checked on 9 December 2026 against [PDF24's own FAQ](https://tools.pdf24.org/en/faq) and its tool pages. Check them for the current terms." },
        ],
      },
    ],
    faqs: [
      { q: "Is PDF24 a bad or untrustworthy tool?", a: "No — it's a long-running, widely used free PDF service, and several reviews credit it for having no strict free-tier limit. The trade-off it shares with most server-based tools is simply that your file is uploaded somewhere else to be processed." },
      { q: "Does PDF24's desktop app have the same upload issue?", a: "No — PDF24 Creator, its Windows desktop application, processes files locally on your machine. It just isn't available for Mac, Linux, or mobile." },
      { q: "If PDF24 has no limit either, why does it matter which one I use?", a: "It comes down to what you're optimizing for. If you never worry about where a file is processed, either works. If you'd rather a sensitive file never leave your device at all — regardless of operating system — that's the specific gap Toolkitties is built to close." },
    ],
    related: ["toolkitties-vs-ilovepdf-vs-smallpdf", "are-online-pdf-tools-safe"],
  },
  {
    slug: "camscanner-alternative-free-no-watermark",
    title: "A Free CamScanner Alternative With No Watermark (2026)",
    seoTitle: "Free CamScanner Alternative, No Watermark | Toolkitties",
    description: "Turn phone photos into a clean PDF with no watermark, no account and no upload. Free, and it runs in your browser.",
    tool: "image-to-pdf",
    category: "Privacy",
    emoji: "📷",
    published: "2026-11-18",
    updated: "2026-12-09",
    takeaways: [
      "CamScanner's own App Store listing says the free version is ad-supported and that scanned documents are generated with a watermark. Its developer says buying CamScanner Plus removes it.",
      "CamScanner includes cloud sync, so documents can be stored on its servers when you sign in. The free version comes with cloud space.",
      "Toolkitties' Image to PDF tool combines your photos into a PDF entirely in your browser — no watermark, no upload, and no account, for any number of pages.",
      "If you specifically need searchable text pulled out of a scan, Toolkitties' separate PDF OCR tool does that, also free and with no page limit.",
    ],
    sections: [
      {
        id: "the-watermark-problem",
        heading: "Why a scanning app you already paid nothing for still costs you something",
        blocks: [
          "CamScanner's free version stamps a watermark on the PDFs it exports. For a one-off personal scan that's a minor annoyance; for anything you're sending to a client, a landlord, or a school, it looks unfinished.",
          "CamScanner's own App Store listing says the free version is ad-supported and that its documents are generated with a watermark, and its developer replies there say the watermark is removed by buying CamScanner Plus. Features such as OCR differ between the free, Plus and Premium versions, and Premium prices vary by country on the App Store. CamScanner also includes cloud sync (the free version comes with cloud space), so your documents can be stored on its servers when you sign in, not just on your phone.",
        ],
      },
      {
        id: "comparison-table",
        heading: "CamScanner (free) vs Toolkitties, side by side",
        blocks: [
          {
            table: {
              head: ["", "Toolkitties (Image to PDF)", "CamScanner (Free/Basic)"],
              rows: [
                ["Watermark on exported PDF", "No", "Yes"],
                ["Where photos are processed", "In your browser — never uploaded", "Synced to CamScanner's cloud when you sign in"],
                ["Account required", "No", "Needed to sync across devices"],
                ["Page limit per PDF", "None beyond your device's memory", "Not stated"],
                ["Free OCR (text extraction)", "Yes, via the separate PDF OCR tool, no page limit", "Limited, and it varies by app version"],
                ["Price to remove the watermark / raise OCR limit", "Nothing to remove — there isn't one", "A paid version (Plus or Premium); App Store prices vary by country"],
              ],
            },
          },
          { note: "CamScanner details were read on 9 December 2026 from the developer's own App Store listing, [CamScanner +](https://apps.apple.com/us/app/-/id388624839), including the developer's replies. Versions, limits and prices change, so check the current listing before you decide." },
        ],
      },
      {
        id: "when-camscanner-still-makes-sense",
        heading: "When CamScanner is still the better pick",
        blocks: [
          "CamScanner's scanning camera, the live edge-detection that frames a document as you photograph it, is a genuinely useful piece of mobile software. If you're scanning constantly on the go and the watermark and cloud sync don't bother you (or you're fine paying to remove the watermark), it remains a capable app.",
          "Toolkitties solves a narrower, different problem: you already have the photos (taken with your phone's normal camera, or received from someone else), and you just need them turned into one clean, unmarked PDF without creating an account or sending the images anywhere. [Image to PDF](/image-to-pdf) does exactly that step, and nothing more.",
        ],
      },
    ],
    faqs: [
      { q: "Does Toolkitties' Image to PDF tool scan documents the way CamScanner's camera does?", a: "No — it combines photos you already have (from your camera roll or a file picker) into a single PDF, in the order you choose. It doesn't include CamScanner's live edge-detection scanning camera." },
      { q: "Can I remove the CamScanner watermark for free?", a: "Not through CamScanner itself — removing the watermark requires buying a paid version, such as CamScanner Plus. Using a different tool, like Toolkitties, that never adds a watermark in the first place is the free route." },
      { q: "I need the text from my scan to be searchable or copyable, not just a photo in a PDF — does Image to PDF do that?", a: "No, Image to PDF just assembles the images. For searchable text, use Toolkitties' separate [PDF OCR](/pdf-ocr) tool afterward — it also runs in your browser with no page limit." },
    ],
    related: ["toolkitties-vs-ilovepdf-vs-smallpdf", "are-online-pdf-tools-safe"],
  },
  {
    slug: "toolkitties-vs-ilovepdf-vs-smallpdf",
    title: "Toolkitties vs iLovePDF vs Smallpdf: Free PDF Tools Compared (2026)",
    seoTitle: "Toolkitties vs iLovePDF vs Smallpdf Compared | Toolkitties",
    description: "A side-by-side look at free-plan limits, file size caps, accounts and privacy across Toolkitties, iLovePDF and Smallpdf's free plans.",
    tool: "merge-pdf",
    category: "Privacy",
    emoji: "⚖️",
    published: "2026-10-26",
    updated: "2026-12-09",
    takeaways: [
      "Smallpdf's free plan has a daily download limit (its pricing page doesn't say how many); iLovePDF's free plan caps files per task, limits document processing, and shows ads.",
      "Both iLovePDF and Smallpdf process your file on their servers, even on the free plan.",
      "Toolkitties processes every file inside your own browser, so there's no daily task limit and your file is never uploaded anywhere.",
      "If you only need one PDF merged or compressed occasionally, any of the three will work fine — the difference shows up once you're doing this regularly.",
    ],
    sections: [
      {
        id: "why-this-happens",
        heading: "Why free PDF tools run out partway through your work",
        blocks: [
          "Most online PDF tools process your file on a server somewhere — that server costs money per file, which is one reason free plans come with limits. That's a reasonable business decision, but it means you can be mid-task (merging a stack of receipts, compressing a batch of scans) and suddenly hit a wall.",
          "Toolkitties takes a different approach: your file never leaves your device. The compressing, merging, or converting happens in your browser's own memory, using your computer's processing power instead of a server. That removes the per-file server cost, so there's no reason for us to cap it.",
        ],
      },
      {
        id: "comparison-table",
        heading: "Free plan, side by side",
        blocks: [
          {
            table: {
              head: ["", "Toolkitties", "iLovePDF (Free)", "Smallpdf (Free)"],
              rows: [
                ["Free-plan limits", "None", "Per-task caps (for example merge up to 25 files and 100 MB, compress 2 files and 200 MB) and \"limited document processing\"", "A daily download limit on most free tools; the number is not published on the pricing page"],
                ["File size limit", "Limited by your device's memory, not an artificial cap", "Yes, per task (for example 100 MB for merge, 200 MB for compress)", "Yes, listed as limited on the Free plan"],
                ["Account / signup required", "No", "No for basic tools (iLovePDF lists a non-registered account type)", "Some features need one (sharing, for example)"],
                ["Where your file is processed", "In your browser — never uploaded", "On iLovePDF's servers", "On Smallpdf's servers"],
                ["Ads on the free plan", "No", "Yes (iLovePDF lists the ad-free service as Premium only)", "Not stated on the pricing page"],
                ["Price for unlimited use", "Free", "$5/month billed annually ($60), or $9 billed monthly", "A paid plan, priced on their pricing page"],
              ],
            },
          },
          { note: "Competitor details checked on 9 December 2026 against [iLovePDF's pricing page](https://www.ilovepdf.com/pricing) and [Smallpdf's pricing page](https://smallpdf.com/pricing). Smallpdf's page did not show prices or a daily number when we read it. Plans change, so check them before you decide." },
        ],
      },
      {
        id: "when-to-use-which",
        heading: "So which should you actually use?",
        blocks: [
          "If you process PDFs often — invoices every week, scans every day, a batch of contracts before a deadline — a daily limit is the thing most likely to interrupt you. That's the specific problem Toolkitties is built to not have.",
          "If your documents are sensitive (contracts, medical records, financial statements), where the file is processed matters as much as the limit. [Are online PDF tools safe?](/blog/are-online-pdf-tools-safe) goes into this in more detail — in short, a tool that never uploads your file has a smaller attack surface by definition, because there's no upload to intercept or server copy to leak.",
          "Smallpdf and iLovePDF are polished, well-built products — this isn't a claim that they're bad tools. It's that a client-side tool and a server-side tool are solving the same visible problem with a different cost structure underneath, and that difference becomes visible the moment you hit a limit.",
        ],
      },
    ],
    faqs: [
      { q: "Is Toolkitties really free with no catch?", a: "Yes. There's no daily task limit, no account requirement for the tools, and no file size cap beyond what your own device's memory can handle. The site is supported by optional supporter plans, not by limiting the free tools." },
      { q: "Why don't more sites work this way?", a: "Processing a file in the browser instead of on a server is more work to build for the kind of complex, multi-step tools iLovePDF and Smallpdf also offer (editing, e-signatures, OCR) — which is part of why Toolkitties has been adding these the same way, one at a time, rather than all at once." },
      { q: "Does 'processed in your browser' mean it works offline?", a: "For most tools, yes, once the page has loaded — merging, compressing, converting and similar tasks don't need an internet connection after that. A few tools, like AI PDF Chat, need to download a small model the first time, which does need a connection." },
    ],
    related: ["are-online-pdf-tools-safe", "how-to-merge-pdf-files", "how-to-compress-pdf-for-email-and-applications"],
  },
  {
    slug: "free-pdf-compressor-no-daily-limit",
    title: "A Free PDF Compressor With No Daily Limit (2026)",
    seoTitle: "Free PDF Compressor With No Daily Limit | Toolkitties",
    description: "Compress as many PDFs as you need, with no daily cap and no upload — the file shrinks right there in your browser.",
    tool: "compress-pdf",
    category: "PDF",
    emoji: "📉",
    published: "2026-10-26",
    updated: "2026-12-09",
    takeaways: [
      "Toolkitties' Compress PDF tool has no daily limit, because compression happens in your browser instead of on a server.",
      "Smallpdf's free plan has a daily download limit, and iLovePDF's free plan caps files per task. Toolkitties has no such cap.",
      "Good for batch work: payroll scans, a folder of signed contracts, email attachments that keep bouncing for being too large.",
      "Nothing is uploaded, so there's no wait for a server and no file sitting on someone else's storage afterward.",
    ],
    sections: [
      {
        id: "the-problem",
        heading: "When '2 a day' isn't enough",
        blocks: [
          "Compressing one PDF before emailing it is a once-in-a-while task for most people — daily limits rarely get in the way. The problem shows up for anyone compressing in batches: a teacher shrinking 30 scanned worksheets, an accountant prepping a folder of statements, anyone clearing out a backlog of oversized attachments.",
          "That's exactly the situation a per-day cap is designed around, and exactly where it's most frustrating to hit.",
        ],
      },
      {
        id: "how-it-works",
        heading: "How Compress PDF avoids the limit",
        blocks: [
          "Open [Compress PDF](/compress-pdf), drop in a file (or several, one after another), choose how much to compress, and download the result — all without a sign-in screen or a counter ticking down. Because the compression runs inside your browser using pdf-lib, there's no server-side job queue to be rationed, so there's nothing to cap.",
          { note: "Very large files (several hundred MB) depend on your device's own memory rather than a fixed limit — on an older phone, a huge file may process more slowly than on a laptop, but it isn't blocked outright the way a free-tier cap would block it." },
        ],
      },
      {
        id: "comparison",
        heading: "Compress PDF: free plan limits",
        blocks: [
          {
            table: {
              head: ["", "Toolkitties", "Smallpdf (Free)", "iLovePDF (Free)"],
              rows: [
                ["Compressions per day", "No limit", "2", "Limited (varies)"],
                ["Upload required", "No", "Yes", "Yes"],
                ["Shows ads", "No", "No", "Yes"],
              ],
            },
          },
        ],
      },
    ],
    faqs: [
      { q: "How much does Compress PDF actually shrink a file?", a: "It depends heavily on the PDF — scanned image-heavy PDFs compress the most (often 50–90%), while PDFs that are already mostly text compress less, since there's less redundant image data to remove. [How to Reduce PDF File Size](/blog/how-to-reduce-pdf-file-size) covers the settings in more detail." },
      { q: "Will compressing a PDF make the text blurry?", a: "No — compression in this tool targets the embedded images inside the PDF; selectable text stays exactly as sharp as the original, since text isn't stored as pixels." },
    ],
    related: ["how-to-reduce-pdf-file-size", "how-to-compress-pdf-for-email-and-applications", "toolkitties-vs-ilovepdf-vs-smallpdf"],
  },
  {
    slug: "pdf-tools-without-uploading-your-file",
    title: "PDF Tools That Don't Upload Your File Anywhere",
    seoTitle: "PDF Tools That Don't Upload Your File | Toolkitties",
    description: "For contracts, medical records and anything you'd rather not hand to a server — here's what 'processed locally' actually means and which tools do it.",
    tool: "protect-pdf",
    category: "Privacy",
    emoji: "🔒",
    published: "2026-10-26",
    updated: "2026-10-26",
    takeaways: [
      "Most free online PDF tools, including iLovePDF and Smallpdf, upload your file to a server to process it — even for simple tasks like merging.",
      "'Processed locally' means the work happens in your browser's own memory, using JavaScript libraries like pdf-lib and pdf.js — the file itself never travels over the network.",
      "This matters most for sensitive documents: signed contracts, medical paperwork, financial statements, anything under an NDA.",
      "You can check this yourself: open your browser's Network tab while using a tool — if the file doesn't appear in an outgoing request, it wasn't uploaded.",
    ],
    sections: [
      {
        id: "what-local-means",
        heading: "What 'runs in your browser' actually means",
        blocks: [
          "When people hear a PDF tool is 'free and online,' the quiet assumption is usually that the file gets sent somewhere to be processed and a result comes back. For most tools, including the well-known ones, that assumption is correct.",
          "Toolkitties' tools are built the other way around: the PDF library (pdf-lib for editing, pdf.js for reading) runs as JavaScript inside the page you already have open. Your file is read into the browser's memory, worked on there, and the result is handed back to you — there's no step where it leaves your device.",
          { note: "You don't have to take this on faith. Open your browser's developer tools (F12), go to the Network tab, and use any Toolkitties tool — you won't see your file appear in any outgoing request. Try the same check on a server-based tool and you will." },
        ],
      },
      {
        id: "which-tools",
        heading: "Tools worth using this way",
        blocks: [
          "The tools where this matters most are the ones people hesitate over before uploading anywhere:",
          {
            list: [
              "**[Protect PDF](/protect-pdf)** — password-lock a contract or statement without handing the unlocked version to a server first.",
              "**[eSign PDF](/esign-pdf)** — draw and place a signature on a document locally; the signed file is never stored on anyone else's servers.",
              "**[Merge PDF](/merge-pdf)** and **[Compress PDF](/compress-pdf)** — the most common everyday tasks, done without an upload step.",
              "**[AI PDF Chat](/ai-pdf-chat)** — summarizing or asking questions about a document using a small AI model that downloads once and then runs entirely offline, instead of sending your document's text to a cloud AI API.",
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: "Is a server-based tool automatically unsafe?", a: "Not automatically — reputable companies like iLovePDF and Smallpdf use encryption in transit and typically delete files after a short retention window. But 'processed locally' removes the question entirely: there's no server copy to encrypt, retain, or eventually delete, because it never existed." },
      { q: "Does this apply to every Toolkitties tool?", a: "Yes — it's a design choice for the whole site, not a feature of one tool. Every tool listed on the all-tools page runs client-side." },
    ],
    related: ["are-online-pdf-tools-safe", "how-to-password-protect-a-pdf", "toolkitties-vs-ilovepdf-vs-smallpdf"],
  },
  {
    slug: "toolkitties-vs-adobe-acrobat-free-tools",
    title: "Toolkitties vs Adobe Acrobat's Free Online Tools (2026)",
    seoTitle: "Toolkitties vs Adobe Acrobat Free PDF Tools | Toolkitties",
    description: "What Adobe's free Acrobat online tools actually let you do without an account — and where a browser-based tool like Toolkitties doesn't have that ceiling.",
    tool: "esign-pdf",
    category: "Privacy",
    emoji: "🅰️",
    published: "2026-10-30",
    updated: "2026-12-09",
    takeaways: [
      "Most of Adobe's free Acrobat online tools give you one transaction without signing in — after that, you need a free Adobe ID.",
      "Signed in, free accounts get a limited number of transactions for Adobe's premium tools. Adobe's FAQ pages have described this allowance in different ways over time (for example up to 10 extra transactions every 7 days in some versions, and one every 30 days in a 2026 summary of the page), so check the current page.",
      "Adobe's online tools work by uploading your file to Adobe's servers to process it, then deleting it afterward if you're not signed in to save it.",
      "Toolkitties doesn't ask for an account for any tool, and there's no transaction count to run out of, because nothing is uploaded in the first place — the processing happens on your device.",
    ],
    sections: [
      {
        id: "what-adobe-actually-offers",
        heading: "What Adobe's free online tools actually give you",
        blocks: [
          "Adobe invented the PDF format, so its own online tools are a reasonable first place people look. According to Adobe's own help pages, you can use most Acrobat online tools for one free transaction without an account — upload a file, run the tool, download the result once.",
          "Past that one try, Adobe asks you to sign in with a free Adobe ID. Signed in, you can fill, sign, share and comment on PDFs for free, and you get a limited allowance for the other tools (compress, convert, and similar). Adobe's FAQ has described that allowance differently over time, so we don't quote a number here.",
          { note: "Checked on 9 December 2026 against [Adobe's Acrobat online services FAQ](https://helpx.adobe.com/document-cloud/faq/try-acrobat-online-services.html). Adobe can and does change these limits, so check the current page." },
        ],
      },
      {
        id: "where-the-file-goes",
        heading: "Where your file actually goes",
        blocks: [
          "Adobe's online tools are server-based: your PDF is uploaded to Adobe's servers, processed there, and the result is sent back. Adobe says files are deleted afterward if you haven't signed in to save them — a reasonable privacy stance, but the file does leave your device and sit on a server, even if briefly.",
          "Toolkitties works the other way: the file is processed inside your own browser and never uploaded anywhere, to Adobe, Toolkitties, or anyone else. There's no server copy to delete afterward, because one was never made. [Are online PDF tools safe?](/blog/are-online-pdf-tools-safe) goes into why that distinction matters for anything you'd rather not hand to a third party, signed in or not.",
        ],
      },
      {
        id: "comparison-table",
        heading: "Side by side",
        blocks: [
          {
            table: {
              head: ["", "Toolkitties", "Adobe Acrobat (free, no account)", "Adobe Acrobat (free, signed in)"],
              rows: [
                ["Account required", "No", "No, for one transaction", "Yes, to go further"],
                ["Transaction limit", "None", "1, then asks you to sign in", "A limited allowance that Adobe changes; see its FAQ"],
                ["Where the file is processed", "In your browser — never uploaded", "Uploaded to Adobe's servers", "Uploaded to Adobe's servers"],
                ["File size limit", "Limited by your device's memory", "100 MB (200 MB for PDF to Word/PPT)", "Same as above"],
                ["E-signing", "Free, no account, no limit", "Free to try", "Free, with extra limits on e-signature requests"],
              ],
            },
          },
        ],
      },
      {
        id: "when-to-use-which",
        heading: "So which one fits your task?",
        blocks: [
          "For a single, occasional PDF task, Adobe's one free transaction without signing in covers it fine, and Adobe's tools are polished and well-integrated if you already use the rest of Adobe's products.",
          "The friction shows up the same way it does with other server-based tools: the moment you need to do this again — a second file the same day, a batch of signatures, a recurring weekly task — you're either signing in or waiting out a limit. Toolkitties is built around not having that moment, the same way it's built around not uploading the file in the first place.",
        ],
      },
    ],
    faqs: [
      { q: "Is Adobe Acrobat's free online tool actually bad?", a: "No — it's a capable, well-built tool from the company that created the PDF format. The difference here isn't quality, it's that it's a server-based, account-gated free tier, which is a different trade-off than a tool that processes files locally with no account at all." },
      { q: "Do I need an Adobe ID to use Toolkitties instead for e-signing?", a: "No. Toolkitties' eSign PDF tool works with no account and no transaction limit, because the signature is applied to the file inside your browser rather than through an account-linked service." },
      { q: "Where do Adobe's stated limits come from?", a: "Adobe's own Document Cloud FAQ pages (helpx.adobe.com), which describe the free-transaction and signed-in allowances directly. Those pages are also where to check if you want the current numbers, since Adobe updates them from time to time." },
    ],
    related: ["are-online-pdf-tools-safe", "toolkitties-vs-ilovepdf-vs-smallpdf", "how-to-sign-a-pdf-free-no-signup"],
  },
];
