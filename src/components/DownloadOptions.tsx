"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Monitor, Terminal, Download } from "lucide-react";

interface DownloadLinks {
  winExe: string;
  winMsi: string;
  macDmg: string;
  linuxDeb: string;
  linuxAppImage: string;
  linuxRpm: string;
}

export function DownloadOptions({ links }: { links?: DownloadLinks }) {
  const [os, setOs] = useState<"mac" | "win" | "linux" | null>(null);

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    if (userAgent.indexOf("win") > -1) setOs("win");
    else if (userAgent.indexOf("mac") > -1) setOs("mac");
    else if (userAgent.indexOf("linux") > -1) setOs("linux");
  }, []);

  // Default links fallback just in case
  const defaultLinks: DownloadLinks = {
    winExe: "https://github.com/badma025/MergeMark/releases/download/v0.9.0/MergeMark_0.9.0_x64-setup.exe",
    winMsi: "https://github.com/badma025/MergeMark/releases/download/v0.9.0/MergeMark_0.9.0_x64_en-US.msi",
    macDmg: "https://github.com/badma025/MergeMark/releases/download/v0.9.0/MergeMark_0.9.0_universal.dmg",
    linuxDeb: "https://github.com/badma025/MergeMark/releases/download/v0.9.0/MergeMark_0.9.0_amd64.deb",
    linuxAppImage: "https://github.com/badma025/MergeMark/releases/download/v0.9.0/MergeMark_0.9.0_amd64.AppImage",
    linuxRpm: "https://github.com/badma025/MergeMark/releases/download/v0.9.0/MergeMark-0.9.0-1.x86_64.rpm"
  };

  const activeLinks = links || defaultLinks;

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
      {/* Windows */}
      <Card className={`flex flex-col justify-between bg-background/50 backdrop-blur relative overflow-hidden ${os === "win" ? "border-primary shadow-sm shadow-primary/20" : "border-border/50"}`}>
        {os === "win" && (
          <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
            Recommended
          </div>
        )}
        <CardHeader className="text-center pb-2">
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
            <Monitor className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Windows</CardTitle>
          <CardDescription className="text-base mt-2">
            Windows 10 and 11 (64-bit)
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center pt-0 pb-6">
          <p className="text-sm text-muted-foreground">
            .exe Installer
          </p>
        </CardContent>
        <CardFooter className="pt-0 flex-col gap-2">
          <Link href={activeLinks.winExe} className={buttonVariants({ className: "w-full text-md h-12" })}>
            <Download className="mr-2 h-5 w-5" /> Download for Windows
          </Link>
          <Link href={activeLinks.winMsi} className="text-xs text-muted-foreground hover:text-foreground hover:underline transition-colors">
            Or download the .msi installer
          </Link>
        </CardFooter>
      </Card>

      {/* macOS */}
      <Card className={`flex flex-col justify-between bg-background/50 backdrop-blur relative overflow-hidden ${os === "mac" ? "border-primary shadow-sm shadow-primary/20" : "border-border/50"}`}>
        {os === "mac" && (
          <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
            Recommended
          </div>
        )}
        <CardHeader className="text-center pb-2">
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
            <Monitor className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">macOS</CardTitle>
          <CardDescription className="text-base mt-2">
            macOS 12.0 or later (Apple Silicon & Intel)
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center pt-0 pb-6">
          <p className="text-sm text-muted-foreground">
            Universal .dmg
          </p>
        </CardContent>
        <CardFooter className="pt-0">
          <Link href={activeLinks.macDmg} className={buttonVariants({ className: "w-full text-md h-12" })}>
            <Download className="mr-2 h-5 w-5" /> Download for macOS
          </Link>
        </CardFooter>
      </Card>

      {/* Linux */}
      <Card className={`flex flex-col justify-between bg-background/50 backdrop-blur relative overflow-hidden ${os === "linux" ? "border-primary shadow-sm shadow-primary/20" : "border-border/50"}`}>
        {os === "linux" && (
          <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
            Recommended
          </div>
        )}
        <CardHeader className="text-center pb-2">
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
            <Terminal className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Linux</CardTitle>
          <CardDescription className="text-base mt-2">
            Ubuntu, Debian, Fedora, Arch
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center pt-0 pb-6">
          <p className="text-sm text-muted-foreground">
            .deb / .AppImage
          </p>
        </CardContent>
        <CardFooter className="pt-0 flex-col gap-2">
          <Link href={activeLinks.linuxDeb} className={buttonVariants({ className: "w-full text-md h-12" })}>
            <Download className="mr-2 h-5 w-5" /> Download for Linux (.deb)
          </Link>
          <div className="flex gap-4">
            <Link href={activeLinks.linuxAppImage} className="text-xs text-muted-foreground hover:text-foreground hover:underline transition-colors">
              .AppImage
            </Link>
            <Link href={activeLinks.linuxRpm} className="text-xs text-muted-foreground hover:text-foreground hover:underline transition-colors">
              .rpm
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
