export type SeoSection = { h2: string; body?: string[]; list?: string[] };

export type SeoPage = {
  slug: string;
  h1: string;
  title: string;
  description: string;
  kicker: string;
  intro: string;
  quickAnswer: string;
  steps: string[];
  sections: SeoSection[];
  faq: { q: string; a: string }[];
  related: { label: string; to: string }[];
};

const commonSteps = (a: string, b: string) => [
  `Open sharedrop-io.online in any modern browser on your ${a}.`,
  `Open the same page on your ${b} — or scan the QR code shown on the first device.`,
  "Both devices appear in the device list once they are connected.",
  "Tap the receiving device, then choose files, photos or a whole folder.",
  "Accept the transfer on the receiving device and wait for the progress bar to finish.",
];

const privacySection: SeoSection = {
  h2: "What happens to your files",
  body: [
    "ShareDrop IO negotiates a direct WebRTC connection between the two browsers whenever the network allows it. In that case file bytes travel device-to-device and are never stored on our servers.",
    "A small signalling service is still needed so the two browsers can find each other. It exchanges connection metadata only. When a direct path is impossible (strict NAT, mobile carrier firewalls), traffic can be relayed through an encrypted TURN relay — relayed data is not written to disk, but you should treat any relay as part of the transfer path.",
  ],
};

const troubleshooting: SeoSection = {
  h2: "Common problems and fixes",
  list: [
    "Device not showing up: make sure both browsers have the page open and are not in a battery-saver tab freeze.",
    "Transfer stalls at 0%: your network may block peer-to-peer traffic. Switch to Internet Room mode or another Wi-Fi network.",
    "Transfer interrupted: use Retry — chunked transfers resume from the last verified chunk instead of restarting.",
    "iOS Safari downloads: large files are saved to Files → Downloads, not the Photos app. Move them manually after receiving.",
    "Screen locked mid-transfer: keep the sending tab in the foreground; mobile browsers throttle background tabs.",
  ],
};

