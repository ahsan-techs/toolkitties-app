import type { Post } from "./types";

// Stage 3 content. Every figure about government photo rules below was read from the official page
// linked next to it in December 2026. Do not add a country without reading its official page first.
export const stage3Posts: Post[] = [
  {
    slug: "resize-photo-for-passport-photo-upload",
    title: "How to Resize a Photo for a Passport or ID Upload (and When Not To)",
    seoTitle: "Resize a Photo for a Passport Upload | Toolkitties",
    description: "Passport portals ask for exact sizes, but several governments also say the photo must be unaltered. See what official sources say and how to resize safely.",
    tool: "resize-image",
    category: "Images",
    emoji: "🛂",
    published: "2026-12-09",
    updated: "2026-12-09",
    takeaways: [
      "There is no single passport photo size. The official pages we read in December 2026 give different sizes for the US, UK, Canada and India.",
      "The US, UK, Canada and India all say the photo must be unedited or unaltered, so use a resizer only to match a required size, never to retouch.",
      "Resizing happens in your browser, so your photo is not uploaded to a Toolkitties server.",
    ],
    sections: [
      {
        id: "answer",
        heading: "How do I resize a photo for a passport upload?",
        blocks: [
          "Find the size your own government asks for first, because it differs by country. If the form needs exact pixels, open Resize Photo, type the width and height, check the preview and download. If the portal says the photo must be unaltered or will crop it for you, upload the original instead.",
          { steps: [
            "Open the official photo page for your country and write down the size, file type and file size limits.",
            "If you need exact pixels, open [Resize Photo](/resize-image) and add your picture.",
            "Type the width and height in pixels. Change both by the same proportion so the face is not stretched, or crop first with [Crop Image](/crop-image).",
            "Check the preview, then download the new image.",
            "Check the file size. Some portals set a minimum as well as a maximum, so do not compress the photo too hard.",
          ] },
        ],
      },
      {
        id: "sizes",
        heading: "What do official sources say about passport photo sizes?",
        blocks: [
          "Sizes differ by country. For example, the UK asks for a digital photo of at least 600 by 750 pixels, India asks for 630 by 810 pixels, the US prints at 2 by 2 inches and Canada at 50 by 70 millimetres. These figures come from government pages read in December 2026 and can change, so confirm them first.",
          { table: { head: ["Country", "Printed photo", "Digital upload", "Official source"], rows: [
            ["United States", "2 x 2 inches (51 x 51 mm), head 25 to 35 mm", "Online renewal: JPG, PNG, HEIC or HEIF, 54 KB to 10 MB", "[Printed rules](https://www.travel.state.gov/content/travel/en/passports/how-apply/photos.html), [online renewal](https://travel.state.gov/content/travel/en/passports/how-apply/online-renewal-photo.html)"],
            ["United Kingdom", "45 mm high x 35 mm wide", "At least 600 x 750 pixels, 50 KB to 10 MB", "[Digital photos](https://www.gov.uk/photos-for-passports), [printed photos](https://www.gov.uk/photos-for-passports/photo-requirements)"],
            ["Canada", "50 mm wide x 70 mm high, face 31 to 36 mm", "See the digital photo page for online renewal", "[Printed rules](https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/photos.html), [digital photos](https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/digital-photos.html)"],
            ["India", "See the official guidance for your application channel", "630 x 810 pixels, colour, white background, face 80 to 85% of the photo", "[Indian mission guidelines](https://eoimanila.gov.in//docs/Guidelines_for_ICAO_Compliant_Photographs_for_Passport_Applications.pdf)"],
          ] } },
          { note: "Rules change. India, for example, made ICAO-compliant photos mandatory for passport applications from 1 December 2025, according to notices from Indian missions. Always confirm on the official page for your country before you upload." },
        ],
      },
      {
        id: "unaltered",
        heading: "Can I edit or resize a passport photo?",
        blocks: [
          "Often only a little. The UK says the photo must be unaltered by computer software and, if you take it yourself, must not be cropped. The US asks for the original, unedited photo, Canada asks for unaltered photos and India says photos should be unaltered by computer software. Use a resizer only to match a size.",
          "Whether resizing to a required size counts as an alteration is decided by the issuing office, not by this guide. If the portal tells you an exact pixel size, matching it is what it asks for. If it crops the photo for you, or asks for the original, upload the original. Never use filters, smoothing or background changes.",
        ],
      },
      {
        id: "rejected",
        heading: "Why do passport photos get rejected?",
        blocks: [
          "Official pages list the same problems again and again: a blurry or grainy photo, the wrong size, a photo that has been digitally altered, poor lighting or shadows, and a background that is not plain. Fixing the size is only one part of getting a photo accepted.",
          { list: [
            "Blurry, grainy or out of focus.",
            "Wrong size, or too few pixels for the portal.",
            "Edited with filters or other software.",
            "Shadows on the face or behind you, or a background that is not plain.",
            "Taken too long ago. The UK, for example, asks for a photo taken in the last month.",
          ] },
        ],
      },
      {
        id: "safe",
        heading: "Is it safe to resize a passport photo online?",
        blocks: [
          "A passport photo is an identity document, so it matters where it goes. Resize Photo works inside your browser, so the picture is not uploaded to a Toolkitties server. You can check any tool yourself in your browser's Network tab, as explained in [Are online PDF tools safe?](/blog/are-online-pdf-tools-safe)",
        ],
      },
    ],
    faqs: [
      { q: "What size is a passport photo in pixels?", a: "There is no single size. The UK asks for at least 600 by 750 pixels for digital photos and India asks for 630 by 810 pixels. The US and Canada publish print sizes (2 by 2 inches and 50 by 70 mm). Check the official page for your country." },
      { q: "Will resizing make my passport photo accepted?", a: "Not by itself. The issuing authority decides whether a photo is accepted. Resizing only changes the pixel size, so it cannot fix blur, shadows, an unsuitable expression or a background that is not plain." },
      { q: "Should I crop my own photo for a UK passport?", a: "The GOV.UK page says not to crop a photo taken on your own device because it will be done for you, and that the photo must be unaltered by computer software. Follow the instructions on the portal." },
      { q: "Does Toolkitties upload my photo?", a: "No. The resizing happens in your browser, and the photo is not sent to a Toolkitties server." },
    ],
    related: ["how-to-resize-a-photo", "how-to-crop-a-photo-online", "how-to-reduce-photo-size-in-kb"],
  },
  {
    slug: "invoice-vs-quotation-vs-proposal",
    title: "Invoice vs Quotation vs Proposal: Which One Do You Need?",
    seoTitle: "Invoice vs Quotation vs Proposal | Toolkitties",
    description: "Three business documents, three jobs. See what an invoice, a quotation and a proposal are for, when each one goes out, and how to make all three free.",
    tool: "quotation-generator",
    category: "Business",
    emoji: "🧾",
    published: "2026-12-09",
    updated: "2026-12-09",
    takeaways: [
      "A proposal explains what you will do and why, a quotation states the price, and an invoice asks for payment.",
      "They often go out in that order: proposal, then quotation, then invoice, but small jobs can skip a step.",
      "Toolkitties has a free generator for each one, and the documents are built in your browser.",
    ],
    sections: [
      {
        id: "answer",
        heading: "What is the difference between an invoice, a quotation and a proposal?",
        blocks: [
          "A proposal explains what you will do, how and why, with scope, timeline, price and terms. A quotation is a price offer made before the work starts. An invoice is the bill you send when the work or goods are delivered, with the amount due and how to pay. Each document has a different job.",
          { table: { head: ["Document", "Its job", "When it goes out", "Make it with"], rows: [
            ["Proposal", "Explain the work and help the client decide", "Before the work, while the client is still deciding", "[Proposal Generator](/proposal-generator)"],
            ["Quotation", "State a price for clearly defined work", "Before the work starts, when the client wants a price", "[Quotation Generator](/quotation-generator)"],
            ["Invoice", "Ask for payment", "When the work or goods are delivered, or on the schedule you agreed", "[Invoice Generator](/invoice-generator)"],
          ] } },
        ],
      },
      {
        id: "which",
        heading: "Which one do I need?",
        blocks: [
          "Send a proposal when the client needs convincing or the job needs explaining. Send a quotation when they only need a price for work that is already clear. Send an invoice when it is time to be paid. Small jobs may need only a quotation and an invoice.",
          { list: [
            "A new client asks what you would do and what it would cost: send a **proposal**.",
            "A repeat client asks the price of a job you both understand: send a **quotation**.",
            "The job is done and you want to be paid: send an **invoice**.",
          ] },
        ],
      },
      {
        id: "order",
        heading: "Do I need all three for one job?",
        blocks: [
          "No. Many jobs only need two of them. A common order is proposal, then quotation, then invoice, but a quick job can go straight from a quotation to an invoice, and a long project may fold the price into the proposal. Use only the documents the client needs to say yes and to pay.",
        ],
      },
      {
        id: "make",
        heading: "How do I create each one for free?",
        blocks: [
          "Each document has its own free generator: Proposal Generator, Quotation Generator and Invoice Generator. You fill in the fields, check the totals and download the result as a PDF. All three are built in your browser, so you do not need to sign up or install anything.",
          { steps: [
            "**Proposal:** open [Proposal Generator](/proposal-generator) and fill in the overview, scope, timeline, price, payment terms and how long the offer is valid. Then copy it or download it as a PDF. The longer guide is [How to write a business proposal](/blog/how-to-write-a-business-proposal).",
            "**Quotation:** open [Quotation Generator](/quotation-generator), add your items, tax and any discount, and download the PDF. See [How to write a quotation or estimate](/blog/how-to-write-a-quotation-or-estimate).",
            "**Invoice:** open [Invoice Generator](/invoice-generator), add your items, tax and payment details, and download the PDF. See [How to write an invoice](/blog/how-to-write-an-invoice).",
          ] },
          { note: "This is general guidance, not legal or tax advice. Requirements for these documents depend on your country and business type." },
        ],
      },
      {
        id: "mistakes",
        heading: "What mistakes should I avoid?",
        blocks: [
          "The most common problem is documents that disagree with each other. Check that the price in the proposal, the quotation and the invoice match, and that the dates make sense: how long the offer is valid on the proposal, and the due date on the invoice.",
        ],
      },
    ],
    faqs: [
      { q: "Is a quotation the same as an estimate?", a: "People use the words differently. Some treat an estimate as a rough figure and a quotation as a firm offer, but the meaning varies by country and industry, so say clearly on the document whether the price is fixed." },
      { q: "Do I need a proposal for a small job?", a: "Not always. If the client already knows what they want, a quotation is usually enough, followed by an invoice when the work is done." },
      { q: "Can I make all three for free?", a: "Yes. Proposal Generator, Quotation Generator and Invoice Generator are free, need no signup, and build the document in your browser." },
    ],
    related: ["how-to-write-a-business-proposal", "how-to-write-a-quotation-or-estimate", "how-to-write-an-invoice"],
  },
];
