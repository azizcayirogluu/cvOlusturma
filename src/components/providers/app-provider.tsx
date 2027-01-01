"use client";

import * as React from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useSettingsStore } from "@/store/settings-store";

function SettingsHydrator({ children }: { children: React.ReactNode }) {
  const hydrate = useSettingsStore((s) => s.hydrate);
  const hydrated = useSettingsStore((s) => s.hydrated);
  const themePref = useSettingsStore((s) => s.settings.theme);
  const uiLanguage = useSettingsStore((s) => s.settings.uiLanguage);
  const { setTheme, theme } = useTheme();

  React.useEffect(() => {
    void hydrate();
  }, [hydrate]);

  React.useEffect(() => {
    if (hydrated && themePref && theme !== themePref) {
      setTheme(themePref);
    }
  }, [hydrated, themePref, setTheme, theme]);

  React.useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = uiLanguage;
    }
  }, [uiLanguage]);

  return <>{children}</>;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">
        <TooltipProvider delayDuration={250}>
          <SettingsHydrator>{children}</SettingsHydrator>
          <Toaster
            position="bottom-right"
            richColors={false}
            toastOptions={{
              classNames: {
                toast:
                  "!bg-popover !text-popover-foreground !border !border-border !shadow-lg !rounded-lg !text-sm",
                actionButton:
                  "!bg-primary !text-primary-foreground !text-xs !font-medium !rounded-md !px-2.5 !py-1",
                cancelButton:
                  "!bg-muted !text-muted-foreground !text-xs !rounded-md",
              },
            }}
          />
        </TooltipProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
