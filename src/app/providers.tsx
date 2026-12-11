"use client";

import { ThemeProvider } from "next-themes";
import { LazyMotion } from "framer-motion";
import { Toaster } from "sonner";
import { NavCommandMenu } from "@medialane/ui/nav-command-menu";
import { NavBrandButton } from "@medialane/ui/nav-shell";
import { NavThemeToggle } from "@medialane/ui/nav-theme-toggle";
import { NAV_COMMANDS } from "@/lib/nav-commands";
import { TranslateButton } from "@/components/translate-button";
import { SiteFooter } from "@/components/site-footer";

/** The command menu animates with framer-motion's lazy features, as in the other Medialane apps. */
const loadMotionFeatures = () => import("@medialane/ui/motion-features").then((m) => m.default);

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavCommandMenu commands={NAV_COMMANDS} footerSlot={<NavThemeToggle />} showKeyboardHints={false} />
      <div className="relative min-h-screen flex flex-col bg-background">
        <div className="fixed top-4 left-4 sm:left-6 lg:left-8 z-50">
          <NavBrandButton />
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
      <LazyMotion features={loadMotionFeatures}>
        <Shell>{children}</Shell>
      </LazyMotion>
      <TranslateButton />
      <Toaster richColors position="bottom-right" />
    </ThemeProvider>
  );
}
