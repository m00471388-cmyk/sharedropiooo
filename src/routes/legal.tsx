import { createFileRoute } from "@tanstack/react-router";
import { seoMeta } from "@/lib/site";

export const Route = createFileRoute("/legal")({
  head: () => seoMeta({ 
    title: 'Legal Information — ShareDrop IO', 
    description: 'Legal notices, trademarks, and disclaimers for ShareDrop IO.', 
    path: "/legal" 
  }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold sm:text-4xl">Legal Information</h1>
      
      <div className="prose-doc mt-8 space-y-10">
        <section>
          <h2 className="text-xl font-bold mb-4">Trademarks & Affiliations</h2>
          <p className="text-muted-foreground leading-relaxed">
            ShareDrop IO is an independent file-sharing platform. We are not affiliated with, sponsored by, or endorsed by:
          </p>
          <ul className="list-disc pl-6 mt-4 space-y-2 text-muted-foreground">
            <li>Apple Inc. (AirDrop)</li>
            <li>The creators of ShareDrop, PairDrop, or Snapdrop</li>
            <li>WeTransfer B.V.</li>
          </ul>
          <p className="mt-4 text-muted-foreground">
            All product names, logos, and brands are property of their respective owners. Use of these names, logos, and brands does not imply endorsement.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">Disclaimer</h2>
          <p className="text-muted-foreground leading-relaxed">
            The information provided on this website is for general informational purposes only. While we strive to provide a secure and reliable service, ShareDrop IO makes no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability with respect to the website or the information, products, or services contained on the website for any purpose.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">Service Availability</h2>
          <p className="text-muted-foreground leading-relaxed">
            We reserve the right to modify, suspend, or discontinue the service at any time without notice. We are not liable for any loss of data or interruption of service.
          </p>
        </section>
      </div>
    </div>
  );
}
