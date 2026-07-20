import type { Metadata } from "next";
import { DownloadOptions } from "@/components/DownloadOptions";

export const metadata: Metadata = {
  title: "Download | MergeMark",
  description: "Download the MergeMark beta for macOS, Windows, and Linux.",
};

export default function DownloadPage() {
  return (
    <div className="container mx-auto max-w-6xl py-16 md:py-24 px-4 md:px-8">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          Download MergeMark
        </h1>
        <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Get the latest v0.9.0 Beta for your operating system.
        </p>
      </div>

      <DownloadOptions />
    </div>
  );
}
