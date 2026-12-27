import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, Zap, Globe, Ban, Smartphone, Laptop, Monitor, QrCode, Files, Folder } from "lucide-react";

import { ShareApp } from "@/components/share/ShareApp";
import { BLOG_POSTS } from "@/content/blog";
import { SITE, seoMeta } from "@/lib/site";

const LATEST_POSTS = BLOG_POSTS.slice(0, 6);


export const Route = createFileRoute("/")({
  head: () => seoMeta({
    title: "ShareDrop IO - Fast & Private File Sharing Between Devices",
    description: "Transfer files between phones, computers and tablets directly from your browser. Fast, private and easy file sharing with no app or signup required.",
    path: "/",
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": SITE.name,
          "url": SITE.url,
          "logo": `${SITE.url}/logo.png`,
          "sameAs": []
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": SITE.name,
          "url": SITE.url,
          "applicationCategory": "UtilitiesApplication",
          "operatingSystem": "Web, Android, iOS, Windows, macOS, Linux",
          "description": SITE.description,
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": SITE.name,
          "url": SITE.url,
          "potentialAction": {
            "@type": "SearchAction",
            "target": `${SITE.url}/search?q={search_term_string}`,
            "query-input": "required name=search_term_string"
          }
        }),
      },
    ],
  }),
  component: Home,
});

const BADGES = [
  { Icon: Lock, label: "Private by design" },
  { Icon: Zap, label: "Fast transfers" },
  { Icon: Globe, label: "Cross-platform" },
  { Icon: Ban, label: "No signup required" },
];

