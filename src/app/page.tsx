import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Database, FileText, Search } from "lucide-react";
import { getLatestRelease } from "@/lib/github";

export default async function Home() {
  const release = await getLatestRelease();
  const version = release?.tag_name || "v0.9.0";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-24 md:py-32 lg:py-48 flex items-center justify-center">
        <div className="container px-4 md:px-6 text-center mx-auto max-w-6xl">
          <div className="flex flex-col items-center space-y-8">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl/none max-w-4xl bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              Transform Dense Past Papers into Question Cards.
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A privacy-first desktop engine. Combine questions across exam boards to create a suite of questions. Zero friction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 min-w-[200px] justify-center w-full">
              <Link href="/download" className={buttonVariants({ size: "lg", className: "px-8 h-12 text-md font-medium" })}>
                Download {version} Beta
              </Link>
              <Link href="https://github.com/badma025/MergeMark/" target="_blank" className={buttonVariants({ variant: "outline", size: "lg", className: "px-8 h-12 text-md font-medium" })}>
                View on GitHub
              </Link>
            </div>
          </div>

          {/* Hero Demo Video */}
          <div className="mt-16 w-full max-w-5xl mx-auto rounded-xl border border-border bg-background/50 backdrop-blur shadow-2xl overflow-hidden relative group">
            <video
              src="/videos/file_import_demo.mp4"
              autoPlay
              loop
              muted
              playsInline
              disablePictureInPicture
              className="w-full h-auto object-cover rounded-xl scale-[1.06] pointer-events-none select-none"
            />
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full py-24 bg-background flex justify-center">
        <div className="container px-4 md:px-6 mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Engineered for Speed & Privacy
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Every feature of MergeMark is built to help you extract, organize, and compile past papers without ever compromising your privacy.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 lg:grid-cols-2 lg:gap-12">

            <Card className="bg-background/50 backdrop-blur border-border/50 overflow-hidden flex flex-col">
              {/* Repository Search & Filter Demo Video */}
              <div className="w-full border-b border-border/50 overflow-hidden relative">
                <video
                  src="/videos/file_search_demo.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  disablePictureInPicture
                  className="w-full h-auto object-cover scale-[1.06] pointer-events-none select-none"
                />
              </div>
              <CardHeader className="space-y-1 flex flex-row items-center gap-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Search className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-xl">Instant Search & Filtering</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-foreground/70">
                  Search across your entire repository by subject, module, or topic. Instantly filter past paper questions to build targeted study sessions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-background/50 backdrop-blur border-border/50">
              <CardHeader className="space-y-1 flex flex-row items-center gap-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Database className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-xl">100% Local & Private</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-foreground/70">
                  Built on a local SQLite database. Your files and data live strictly on your machine and are never uploaded to our servers.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-background/50 backdrop-blur border-border/50">
              <CardHeader className="space-y-1 flex flex-row items-center gap-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <BrainCircuit className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-xl">Bring Your Own Key</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-foreground/70">
                  Includes 3 free parses. Then plug in your own AI provider key to process unlimited papers at raw API cost—no SaaS subscriptions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-background/50 backdrop-blur border-border/50 overflow-hidden flex flex-col">
              {/* Worksheet Builder & Export Demo Video */}
              <div className="w-full border-b border-border/50 overflow-hidden relative">
                <video
                  src="/videos/file_export_demo.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  disablePictureInPicture
                  className="w-full h-auto object-cover scale-[1.06] pointer-events-none select-none"
                />
              </div>
              <CardHeader className="space-y-1 flex flex-row items-center gap-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-xl">Worksheet Builder & Export</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-foreground/70">
                  Assemble customized worksheets and mark schemes with a single click. Export clean PDFs with native LaTeX mathematical formatting ready for print or revision.
                </CardDescription>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>
    </div>
  );
}
