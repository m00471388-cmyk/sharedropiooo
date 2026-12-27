import type { BlogPost } from "./blog-types";

/**
 * Articles 15–25 of the editorial plan. Kept in a separate module so the
 * primary blog file stays readable; both arrays are merged in blog.ts.
 */
export const EXTRA_POSTS: BlogPost[] = [
  {
    slug: "transfer-files-iphone-to-windows",
    title: "How to Transfer Files From iPhone to Windows",
    metaTitle: "How to Transfer Files From iPhone to Windows (No iTunes)",
    description:
      "Move photos, videos and documents from an iPhone to a Windows PC without iTunes, cables or iCloud, using a browser transfer.",
    date: "2026-04-22",
    readMinutes: 6,
    category: "iPhone",
    tags: ["iPhone", "Windows", "Photos"],
    author: "ShareDrop IO Editorial Team",
    shortAnswer:
      "Open the same transfer page in Safari on the iPhone and any browser on the PC, scan the QR code, pick your files and accept on Windows.",
    sections: [
      {
        h2: "Why iPhone to Windows is awkward",
        body: [
          "Apple's own transfer paths assume another Apple device. AirDrop does not exist on Windows, and iTunes/Apple Devices sync is built around libraries rather than one-off files. iCloud works but forces an upload and a download, which is slow for a 4K video and consumes storage you may not have free.",
        ],
      },
      {
        h2: "Step by step with a browser transfer",
        list: [
          "Open sharedrop-io.online in Safari or Chrome on the iPhone.",
          "Open the same address on the Windows PC.",
          "If both devices are on the same Wi-Fi, pick the PC from the nearby list; otherwise create a room and enter the code on the iPhone.",
          "Tap Choose Files and select from Photos or the Files app.",
          "Accept the incoming transfer on Windows — files land in your Downloads folder.",
        ],
      },
      {
        h2: "Keeping original photo quality",
        body: [
          "iOS may offer to convert HEIC photos to JPEG when sharing. If you want the untouched original, pick the file from the Files app rather than the Photos picker, or set Photos transfer to Keep Originals in iOS settings.",
        ],
      },
      {
        h2: "Troubleshooting",
        list: [
          "Safari suspends background tabs — keep the transfer tab in the foreground on iPhone.",
          "Corporate or guest Wi-Fi often blocks device-to-device traffic; use a room code instead.",
          "Very large videos benefit from plugging the laptop into Ethernet while the phone stays on 5 GHz Wi-Fi.",
        ],
      },
    ],
    faq: [
      { q: "Do I need iTunes?", a: "No. The transfer runs entirely in the browser on both devices." },
      { q: "Will HEIC photos open on Windows?", a: "Windows 11 supports HEIC with the free codec; otherwise share as JPEG from iOS." },
    ],
    relatedSlugs: ["transfer-files-phone-to-pc-without-cable", "transfer-files-windows-to-iphone"],
  },
  {
    slug: "transfer-files-windows-to-iphone",
    title: "How to Transfer Files From Windows to iPhone",
    metaTitle: "How to Transfer Files From Windows to iPhone Wirelessly",
    description:
      "Send documents, PDFs and videos from a Windows PC to an iPhone in your browser — no iTunes sync, no cable, no account.",
    date: "2026-04-29",
    readMinutes: 6,
    category: "iPhone",
    tags: ["Windows", "iPhone", "Large Files"],
    author: "ShareDrop IO Editorial Team",
    shortAnswer:
      "Open the transfer page on both devices, scan the QR code with the iPhone camera, send from Windows and save the file into the iOS Files app.",
    sections: [
      {
        h2: "Where the files end up on iOS",
        body: [
          "Safari asks what to do with an incoming download. Choosing Download saves it to the Downloads folder inside the Files app; images can then be added to Photos. Large video downloads continue in the background as long as Safari stays open.",
        ],
      },
      {
        h2: "Step by step",
        list: [
          "On Windows, open the transfer page and select your files.",
          "Point the iPhone camera at the QR code and tap the banner.",
          "Confirm the incoming transfer on the iPhone.",
          "Open Files → Downloads to find what arrived.",
        ],
      },
      {
        h2: "Storage and format notes",
        list: [
          "iOS cannot open every desktop archive format natively; ZIP is supported, RAR is not.",
          "Check free storage before sending multi-gigabyte video — iOS will fail the download silently when full.",
          "PDFs open directly in Files and can be handed to any reader app.",
        ],
      },
    ],
    faq: [
      { q: "Can I send a whole folder to an iPhone?", a: "Zip it first — iOS handles a single archive far more reliably than a directory tree." },
      { q: "Does this work over mobile data?", a: "Yes, using a room code, though a relay may be used and speed depends on your connection." },
    ],
    relatedSlugs: ["transfer-files-iphone-to-windows", "how-to-send-a-large-zip-file"],
  },
  {
    slug: "best-browser-file-sharing-tools-2026",
    title: "Best Browser-Based File Sharing Tools in 2026",
    metaTitle: "Best Browser-Based File Sharing Tools in 2026",
    description:
      "A practical look at browser file sharing tools in 2026 — what they have in common, where they differ and how to pick one for your situation.",
    date: "2026-05-06",
    readMinutes: 8,
    category: "Comparisons",
    tags: ["ShareDrop", "PairDrop", "Snapdrop", "P2P"],
    author: "ShareDrop IO Editorial Team",
    shortAnswer:
      "Every serious option uses WebRTC data channels. The real differences are cross-network rooms, pairing, large-file handling and how gracefully they fall back to a relay.",
    sections: [
      {
        h2: "What they all share",
        body: [
          "Browser-based tools open a WebRTC data channel between two devices. A small signalling server helps them find each other, then the file bytes travel over an encrypted channel. No installation, no account, no upload to a storage bucket.",
        ],
      },
      {
        h2: "The four things worth comparing",
        list: [
          "Cross-network support: can two devices on different networks connect with a code or link?",
          "Large-file behaviour: does the tool stream to disk, or buffer the whole file in memory?",
          "Recovery: what happens when the connection drops mid-transfer?",
          "Mobile behaviour: does the transfer survive a backgrounded tab, and does the file picker reach the camera roll?",
        ],
      },
      {
        h2: "How to choose",
        body: [
          "For a single photo between two laptops on the same Wi-Fi, anything works. For a 6 GB video across networks, prioritise chunked streaming, a working relay fallback and a retry path. For repeated transfers between the same two devices, pairing saves time.",
        ],
      },
      {
        h2: "Where ShareDrop IO fits",
        body: [
          "ShareDrop IO covers both nearby discovery and internet rooms, chunks large files with backpressure control, and shows explicit connection states rather than a spinner. Read the comparison pages for a per-tool breakdown.",
        ],
      },
    ],
    faq: [
      { q: "Are these tools free?", a: "The core browser-to-browser transfer in each is free to use." },
      { q: "Is a browser tool slower than a USB cable?", a: "Over gigabit Ethernet or 5 GHz Wi-Fi it is competitive; on congested networks a cable still wins." },
    ],
    relatedSlugs: ["sharedrop-vs-pairdrop", "sharedrop-vs-snapdrop"],
  },
  {
    slug: "sharedrop-alternative-what-to-look-for",
    title: "ShareDrop Alternative: What Should You Look For?",
    metaTitle: "ShareDrop Alternative: What to Look For in 2026",
    description:
      "If you are replacing ShareDrop, these are the capabilities that actually matter: cross-network rooms, large-file streaming, recovery and mobile support.",
    date: "2026-05-13",
    readMinutes: 6,
    category: "Comparisons",
    tags: ["ShareDrop", "P2P"],
    author: "ShareDrop IO Editorial Team",
    shortAnswer:
      "Look for internet rooms, chunked large-file transfer, clear connection states and a relay fallback. Same-network-only discovery is the most common limitation people outgrow.",
    sections: [
      {
        h2: "Why people look for an alternative",
        list: [
          "Devices sit on different networks and never discover each other.",
          "Guest or corporate Wi-Fi isolates clients from one another.",
          "Multi-gigabyte transfers fail partway with no way to resume.",
          "Mobile Safari suspends the tab and the transfer dies.",
        ],
      },
      {
        h2: "Capability checklist",
        list: [
          "Internet rooms with a short code or link.",
          "QR pairing for phone-to-desktop.",
          "Chunked streaming rather than in-memory buffering.",
          "Explicit states: searching, connecting, connected, sending, failed, reconnecting.",
          "A documented privacy model, including when a relay is used.",
        ],
      },
      {
        h2: "What not to compromise on",
        body: [
          "Any tool that requires an account for a one-off transfer, or that silently uploads your file to storage, has changed the trade-off you came for. Insist on knowing where the bytes go.",
        ],
      },
    ],
    faq: [
      { q: "Is ShareDrop still maintained?", a: "It is open source; check the project repository for current activity before relying on it." },
      { q: "Can I self-host an alternative?", a: "Several browser transfer projects are open source and self-hostable, including a TURN server for relay fallback." },
    ],
    relatedSlugs: ["pairdrop-alternative-options", "snapdrop-alternative-options"],
  },
  {
    slug: "pairdrop-alternative-options",
    title: "PairDrop Alternative: Browser File Sharing Options",
    metaTitle: "PairDrop Alternative: Browser File Sharing Options (2026)",
    description:
      "Looking for a PairDrop alternative? Here is what PairDrop does well, where users hit limits and what to check in a replacement.",
    date: "2026-05-20",
    readMinutes: 6,
    category: "Comparisons",
    tags: ["PairDrop", "P2P", "QR"],
    author: "ShareDrop IO Editorial Team",
    shortAnswer:
      "PairDrop already offers rooms and pairing, so an alternative is worth it mainly for large-file reliability, recovery states and a more guided mobile flow.",
    sections: [
      {
        h2: "What PairDrop does well",
        body: [
          "PairDrop extended the Snapdrop idea with paired devices and room codes, which solves the biggest gap in same-network-only tools. For most everyday transfers it is a solid choice.",
        ],
      },
      {
        h2: "Reasons to switch",
        list: [
          "Multi-gigabyte transfers that need chunk-level retry rather than a restart.",
          "A clearer recovery panel when a connection drops.",
          "Guided QR pairing with explicit expiry and single-use tokens.",
          "In-page guidance for restricted networks instead of a silent failure.",
        ],
      },
      {
        h2: "Migration is trivial",
        body: [
          "Nothing to export: browser transfer tools hold no library. Open a different address on both devices and continue.",
        ],
      },
    ],
    faq: [
      { q: "Do I lose paired devices when I switch?", a: "Pairing is per-tool and stored locally, so you re-pair once on the new tool." },
      { q: "Is PairDrop open source?", a: "Yes, and it can be self-hosted." },
    ],
    relatedSlugs: ["sharedrop-vs-pairdrop", "sharedrop-alternative-what-to-look-for"],
  },
  {
    slug: "snapdrop-alternative-options",
    title: "Snapdrop Alternative: Modern File Transfer Options",
    metaTitle: "Snapdrop Alternative: Modern File Transfer Options",
    description:
      "Snapdrop popularised browser file sharing. Here is what a modern alternative should add: rooms, large-file streaming and honest connection feedback.",
    date: "2026-05-27",
    readMinutes: 6,
    category: "Comparisons",
    tags: ["Snapdrop", "P2P", "Large Files"],
    author: "ShareDrop IO Editorial Team",
    shortAnswer:
      "Snapdrop is built around same-network discovery. A modern alternative adds internet rooms, QR pairing and chunked large-file transfer with retry.",
    sections: [
      {
        h2: "The Snapdrop model",
        body: [
          "Two browsers on the same network see each other on a radar-style screen and exchange files over WebRTC. It is elegant and, on a home network, hard to beat for simplicity.",
        ],
      },
      {
        h2: "Where it runs out",
        list: [
          "Different networks: no discovery, no fallback code.",
          "Client-isolated Wi-Fi in cafés, hotels and offices.",
          "Very large files with no resume path.",
          "Ambiguous failures — the peer simply disappears.",
        ],
      },
      {
        h2: "What to look for instead",
        body: [
          "Rooms for cross-network transfers, a QR flow for phones, streaming writes for large files, and a UI that tells you which of the two devices lost the connection.",
        ],
      },
    ],
    faq: [
      { q: "Is Snapdrop still online?", a: "Public instances come and go; the project is open source and self-hostable." },
      { q: "Does an alternative need an account?", a: "No — a good browser transfer tool works with no signup." },
    ],
    relatedSlugs: ["sharedrop-vs-snapdrop", "best-browser-file-sharing-tools-2026"],
  },
  {
    slug: "transfer-videos-android-to-pc",
    title: "How to Transfer Videos From Android to PC",
    metaTitle: "How to Transfer Videos From Android to PC (Full Quality)",
    description:
      "Move 4K clips and long recordings from an Android phone to a Windows or Linux PC at original quality, without cables or cloud uploads.",
    date: "2026-06-03",
    readMinutes: 6,
    category: "Android",
    tags: ["Android", "Windows", "Videos", "Large Files"],
    author: "ShareDrop IO Editorial Team",
    shortAnswer:
      "Use a browser peer-to-peer transfer over Wi-Fi. It keeps the original file untouched, unlike chat apps which re-encode video.",
    sections: [
      {
        h2: "Why not just message it to yourself",
        body: [
          "Messaging apps compress video aggressively — a 200 MB 4K clip can arrive at 20 MB with visible blocking. Direct transfers move the exact bytes, preserving bitrate, resolution and metadata.",
        ],
      },
      {
        h2: "Step by step",
        list: [
          "Open the transfer page in Chrome on Android and in any browser on the PC.",
          "Pick the PC from the nearby list, or scan the QR code shown on the PC.",
          "Tap Choose Files and select the videos from your gallery.",
          "Accept on the PC and let the transfer run with the phone screen on.",
        ],
      },
      {
        h2: "Speed expectations",
        list: [
          "5 GHz Wi-Fi: typically tens of MB/s, so a 4 GB clip takes a few minutes.",
          "2.4 GHz Wi-Fi: much slower and prone to interference.",
          "Wire the PC to the router when possible — the phone stays the only wireless hop.",
        ],
      },
      {
        h2: "If the transfer stalls",
        list: [
          "Disable battery optimisation for the browser so Android does not throttle the tab.",
          "Keep the screen awake during long sends.",
          "On restricted networks use a room code rather than nearby discovery.",
        ],
      },
    ],
    faq: [
      { q: "Is there a size limit?", a: "Practical limits come from device storage and browser behaviour rather than a fixed cap; transfers are chunked." },
      { q: "Can I send several videos at once?", a: "Yes — select multiple files and the queue shows overall and per-file progress." },
    ],
    relatedSlugs: ["send-large-videos-phone-to-computer", "transfer-files-phone-to-pc-without-cable"],
  },
  {
    slug: "send-pdf-from-phone-to-computer",
    title: "How to Send PDFs From Phone to Computer",
    metaTitle: "How to Send a PDF From Phone to Computer (Fast, No App)",
    description:
      "Signed contracts, scans and receipts: move PDFs from your phone to a laptop or desktop in seconds, straight from the browser.",
    date: "2026-06-10",
    readMinutes: 5,
    category: "File Transfer",
    tags: ["PDF", "Android", "iPhone", "Productivity"],
    author: "ShareDrop IO Editorial Team",
    shortAnswer:
      "Open the transfer page on both devices, pick the PDF from your phone's file picker and accept on the computer. No email round-trip and no size limit worries.",
    sections: [
      {
        h2: "Common PDF workflows",
        list: [
          "A contract signed on the phone that needs to reach a desktop filing system.",
          "A scanner-app capture that must be attached to an email from the laptop.",
          "A boarding pass or receipt that is easier to archive on the computer.",
        ],
      },
      {
        h2: "Step by step",
        list: [
          "On the phone, open the transfer page and tap Choose Files.",
          "Pick the PDF from Files (iOS) or Documents/Downloads (Android).",
          "Select the computer from the device list or scan its QR code.",
          "Accept on the computer — the PDF saves unchanged, signatures intact.",
        ],
      },
      {
        h2: "Keeping the document intact",
        body: [
          "Unlike some chat and email pipelines, a direct transfer does not flatten, re-compress or strip a PDF. Digital signatures and form fields survive because the bytes are identical on both sides.",
        ],
      },
    ],
    faq: [
      { q: "Can I send several PDFs together?", a: "Yes, select them all in one go; each shows its own progress." },
      { q: "Are the documents stored anywhere?", a: "In a direct peer connection the file is not stored on a server; see the security page for the relay case." },
    ],
    relatedSlugs: ["transfer-documents-between-computers", "transfer-files-phone-to-pc-without-cable"],
  },
  {
    slug: "transfer-documents-between-computers",
    title: "How to Transfer Documents Between Computers",
    metaTitle: "How to Transfer Documents Between Two Computers",
    description:
      "Move Word files, spreadsheets, presentations and whole project folders between two computers without USB sticks or cloud sync.",
    date: "2026-06-17",
    readMinutes: 6,
    category: "File Transfer",
    tags: ["Windows", "Mac", "Productivity", "Large Files"],
    author: "ShareDrop IO Editorial Team",
    shortAnswer:
      "Open the same transfer page on both machines, choose files or a whole folder on the sender, and accept on the receiver.",
    sections: [
      {
        h2: "Same network vs different networks",
        body: [
          "On one Wi-Fi or LAN the two computers can discover each other directly. Across networks — home to office, or over mobile tethering — create a room and share the code, which works without exposing either machine.",
        ],
      },
      {
        h2: "Sending a whole project folder",
        list: [
          "Desktop Chrome and Edge support directory selection, preserving the folder structure.",
          "Where folder selection is unavailable, zip the folder first.",
          "Check the queue summary for total size before sending a large project.",
        ],
      },
      {
        h2: "Version safety",
        body: [
          "Close the document in its editor before sending. Office applications keep lock files and unsaved buffers; transferring a file mid-edit can copy a stale version.",
        ],
      },
    ],
    faq: [
      { q: "Will formatting change?", a: "No. The file arrives byte-identical, so formatting depends only on the software opening it." },
      { q: "Can I transfer between Windows and macOS?", a: "Yes — the browser is the common ground, so the operating systems do not need to match." },
    ],
    relatedSlugs: ["share-files-between-two-computers", "send-pdf-from-phone-to-computer"],
  },
  {
    slug: "share-text-between-phone-and-computer",
    title: "How to Share Text Between Your Phone and Computer",
    metaTitle: "How to Share Text and Links Between Phone and Computer",
    description:
      "Send a paragraph, a code snippet or a long URL between your phone and computer instantly — no messaging yourself, no typing it out.",
    date: "2026-06-24",
    readMinutes: 5,
    category: "Productivity",
    tags: ["Productivity", "QR", "Privacy"],
    author: "ShareDrop IO Editorial Team",
    shortAnswer:
      "Use a browser text-share: paste on one device, open the link or scan the code on the other, and copy it there. Nothing is installed and nothing syncs permanently.",
    sections: [
      {
        h2: "When this beats messaging yourself",
        list: [
          "Long URLs with tracking parameters that break across line wraps.",
          "Wi-Fi passwords and one-time codes you do not want in a chat history.",
          "Code snippets and terminal commands where autocorrect would corrupt the text.",
        ],
      },
      {
        h2: "How to do it",
        list: [
          "Open the text share tool on the sending device and paste your text.",
          "Scan the QR code with the other device, or open the short link.",
          "Copy the text on the receiving device with one tap.",
        ],
      },
      {
        h2: "Keep it temporary",
        body: [
          "Treat shared text as short-lived. Anything with credentials should expire quickly and never be reused after it has served its purpose.",
        ],
      },
    ],
    faq: [
      { q: "Can I share formatted text?", a: "Plain text transfers reliably; formatting is best preserved by sending a document file instead." },
      { q: "Is shared text private?", a: "Keep sensitive text short-lived and avoid sharing credentials on untrusted networks." },
    ],
    relatedSlugs: ["qr-codes-for-device-to-device-file-sharing", "transfer-files-phone-to-pc-without-cable"],
  },
  {
    slug: "qr-codes-for-device-to-device-file-sharing",
    title: "How QR Codes Make Device-to-Device File Sharing Easier",
    metaTitle: "How QR Codes Make Device-to-Device File Sharing Easier",
    description:
      "QR pairing removes typing from phone-to-computer transfers. Here is how it works, why the tokens expire and what to do when a scan fails.",
    date: "2026-07-01",
    readMinutes: 6,
    category: "WebRTC",
    tags: ["QR", "Security", "P2P"],
    author: "ShareDrop IO Editorial Team",
    shortAnswer:
      "A QR code carries a short-lived pairing token. The phone scans it, joins the same session as the computer, and the two negotiate a direct connection — no codes to type.",
    sections: [
      {
        h2: "What is actually in the code",
        body: [
          "A QR pairing code contains a URL with a random, short-lived token. The token identifies a pairing session on the signalling server; it does not contain your files, and it stops working once it expires or is consumed.",
        ],
      },
      {
        h2: "Why it is faster than typing a code",
        list: [
          "No transcription errors between a screen and a phone keyboard.",
          "The phone lands directly on the right session, already connected.",
          "It works the same across operating systems, unlike native sharing.",
        ],
      },
      {
        h2: "Security properties to expect",
        list: [
          "Cryptographically random token, not a sequential ID.",
          "Short expiry, measured in minutes.",
          "Single-use or tightly controlled reuse.",
          "Clear invalid and expired states rather than a silent failure.",
        ],
      },
      {
        h2: "When a scan fails",
        list: [
          "Camera permission denied — re-enable it in browser site settings.",
          "Code expired — refresh it on the computer and scan again.",
          "Dim screen or glare — raise brightness and hold steady.",
          "Older browser without camera access — open the link manually or use a room code.",
        ],
      },
    ],
    faq: [
      { q: "Can someone else scan my QR code?", a: "Treat it like a key: it is short-lived, but do not display it to a room of strangers." },
      { q: "Does QR pairing need the same Wi-Fi?", a: "No — the token joins a session, and the connection can fall back to a relay across networks." },
    ],
    relatedSlugs: ["share-text-between-phone-and-computer", "how-webrtc-file-sharing-works"],
  },
];
