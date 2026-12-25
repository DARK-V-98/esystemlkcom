/**
 * The Kinotill release on /kinotill. For a new version, put the installer in
 * public/kinotill/download, then update the version and size here.
 */
export const VERSION = "0.3.0";

export const SETUP = {
  href: `/kinotill/download/Kinotill-Setup-${VERSION}.exe`,
  size: "719 KB",
};

/** The same bill in each language. Pictures come from the app, in /public/kinotill. */
export const LANGUAGES = [
  { id: "en", name: "English" },
  { id: "si", name: "සිංහල" },
  { id: "ta", name: "தமிழ்" },
] as const;

export const FEATURES = [
  {
    t: "Bill by scan, name or tap",
    d: "Scan a barcode, type part of a name, or tap an item that has no barcode. Take cash, card or QR, give discounts, and hold a bill while the next customer pays.",
  },
  {
    t: "Customer credit",
    d: "Move your credit book in with each opening balance. The new balance prints on every credit bill, and you can send a reminder by WhatsApp.",
  },
  {
    t: "Stock and suppliers",
    d: "Stock goes down with each sale. Kinotill warns when something runs low or will soon expire, and tracks what you owe each supplier.",
  },
  {
    t: "Day end",
    d: "Count the drawer and see at once whether the cash is right. Finished bills cannot be changed, so a return or correction is always a new record.",
  },
  {
    t: "Receipts, PDF and WhatsApp",
    d: "Print on 80 mm, 58 mm or A4 paper with your logo, save a PDF, or open WhatsApp with the bill already typed.",
  },
  {
    t: "Backups",
    d: "Kinotill saves a checked copy of your shop each time it closes. Choose a USB stick as well and it keeps the newest 30 there.",
  },
];

export const SHOPS = [
  {
    who: "Grocery",
    what: "Price per kilogram, scale labels, expiry dates, and old and new packet prices",
  },
  {
    who: "Hardware",
    what: "Cable by the metre, paint by the litre, and quotations that turn into bills",
  },
  { who: "Phones and electronics", what: "Serial number, IMEI or warranty printed under the item" },
  { who: "Books and clothing", what: "Wholesale prices, and barcode labels you print yourself" },
];

export const QUESTIONS = [
  {
    q: "Is it really free?",
    a: "Yes. There is no trial, account or key, and you can use it on any number of PCs. You may also copy the installer and give it to other shops. ESYSTEMLK may offer paid extras later, such as online backup, but this version stays free.",
  },
  {
    q: "Does it need the internet?",
    a: "No. Your items, bills and customers stay on your PC and nothing is sent to us. Only the WhatsApp and website buttons go online, when you press them.",
  },
  {
    q: "Why does Windows show a warning?",
    a: "The installer is not digitally signed yet, so Windows may say it protected your PC. If you downloaded it from this page, choose More info, then Run anyway.",
  },
  {
    q: "Which printers and scanners work?",
    a: "Kinotill prints to any printer installed in Windows. Barcode scanners that type like a keyboard need no setup. Print a test bill from Settings before you open the shop.",
  },
  {
    q: "Does it work out VAT?",
    a: "Not yet. It prints your tax number on the bill, but it does not show VAT as a separate amount. Ask your accountant if your shop needs tax invoices.",
  },
  {
    q: "What if I forget my PIN?",
    a: "You get a recovery code when you set up the shop. Write it on paper and keep it at home. It lets you choose a new PIN.",
  },
  {
    q: "How do I move to another PC, or remove it?",
    a: "Copy your newest backup to the new PC, install Kinotill there, and choose Restore in Settings. To remove Kinotill, open Windows Settings, then Apps. Your shop's data stays on the PC.",
  },
];
