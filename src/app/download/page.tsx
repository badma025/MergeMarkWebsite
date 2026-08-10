import type { Metadata } from "next";
import { DownloadOptions } from "@/components/DownloadOptions";
import { getLatestRelease } from "@/lib/github";

export const metadata: Metadata = {
  title: "Download | MergeMark",
  description: "Download the MergeMark beta for macOS, Windows, and Linux.",
};

export default async function DownloadPage() {
  const release = await getLatestRelease();
  const version = release?.tag_name || "v0.9.0";
  const versionNum = version.replace(/^v/, "");

  const links = {
    winExe: `https://github.com/badma025/MergeMark/releases/download/${version}/MergeMark_${versionNum}_x64-setup.exe`,
    winMsi: `https://github.com/badma025/MergeMark/releases/download/${version}/MergeMark_${versionNum}_x64_en-US.msi`,
    macDmg: `https://github.com/badma025/MergeMark/releases/download/${version}/MergeMark_${versionNum}_universal.dmg`,
    linuxDeb: `https://github.com/badma025/MergeMark/releases/download/${version}/MergeMark_${versionNum}_amd64.deb`,
    linuxAppImage: `https://github.com/badma025/MergeMark/releases/download/${version}/MergeMark_${versionNum}_amd64.AppImage`,
    linuxRpm: `https://github.com/badma025/MergeMark/releases/download/${version}/MergeMark-${versionNum}-1.x86_64.rpm`
  };

  return (
    <div className="container mx-auto max-w-6xl py-16 md:py-24 px-4 md:px-8">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          Download MergeMark
        </h1>
        <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Get the latest {version} Beta for your operating system.
        </p>
      </div>

      <DownloadOptions links={links} />
    </div>
  );
}
