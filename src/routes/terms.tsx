import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbLd, seoMeta } from "@/lib/site";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/terms")({
  head: () => seoMeta({ 
    title: 'Terms of Service — ShareDrop IO', 
    description: 'The terms and conditions for using ShareDrop IO for file sharing.', 
    path: "/terms",
    scripts: [
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: "Terms", item: "/terms" },
      ]),
    ]
  }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Terms" }]} />
      <h1 className="text-3xl font-bold sm:text-4xl">Terms of Service</h1>
      <p className="mt-4 text-lg text-muted-foreground">Please read these terms carefully before using ShareDrop IO.</p>
      
      <div className="prose-doc mt-8 space-y-10">
        <section>
          <h2 className="text-xl font-bold mb-4">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            By accessing or using ShareDrop IO, you agree to be bound by these Terms of Service. If you do not agree, please do not use the service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">2. Description of Service</h2>
          <p className="text-muted-foreground leading-relaxed">
            ShareDrop IO is a browser-based tool that facilitates peer-to-peer file sharing between devices. We do not store files on our servers and act only as a facilitator for connections.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">3. Use of the Service</h2>
          <p className="text-muted-foreground leading-relaxed">
            You agree to use the service only for lawful purposes. You are solely responsible for the content you share. Sharing illegal, copyrighted, or malicious material is strictly prohibited.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">4. Prohibited Content & Abuse</h2>
          <p className="text-muted-foreground leading-relaxed">
            You may not use ShareDrop IO to transfer any material that is illegal, defamatory, threatening, or infringing on intellectual property rights. We reserve the right to limit access to our signaling infrastructure for users who abuse the service or violate these terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">5. Service Availability</h2>
          <p className="text-muted-foreground leading-relaxed">
            While we aim for maximum uptime, ShareDrop IO is provided "as is" and we do not guarantee the service will always be available. We may modify or discontinue features at any time without notice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">6. File Responsibility</h2>
          <p className="text-muted-foreground leading-relaxed">
            You are entirely responsible for the files you choose to share. We do not have access to your file content and cannot recover or delete files once they have been transferred to the recipient's device.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">7. Temporary Rooms & Pairing</h2>
          <p className="text-muted-foreground leading-relaxed">
            Sharing rooms and device pairings are temporary and intended for immediate use. You should not rely on them for long-term storage or ongoing access.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">8. Third-Party Services</h2>
          <p className="text-muted-foreground leading-relaxed">
            The service may rely on third-party infrastructure providers. We are not responsible for any issues arising from these third-party services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">9. Limitation of Liability</h2>
          <p className="text-muted-foreground leading-relaxed">
            To the maximum extent permitted by law, ShareDrop IO shall not be liable for any indirect, incidental, or consequential damages arising out of your use of the service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">10. Changes to Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            We reserve the right to modify these terms. Your continued use of ShareDrop IO after changes are posted constitutes your acceptance of the new terms.
          </p>
        </section>
      </div>
    </div>
  );
}
