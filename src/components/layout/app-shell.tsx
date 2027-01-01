"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { FileText, Globe2, Moon, Settings, ShieldCheck, Sun } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useSettingsStore } from "@/store/settings-store";
import { getUIStrings } from "@/lib/i18n/ui";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  const uiLanguage = useSettingsStore((s) => s.settings.uiLanguage);
  const setUILanguage = useSettingsStore((s) => s.setUILanguage);
  const setThemePreference = useSettingsStore((s) => s.setThemePreference);
  const t = getUIStrings(uiLanguage);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(next);
    void setThemePreference(next).then((saved) => {
      if (!saved) {
        setTheme(useSettingsStore.getState().settings.theme);
        toast.error(t.settings.saveError);
      }
    });
  };

  const toggleLanguage = () => {
    void setUILanguage(uiLanguage === "tr" ? "en" : "tr").then((saved) => {
      if (!saved) toast.error(t.settings.saveError);
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-30 h-[62px] border-b border-border/80 bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 sm:gap-7 min-w-0 h-full">
            <Link
              href="/dashboard"
              className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg shrink-0"
            >
              <Logo size="sm" />
            </Link>

            <nav
              className="flex h-full items-stretch gap-3 sm:gap-6 border-l border-border/70 pl-3 sm:pl-6"
              aria-label="Main navigation"
            >
              <Link
                href="/dashboard"
                className={cn(
                  "relative inline-flex min-h-full items-center gap-1.5 px-1 text-sm whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-transparent after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  pathname === "/dashboard"
                    ? "font-semibold text-primary after:bg-brand-teal"
                    : "font-medium text-muted-foreground hover:text-foreground"
                )}
                aria-current={pathname === "/dashboard" ? "page" : undefined}
              >
                <FileText className="h-3.5 w-3.5 shrink-0" />
                <span>{t.nav.dashboard}</span>
              </Link>

              <Link
                href="/settings"
                className={cn(
                  "relative inline-flex min-h-full items-center gap-1.5 px-1 text-sm whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-transparent after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  pathname.startsWith("/settings")
                    ? "font-semibold text-primary after:bg-brand-teal"
                    : "font-medium text-muted-foreground hover:text-foreground"
                )}
                aria-current={pathname.startsWith("/settings") ? "page" : undefined}
              >
                <Settings className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">{t.nav.settings}</span>
                <span className="sr-only sm:hidden">{t.nav.settings}</span>
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="hidden lg:inline-flex items-center gap-1.5 px-2 text-xs font-medium text-muted-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-teal" />
                  <span>{t.brand.slogan}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>{t.brand.privacyBadge}</TooltipContent>
            </Tooltip>

            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="h-9 min-w-10 gap-1 px-2 sm:h-8 sm:px-2.5 sm:gap-1.5 text-xs font-semibold text-foreground/85"
              aria-label={t.settings.uiLanguage}
            >
              <Globe2 className="h-3.5 w-3.5 text-brand-teal" />
              <span>{uiLanguage === "tr" ? "TR" : "EN"}</span>
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              aria-label={t.settings.theme}
              className="h-9 w-9 text-foreground/85 sm:h-8 sm:w-8"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-primary" />
              )}
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border/80 bg-card/60 py-5">
        <div className="mx-auto flex max-w-[1360px] flex-col sm:flex-row items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="font-display font-semibold text-foreground">
              kariyol
            </span>
            <span className="text-border">•</span>
            <span>{t.brand.slogan}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/privacy" className="font-medium hover:text-brand-teal">
              {uiLanguage === "tr" ? "Gizlilik bildirimi" : "Privacy notice"}
            </Link>
            <div className="inline-flex items-center gap-1.5 text-brand-teal font-medium">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{t.brand.privacyBadge}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
