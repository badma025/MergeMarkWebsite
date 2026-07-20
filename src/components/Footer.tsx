import Link from "next/link";
import { Icons } from "@/components/icons";

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-6 md:py-0">
      <div className="container mx-auto max-w-6xl flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row px-4 md:px-8">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Copyright &copy; {new Date().getFullYear()} MergeMark. All Rights Reserved.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link href="/privacy" className="hover:underline underline-offset-4">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="https://github.com/badma025/MergeMark/" target="_blank" rel="noreferrer" className="ml-4 hover:text-foreground">
            <Icons.gitHub className="h-4 w-4" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link href="https://discord.gg/ZK2Pz4Nqy" target="_blank" rel="noreferrer" className="hover:text-foreground">
            <Icons.discord className="h-4 w-4" />
            <span className="sr-only">Discord</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
