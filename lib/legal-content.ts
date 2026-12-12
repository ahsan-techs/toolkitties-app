import { SITE_NAME, SITE_URL } from "./site-config";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  closing?: string[];
};

export const privacySections: LegalSection[] = [
  {
    id: "summary",
    title: "The short version",
    paragraphs: [
      `${SITE_NAME} is a set of free online tools. Most of them work entirely inside your web browser, so the files you open, convert or edit stay on your own device.`,
    ],
    bullets: [
      "We do not ask you to create an account, and we do not ask for your name, phone number or payment details.",
      "Files you use in our tools are processed in your browser. They are not uploaded to our servers.",
      "We do not show advertising, we do not run analytics or tracking scripts, and we do not set tracking cookies.",
      "If you send us a message through the contact form, we receive the message and the reply address you type into it, if you choose to give one.",
    ],
  },
  {
    id: "who-we-are",
    title: "Who we are",
    paragraphs: [
      `${SITE_NAME} (${SITE_URL}) is a free website of everyday file, text, image, developer and calculator tools. In this policy, "we", "us" and "our" mean the operator of ${SITE_NAME}.`,
      `You can reach us through the contact page at ${SITE_URL}/contact. The site is built and run by Ahsan Ali.`,
    ],
  },
  {
    id: "your-files",
    title: "Your files and the things you type into tools",
    paragraphs: [
      "When you drop a PDF, image or document into one of our tools, your browser reads and processes it on your own device. The finished file is created in your browser too, and you download it directly from there.",
      "This means we cannot see your files, we do not keep copies, and we cannot recover them for you. When you close or refresh the page, the files and results in that tab are gone.",
      "The same applies to text you type or paste into text, developer and calculator tools, such as the JSON Formatter, Word Counter or Loan Calculator.",
      "Some tools load helper files from our own website so they can work, for example the PDF reader files used to show PDF pages. These are code files, not your content. A few tools also download an engine or a model from an outside service the first time you use them; those are listed under Third-party services below, and the How it works page shows how to check this in your browser.",
    ],
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    paragraphs: ["We keep the amount of information we handle small. It falls into two groups."],
    bullets: [
      "Messages you send us. When the contact form is available and you use it, your message and the optional reply address you type are sent to the site owner by email through a delivery service. The site itself does not keep a copy. Please do not put private or confidential details in a message.",
      "Technical information from our hosting provider. Like almost every website, our host records basic information when a page is requested: your IP address, the date and time, the page requested, and details such as your browser type and device. This is used to deliver the site and keep it secure.",
    ],
  },
  {
    id: "cookies-and-storage",
    title: "Cookies and local storage",
    paragraphs: [
      "We do not use cookies to track you or to build a profile about you.",
      "A few tools save small preferences in your browser's local storage so the page looks the way you left it, for example whether the side menu is open or which colour theme the Invoice Generator uses. This information stays on your device. We do not receive it, and you can remove it at any time by clearing your browser's site data.",
    ],
  },
  {
    id: "third-parties",
    title: "Third-party services",
    paragraphs: ["The following outside services can be involved when you use the site. Your files and the text you type are not sent to any of them."],
    bullets: [
      "Vercel hosts the website and delivers its pages. It processes technical request information such as IP addresses as part of hosting.",
      "Fonts are served from our own website. Your browser does not contact a font service.",
      "Exchange-rate service. The Invoice Generator asks a public exchange-rate service (open.er-api.com) for current currency rates. That request contains no invoice details and no personal information.",
      "Text recognition (OCR) tools. The first time you use OCR, your browser downloads the recognition engine and the English language data from the jsDelivr content network (cdn.jsdelivr.net). Your pages are read on your own device and are not uploaded. jsDelivr can see your IP address and browser details when your browser fetches those files.",
      "Question answering on a PDF. The first time you use it, your browser downloads a small language model from Hugging Face (huggingface.co) and the runtime files from jsDelivr. Your document and your question stay on your device. Those two services can see your IP address and browser details when your browser fetches the files.",
      "File sharing between two browsers. The share tool connects the two browsers through the free public PeerJS broker (0.peerjs.com) and uses a Google STUN server (stun.l.google.com) to find a route. If no direct route exists, PeerJS relay servers (turn.peerjs.com) can carry the encrypted traffic. The file itself is encrypted by the browsers (WebRTC) and does not pass through a Toolkitties server.",
      "Lemon Squeezy processes payments if you choose to buy an optional support plan. We never see or store your card details.",
      "Contact form delivery. When the contact form is available, a transactional email service delivers your message to the site owner. Nothing is sent unless you press send.",
    ],
    closing: [
      "These providers have their own privacy policies. We do not sell your information to anyone.",
    ],
  },
  {
    id: "advertising",
    title: "Advertising and analytics",
    paragraphs: [
      "The site does not show advertising and does not run analytics or tracking scripts.",
      "If that ever changes, this policy will be updated before it does.",
    ],
  },
  {
    id: "how-we-use",
    title: "How we use information",
    bullets: [
      "To run the website and keep it fast, stable and secure.",
      "To read and answer the messages and feedback you send us.",
      "To find and fix broken tools and to decide which tools to improve or add.",
      "To follow the law and protect the site against abuse.",
    ],
  },
  {
    id: "legal-basis",
    title: "Legal basis for using information (EEA, UK and similar regions)",
    paragraphs: [
      "Where data protection laws such as the GDPR apply, we rely on our legitimate interest in operating and securing a free website, and on your choice to contact us when you send a message. We process your message only to respond to it.",
    ],
  },
  {
    id: "retention",
    title: "How long we keep information",
    paragraphs: [
      "A message stays in the site owner's mailbox only for as long as it is needed to answer you and to track down and fix the problem you reported, and is then deleted. The delivery service and the mail provider keep their own records under their own policies. Hosting logs are kept by our hosting provider for the period set out in its own policy.",
      "Files and text you use in our tools are not kept by us at all, because they never reach our servers.",
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    paragraphs: [
      "Depending on where you live, you may have the right to ask what personal information we hold about you, to have it corrected or deleted, to object to how it is used, and to complain to your local data protection authority.",
      `To use any of these rights, use the contact page at ${SITE_URL}/contact and say which right you want to use. We will reply as soon as we reasonably can.`,
    ],
  },
  {
    id: "california",
    title: "Additional notice for California residents (CCPA/CPRA)",
    paragraphs: [
      "If you are a California resident, state law gives you some specific rights over personal information collected about you. Here is how those line up with what we actually collect.",
    ],
    bullets: [
      "We do not sell your personal information, and we do not share it for cross-context behavioural advertising. There is nothing to opt out of, because this never happens in the first place.",
      "The only personal information we have is what you send us through the contact form: the message itself and the reply address, if you type one.",
      `You can ask us what we hold about you, ask us to delete it, or ask us to correct it, through the contact page at ${SITE_URL}/contact. We will not treat you differently for exercising these rights.`,
    ],
  },
  {
    id: "children",
    title: "Children's privacy",
    paragraphs: [
      `${SITE_NAME} is a general-purpose tool site and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has sent us personal information, please contact us and we will delete it.`,
    ],
  },
  {
    id: "international",
    title: "International visitors",
    paragraphs: [
      "Our hosting provider may deliver the site from servers in different countries so that pages load quickly for you. By using the site you understand that technical request information may be handled in countries other than your own.",
    ],
  },
  {
    id: "security",
    title: "Security",
    paragraphs: [
      "The whole site is served over an encrypted HTTPS connection, and we add standard browser security headers to help protect visitors. Because your files are processed on your own device, they are not exposed to our servers or to other visitors.",
      "No website can promise perfect security, so please keep your device and browser up to date and be careful with sensitive documents on shared computers.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    paragraphs: [
      `We may update this policy from time to time. When we do, we will change the "Last updated" date at the top of this page. If a change is significant, we will make it clear on the site.`,
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    paragraphs: [
      `Questions about this policy? Use the contact page at ${SITE_URL}/contact.`,
    ],
  },
];

export const termsSections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreeing to these terms",
    paragraphs: [
      `These terms explain the rules for using ${SITE_NAME} (${SITE_URL}). By opening or using the website, you agree to them. If you do not agree, please do not use the site.`,
      "Please also read our Privacy Policy, which explains how information is handled.",
    ],
  },
  {
    id: "the-service",
    title: "What the service is",
    paragraphs: [
      `${SITE_NAME} offers free online tools for working with PDFs, images, text, data and everyday calculations. The tools run in your web browser. There is no account to create and no fee to pay.`,
      "We may add, change, improve or remove tools and features at any time, with or without notice, and we may pause the site for maintenance.",
    ],
  },
  {
    id: "your-files",
    title: "Your files and your responsibility",
    paragraphs: [
      "Your files stay yours. We do not claim any rights over the files, text or results you create with our tools.",
      "You are responsible for what you process. By using a tool, you confirm that:",
    ],
    bullets: [
      "you own the file or have the right and permission to use it in this way;",
      "you will not use the tools on material that is illegal or that infringes someone else's rights;",
      "when you unlock or remove the password from a PDF, you are allowed to access it and already have its password.",
    ],
    closing: [
      "Because processing happens on your device, we cannot restore a lost or damaged file. Always keep a copy of your original files.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    paragraphs: ["Please use the site fairly. You agree not to:"],
    bullets: [
      "use the site for anything unlawful, harmful, fraudulent or abusive;",
      "try to break, overload or disrupt the website or its hosting, or bypass its security;",
      "use automated systems to send excessive requests to the site;",
      "copy the site's design, text or branding and present it as your own, or pretend to be us;",
      "use the tools to create documents intended to deceive people, such as forged invoices or false records.",
    ],
  },
  {
    id: "accuracy",
    title: "Results, accuracy and professional advice",
    paragraphs: [
      "We work to make the tools accurate and dependable, but results can depend on your file and your device. For example, a converted document may look different from the original, and some tools have limits (PDF to Word, for instance, extracts text only).",
      "Please check every result before you rely on it or send it to someone else.",
      "The calculators, generators and checkers on the site, including the Loan / EMI Calculator, BMI Calculator, Percentage Calculator and Invoice Generator, give general information only. They are not financial, tax, legal or medical advice. Speak to a qualified professional before making important decisions.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Our content and intellectual property",
    paragraphs: [
      `The ${SITE_NAME} name, logo, website design, text and code belong to us or our licensors and are protected by applicable law. Open-source components used on the site remain under their own licences.`,
      "You may use the site for your personal or business needs. You may not copy, resell or redistribute the website itself without our written permission.",
    ],
  },
  {
    id: "links",
    title: "Links to other websites",
    paragraphs: [
      "The site may link to outside websites. We do not control them and are not responsible for their content or privacy practices.",
    ],
  },
  {
    id: "disclaimer",
    title: "No warranty",
    paragraphs: [
      `${SITE_NAME} is provided "as is" and "as available", without promises of any kind, either express or implied. We do not guarantee that the site will always be available, error-free, secure or suitable for a particular purpose.`,
    ],
  },
  {
    id: "liability",
    title: "Limit of liability",
    paragraphs: [
      "To the fullest extent allowed by law, we are not liable for any indirect, incidental, special or consequential loss, or for loss of data, files, profits or business, arising from your use of, or inability to use, the site or its tools.",
      "Because the service is free, our total liability for any claim connected with it is limited to the maximum extent the law permits. Nothing in these terms limits any right you have that cannot lawfully be limited.",
    ],
  },
  {
    id: "indemnity",
    title: "Your responsibility for misuse",
    paragraphs: [
      "If your misuse of the site or your breach of these terms causes a claim or loss for us, you agree to be responsible for it to the extent the law allows.",
    ],
  },
  {
    id: "changes",
    title: "Changes to the site and these terms",
    paragraphs: [
      `We may update these terms from time to time. The "Last updated" date at the top shows when they last changed. If you keep using the site after an update, you accept the new terms.`,
      "We may also suspend or block access to anyone who breaks these terms.",
    ],
  },
  {
    id: "law",
    title: "Governing law",
    paragraphs: [
      "These terms are governed by the laws that apply where the operator of the site is based, without regard to conflict-of-law rules. Any dispute will be handled by the courts that have jurisdiction there, unless local consumer law gives you the right to go elsewhere.",
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    paragraphs: [`Questions about these terms? Use ${SITE_URL}/contact.`],
  },
];

export const accessibilitySections: LegalSection[] = [
  {
    id: "commitment",
    title: "Our commitment",
    paragraphs: [
      "Toolkitties is meant to be usable by everyone, including people who navigate by keyboard, use a screen reader, or rely on their browser's zoom, high-contrast, or reduced-motion settings. We build toward the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA as a working standard, not a one-time checklist — this page describes what's actually in place today.",
    ],
  },
  {
    id: "what-we-do",
    title: "What's built in today",
    bullets: [
      "A \u201cSkip to content\u201d link on every page lets keyboard users jump straight past the navigation to the main content.",
      "Every page follows a real heading structure — one H1, then properly nested H2/H3 sections — rather than styled text standing in for headings.",
      "File-upload areas are fully keyboard-operable (Tab to focus, Enter or Space to open the file picker), not just clickable with a mouse.",
      "Interactive controls carry proper ARIA roles and labels, including icon-only buttons, dialogs, and the search results list.",
      `Body text meets WCAG AA contrast requirements against its background (our standard secondary text color sits at roughly a 6:1 contrast ratio, above the 4.5:1 minimum).`,
      "Animations respect your operating system's \u201creduce motion\u201d setting, and the site works with JavaScript disabled for anyone whose assistive technology needs that.",
      "Focus is always visible — every interactive element shows a clear outline when you tab to it.",
    ],
  },
  {
    id: "known-gaps",
    title: "Where we fall short",
    paragraphs: [
      "This is an honest account, not a certificate: some of the 66+ tools involve genuinely visual tasks — cropping an image, drawing a signature, reordering PDF pages by dragging — where a fully equivalent screen-reader workflow is harder to build and we haven't finished that work everywhere. We'd rather say that plainly than claim full compliance we haven't verified tool by tool.",
    ],
  },
  {
    id: "feedback",
    title: "Tell us what's not working",
    paragraphs: [
      `If you hit a barrier anywhere on Toolkitties — a tool that doesn't work with your screen reader, a control you can't reach by keyboard, low contrast somewhere we missed — we want to know. Use the contact page at ${SITE_URL}/contact with the page and what happened, and we'll look into it.`,
    ],
  },
];

export const refundSections: LegalSection[] = [
  {
    id: "overview",
    title: "The short version",
    paragraphs: [
      "Every tool on Toolkitties is free, for everyone, whether or not you ever pay anything — paying doesn’t unlock anything the free tools don’t already have. The Support plans are a voluntary monthly contribution toward hosting costs. Because of that, this policy is simpler than a typical refund policy for a paid product: you’re not buying a feature, you’re choosing to keep sending us a small amount each month, and you can stop whenever you like.",
    ],
  },
  {
    id: "cancel",
    title: "Cancelling",
    paragraphs: [
      `You can cancel your support subscription at any time through the receipt/confirmation email Lemon Squeezy sends when you sign up, which includes a link to manage or cancel your subscription — no need to contact us, though you’re welcome to if you’d rather. Cancelling stops future charges; it doesn’t retroactively refund what’s already been billed.`,
    ],
  },
  {
    id: "refunds",
    title: "Refunds",
    paragraphs: [
      `If you were charged by mistake — a duplicate charge, a charge after you’d already cancelled, or anything that looks like an error — use the contact page at ${SITE_URL}/contact with the email address or order number from your Lemon Squeezy receipt, and we’ll sort it out. Because supporting the project doesn’t unlock any paid feature to begin with, we don’t operate a “didn’t like the product” refund window the way a typical SaaS does; we handle these case by case and we’re not going to be difficult about an honest mistake.`,
    ],
  },
  {
    id: "billing",
    title: "Who handles billing",
    paragraphs: [
      `Payments are processed by Lemon Squeezy, our merchant of record, who handles the actual charge, your card details, and tax. Toolkitties never sees or stores your card number. For anything billing-specific — updating a card, a question about a specific charge on your statement — the Lemon Squeezy receipt email is usually the fastest route; for anything else, use the contact page at ${SITE_URL}/contact.`,
    ],
  },
];
