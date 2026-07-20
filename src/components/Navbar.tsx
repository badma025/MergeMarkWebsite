import Link from "next/link";
import Image from "next/image";
import { Icons } from "@/components/icons";
import { Button, buttonVariants } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto max-w-6xl flex h-16 items-center px-4 md:px-8">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Image src="/mergemark.svg" alt="MergeMark Logo" width={28} height={28} className="rounded-sm" />
            <span className="hidden font-bold sm:inline-block">
              MergeMark
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/#features"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Features
            </Link>
            <Link
              href="/feedback"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Feedback
            </Link>
            <Link
              href="/privacy"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Terms
            </Link>
          </nav>
        </div>
        
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Mobile Logo */}
            <Link href="/" className="mr-6 flex items-center space-x-2 md:hidden">
              <Image src="/mergemark.svg" alt="MergeMark Logo" width={28} height={28} className="rounded-sm" />
              <span className="font-bold inline-block">
                MergeMark
              </span>
            </Link>
          </div>
          <nav className="flex items-center space-x-2">
            <Link
              href="https://github.com/badma025/MergeMark/"
              target="_blank"
              rel="noreferrer"
            >
              <div className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 py-2 w-9 px-0">
                <Icons.gitHub className="h-4 w-4" />
                <span className="sr-only">GitHub</span>
              </div>
            </Link>
            <Link
              href="https://discord.gg/ZK2Pz4Nqy"
              target="_blank"
              rel="noreferrer"
            >
              <div className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 py-2 w-9 px-0">
                <Icons.discord className="h-4 w-4" />
                <span className="sr-only">Discord</span>
              </div>
            </Link>
            <Link href="/download" className={buttonVariants({ size: "sm", className: "ml-2" })}>
              Download Beta
            </Link>
          </nav>
        </div>
      </div>
    </nav>
  );
}
