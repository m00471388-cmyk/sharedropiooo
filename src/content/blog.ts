import { EXTRA_POSTS } from "./blog-extra";
import type { BlogPost } from "./blog-types";

export type { BlogPost };

const CORE_POSTS: BlogPost[] = [

  {
    slug: "transfer-files-phone-to-pc-without-cable",
    title: "How to Transfer Files From Phone to PC Without a Cable",
    metaTitle: "How to Transfer Files From Phone to PC Without a Cable (2026)",
    description:
      "Four reliable cable-free ways to move photos, videos and documents from your phone to your computer, and when each one is the right choice.",
    date: "2026-01-14",
    readMinutes: 6,
    category: "Guides",
    shortAnswer:
      "Open a browser transfer tool on both devices, connect them over Wi-Fi and send. It keeps original quality and needs no app on either side.",
    sections: [
      {
        h2: "The four cable-free options",
        list: [
          "Browser peer-to-peer transfer — fastest for one-off files, no install, original quality.",
          "Cloud storage sync — good for ongoing backup, slower for a single big file, needs an account.",
          "Messaging yourself — convenient but compresses photos and videos.",
          "Local network share (SMB) — powerful but fiddly to set up across platforms.",
        ],
      },
      {
        h2: "Step by step with a browser transfer",
        list: [
          "Open the same transfer page on both phone and PC.",
          "Scan the QR code shown on the PC with your phone camera.",
          "Pick the PC from the device list.",
          "Choose files from your phone's picker.",
          "Accept on the PC — the file lands in Downloads.",
        ],
      },
      {
        h2: "Why quality matters here",
        body: [
          "Chat apps re-encode media to save bandwidth. A 12 MP photo can come out at a fraction of its original size with visible artefacts. Direct transfers move the exact bytes, preserving EXIF, resolution and colour data.",
        ],
      },
      {
        h2: "Common problems",
        list: [
          "Phone and PC on different networks — use an internet room code instead of nearby discovery.",
          "Corporate or guest Wi-Fi with client isolation — nearby discovery will not work; use a room.",
          "Transfer pauses when you switch apps — keep the browser tab in the foreground.",
        ],
      },
    ],
    faq: [
      { q: "Is this safe on public Wi-Fi?", a: "WebRTC data channels are encrypted in transit, but avoid moving sensitive files on untrusted networks where possible." },
      { q: "Do I need an app?", a: "No, a modern browser on both devices is enough." },
    ],
  },
  {
    slug: "sharedrop-vs-pairdrop",
    title: "ShareDrop vs PairDrop: Which File Sharing Tool Is Better?",
    metaTitle: "ShareDrop vs PairDrop: Honest Comparison (2026)",
    description:
      "A practical comparison of ShareDrop and PairDrop: discovery, internet transfers, pairing, file size handling and which to pick for your use case.",
    date: "2026-01-21",
    readMinutes: 7,
    category: "Comparisons",
    shortAnswer:
      "ShareDrop is the minimal original; PairDrop adds pairing and internet rooms. If you need cross-network transfers, PairDrop-style rooms win.",
    sections: [
      {
        h2: "What they share",
        body: [
          "Both are browser-based, both use WebRTC data channels for the actual file bytes, and both require no account. On a single Wi-Fi network they feel almost identical.",
        ],
      },
      {
        h2: "Where they differ",
        list: [
          "Internet transfers: PairDrop supports rooms/codes across networks; classic ShareDrop is oriented to same-network discovery.",
          "Device pairing: PairDrop remembers paired devices.",
          "Interface: ShareDrop keeps the minimal radar; PairDrop is more feature-dense.",
          "Self-hosting: both are open source and self-hostable.",
        ],
      },
      {
        h2: "Which should you choose?",
        body: [
          "For a quick same-network file, either works. For repeated transfers between the same devices, or transfers across different networks, pick the tool with rooms and pairing. ShareDrop IO covers both patterns and adds resumable chunking for very large files.",
        ],
      },
    ],
    faq: [
      { q: "Are these tools related?", a: "PairDrop grew out of the Snapdrop lineage; ShareDrop is a separate project with the same core idea." },
      { q: "Do any of them store my files?", a: "In peer-to-peer mode the file is not stored; only signalling metadata passes through a server." },
    ],
  },
  {
    slug: "sharedrop-vs-snapdrop",
    title: "ShareDrop vs Snapdrop: What Is the Difference?",
    metaTitle: "ShareDrop vs Snapdrop: What Is the Difference?",
    description:
      "Both send files between browsers over WebRTC. Here is how ShareDrop and Snapdrop actually differ in discovery, interface and reliability.",
    date: "2026-01-28",
    readMinutes: 5,
    category: "Comparisons",
    shortAnswer:
      "They solve the same problem with slightly different discovery models and interfaces. Neither uploads your file to a server in peer-to-peer mode.",
    sections: [
      {
        h2: "Discovery models",
        body: [
          "Snapdrop groups devices by the public IP they appear from, which is why devices on the same Wi-Fi see each other automatically. ShareDrop uses a comparable approach and adds room-based connection so you are not limited to that grouping.",
        ],
      },
      {
        h2: "Interface",
        body: [
          "Snapdrop's radar screen is famously simple. ShareDrop-style interfaces add explicit transfer panels with progress, speed and per-file state, which helps a lot with large or multi-file transfers.",
        ],
      },
      {
        h2: "Reliability with big files",
        body: [
          "Simple implementations can struggle with multi-gigabyte transfers because of memory buffering. Look for chunked transfer, backpressure handling and disk-backed receiving if large files are your main use case.",
        ],
      },
    ],
    faq: [
      { q: "Is one faster?", a: "Speed is dominated by your network, not the tool, once both use direct WebRTC." },
      { q: "Do they work on iOS?", a: "Yes, Safari supports WebRTC data channels." },
    ],
  },
  {
    slug: "send-large-videos-phone-to-computer",
    title: "How to Send Large Videos From Phone to Computer",
    metaTitle: "How to Send Large Videos From Phone to Computer (No Compression)",
    description:
      "Move 4K clips and long recordings from your phone to your computer without compression, upload limits or waiting on a cloud sync.",
    date: "2026-02-04",
    readMinutes: 6,
    category: "Guides",
    shortAnswer:
      "Use a direct browser transfer over local Wi-Fi. It avoids compression and the upload caps that cloud services impose.",
    sections: [
      {
        h2: "Why big videos break most methods",
        list: [
          "Email attachments cap out around 25 MB.",
          "Chat apps re-encode and cap length.",
          "Free cloud tiers cap uploads and take twice the time (up, then down).",
        ],
      },
      {
        h2: "The direct transfer route",
        body: [
          "A peer-to-peer transfer sends the file once, from phone to computer, at local network speed. There is no intermediate upload, so a 5 GB clip takes one transfer instead of two.",
        ],
      },
      {
        h2: "Preparation checklist",
        list: [
          "Free space on the receiving computer greater than the file size.",
          "Both devices on the same Wi-Fi if possible.",
          "Phone plugged in, battery saver off.",
          "Sending tab kept in the foreground.",
        ],
      },
    ],
    faq: [
      { q: "What if the transfer drops?", a: "Chunked transfers can resume from the last verified chunk rather than restarting." },
      { q: "Does it work over mobile data?", a: "Yes, but expect slower speeds and higher data usage." },
    ],
  },
  {
    slug: "best-airdrop-alternatives-windows-2026",
    title: "Best AirDrop Alternatives for Windows in 2026",
    metaTitle: "Best AirDrop Alternatives for Windows in 2026",
    description:
      "Windows has no native AirDrop. Here are the realistic alternatives for moving files between a PC and phones or Macs, with honest trade-offs.",
    date: "2026-02-11",
    readMinutes: 7,
    category: "Comparisons",
    shortAnswer:
      "Browser-based peer-to-peer transfer is the most universal option, because it needs no install and works with iPhone, Android, Mac and Linux.",
    sections: [
      {
        h2: "The options",
        list: [
          "Browser peer-to-peer tools — universal, no install, needs both devices online together.",
          "Nearby Share for Windows — good Android-to-Windows support, needs the app.",
          "Cloud drives — asynchronous, but uploads then downloads.",
          "Local network shares — powerful for repeat use, tedious to configure.",
        ],
      },
      {
        h2: "What AirDrop actually gives you",
        body: [
          "AirDrop's advantage is that it is built in and uses a direct device link. Any alternative must replicate two things: zero setup, and no cloud round-trip. Browser transfers hit both, at the cost of needing a page open on each device.",
        ],
      },
      {
        h2: "Picking for your situation",
        body: [
          "If it is always the same Android phone and Windows PC, an installed nearby-share app is convenient. If you deal with mixed devices — a colleague's iPhone, a Linux laptop, a borrowed Mac — the browser route is the one that always works.",
        ],
      },
    ],
    faq: [
      { q: "Will Windows ever get AirDrop?", a: "AirDrop is an Apple protocol; Windows support would require Apple to open it." },
      { q: "Is browser transfer secure?", a: "WebRTC data channels are encrypted in transit. See our security page for the details." },
    ],
  },
  {
    slug: "transfer-photos-android-to-iphone",
    title: "How to Transfer Photos From Android to iPhone",
    metaTitle: "How to Transfer Photos From Android to iPhone (Full Quality)",
    description:
      "Move photos from Android to iPhone without losing quality, using a browser transfer instead of a cloud album or migration app.",
    date: "2026-02-18",
    readMinutes: 5,
    category: "Guides",
    shortAnswer:
      "Open the same browser transfer page on both phones, connect them and send the originals — no compression, no account.",
    sections: [
      {
        h2: "Options compared",
        list: [
          "Move to iOS — only during initial iPhone setup, but handles more than photos.",
          "Cloud photo services — needs accounts and upload time.",
          "Browser peer-to-peer — works any time, keeps originals, no install.",
        ],
      },
      {
        h2: "Doing it in the browser",
        list: [
          "Open the transfer page in Chrome on Android and Safari on iPhone.",
          "Scan the QR on one phone with the other.",
          "Select photos on Android via the file picker.",
          "Accept on the iPhone; files save into Files → Downloads.",
          "Move them into Photos from the Files app if you want them in the camera roll.",
        ],
      },
      {
        h2: "Format notes",
        body: [
          "Android JPEGs open natively on iPhone. If your Android shoots HEIC, iOS handles it fine. Videos in H.264 MP4 are the most compatible option in both directions.",
        ],
      },
    ],
    faq: [
      { q: "Do the photos keep their date?", a: "Yes, EXIF metadata travels with the original file." },
      { q: "Can I do hundreds at once?", a: "Yes, though bundling into an archive first is faster and easier to verify." },
    ],
  },
  {
    slug: "how-webrtc-file-sharing-works",
    title: "How WebRTC File Sharing Works",
    metaTitle: "How WebRTC File Sharing Works (Plain-English Explainer)",
    description:
      "Signalling, ICE, STUN, TURN and data channels explained simply — what actually happens when two browsers send a file to each other.",
    date: "2026-02-25",
    readMinutes: 8,
    category: "Technology",
    shortAnswer:
      "A server introduces the two browsers to each other, then they open an encrypted data channel and send file chunks directly, peer to peer.",
    sections: [
      {
        h2: "Step 1: signalling",
        body: [
          "Two browsers cannot find each other on their own. A signalling server relays small connection descriptions (SDP offers and answers) and network candidates between them. No file data passes through this step.",
        ],
      },
      {
        h2: "Step 2: ICE, STUN and TURN",
        body: [
          "Each browser gathers candidate addresses. STUN tells a browser how it looks from the outside, which usually allows a direct path through home routers. When both sides sit behind restrictive NAT or firewalls, a TURN server relays the encrypted stream as a fallback.",
        ],
      },
      {
        h2: "Step 3: the data channel",
        body: [
          "Once connected, an SCTP-over-DTLS data channel carries the payload. It is encrypted by design. Files are split into chunks, sent with flow control so the send buffer does not overflow, and reassembled on the other side.",
        ],
      },
      {
        h2: "Why transfers sometimes fail",
        list: [
          "Symmetric NAT on both ends with no relay available.",
          "Corporate firewalls blocking UDP entirely.",
          "Client isolation on guest Wi-Fi.",
          "A mobile tab suspended by the OS mid-transfer.",
        ],
      },
    ],
    faq: [
      { q: "Is WebRTC encrypted?", a: "Yes, DTLS encryption is mandatory in WebRTC." },
      { q: "Can the signalling server read my file?", a: "No, it only sees connection metadata in a peer-to-peer transfer." },
    ],
  },
  {
    slug: "share-files-between-two-computers",
    title: "How to Share Files Between Two Computers",
    metaTitle: "How to Share Files Between Two Computers (Any OS)",
    description:
      "From browser transfers to network shares: the practical ways to move files between two computers, and when each makes sense.",
    date: "2026-03-04",
    readMinutes: 6,
    category: "Guides",
    shortAnswer:
      "For a one-off transfer, a browser peer-to-peer tool is fastest. For ongoing access, set up a network share.",
    sections: [
      {
        h2: "One-off transfers",
        body: [
          "Open the same transfer page on both machines, pick the receiver, drag the files in. Nothing to install, works across Windows, macOS and Linux, and handles multi-gigabyte files.",
        ],
      },
      {
        h2: "Ongoing access",
        body: [
          "If you need the same folder available on both machines every day, a network share (SMB) or a synced folder is the better long-term answer. It costs more setup but removes the manual step.",
        ],
      },
      {
        h2: "Between different networks",
        body: [
          "Use a room code so the two browsers can find each other through signalling rather than local discovery. Throughput then depends on both internet connections, not your LAN.",
        ],
      },
    ],
    faq: [
      { q: "Which is fastest?", a: "A direct transfer over a wired or strong local Wi-Fi network is usually fastest." },
      { q: "Do both computers need the same OS?", a: "No, browser transfers are OS-agnostic." },
    ],
  },
  {
    slug: "send-files-without-installing-an-app",
    title: "How to Send Files Without Installing an App",
    metaTitle: "How to Send Files Without Installing an App",
    description:
      "Send files between devices using only a browser — useful on work machines, borrowed computers and locked-down phones.",
    date: "2026-03-11",
    readMinutes: 5,
    category: "Guides",
    shortAnswer:
      "Use a browser-based peer-to-peer transfer page. Nothing to install, nothing to sign up for, works on managed devices.",
    sections: [
      {
        h2: "When installing is not an option",
        list: [
          "Locked-down work laptops with no admin rights.",
          "A borrowed or public computer.",
          "A phone that is nearly out of storage.",
          "A one-time transfer that does not justify an app.",
        ],
      },
      {
        h2: "How the browser route works",
        body: [
          "Both sides open the same page. The page negotiates a direct connection and streams the file between the two browsers. When you close the tab, nothing is left behind except the received file.",
        ],
      },
      {
        h2: "Limits to expect",
        body: [
          "Both devices must be online at the same moment, and some corporate networks block the peer-to-peer traffic entirely. In that case a relay fallback or a different network is needed.",
        ],
      },
    ],
    faq: [
      { q: "Does it leave anything on the computer?", a: "Only the received file in the downloads folder." },
      { q: "Do I need an account?", a: "No." },
    ],
  },
  {
    slug: "p2p-vs-cloud-file-sharing",
    title: "P2P File Sharing vs Cloud File Sharing",
    metaTitle: "P2P vs Cloud File Sharing: Which Should You Use?",
    description:
      "Peer-to-peer and cloud sharing solve different problems. A clear breakdown of speed, privacy, limits and when each one wins.",
    date: "2026-03-18",
    readMinutes: 6,
    category: "Technology",
    shortAnswer:
      "Use peer-to-peer when both sides are online now and you want no stored copy. Use cloud when the recipient downloads later.",
    sections: [
      {
        h2: "Speed",
        body: [
          "Cloud sharing transfers the file twice: up to the server, then down to the recipient. Peer-to-peer transfers it once. On a local network the difference is dramatic; across continents it narrows.",
        ],
      },
      {
        h2: "Privacy",
        body: [
          "A cloud copy persists until deleted and sits under a provider's policies. A direct transfer leaves no stored copy, though signalling metadata and any relay are still part of the path — worth understanding rather than glossing over.",
        ],
      },
      {
        h2: "Reliability and convenience",
        body: [
          "Cloud links are asynchronous and resumable by nature. Peer-to-peer requires both parties present. For team workflows, cloud usually wins; for handing a file to the device in front of you, peer-to-peer is unbeatable.",
        ],
      },
    ],
    faq: [
      { q: "Is P2P always faster?", a: "On a local network, generally yes. Over the internet it depends on both upload speeds." },
      { q: "Can I combine both?", a: "Yes — many people use P2P for device-to-device and cloud for long-lived sharing." },
    ],
  },
  {
    slug: "transfer-files-over-wifi",
    title: "How to Transfer Files Over Wi-Fi",
    metaTitle: "How to Transfer Files Over Wi-Fi Between Any Devices",
    description:
      "Use your existing Wi-Fi network to move files between phones, tablets and computers, with tips for getting the fastest throughput.",
    date: "2026-03-25",
    readMinutes: 6,
    category: "Guides",
    shortAnswer:
      "Open a browser transfer page on both devices connected to the same Wi-Fi, select the receiver and send. Speed is limited mainly by your router.",
    sections: [
      {
        h2: "Getting the best speed",
        list: [
          "Use the 5 GHz or 6 GHz band rather than 2.4 GHz.",
          "Stay close to the router, or wire the desktop with Ethernet.",
          "Avoid transferring while someone streams 4K on the same network.",
          "Close other heavy tabs on both devices.",
        ],
      },
      {
        h2: "When Wi-Fi blocks device-to-device traffic",
        body: [
          "Guest networks and many corporate networks enable client isolation, which prevents devices from seeing each other. Local discovery will fail. Use a room code so the connection is negotiated through signalling instead.",
        ],
      },
      {
        h2: "Mesh networks and VLANs",
        body: [
          "Mesh systems sometimes place devices on separate subnets, and IoT VLANs deliberately separate traffic. Check that both devices are on the same SSID and subnet if discovery does not work.",
        ],
      },
    ],
    faq: [
      { q: "Does it use my mobile data?", a: "Not when both devices are on the same Wi-Fi and the connection is direct." },
      { q: "Why is my transfer slow?", a: "Usually the 2.4 GHz band, distance from the router, or a relayed rather than direct connection." },
    ],
  },
  {
    slug: "is-browser-file-sharing-secure",
    title: "Is Browser-Based File Sharing Secure?",
    metaTitle: "Is Browser-Based File Sharing Secure? An Honest Answer",
    description:
      "What WebRTC encryption does and does not protect, what a signalling server can see, and how to share sensitive files responsibly.",
    date: "2026-04-01",
    readMinutes: 7,
    category: "Security",
    shortAnswer:
      "Transport is encrypted by default, and direct transfers are not stored on a server — but 'encrypted in transit' is not the same as 'nobody could ever see it'.",
    sections: [
      {
        h2: "What is protected",
        list: [
          "The page is served over HTTPS.",
          "WebRTC data channels use mandatory DTLS encryption.",
          "In a direct transfer, no server receives the file bytes.",
          "Room codes and pairing secrets should be random and short-lived.",
        ],
      },
      {
        h2: "What is not automatically protected",
        body: [
          "Anyone who obtains your room code during its lifetime could join. A relay fallback places an intermediary in the network path, even if it does not store the data. And a compromised device on either end defeats any transport security.",
        ],
      },
      {
        h2: "Practical advice for sensitive files",
        list: [
          "Password-protect or encrypt the file before sending it.",
          "Use short expirations and password-protected rooms.",
          "Confirm the receiving device is the one you expect before accepting.",
          "Avoid untrusted public networks for confidential material.",
        ],
      },
      {
        h2: "Be sceptical of absolute claims",
        body: [
          "Any service claiming it can never see your data should be able to explain its architecture. Ask how signalling works, whether a relay is used, and what is logged. We document ours on the security and privacy pages.",
        ],
      },
    ],
    faq: [
      { q: "Is a relay less private than a direct connection?", a: "The stream remains encrypted, but a relay is an additional network hop worth knowing about." },
      { q: "Are room codes guessable?", a: "They should be random with enough entropy and a short lifetime. Ours expire automatically." },
    ],
  },
  {
    slug: "how-to-share-files-between-laptop-and-phone",
    title: "How to Share Files Between Laptop and Phone",
    metaTitle: "How to Share Files Between Laptop and Phone (Any OS)",
    description: "Whether you have a MacBook and an Android or a Windows PC and an iPhone, here is the fastest way to move files between your laptop and phone.",
    date: "2026-04-08",
    readMinutes: 6,
    category: "Guides",
    shortAnswer: "Use a browser-based P2P transfer. It bypasses OS restrictions and doesn't require any special apps or cables.",
    sections: [
      {
        h2: "The Cross-Platform Challenge",
        body: ["Laptops and phones often live in different ecosystems. AirDrop doesn't work with Android, and Windows' Nearby Share doesn't work with iPhone. A browser-based solution like ShareDrop IO bridges this gap effortlessly."]
      },
      {
        h2: "Step-by-Step Instructions",
        list: [
          "Launch sharedrop-io.online on your laptop browser.",
          "Open the same URL on your phone.",
          "On the laptop, you'll see a QR code. Scan it with your phone.",
          "Select the file on either device and hit send.",
          "Accept the transfer on the other side."
        ]
      },
      {
        h2: "Best for Privacy",
        body: ["Because the transfer happens directly between your devices, your private photos and documents never touch the cloud. This makes it ideal for sensitive work or personal data."]
      }
    ],
    faq: [
      { q: "Is it faster than email?", a: "Yes, especially for larger files like videos, as it bypasses attachment limits and upload/download cycles." },
      { q: "Does it work with tablets?", a: "Yes, tablets are treated just like phones or laptops depending on their browser capabilities." }
    ]
  },
  {
    slug: "how-to-send-a-large-zip-file",
    title: "How to Send a Large ZIP File Between Devices",
    metaTitle: "How to Send a Large ZIP File (No Upload Limits)",
    description: "Bundling files into a ZIP is great for organization. Here is how to send that large ZIP file directly to another device without cloud limits.",
    date: "2026-04-15",
    readMinutes: 5,
    category: "Guides",
    shortAnswer: "Zip your folder and use a P2P transfer tool to send it directly. It's much faster than uploading to a cloud drive first.",
    sections: [
      {
        h2: "Why ZIP Files?",
        body: ["ZIP files compress data and group multiple files into one. This makes the transfer more efficient and ensures the recipient gets everything in one neat package."]
      },
      {
        h2: "Sending Large Archives",
        body: ["Many services cap file sizes at 2GB. With ShareDrop IO, the limit is governed by your browser and device memory, often allowing for much larger transfers than traditional cloud-based tools."]
      }
    ],
    faq: [
      { q: "Does the recipient need to unzip it?", a: "Yes, they will receive the .zip file exactly as you sent it." },
      { q: "Can I send a folder without zipping?", a: "On most modern desktop browsers, yes! However, zipping is often more reliable for very complex folder structures." }
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [...CORE_POSTS, ...EXTRA_POSTS].sort((a, b) =>
  a.date < b.date ? 1 : -1,
);

export const BLOG_MAP: Record<string, BlogPost> = Object.fromEntries(
  BLOG_POSTS.map((p) => [p.slug, p]),
);

export function categorySlug(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const BLOG_CATEGORIES = Array.from(
  new Map(
    BLOG_POSTS.map((p) => [
      categorySlug(p.category),
      { name: p.category, slug: categorySlug(p.category) },
    ]),
  ).values(),
).sort((a, b) => a.name.localeCompare(b.name));

export function postsInCategory(slug: string) {
  return BLOG_POSTS.filter((p) => categorySlug(p.category) === slug);
}

/** Related posts: manual overrides first, then same category, then shared tags. */
export function relatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const picked: BlogPost[] = [];
  const add = (p?: BlogPost) => {
    if (p && p.slug !== post.slug && !picked.some((x) => x.slug === p.slug)) picked.push(p);
  };
  (post.relatedSlugs ?? []).forEach((s) => add(BLOG_MAP[s]));
  BLOG_POSTS.filter((p) => p.category === post.category).forEach(add);
  if (post.tags?.length) {
    BLOG_POSTS.filter((p) => p.tags?.some((t) => post.tags!.includes(t))).forEach(add);
  }
  BLOG_POSTS.forEach(add);
  return picked.slice(0, limit);
}

