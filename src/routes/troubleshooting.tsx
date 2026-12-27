import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { breadcrumbLd, faqLd, seoMeta } from "@/lib/site";

type Item = {
  symptom: string;
  cause: string;
  fixes: string[];
};

const ITEMS: { group: string; items: Item[] }[] = [
  {
    group: "Devices and discovery",
    items: [
      {
        symptom: "The other device does not appear in the list",
        cause:
          "The two browsers are not on the same discovery network, or one tab is in the background.",
        fixes: [
          "Open the same page on both devices and keep both tabs visible.",
          "Confirm both devices are on the same Wi-Fi network, not one on mobile data.",
          "Guest and public Wi-Fi often isolate clients — use QR pairing or an internet room instead.",
          "Reload both pages; discovery re-announces on load.",
        ],
      },
      {
        symptom: "A device appears but shows as offline",
        cause: "The signalling connection dropped, usually after a sleep or network switch.",
        fixes: [
          "Reload the page on the device shown as offline.",
          "Disable battery saver, which suspends background sockets on mobile.",
        ],
      },
      {
        symptom: "Room expired",
        cause: "Rooms are temporary by design and close automatically.",
        fixes: ["Create a new room and share the fresh code or link."],
      },
      {
        symptom: "Share expired",
        cause: "Share links carry an expiry so old links cannot be reused.",
        fixes: ["Ask the sender to create a new share, or send directly device to device."],
      },
    ],
  },
  {
    group: "QR and pairing",
    items: [
      {
        symptom: "QR code will not scan",
        cause: "Low screen brightness, a dirty lens or a scaled-down code.",
        fixes: [
          "Raise screen brightness and hold the camera 15-25 cm away.",
          "Refresh the code — codes expire after a short window.",
          "Type the pairing code manually instead of scanning.",
        ],
      },
      {
        symptom: "Camera permission denied",
        cause: "The browser blocked camera access for the site, or the page is not on HTTPS.",
        fixes: [
          "Open the site padlock menu and allow camera, then reload.",
          "On iOS check Settings, Safari, Camera and set it to Ask or Allow.",
          "In-app browsers inside social apps often block the camera. Open in Safari or Chrome.",
        ],
      },
      {
        symptom: "QR says invalid or already used",
        cause: "The token behind the code expired or was consumed by another device.",
        fixes: ["Generate a new code on the sending device."],
      },
    ],
  },
  {
    group: "Connection",
    items: [
      {
        symptom: "Connection failed",
        cause:
          "A direct peer path could not be established and no relay was reachable — typically strict firewalls or a VPN.",
        fixes: [
          "Turn off the VPN on either device and retry.",
          "Switch one device to a mobile hotspot to test the network.",
          "Corporate networks often block UDP; ask for outbound UDP or use a room over the internet.",
        ],
      },
      {
        symptom: "It connects but the transfer is very slow",
        cause: "The connection fell back to a relay, or Wi-Fi signal is weak.",
        fixes: [
          "Move both devices closer to the router.",
          "Prefer the 5 GHz Wi-Fi band on both devices.",
          "Close other heavy uploads on the sending device.",
        ],
      },
      {
        symptom: "Reconnecting repeatedly",
        cause: "The network is switching between Wi-Fi and mobile data.",
        fixes: [
          "Disable mobile data during the transfer, or disable Wi-Fi and use mobile data on both.",
        ],
      },
    ],
  },
  {
    group: "Transfers",
    items: [
      {
        symptom: "Transfer stuck at a percentage",
        cause: "The receiving tab was suspended, or the sender's buffer stalled.",
        fixes: [
          "Bring both tabs to the foreground and keep the screens awake.",
          "Cancel and retry — completed chunks make the retry faster where resume is supported.",
        ],
      },
      {
        symptom: "Large file fails near the end",
        cause: "Device storage ran out, or the browser hit a memory limit.",
        fixes: [
          "Free space on the receiving device before retrying.",
          "Split very large archives into parts.",
          "On mobile, close other tabs to release memory.",
        ],
      },
      {
        symptom: "File verification failed",
        cause: "A chunk arrived corrupted, so the integrity check rejected the file.",
        fixes: ["Retry the transfer; the file is discarded rather than saved damaged."],
      },
      {
        symptom: "Downloaded file will not open on iPhone",
        cause: "iOS saved it into the Files app rather than Photos.",
        fixes: [
          "Open the Files app, go to Downloads, then share the item into Photos if it is media.",
        ],
      },
    ],
  },
];

const FAQ = [
  {
    q: "Why does it work on my home Wi-Fi but not at the office?",
    a: "Corporate networks usually block the UDP traffic WebRTC uses for a direct path. A relay connection is the fallback; if outbound relay ports are also blocked, nothing can connect.",
  },
  {
    q: "Does a VPN break transfers?",
    a: "Often, yes. VPNs change the apparent network of one device and can prevent a direct route being found. Disable it on one side and retry.",
  },
  {
    q: "Why do transfers pause when I switch apps on my phone?",
    a: "Mobile browsers suspend background tabs to save battery. Keep the tab open and the screen on until the transfer finishes.",
  },
];

export const Route = createFileRoute("/troubleshooting")({
  head: () =>
    seoMeta({
      title: "Troubleshooting File Transfers — ShareDrop IO",
      description:
        "Fixes for devices not appearing, QR scanning problems, failed connections, stuck transfers, VPN and firewall issues in browser file sharing.",
      path: "/troubleshooting",
      scripts: [
        breadcrumbLd([
          { name: "Home", item: "/" },
          { name: "Troubleshooting", item: "/troubleshooting" },
        ]),
        faqLd(FAQ),
      ],
    }),
  component: TroubleshootingPage,
});

function TroubleshootingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Troubleshooting" }]} />
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Troubleshooting</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Almost every failed transfer comes down to one of three things: the tab went to sleep, the
        network blocks direct connections, or a code expired. Find your symptom below.
      </p>

      <div className="mt-10 space-y-12">
        {ITEMS.map((group) => (
          <section key={group.group}>
            <h2 className="text-2xl font-bold">{group.group}</h2>
            <div className="mt-4 space-y-4">
              {group.items.map((it) => (
                <details
                  key={it.symptom}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <summary className="cursor-pointer font-semibold">{it.symptom}</summary>
                  <p className="mt-3 text-sm text-muted-foreground">
                    <strong className="text-surface-foreground">Likely cause: </strong>
                    {it.cause}
                  </p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                    {it.fixes.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Still stuck?</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
          <li>
            Check whether your browser supports the feature on the{" "}
            <Link to="/compatibility" className="text-primary underline">
              compatibility page
            </Link>
            .
          </li>
          <li>
            Read{" "}
            <Link to="/how-it-works" className="text-primary underline">
              how it works
            </Link>{" "}
            to understand what happens at each stage.
          </li>
          <li>
            <Link to="/contact" className="text-primary underline">
              Contact us
            </Link>{" "}
            with your browser, OS and the exact stage where it stops.
          </li>
        </ul>
      </section>

      <div className="mt-10 rounded-2xl border border-primary/30 bg-primary/5 p-6">
        <h2 className="text-xl font-semibold">Try the transfer again</h2>
        <Link
          to="/transfer"
          className="mt-4 inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Start Sharing
        </Link>
      </div>
    </div>
  );
}
