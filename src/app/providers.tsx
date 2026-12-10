"use client";

import { ThemeProvider } from "next-themes";
import { LazyMotion } from "framer-motion";
import { Toaster } from "sonner";
import { Menu } from "lucide-react";
import { NavCommandMenu, useNavCommandMenu } from "@medialane/ui/nav-command-menu";
import { NAV_COMMANDS } from "@/lib/nav-commands";
import { NavThemeToggle } from "@/components/nav-theme-toggle";
import { TranslateButton } from "@/components/translate-button";
import { Aurora } from "@/components/ui/aurora";
import { SiteFooter } from "@/components/site-footer";

/** The command menu animates with framer-motion's lazy features, as in the other Medialane apps. */
const loadMotionFeatures = () => import("@medialane/ui/motion-features").then((m) => m.default);

function NavTrigger() {
  const { open } = useNavCommandMenu();
  return (
    <button
      onClick={open}
      className="flex items-center gap-1.5 focus-visible:outline-none group"
      aria-label="Open navigation"
    >
      <img src="/icon.png" alt="Medialane" className="h-8 w-8 opacity-90 group-hover:opacity-100 transition-opacity" />
      <Menu className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
    </button>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavCommandMenu commands={NAV_COMMANDS} footerSlot={<NavThemeToggle />} />
      <div className="relative min-h-screen flex flex-col bg-background">
        <div className="fixed top-4 left-4 sm:left-6 lg:left-8 z-50 flex items-center gap-1.5">
          <NavTrigger />
        </div>
        <main className="min-w-0 flex-1 overflow-x-hidden">{children}</main>
        <SiteFooter />
      </div>
    </>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <Aurora />
      <LazyMotion features={loadMotionFeatures}>
        <Shell>{children}</Shell>
      </LazyMotion>
      <TranslateButton />
      <Toaster richColors position="bottom-right" />
    </ThemeProvider>
  );
}