function Home() {
  return (
    <div>
      <section className="relative overflow-hidden px-4 pt-16 pb-10">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Share Files Between Devices, <span className="text-gradient">Instantly</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Transfer photos, videos, documents and more directly between your devices from your browser. No app. No account. No complicated setup.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#app"
              className="inline-flex min-h-12 items-center rounded-full bg-brand px-7 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Start Sharing
            </a>
            <Link
              to="/rooms"
              className="inline-flex min-h-12 items-center rounded-full border border-border bg-card px-7 text-sm font-semibold hover:bg-surface transition-transform hover:-translate-y-0.5"
            >
              Join a Room
            </Link>
            <Link
              to="/nearby"
              className="inline-flex min-h-12 items-center rounded-full border border-border bg-card px-7 text-sm font-semibold hover:bg-surface transition-transform hover:-translate-y-0.5"
            >
              Scan QR
            </Link>
          </div>
          <Link to="/how-it-works" className="mt-4 inline-block text-sm text-primary underline-offset-4 hover:underline">
            How it works →
          </Link>
          <ul className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
            {BADGES.map(({ Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 border border-border/50">
                <Icon className="size-4 text-primary" aria-hidden="true" /> {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-16 mb-20 max-w-4xl px-4">
           <div className="relative rounded-[2.5rem] border border-border bg-surface/30 p-8 sm:p-12 shadow-inner overflow-hidden">
              <div className="absolute inset-0 bg-gradient-brand opacity-[0.03]" />
              <div className="relative flex flex-col items-center justify-between gap-12 md:flex-row">
                 <div className="flex flex-col items-center gap-3 group">
                    <div className="size-20 rounded-3xl bg-card border border-border shadow-soft flex items-center justify-center text-primary transition-transform group-hover:scale-110">
                       <Smartphone className="size-10" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Mobile</span>
                 </div>
                 <div className="flex flex-1 items-center justify-center">
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent relative">
                       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-10 bg-card border border-border rounded-full flex items-center justify-center text-primary shadow-soft animate-pulse">
                          <Zap className="size-5" />
                       </div>
                    </div>
                 </div>
                 <div className="flex flex-col items-center gap-3 group">
                    <div className="size-24 rounded-3xl bg-card border border-border shadow-soft flex items-center justify-center text-primary transition-transform group-hover:scale-110">
                       <Laptop className="size-12" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Laptop</span>
                 </div>
                 <div className="flex flex-1 items-center justify-center">
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent relative">
                       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-10 bg-card border border-border rounded-full flex items-center justify-center text-primary shadow-soft animate-pulse">
                          <Zap className="size-5" />
                       </div>
                    </div>
                 </div>
                 <div className="flex flex-col items-center gap-3 group">
                    <div className="size-28 rounded-3xl bg-card border border-border shadow-soft flex items-center justify-center text-primary transition-transform group-hover:scale-110">
                       <Monitor className="size-14" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Desktop</span>
                 </div>
              </div>
           </div>
        </div>

        <div id="app" className="mx-auto max-w-5xl px-4">
          <ShareApp />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold sm:text-5xl tracking-tight">One Tool for Everyday File Transfers</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Seamlessly bridge the gap between all your devices with browser-based sharing.</p>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-20">
          {[
            { t: "Phone to PC", d: "Move photos, 4K videos, and mobile captures to your desktop workspace instantly.", icon: Smartphone },
            { t: "PC to Phone", d: "Send PDFs, documents, or long URLs to your mobile device for on-the-go access.", icon: Laptop },
            { t: "Laptop to Laptop", d: "Sync assets between your work and personal machines without a cloud middle-man.", icon: Monitor },
            { t: "Android to iPhone", d: "Share compatible files between mobile platforms without platform lock-in.", icon: Smartphone },
            { t: "Large Videos", d: "Stream multi-gigabyte video files directly without wait-for-upload cloud caps.", icon: Zap },
            { t: "Quick Text", d: "Securely move snippets, codes, or complex links between any device in seconds.", icon: Lock },
          ].map((card) => (
            <div key={card.t} className="rounded-[2.5rem] border border-border bg-card p-8 shadow-soft hover:shadow-lift transition-all group">
              <div className="mb-6 inline-flex size-14 items-center justify-center rounded-2xl bg-brand/10 text-primary group-hover:bg-brand group-hover:text-primary-foreground transition-colors">
                <card.icon className="size-7" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold mb-2">{card.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{card.d}</p>
            </div>
          ))}
        </div>

        <div className="text-center mb-16 pt-10">
          <h2 className="text-3xl font-bold sm:text-4xl tracking-tight">Built for Your Workflow</h2>
        </div>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4 mb-20">
          {["Students", "Freelancers", "Developers", "Photographers", "Remote Workers", "Families", "Teams", "Travelers"].map(role => (
            <div key={role} className="rounded-2xl border border-border bg-surface px-6 py-4 text-center font-bold text-sm hover:border-primary/50 transition-colors">
              {role}
            </div>
          ))}
        </div>

        <div className="text-center mb-16 pt-10">
          <h2 className="text-4xl font-bold sm:text-5xl tracking-tight">Advanced Features</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Direct Device Transfer", d: "Uses browser-based peer connections to keep data private and fast.", Icon: Zap },
            { t: "QR Pairing", d: "Connect mobile devices to computers instantly by scanning a secure code.", Icon: QrCode },
            { t: "Internet Rooms", d: "Share across different networks securely using temporary private rooms.", Icon: Globe },
            { t: "Large File Support", d: "Chunked transfer techniques allow for multi-gigabyte file movements.", Icon: Files },
            { t: "Folder Sharing", d: "Upload entire directory structures directly where browser support allows.", Icon: Folder },
            { t: "No Signup Required", d: "Start sharing immediately without the friction of account creation.", Icon: Ban },
            { t: "PWA Optimized", d: "Install ShareDrop IO to your home screen for a native app-like experience.", Icon: Smartphone },
            { t: "Multi-language", d: "Global support for EN, HI, ES, FR, DE, PT, ID, JA, and KO.", Icon: Globe },
          ].map(({ t, d, Icon }) => (
            <article key={t} className="rounded-3xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1">
              <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-brand/10 text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold">{t}</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{d}</p>
            </article>
          ))}
        </div>

        {/* WebRTC explanation */}
        <div className="mt-24 grid gap-8 md:grid-cols-2 items-start">
          <div className="prose-doc">
            <h2 id="how-the-connection-works">How the Connection Works</h2>
            <p>
              When two devices open ShareDrop IO, a small signalling service helps them find each
              other and exchange the information needed to connect. Once that handshake finishes,
              the file itself travels over a WebRTC data channel opened directly between the two
              browsers. The signalling service never carries your file contents.
            </p>
            <p>
              Some networks block direct connections — guest Wi-Fi, corporate firewalls and certain
              mobile carriers. In those cases the connection falls back to an encrypted relay
              (TURN) so the transfer still completes, at the cost of some speed.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-surface p-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              For technical readers
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li><strong className="text-foreground">Signalling:</strong> SDP offer/answer plus ICE candidate exchange over a secure channel.</li>
              <li><strong className="text-foreground">STUN:</strong> discovers the public address so peers can attempt a direct path.</li>
              <li><strong className="text-foreground">TURN:</strong> relay fallback when NAT traversal fails; still encrypted end to end by DTLS.</li>
              <li><strong className="text-foreground">DataChannel:</strong> binary chunks with backpressure control, so large files stream instead of buffering in memory.</li>
            </ul>
            <Link to="/how-it-works" className="mt-5 inline-block text-sm font-semibold text-primary hover:underline">
              Read the full technical walkthrough →
            </Link>
          </div>
        </div>

        {/* Privacy + security */}
        <div className="mt-20 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
            <h2 className="text-2xl font-bold">Privacy by architecture</h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              ShareDrop IO attempts direct browser-to-browser transfers whenever network conditions
              allow. Some network configurations may require a relay connection, which we tell you
              about in the connection status rather than hiding it. There is no account, no library
              and no long-term storage of your files.
            </p>
            <Link to="/privacy" className="mt-5 inline-block text-sm font-semibold text-primary hover:underline">
              Read the privacy policy →
            </Link>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
            <h2 className="text-2xl font-bold">Security controls</h2>
            <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
              {[
                "HTTPS everywhere",
                "Encrypted WebRTC channels (DTLS)",
                "Secure random room IDs",
                "Short-lived QR tokens",
                "Hashed room passwords",
                "Rate-limited join attempts",
                "Filename sanitisation",
                "Automatic session expiry",
              ].map((s) => (
                <li key={s}>· {s}</li>
              ))}
            </ul>
            <Link to="/security" className="mt-5 inline-block text-sm font-semibold text-primary hover:underline">
              See the security model and its limits →
            </Link>
          </div>
        </div>

        {/* Compatibility */}
        <div className="mt-20 rounded-3xl border border-border bg-surface p-8">
          <h2 className="text-2xl font-bold sm:text-3xl">Device and browser compatibility</h2>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
            ShareDrop IO runs in modern browsers on Windows, macOS, Linux, Android, iPhone and iPad.
            Some capabilities are browser dependent — folder selection and camera-based QR scanning
            in particular.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="text-xs uppercase tracking-widest text-muted-foreground">
                <tr>
                  <th className="py-2 pr-4">Capability</th>
                  <th className="py-2 pr-4">Chrome / Edge</th>
                  <th className="py-2 pr-4">Firefox</th>
                  <th className="py-2 pr-4">Safari</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  ["File transfer", "Supported", "Supported", "Supported"],
                  ["Multiple files", "Supported", "Supported", "Supported"],
                  ["Folder selection", "Supported (desktop)", "Not supported", "Not supported"],
                  ["QR scanning", "Supported", "Browser dependent", "Supported (iOS 15+)"],
                  ["Internet rooms", "Supported", "Supported", "Supported"],
                  ["Install as app (PWA)", "Supported", "Limited", "Limited"],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td className="py-2 pr-4 font-semibold">{row[0]}</td>
                    <td className="py-2 pr-4 text-muted-foreground">{row[1]}</td>
                    <td className="py-2 pr-4 text-muted-foreground">{row[2]}</td>
                    <td className="py-2 pr-4 text-muted-foreground">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link to="/compatibility" className="mt-5 inline-block text-sm font-semibold text-primary hover:underline">
            Full compatibility matrix →
          </Link>
        </div>

        {/* Comparison */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold sm:text-3xl">ShareDrop IO vs PairDrop vs Snapdrop</h2>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
            All three are browser-based and use WebRTC for the actual transfer. Capabilities vary by
            version and by the instance you use, so treat this as a starting point rather than a
            verdict.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="text-xs uppercase tracking-widest text-muted-foreground">
                <tr>
                  <th className="py-2 pr-4">Feature</th>
                  <th className="py-2 pr-4">ShareDrop IO</th>
                  <th className="py-2 pr-4">PairDrop</th>
                  <th className="py-2 pr-4">Snapdrop</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Same-network discovery", "Supported", "Supported", "Supported"],
                  ["Internet rooms / codes", "Supported", "Supported", "Varies"],
                  ["QR pairing", "Supported", "Supported", "Varies"],
                  ["Device pairing memory", "Supported", "Supported", "Varies"],
                  ["Chunked large-file transfer", "Supported", "Varies", "Varies"],
                  ["No signup required", "Supported", "Supported", "Supported"],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td className="py-2 pr-4 font-semibold">{row[0]}</td>
                    <td className="py-2 pr-4 text-primary">{row[1]}</td>
                    <td className="py-2 pr-4 text-muted-foreground">{row[2]}</td>
                    <td className="py-2 pr-4 text-muted-foreground">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-primary">
            <Link to="/sharedrop-alternative" className="hover:underline">ShareDrop alternative</Link>
            <Link to="/pairdrop-alternative" className="hover:underline">PairDrop alternative</Link>
            <Link to="/snapdrop-alternative" className="hover:underline">Snapdrop alternative</Link>
          </div>
        </div>

        {/* AirDrop */}
        <div className="mt-20 rounded-3xl border border-border bg-card p-8 shadow-soft">
          <h2 className="text-2xl font-bold sm:text-3xl">
            An AirDrop Alternative for Windows, Android and More
          </h2>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground leading-relaxed">
            AirDrop only works between Apple devices. ShareDrop IO covers the combinations it
            cannot: Android to Windows, iPhone to PC, Mac to Windows, Linux to anything. Because it
            runs in the browser, both sides only need a web address — nothing to install and no
            ecosystem to join. ShareDrop IO is an independent project and is not affiliated with
            Apple.
          </p>
          <Link to="/airdrop-alternative" className="mt-5 inline-block text-sm font-semibold text-primary hover:underline">
            How the AirDrop alternative works →
          </Link>
        </div>

        {/* Blog */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold sm:text-3xl">From the blog</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LATEST_POSTS.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="block h-full rounded-2xl border border-border bg-card p-5 shadow-soft transition-transform hover:-translate-y-0.5"
                >
                  <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                    {p.category}
                  </span>
                  <h3 className="mt-2 text-base font-bold">{p.title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground">{p.description}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/blog" className="mt-6 inline-block text-sm font-semibold text-primary hover:underline">
            Read all {BLOG_POSTS.length} articles →
          </Link>
        </div>


        <div className="mt-24 pt-20 border-t border-border">
          <h2 className="text-3xl font-bold sm:text-4xl tracking-tight text-center mb-12">Frequently Asked Questions</h2>
          <dl className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { q: "Is ShareDrop IO free to use?", a: "Yes, basic file sharing is completely free with no limits on transfer volume." },
              { q: "Do I need to create an account?", a: "No signup is required for direct device-to-device transfers." },
              { q: "Is my data stored on your servers?", a: "No. Files stream directly between devices via WebRTC; we never see or store your content." },
              { q: "How large can the files be?", a: "We support multi-gigabyte files thanks to chunked transfer technology." },
              { q: "Does it work on iPhone and Android?", a: "Yes, it works in any modern mobile browser including Safari and Chrome." },
              { q: "Can I send files across different networks?", a: "Yes, use a 'Room' or QR code to connect devices on different Wi-Fi or mobile data." },
              { q: "Is the transfer encrypted?", a: "Yes, all transfers use mandatory DTLS encryption for end-to-end security." },
              { q: "Do I need to install an app?", a: "No, ShareDrop IO is a browser-based tool. You can install it as a PWA for convenience, but it's not required." },
              { q: "What is the transfer speed?", a: "Speeds are limited only by your local network or internet connection quality." }
            ].map(f => (
              <div key={f.q} className="rounded-2xl border border-border bg-surface p-6">
                <dt className="font-bold text-base mb-2">{f.q}</dt>
                <dd className="text-sm text-muted-foreground leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 text-center">
            <Link to="/faq" className="text-sm font-bold text-primary hover:underline">View all FAQs →</Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 not-prose">
          {[
            { l: "ShareDrop Alternative", to: "/sharedrop-alternative" },
            { l: "PairDrop Alternative", to: "/pairdrop-alternative" },
            { l: "Snapdrop Alternative", to: "/snapdrop-alternative" },
            { l: "AirDrop Alternative", to: "/airdrop-alternative" },
            { l: "Phone to PC", to: "/phone-to-pc" },
            { l: "Android to PC", to: "/android-to-pc" },
            { l: "iPhone to PC", to: "/iphone-to-pc" },
            { l: "Send Large Files", to: "/send-large-files" },
            { l: "How It Works", to: "/how-it-works" },
            { l: "Security", to: "/security" },
            { l: "FAQ", to: "/faq" },
            { l: "Blog", to: "/blog" },
          ].map(link => (
            <Link key={link.to} to={link.to} className="text-sm font-medium text-primary hover:underline">
              {link.l}
            </Link>
          ))}
        </div>
        
        <div className="mt-16 pt-8 border-t border-border text-center text-xs text-muted-foreground">
          <p>Keywords: share drop, sharedrop, share drop io, sharedrop online, sharedrop file sharing, PairDrop, Snapdrop, AirDrop alternative, browser file sharing, P2P file sharing, WebRTC file transfer, wireless file transfer, phone to PC file transfer, Android to PC, iPhone to PC, large file transfer, no signup file sharing.</p>
        </div>
      </section>

      <section className="bg-brand py-24 text-primary-foreground">
         <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="text-3xl font-bold sm:text-5xl">Ready to Share a File?</h2>
            <p className="mt-6 text-xl opacity-90">Start transferring files between your devices instantly.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
               <a href="#app" className="inline-flex min-h-14 items-center rounded-full bg-white px-10 text-base font-bold text-brand shadow-xl transition-transform hover:scale-105">
                 Start Sharing Now
               </a>
               <Link to="/rooms" className="inline-flex min-h-14 items-center rounded-full border-2 border-white/30 bg-white/10 px-10 text-base font-bold backdrop-blur-sm transition-transform hover:bg-white/20">
                 Join a Room
               </Link>
            </div>
         </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-24 prose-doc">
        <h2 id="what-is-sharedrop-io">What Is ShareDrop IO?</h2>
        <p>
          ShareDrop IO is a modern, browser-based file sharing platform designed for speed and privacy. It allows you to transfer documents, photos, and large videos between devices without the need for cables, USB drives, or cloud storage middle-men. By leveraging WebRTC technology, ShareDrop IO establishes a direct peer-to-peer connection between your devices, ensuring your data remains private and transfers happen at the maximum possible speed allowed by your local network.
        </p>

        <h2>Transfer Files Between Any Compatible Devices</h2>
        <p>
          Our platform is built to be truly cross-platform. Whether you are moving a high-resolution photo from an <strong>iPhone to a Windows PC</strong>, or sending a large zip file from <strong>Android to a Mac</strong>, ShareDrop IO handles it seamlessly. It works between:
        </p>
        <ul>
          <li><strong>Phone to PC:</strong> Move mobile captures to your desktop workspace instantly.</li>
          <li><strong>PC to Phone:</strong> Send links, PDFs, or documents to your mobile device for on-the-go access.</li>
          <li><strong>Tablet to Computer:</strong> Sync design assets or notes between your iPad/Android tablet and laptop.</li>
          <li><strong>Cross-OS:</strong> Seamlessly bridge the gap between Android, iOS, Windows, macOS, and Linux.</li>
        </ul>

        <h2>How ShareDrop IO Works</h2>
        <ol>
          <li><strong>Open the website:</strong> Launch sharedrop-io.online on both the sending and receiving devices.</li>
          <li><strong>Connect devices:</strong> Devices on the same network will discover each other automatically. For different networks, use a secure Room or scan a QR code.</li>
          <li><strong>Choose files:</strong> Select the files or folders you wish to transfer.</li>
          <li><strong>Accept the transfer:</strong> The receiving device will see a prompt to accept the incoming files.</li>
          <li><strong>Download:</strong> Files stream directly into your browser's download folder.</li>
          <li><strong>Safety first:</strong> Always verify the sender before accepting files.</li>
        </ol>

        <h2>Why Use ShareDrop IO?</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 not-prose">
          {[
            { t: "Fast", d: "Direct P2P transfers using your full local bandwidth." },
            { t: "Private", d: "No files are stored on our servers; they stream device-to-device." },
            { t: "No Signup", d: "Start sharing immediately without creating an account." },
            { t: "Cross-platform", d: "Works on any device with a modern web browser." },
            { t: "QR Connection", d: "Easily pair devices by scanning a secure code." },
            { t: "Rooms", d: "Create temporary private rooms for group sharing." },
            { t: "Large Files", d: "Support for multi-gigabyte files with chunked streaming." },
            { t: "PWA", d: "Install as a light-weight app for even faster access." },
          ].map((card) => (
            <div key={card.t} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <h3 className="font-bold text-primary">{card.t}</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{card.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
