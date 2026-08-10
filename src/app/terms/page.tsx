import type { Metadata } from "next";
import { getLatestRelease } from "@/lib/github";

export const metadata: Metadata = {
  title: "Terms of Service | MergeMark",
  description: "Terms of Service for MergeMark.",
};

export default async function TermsOfService() {
  const release = await getLatestRelease();
  const version = release?.tag_name || "v0.9.0";

  return (
    <div className="container mx-auto max-w-4xl py-12 md:py-24 px-4 md:px-8">
      <div className="prose prose-invert max-w-none">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-8 tracking-tight">Terms of Service</h1>
        
        <p className="text-muted-foreground mb-8">
          Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
          <p className="mb-4 text-foreground/80 leading-relaxed">
            By downloading, installing, or using the MergeMark desktop application ("Software"), you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use the Software.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">2. Beta Software</h2>
          <p className="mb-4 text-foreground/80 leading-relaxed">
            MergeMark is currently distributed as Beta Software (e.g., version {version}). This means the Software is provided "as is" and "as available," without any warranties of any kind, either express or implied.
          </p>
          <p className="mb-4 text-foreground/80 leading-relaxed">
            We do not guarantee that the Software will be error-free or uninterrupted, or that any defects will be corrected. You use the Beta Software at your own risk.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">3. License & Copyright</h2>
          <p className="mb-4 text-foreground/80 leading-relaxed">
            <strong>Copyright (c) 2026 MergeMark. All Rights Reserved.</strong>
          </p>
          <p className="mb-4 text-foreground/80 leading-relaxed">
            The Software, its UI, algorithms, and associated website content are proprietary. You may view the code for educational and portfolio evaluation purposes. However, you may not copy, modify, distribute, or use this code (or any of its assets) for commercial or non-commercial purposes without explicit written permission.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">4. Third-Party APIs (BYOK)</h2>
          <p className="mb-4 text-foreground/80 leading-relaxed">
            MergeMark provides a "Bring Your Own Key" (BYOK) functionality that allows you to interface with third-party AI APIs (such as OpenAI or Anthropic). You are solely responsible for compliance with the terms and conditions of any third-party services you connect to MergeMark, as well as any fees incurred through your usage of those APIs.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">5. Limitation of Liability</h2>
          <p className="mb-4 text-foreground/80 leading-relaxed">
            To the maximum extent permitted by law, MergeMark shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from your access to or use of or inability to access or use the Software.
          </p>
        </section>
      </div>
    </div>
  );
}