export const SEO_PAGES: SeoPage[] = [
  {
    slug: "sharedrop-alternative",
    h1: "Best ShareDrop Alternative for 2026",
    title: "Best ShareDrop Alternative in 2026 — ShareDrop IO",
    description:
      "Looking for a ShareDrop alternative? ShareDrop IO adds rooms, QR pairing, folder transfer and resumable large-file support in the browser.",
    kicker: "Comparison",
    intro:
      "The original ShareDrop popularised browser-to-browser transfers over WebRTC. ShareDrop IO keeps that model and adds the features people usually ask for next: internet rooms, QR pairing, folder transfer and resumable chunking for very large files.",
    quickAnswer:
      "ShareDrop IO is a browser-based, no-signup file sharing tool. Same peer-to-peer idea, with rooms, QR pairing and multi-gigabyte transfer handling added.",
    steps: commonSteps("first device", "second device"),
    sections: [
      {
        h2: "What ShareDrop IO adds",
        list: [
          "Internet rooms with a short code, so devices on different networks can still connect.",
          "QR pairing for phone-to-PC in a single scan.",
          "Folder transfer that preserves directory structure on supported browsers.",
          "Chunked, resumable transfers with checksum verification for multi-gigabyte files.",
          "Local-only transfer history stored in your browser, never uploaded.",
          "Installable PWA, dark mode and a mobile-first layout.",
        ],
      },
      {
        h2: "Where the classic ShareDrop still shines",
        body: [
          "ShareDrop is open source and minimal, which some people prefer. If all you need is one file across one Wi-Fi network, either tool does the job. Choose ShareDrop IO when you need cross-network transfers, big files, folders or QR pairing.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      {
        q: "Is ShareDrop IO the same project as ShareDrop?",
        a: "No. ShareDrop IO is an independent browser-based file sharing tool inspired by the same peer-to-peer approach.",
      },
      {
        q: "Do I need an account?",
        a: "No. Basic device-to-device transfers work anonymously with no signup.",
      },
      {
        q: "Is there a file size limit?",
        a: "There is no fixed cap for peer-to-peer transfers. Practical limits come from your browser, device storage and network stability.",
      },
    ],
    related: [
      { label: "PairDrop alternative", to: "/pairdrop-alternative" },
      { label: "Snapdrop alternative", to: "/snapdrop-alternative" },
      { label: "Send large files", to: "/send-large-files" },
    ],
  },
  {
    slug: "pairdrop-alternative",
    h1: "Best PairDrop Alternative",
    title: "Best PairDrop Alternative — ShareDrop IO",
    description:
      "A PairDrop alternative with device pairing, internet rooms, QR codes and resumable large-file transfers, all in the browser with no signup.",
    kicker: "Comparison",
    intro:
      "PairDrop extended the Snapdrop idea with device pairing and internet rooms. ShareDrop IO covers the same ground and focuses on transfer reliability: resumable chunks, checksum verification and clear recovery UI when a connection drops.",
    quickAnswer:
      "Both tools do peer-to-peer browser transfers with pairing and rooms. ShareDrop IO differentiates on large-file handling, transfer diagnostics and a mobile-first interface.",
    steps: commonSteps("phone", "computer"),
    sections: [
      {
        h2: "Feature comparison",
        list: [
          "Local network discovery: both.",
          "Internet rooms / codes: both.",
          "Device pairing with a 6-digit code: both.",
          "Folder transfer: ShareDrop IO on supported browsers.",
          "Resumable chunked transfer with retry UI: ShareDrop IO.",
          "Local transfer history: ShareDrop IO (stored in your browser only).",
        ],
      },
      {
        h2: "Which one should you use?",
        body: [
          "PairDrop is a mature open-source project and a great choice if you want to self-host. Pick ShareDrop IO if you want a hosted tool with stronger handling for very large files and a UI tuned for phones.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      {
        q: "Can ShareDrop IO transfer between different networks?",
        a: "Yes. Create an internet room and share the code or QR with the other device.",
      },
      {
        q: "Does pairing store anything about my device?",
        a: "Pairing secrets are random and stored locally in your browser. They are not tied to a persistent identity.",
      },
      {
        q: "Is it open to self-hosting?",
        a: "ShareDrop IO is a hosted service. If self-hosting is a hard requirement, PairDrop is the better fit.",
      },
    ],
    related: [
      { label: "Share rooms", to: "/rooms" },
      { label: "Snapdrop alternative", to: "/snapdrop-alternative" },
      { label: "How it works", to: "/how-it-works" },
    ],
  },
  {
    slug: "snapdrop-alternative",
    h1: "Best Snapdrop Alternative",
    title: "Best Snapdrop Alternative — ShareDrop IO",
    description:
      "A modern Snapdrop alternative: browser-to-browser transfers plus rooms, QR pairing, folder support and multi-gigabyte file handling.",
    kicker: "Comparison",
    intro:
      "Snapdrop made local browser transfers famous with a minimal radar interface. ShareDrop IO keeps the zero-friction idea but works beyond a single Wi-Fi network and handles big files gracefully.",
    quickAnswer:
      "ShareDrop IO works like Snapdrop for local transfers, and additionally supports internet rooms, QR pairing and folders.",
    steps: commonSteps("laptop", "phone"),
    sections: [
      {
        h2: "Why people look for a Snapdrop alternative",
        list: [
          "Devices on different networks cannot see each other.",
          "Guest or corporate Wi-Fi often isolates clients from each other.",
          "Very large videos need resumable, chunked transfer to be reliable.",
          "Phone users want a QR shortcut instead of typing URLs.",
        ],
      },
      {
        h2: "How ShareDrop IO answers those",
        body: [
          "Internet rooms give you a short code that works across networks. QR pairing removes typing. Chunked transfers with checksum verification survive short network interruptions and can be retried without starting over.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      {
        q: "Does it work on client-isolated Wi-Fi?",
        a: "Local discovery may fail on isolated networks. Use an internet room, which negotiates a connection through signalling and, if needed, a relay.",
      },
      {
        q: "Do I need to install anything?",
        a: "No. It runs in the browser. You can optionally install it as a PWA.",
      },
      {
        q: "Is it free?",
        a: "Basic device-to-device transfer is free with no account.",
      },
    ],
    related: [
      { label: "Nearby share", to: "/nearby" },
      { label: "AirDrop alternative", to: "/airdrop-alternative" },
      { label: "Send videos", to: "/send-videos" },
    ],
  },
  {
    slug: "airdrop-alternative",
    h1: "AirDrop Alternative for Android, Windows and Linux",
    title: "AirDrop Alternative for Android, Windows & Linux — ShareDrop IO",
    description:
      "AirDrop only works between Apple devices. ShareDrop IO gives you an AirDrop-style experience in any modern browser, across Android, Windows, Linux, macOS and iOS.",
    kicker: "Comparison",
    intro:
      "AirDrop is excellent — inside the Apple ecosystem. The moment an Android phone, Windows laptop or Linux desktop is involved, you need something cross-platform. ShareDrop IO is a browser-based equivalent that needs no install on either side.",
    quickAnswer:
      "Open sharedrop-io.online on both devices, pick the receiving device and send. It works on Android, Windows, Linux, macOS and iOS browsers.",
    steps: commonSteps("Android or Windows device", "Mac, iPhone or other device"),
    sections: [
      {
        h2: "AirDrop vs browser-based sharing",
        list: [
          "AirDrop: Apple-only, uses Bluetooth + peer Wi-Fi, no browser needed.",
          "ShareDrop IO: any modern browser, uses WebRTC over your network or the internet.",
          "AirDrop needs both devices nearby. ShareDrop IO also works across networks via rooms.",
          "Neither requires uploading to a cloud drive first.",
        ],
      },
      {
        h2: "Realistic expectations",
        body: [
          "Browser transfers depend on your network. On a good local Wi-Fi network speeds are typically excellent. On mobile data with a relay fallback, expect slower throughput. We do not claim identical behaviour on every browser — Chrome, Edge, Firefox and Safari all differ slightly in file system and download handling.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      {
        q: "Is there an AirDrop for Windows?",
        a: "Windows has no native AirDrop. A browser-based tool such as ShareDrop IO is the simplest cross-platform substitute.",
      },
      {
        q: "Can I send from iPhone to Android?",
        a: "Yes — both devices just need a modern browser.",
      },
      {
        q: "Does it use Bluetooth?",
        a: "No. It uses your network connection through WebRTC.",
      },
    ],
    related: [
      { label: "Android to iPhone", to: "/android-to-iphone" },
      { label: "Mac to Windows", to: "/mac-to-windows" },
      { label: "Nearby share", to: "/nearby" },
    ],
  },
  {
    slug: "wetransfer-alternative",
    h1: "Simple File Sharing Without Traditional Cloud Storage",
    title: "WeTransfer Alternative Without Cloud Storage — ShareDrop IO",
    description:
      "A WeTransfer alternative that sends files directly between browsers instead of uploading them to cloud storage first. No signup, no inbox clutter.",
    kicker: "Comparison",
    intro:
      "WeTransfer uploads your file to a server, then gives the recipient a download link. That works well for asynchronous sending. ShareDrop IO takes a different route: when both people are online at the same time, the file goes straight from browser to browser.",
    quickAnswer:
      "Use ShareDrop IO when both sides can be online together and you would rather not upload the file to cloud storage. Use a link-based service when the recipient will download later.",
    steps: [
      "Create a room and share the code or link with the other person.",
      "Wait for them to join — you will see their device appear.",
      "Select files or a folder and send.",
      "Both sides watch the same progress bar until the transfer completes.",
      "Close the room; the code stops working.",
    ],
    sections: [
      {
        h2: "Trade-offs to be aware of",
        list: [
          "Peer-to-peer needs both sides online at the same moment.",
          "Cloud links survive after you close your laptop; a live transfer does not.",
          "Peer-to-peer avoids a permanent copy sitting on a third-party server.",
          "Very unstable mobile connections may transfer slower than a cloud upload.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      {
        q: "Can the recipient download later?",
        a: "Not with a live peer-to-peer transfer. Both devices must be connected at the same time.",
      },
      {
        q: "Is there a 2 GB limit like some cloud tools?",
        a: "No fixed cap. Practical limits depend on your browser, device storage and connection stability.",
      },
      {
        q: "Do I need an email address?",
        a: "No. There is no signup for basic transfers.",
      },
    ],
    related: [
      { label: "Share rooms", to: "/rooms" },
      { label: "Send large files", to: "/send-large-files" },
      { label: "Privacy", to: "/privacy" },
    ],
  },
  {
    slug: "phone-to-pc",
    h1: "Transfer Files From Phone to PC",
    title: "Transfer Files From Phone to PC (No Cable, No App)",
    description:
      "Send photos, videos and documents from your phone to your PC in the browser. No USB cable, no app install, no signup.",
    kicker: "Guide",
    intro:
      "Cables get lost, and messaging yourself files compresses your photos. The fastest cable-free route is a direct browser transfer between your phone and your PC over the same network.",
    quickAnswer:
      "Open sharedrop-io.online on both your phone and PC, scan the QR code with the phone, pick the PC and send. Files land in your PC's Downloads folder.",
    steps: commonSteps("phone", "PC"),
    sections: [
      {
        h2: "Where the files end up",
        body: [
          "On Windows, received files go to your browser's download location, usually C:\\Users\\<you>\\Downloads. Multiple files can be received individually or as a single ZIP if you enable bundling before sending.",
        ],
      },
      {
        h2: "Keeping full photo quality",
        body: [
          "Unlike chat apps, a direct transfer sends the original file. Choose your photos from the file picker rather than a share sheet that may re-encode them, and confirm the file size on the sending screen matches the original.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      {
        q: "Do phone and PC need the same Wi-Fi?",
        a: "For nearby mode, yes. For different networks, use an internet room code.",
      },
      {
        q: "Does it work with iPhone and Windows?",
        a: "Yes, both sides only need a modern browser.",
      },
      {
        q: "Will it compress my photos?",
        a: "No. The original file bytes are transferred.",
      },
    ],
    related: [
      { label: "Phone to laptop", to: "/phone-to-laptop" },
      { label: "Android to PC", to: "/android-to-pc" },
      { label: "Send photos", to: "/send-photos" },
    ],
  },
  {
    slug: "phone-to-laptop",
    h1: "Transfer Files From Phone to Laptop",
    title: "Phone to Laptop File Transfer in the Browser",
    description:
      "Move photos, videos and PDFs from your phone to a laptop over Wi-Fi using only your browser. No cable, no app, no account.",
    kicker: "Guide",
    intro:
      "Laptops and phones rarely agree on cables. A browser transfer over your existing Wi-Fi is usually the quickest path, especially for a handful of photos or a single large video.",
    quickAnswer:
      "Open the site on both devices, scan the QR from the laptop screen with your phone, select the laptop and send your files.",
    steps: commonSteps("phone", "laptop"),
    sections: [
      {
        h2: "Battery and background tabs",
        body: [
          "Mobile browsers throttle background tabs aggressively. Keep the sending tab visible and the screen awake for large transfers, or the connection may pause and need a retry.",
        ],
      },
      {
        h2: "Sending many files at once",
        body: [
          "Select multiple files in the picker, or bundle them into a single archive before sending. The transfer panel shows the combined size and a per-file queue so you can track progress.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      {
        q: "Can I send a whole folder?",
        a: "Yes, on browsers that support directory selection the folder structure is preserved.",
      },
      {
        q: "How fast is it?",
        a: "On a good local network, transfers typically run at your Wi-Fi's practical throughput.",
      },
      {
        q: "Does the laptop need to stay awake?",
        a: "Yes, both browsers must stay open for the duration of the transfer.",
      },
    ],
    related: [
      { label: "Phone to PC", to: "/phone-to-pc" },
      { label: "Send videos", to: "/send-videos" },
      { label: "Nearby share", to: "/nearby" },
    ],
  },
  {
    slug: "android-to-pc",
    h1: "Android to PC File Transfer",
    title: "Android to PC File Transfer Without USB — ShareDrop IO",
    description:
      "Transfer files from Android to a Windows PC over Wi-Fi in the browser. No USB debugging, no app install, no signup.",
    kicker: "Guide",
    intro:
      "Android's file transfer over USB works, but it needs the right cable and mode. A browser transfer skips all of that and works with Chrome, Edge, Firefox and Samsung Internet.",
    quickAnswer:
      "Open sharedrop-io.online in Chrome on Android and in any browser on your PC, scan the QR, then send.",
    steps: commonSteps("Android phone", "Windows PC"),
    sections: [
      {
        h2: "Choosing files on Android",
        body: [
          "Use the Choose Files button to open Android's document picker. This gives access to Downloads, Documents, DCIM and any SD card storage, and sends the original file without re-encoding.",
        ],
      },
      {
        h2: "Large videos from your camera roll",
        body: [
          "4K clips can be several gigabytes. Transfers are chunked and verified, so a brief Wi-Fi hiccup does not force a full restart — press Retry and it resumes from the last verified chunk.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      {
        q: "Does this need USB debugging?",
        a: "No. It is entirely browser-based over your network.",
      },
      {
        q: "Which Android browsers work?",
        a: "Chrome, Edge, Firefox, Samsung Internet and other modern Chromium browsers.",
      },
      {
        q: "Can I send from PC back to Android?",
        a: "Yes, transfers work in both directions.",
      },
    ],
    related: [
      { label: "Computer to phone", to: "/computer-to-phone" },
      { label: "iPhone to PC", to: "/iphone-to-pc" },
      { label: "Send large files", to: "/send-large-files" },
    ],
  },
  {
    slug: "iphone-to-pc",
    h1: "Transfer Files From iPhone to PC",
    title: "iPhone to PC File Transfer in Safari — ShareDrop IO",
    description:
      "Send photos and videos from an iPhone to a Windows PC using Safari. No iTunes, no cable, no app install.",
    kicker: "Guide",
    intro:
      "Getting files off an iPhone onto a Windows PC has always been awkward. Safari supports WebRTC, so a direct browser transfer avoids iTunes, iCloud and cables entirely.",
    quickAnswer:
      "Open sharedrop-io.online in Safari on iPhone and in any browser on your PC, scan the QR code, then choose photos or files and send.",
    steps: commonSteps("iPhone", "Windows PC"),
    sections: [
      {
        h2: "HEIC photos and compatibility",
        body: [
          "iPhone photos are often HEIC. The original file is transferred as-is, so Windows may need the HEIF extension to preview it. To avoid that, set Camera → Formats → Most Compatible on your iPhone before shooting, or convert after receiving.",
        ],
      },
      {
        h2: "Safari specifics",
        list: [
          "Keep Safari in the foreground during the transfer.",
          "Received files on iOS are saved in Files → Downloads, not Photos.",
          "Low Power Mode can throttle background networking.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      {
        q: "Do I need iCloud?",
        a: "No. Nothing is uploaded to a cloud account.",
      },
      {
        q: "Will videos lose quality?",
        a: "No. The original file is sent unchanged.",
      },
      {
        q: "Does it work on iPad?",
        a: "Yes, the same flow works on iPadOS Safari.",
      },
    ],
    related: [
      { label: "iPhone to Android", to: "/iphone-to-android" },
      { label: "Windows to iPhone", to: "/windows-to-iphone" },
      { label: "Send photos", to: "/send-photos" },
    ],
  },
  {
    slug: "android-to-iphone",
    h1: "Transfer Files From Android to iPhone",
    title: "Android to iPhone File Transfer — ShareDrop IO",
    description:
      "Move photos, videos and documents between Android and iPhone in the browser. No app, no account, no cloud upload.",
    kicker: "Guide",
    intro:
      "Cross-ecosystem transfers usually mean cloud uploads or a cable adapter. A browser transfer avoids both: Chrome on Android and Safari on iPhone can talk to each other directly.",
    quickAnswer:
      "Open the site on both phones, scan the QR shown on one of them, select the receiving phone and send.",
    steps: commonSteps("Android phone", "iPhone"),
    sections: [
      {
        h2: "Photo formats between platforms",
        body: [
          "Android usually shoots JPEG, which iPhone opens without trouble. HEIC going the other way may need conversion. Videos in H.264 MP4 are the safest cross-platform format.",
        ],
      },
      {
        h2: "Sending a full album",
        body: [
          "Select all the photos in one go — the transfer panel groups them and shows total size, remaining time and per-file status. Very large albums are easier to handle as a single archive.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Does this replace Move to iOS?", a: "No. It transfers files, not full device backups or app data." },
      { q: "Are contacts included?", a: "No. Export contacts as a .vcf file first, then send that file." },
      { q: "Do both phones need Wi-Fi?", a: "For nearby mode yes; otherwise use an internet room code." },
    ],
    related: [
      { label: "iPhone to Android", to: "/iphone-to-android" },
      { label: "AirDrop alternative", to: "/airdrop-alternative" },
      { label: "Send photos", to: "/send-photos" },
    ],
  },
  {
    slug: "iphone-to-android",
    h1: "Transfer Files From iPhone to Android",
    title: "iPhone to Android File Transfer — ShareDrop IO",
    description:
      "Send photos, videos and files from iPhone to Android directly in the browser. No app install and no cloud storage in between.",
    kicker: "Guide",
    intro:
      "Switching a photo, a video or a document from an iPhone to an Android phone should not require a third-party app. Safari and Chrome can negotiate a direct connection and move the file between them.",
    quickAnswer:
      "Open sharedrop-io.online in Safari and in Chrome on the Android phone, scan the QR, then pick files and send.",
    steps: commonSteps("iPhone", "Android phone"),
    sections: [
      {
        h2: "Handling HEIC and HEVC",
        body: [
          "Modern Android handles HEIC in most gallery apps, but older devices may not. If in doubt, set the iPhone camera to Most Compatible, or convert to JPEG before sending.",
        ],
      },
      { h2: "Where files land on Android", body: ["Received files are saved to the Download folder and appear in the Files app; media may take a moment to show up in the gallery while Android indexes it."] },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Is quality preserved?", a: "Yes, the original bytes are transferred." },
      { q: "Can I send many files at once?", a: "Yes, multi-select is supported with a per-file progress queue." },
      { q: "Does the iPhone need an app?", a: "No, Safari is enough." },
    ],
    related: [
      { label: "Android to iPhone", to: "/android-to-iphone" },
      { label: "Send videos", to: "/send-videos" },
      { label: "How it works", to: "/how-it-works" },
    ],
  },
  {
    slug: "mac-to-windows",
    h1: "Transfer Files From Mac to Windows",
    title: "Mac to Windows File Transfer — ShareDrop IO",
    description:
      "Send files between macOS and Windows over your network using only a browser. No SMB shares, no cloud drive, no signup.",
    kicker: "Guide",
    intro:
      "Setting up file sharing between macOS and Windows normally means fiddling with SMB permissions. A browser transfer sidesteps the whole thing for one-off file moves.",
    quickAnswer:
      "Open sharedrop-io.online on both machines, pick the receiving computer in the device list and drag your files onto the drop zone.",
    steps: commonSteps("Mac", "Windows PC"),
    sections: [
      {
        h2: "Folder transfers between platforms",
        body: [
          "Folder selection preserves the directory tree. Note that macOS allows characters in filenames that Windows rejects (such as : and |); those names are sanitised on arrival so the download does not fail.",
        ],
      },
      {
        h2: "Working with big project folders",
        body: [
          "For design or code folders with thousands of small files, archiving first is faster: one large stream beats thousands of tiny transfers.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Do I need to be on the same Wi-Fi?", a: "For nearby mode yes. Otherwise create an internet room." },
      { q: "Does it work with Safari on Mac?", a: "Yes, along with Chrome, Edge, Firefox and Arc." },
      { q: "Are file permissions preserved?", a: "No. Browsers cannot transfer POSIX permissions; archive the folder if you need them." },
    ],
    related: [
      { label: "Windows to iPhone", to: "/windows-to-iphone" },
      { label: "Send documents", to: "/send-documents" },
      { label: "Send ZIP files", to: "/send-zip-files" },
    ],
  },
  {
    slug: "windows-to-iphone",
    h1: "Transfer Files From Windows to iPhone",
    title: "Windows to iPhone File Transfer — ShareDrop IO",
    description:
      "Send documents, photos and videos from a Windows PC to an iPhone in the browser. No iTunes and no cable required.",
    kicker: "Guide",
    intro:
      "Pushing a file from Windows to an iPhone traditionally means iTunes or an email to yourself. A direct browser transfer to Safari is faster and keeps the original quality.",
    quickAnswer:
      "Open the site on your PC and in Safari on the iPhone, scan the QR shown on the PC, then send files to the phone.",
    steps: commonSteps("Windows PC", "iPhone"),
    sections: [
      {
        h2: "Saving received files on iOS",
        body: [
          "Safari saves incoming files to Files → Downloads. From there you can move a photo into Photos, open a PDF in Books, or share it into another app.",
        ],
      },
      { h2: "Large video files", body: ["Check free storage on the iPhone before starting a multi-gigabyte transfer; iOS aborts downloads when space runs out."] },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Does this need iTunes?", a: "No." },
      { q: "Can I send a folder to iPhone?", a: "iOS handles archives better than folders; zip first." },
      { q: "Will the iPhone keep the file after closing Safari?", a: "Yes, completed downloads persist in the Files app." },
    ],
    related: [
      { label: "iPhone to PC", to: "/iphone-to-pc" },
      { label: "Send PDF", to: "/send-pdf" },
      { label: "Tablet to PC", to: "/tablet-to-pc" },
    ],
  },
  {
    slug: "tablet-to-pc",
    h1: "Transfer Files From Tablet to PC",
    title: "Tablet to PC File Transfer — ShareDrop IO",
    description:
      "Move drawings, notes, photos and documents from an iPad or Android tablet to your computer in the browser.",
    kicker: "Guide",
    intro:
      "Tablets are where a lot of work now starts — sketches, notes, scanned documents. Getting that output to a desktop should take seconds, not a cloud sync cycle.",
    quickAnswer: "Open sharedrop-io.online on the tablet and the PC, pick the PC and send your exports.",
    steps: commonSteps("tablet", "PC"),
    sections: [
      {
        h2: "Exporting from creative apps",
        body: [
          "Export your artwork or notes to Files or Downloads first, then pick that export in the file chooser. Sending the app's native project file works too if the desktop app can open it.",
        ],
      },
      { h2: "Multi-page scans", body: ["Combine scans into one PDF before sending so page order is preserved and you only manage a single transfer."] },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Does it work with iPad Safari?", a: "Yes." },
      { q: "Can I send Procreate or Notability exports?", a: "Yes — any file the tablet can place in Files can be sent." },
      { q: "Is there a size limit?", a: "No fixed cap for peer-to-peer transfers." },
    ],
    related: [
      { label: "Phone to PC", to: "/phone-to-pc" },
      { label: "Send PDF", to: "/send-pdf" },
      { label: "Send documents", to: "/send-documents" },
    ],
  },
  {
    slug: "computer-to-phone",
    h1: "Transfer Files From Computer to Phone",
    title: "Computer to Phone File Transfer — ShareDrop IO",
    description:
      "Send files from your desktop or laptop to your phone over Wi-Fi in the browser. No cable, no app, no account.",
    kicker: "Guide",
    intro:
      "Getting a boarding pass, a video or a set of photos from your computer onto your phone is a two-scan job: show the QR, scan it, send.",
    quickAnswer: "Open the site on your computer, show the QR code, scan it with the phone, then send.",
    steps: commonSteps("computer", "phone"),
    sections: [
      {
        h2: "Drag and drop from the desktop",
        body: [
          "Drag files straight from Finder or Explorer onto the drop zone. The queue shows total size and per-file progress, and you can cancel any item before it starts.",
        ],
      },
      { h2: "Saving on the phone", body: ["Android puts received files in Download; iOS saves them to Files → Downloads. Move media into your gallery afterwards if you want it in the camera roll."] },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Do I have to type a URL on my phone?", a: "No, scanning the QR opens the paired session directly." },
      { q: "Can I send multiple files?", a: "Yes, multi-select and folders are supported." },
      { q: "Does it work over mobile data?", a: "Yes, via an internet room, though speeds depend on your connection." },
    ],
    related: [
      { label: "Phone to PC", to: "/phone-to-pc" },
      { label: "Transfer", to: "/transfer" },
      { label: "Send large files", to: "/send-large-files" },
    ],
  },
  {
    slug: "send-large-files",
    h1: "Send Large Files Online",
    title: "Send Large Files Online Without Upload Limits — ShareDrop IO",
    description:
      "Send multi-gigabyte files directly between browsers with chunked, resumable, checksum-verified transfers. No upload limit, no signup.",
    kicker: "Use case",
    intro:
      "Most sharing services cap free uploads at a few gigabytes because they store your file. A peer-to-peer transfer has no such storage cost, so the real limits are your browser, your device and your network.",
    quickAnswer:
      "Connect both devices, drop the large file in, and let the chunked transfer run. If the connection drops, press Retry to resume from the last verified chunk.",
    steps: [
      "Connect both devices via nearby discovery, QR or an internet room.",
      "Drop the large file onto the transfer panel.",
      "Confirm the total size and estimated time.",
      "Keep both tabs open and in the foreground while the progress bar advances.",
      "Verify the received file size and checksum indicator on completion.",
    ],
    sections: [
      {
        h2: "How large transfers stay reliable",
        list: [
          "Files are split into chunks and sent over a WebRTC data channel.",
          "Backpressure control prevents the send buffer from overflowing.",
          "Each chunk is checksummed so corruption is detected, not silently accepted.",
          "Interrupted transfers resume from the last verified chunk.",
          "Where the browser supports it, incoming data is written to disk instead of held in memory.",
        ],
      },
      {
        h2: "Practical limits to plan for",
        body: [
          "Browsers without disk-backed writes buffer in memory, which caps very large receives on low-RAM devices. Mobile browsers may suspend the tab if you switch apps. Relayed connections are slower than direct ones. None of these are failures of the tool — they are constraints worth knowing before you start a 20 GB transfer.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "What is the maximum file size?", a: "There is no fixed cap. Very large transfers depend on browser, memory and network stability." },
      { q: "Can I pause and resume?", a: "Yes, transfers can be paused and resumed while both tabs remain open." },
      { q: "Is the file stored on your servers?", a: "No. Peer-to-peer transfers are not stored; only connection metadata passes through signalling." },
    ],
    related: [
      { label: "Send videos", to: "/send-videos" },
      { label: "Send ZIP files", to: "/send-zip-files" },
      { label: "Security", to: "/security" },
    ],
  },
  {
    slug: "send-photos",
    h1: "Send Photos Between Devices",
    title: "Send Photos Between Devices in Full Quality — ShareDrop IO",
    description:
      "Share photos between phone, tablet and computer at original quality. No compression, no app and no cloud album needed.",
    kicker: "Use case",
    intro:
      "Chat apps shrink your photos. A direct transfer sends the original file, EXIF data and all, which matters when you are moving a shoot or archiving a camera roll.",
    quickAnswer: "Connect both devices, select your photos, and send. The original files arrive uncompressed.",
    steps: commonSteps("phone", "computer"),
    sections: [
      {
        h2: "Keeping originals intact",
        body: [
          "Pick photos through the file picker rather than a share sheet — some share sheets hand the browser a re-encoded copy. Compare the size shown in the queue with the original to confirm.",
        ],
      },
      {
        h2: "Moving a large camera roll",
        body: [
          "For hundreds of photos, bundle them first. One large stream is faster and easier to verify than hundreds of small transfers, and the recipient gets a single file to unpack.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Is EXIF data preserved?", a: "Yes, the original file is transferred byte for byte." },
      { q: "Can I send HEIC photos?", a: "Yes, though the receiving device may need HEIC support to preview them." },
      { q: "Are photos uploaded anywhere?", a: "Not in a direct peer-to-peer transfer." },
    ],
    related: [
      { label: "Share images online", to: "/share-images-online" },
      { label: "Android to iPhone", to: "/android-to-iphone" },
      { label: "Send videos", to: "/send-videos" },
    ],
  },
  {
    slug: "send-videos",
    h1: "Send Large Videos Online",
    title: "Send Large Videos Between Devices — ShareDrop IO",
    description:
      "Transfer 4K videos and long recordings between phone and computer without compression or upload limits.",
    kicker: "Use case",
    intro:
      "A ten-minute 4K clip can exceed 5 GB. Messaging apps re-encode it; upload services cap it. A peer-to-peer transfer moves the original file at network speed.",
    quickAnswer: "Connect the two devices, drop the video in, keep both tabs open and let the chunked transfer run.",
    steps: commonSteps("phone", "editing computer"),
    sections: [
      {
        h2: "Before you start a big video transfer",
        list: [
          "Check free space on the receiving device.",
          "Prefer a local Wi-Fi connection over mobile data.",
          "Keep the sending tab in the foreground.",
          "Plug in, or disable battery saver, for long transfers.",
        ],
      },
      {
        h2: "Formats and playback",
        body: [
          "MP4/H.264 plays almost everywhere. HEVC and ProRes transfer fine but may need a specific player on the receiving device. The transfer never re-encodes, so what you send is what you get.",
        ],
      },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Will my video be compressed?", a: "No, the original file is transferred." },
      { q: "What if the transfer is interrupted?", a: "Retry resumes from the last verified chunk rather than restarting." },
      { q: "Can I send several videos at once?", a: "Yes, they queue and transfer in order." },
    ],
    related: [
      { label: "Send MP4", to: "/send-mp4" },
      { label: "Send large files", to: "/send-large-files" },
      { label: "Phone to laptop", to: "/phone-to-laptop" },
    ],
  },
  {
    slug: "send-pdf",
    h1: "Send PDF Files Between Devices",
    title: "Send PDF Files Between Devices — ShareDrop IO",
    description:
      "Send PDFs from phone to computer or between two computers in the browser. No email attachment limits, no signup.",
    kicker: "Use case",
    intro:
      "PDFs are usually small, but they are often sensitive — contracts, IDs, invoices. A direct transfer avoids leaving a copy in an inbox or a cloud drive.",
    quickAnswer: "Connect both devices, select the PDF and send. It arrives in the browser's download folder.",
    steps: commonSteps("phone", "computer"),
    sections: [
      {
        h2: "Sensitive documents",
        body: [
          "Peer-to-peer transfers avoid a stored copy on a third-party server, and WebRTC data channels are encrypted in transit. For extra safety with confidential documents, password-protect the PDF before sending — end-to-end privacy of the content is always strongest when you control the encryption.",
        ],
      },
      { h2: "Scanned documents from your phone", body: ["Scan with your phone's built-in document scanner, export as a single PDF, then send it to your computer to attach or sign."] },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Is there an attachment size limit?", a: "No, and PDFs are rarely large enough to be an issue." },
      { q: "Can I send several PDFs?", a: "Yes, select them all in one go." },
      { q: "Does the PDF stay on your server?", a: "No, direct transfers are not stored." },
    ],
    related: [
      { label: "Send documents", to: "/send-documents" },
      { label: "Security", to: "/security" },
      { label: "Tablet to PC", to: "/tablet-to-pc" },
    ],
  },
  {
    slug: "send-documents",
    h1: "Send Documents Between Devices",
    title: "Send Documents Between Devices — ShareDrop IO",
    description:
      "Share Word, Excel, PowerPoint, text and other documents directly between browsers. No upload, no account, no email round-trip.",
    kicker: "Use case",
    intro:
      "Documents move between devices constantly — a spreadsheet from a laptop to a tablet, a deck from a desktop to a phone before a meeting. Direct transfer keeps it to a few seconds.",
    quickAnswer: "Open the site on both devices, select the documents and send them across.",
    steps: commonSteps("laptop", "tablet or phone"),
    sections: [
      {
        h2: "Working with document sets",
        body: [
          "Send a whole project folder to keep the structure intact — linked assets, images and sub-folders arrive in the same layout on supported browsers.",
        ],
      },
      { h2: "Opening on the other device", body: ["Office formats open in the native app or a web viewer. If a mobile device cannot open a format, export to PDF before sending."] },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Which formats are supported?", a: "Any file type — the transfer is format-agnostic." },
      { q: "Can I send a folder of documents?", a: "Yes, on browsers that support directory selection." },
      { q: "Do I need Office installed?", a: "Only to open the file, not to transfer it." },
    ],
    related: [
      { label: "Send PDF", to: "/send-pdf" },
      { label: "Send ZIP files", to: "/send-zip-files" },
      { label: "Mac to Windows", to: "/mac-to-windows" },
    ],
  },
  {
    slug: "send-zip-files",
    h1: "Send ZIP Files and Archives",
    title: "Send ZIP Files and Archives Between Devices — ShareDrop IO",
    description:
      "Transfer ZIP, RAR and 7z archives directly between browsers, including multi-gigabyte backups, with no upload limits.",
    kicker: "Use case",
    intro:
      "Archives are the most efficient way to move a lot of small files. One stream, one progress bar, one integrity check at the end.",
    quickAnswer: "Zip the folder, connect both devices, drop the archive in and send.",
    steps: commonSteps("source device", "destination device"),
    sections: [
      {
        h2: "Why archives transfer faster",
        body: [
          "Thousands of small files each carry per-file overhead. A single archive turns that into one continuous stream, which uses the connection far more efficiently and finishes noticeably sooner.",
        ],
      },
      { h2: "Verifying the archive", body: ["Chunk checksums detect corruption during transfer. After receiving, opening the archive is itself a good integrity test — a corrupt ZIP fails to extract."] },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Can I send password-protected archives?", a: "Yes, the archive is transferred as-is." },
      { q: "Is there a size cap?", a: "No fixed cap for peer-to-peer transfers." },
      { q: "Does it unzip automatically?", a: "No, the archive arrives intact for you to extract." },
    ],
    related: [
      { label: "Send large files", to: "/send-large-files" },
      { label: "Send documents", to: "/send-documents" },
      { label: "How it works", to: "/how-it-works" },
    ],
  },
  {
    slug: "send-mp4",
    h1: "Send MP4 Video Files",
    title: "Send MP4 Files Between Devices — ShareDrop IO",
    description:
      "Transfer MP4 videos between phone, tablet and computer at original quality, with no re-encoding and no upload limit.",
    kicker: "Use case",
    intro:
      "MP4 is the safest cross-platform video container, which makes it the format most people move between devices. Transferring it directly keeps bitrate and audio track untouched.",
    quickAnswer: "Connect the devices, select the MP4 and send it — no re-encode, no quality loss.",
    steps: commonSteps("phone", "computer"),
    sections: [
      {
        h2: "Codec notes",
        body: [
          "An MP4 can contain H.264, HEVC or AV1. H.264 plays everywhere; HEVC needs hardware or software support on the receiving device. The transfer itself does not care which codec is inside.",
        ],
      },
      { h2: "Long recordings", body: ["Hour-long recordings are best sent over local Wi-Fi with both devices plugged in. Chunked transfer with retry handles brief network drops."] },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Is the video re-encoded?", a: "No, the file is transferred byte for byte." },
      { q: "Can I preview before sending?", a: "The queue shows file name, size and type before you confirm." },
      { q: "What about subtitles?", a: "Send the .srt file alongside the MP4." },
    ],
    related: [
      { label: "Send videos", to: "/send-videos" },
      { label: "Send large files", to: "/send-large-files" },
      { label: "Transfer", to: "/transfer" },
    ],
  },
  {
    slug: "share-images-online",
    h1: "Share Images Online",
    title: "Share Images Online Without Uploading — ShareDrop IO",
    description:
      "Share images between devices or with someone else directly from your browser. Original quality, no hosting, no signup.",
    kicker: "Use case",
    intro:
      "Image hosting means your picture lives on someone else's server indefinitely. When you only need to hand an image to another device or person right now, a direct transfer is a better fit.",
    quickAnswer: "Create a room or connect two devices, drop the images in and send them straight across.",
    steps: [
      "Open sharedrop-io.online.",
      "Create a room and share the code, or connect a nearby device.",
      "Drag your images into the drop zone.",
      "Send and watch the shared progress bar.",
      "The recipient's browser saves the originals.",
    ],
    sections: [
      {
        h2: "Original quality, no re-encoding",
        body: [
          "Images arrive exactly as they left: same resolution, same colour profile, same metadata. That matters for print work, design handoff and anything where a messaging app's compression would be destructive.",
        ],
      },
      { h2: "When hosting is still better", body: ["If you need a permanent public URL — an image in a blog post or a forum reply — use image hosting. Direct transfer is for handing files to a person or a device, not for publishing."] },
      privacySection,
      troubleshooting,
    ],
    faq: [
      { q: "Do I get a public link?", a: "No, a live transfer is not a hosted URL." },
      { q: "Is the image compressed?", a: "No." },
      { q: "Can I share with someone in another country?", a: "Yes, through an internet room." },
    ],
    related: [
      { label: "Send photos", to: "/send-photos" },
      { label: "Share rooms", to: "/rooms" },
      { label: "Send link", to: "/send-link" },
    ],
  },
];

export const SEO_PAGE_MAP = Object.fromEntries(SEO_PAGES.map((p) => [p.slug, p]));
