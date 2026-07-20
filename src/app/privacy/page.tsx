import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | MergeMark",
  description: "Privacy Policy for MergeMark.",
};

export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto max-w-4xl py-12 md:py-24 px-4 md:px-8">
      <div className="prose prose-invert max-w-none">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-8 tracking-tight">Privacy Policy</h1>
        
        <p className="text-muted-foreground mb-8">
          Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
          <p className="mb-4 text-foreground/80 leading-relaxed">
            MergeMark ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains our practices regarding the collection, use, and disclosure of information when you use our desktop application and website.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">2. 100% Local Processing</h2>
          <p className="mb-4 text-foreground/80 leading-relaxed">
            MergeMark is a "local-first" desktop application. This means:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-foreground/80">
            <li>Your files, documents, and extracted data never leave your device.</li>
            <li>All parsing and data extraction metadata are stored locally on a SQLite database on your machine.</li>
            <li>We do not collect telemetry, usage analytics, or crash reports without explicit opt-in.</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">3. Bring Your Own Key (BYOK)</h2>
          <p className="mb-4 text-foreground/80 leading-relaxed">
            If you choose to use the "Bring Your Own Key" (BYOK) feature to process unlimited papers, your API key is stored securely on your local device. When processing documents:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-foreground/80">
            <li>Your document segments are sent directly from your machine to the respective AI provider (e.g., OpenAI, Anthropic).</li>
            <li>We do not proxy these requests, nor do we log or inspect the contents being sent.</li>
            <li>You are subject to the privacy policies of the AI provider you choose to use.</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">4. Changes to This Policy</h2>
          <p className="mb-4 text-foreground/80 leading-relaxed">
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
          </p>
        </section>
        
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">5. Contact Us</h2>
          <p className="mb-4 text-foreground/80 leading-relaxed">
            If you have any questions about this Privacy Policy, please reach out to us via our GitHub repository or Discord server.
          </p>
        </section>
      </div>
    </div>
  );
}
