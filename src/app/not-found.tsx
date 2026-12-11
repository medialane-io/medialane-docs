import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Home, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center space-y-6">
      <div className="space-y-2">
        <p className="text-8xl font-semibold text-muted-foreground select-none leading-none">404</p>
        <h1 className="font-display text-2xl font-semibold">Page not found</h1>
        <p className="text-muted-foreground text-base max-w-xs">
          This page doesn&apos;t exist or may have moved.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/"><Home className="h-4 w-4 mr-2" />Home</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/dev"><BookOpen className="h-4 w-4 mr-2" />Developers</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/search"><Search className="h-4 w-4 mr-2" />Search</Link>
        </Button>
      </div>
    </div>
  );
}
