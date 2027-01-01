"use client";

import * as React from "react";
import {
  ArrowRight,
  Briefcase,
  CircleAlert,
  FileSearch,
  PenLine,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { AIStatusResponse } from "@/lib/ai/types";
import type { UILanguage } from "@/lib/schema";

interface KariyolAISectionProps {
  uiLanguage: UILanguage;
  hasCVs: boolean;
  onAction: (mode: "analyze" | "match" | "improve") => void;
}

export function KariyolAISection({
  uiLanguage,
  hasCVs,
  onAction,
}: KariyolAISectionProps) {
  const isTr = uiLanguage === "tr";
  const [aiStatus, setAiStatus] = React.useState<AIStatusResponse | null>(null);
  const [checked, setChecked] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    fetch("/api/ai/status", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<AIStatusResponse>) : null))
      .then((data) => {
        if (active) {
          setAiStatus(data);
          setChecked(true);
        }
      })
      .catch(() => {
        if (active) setChecked(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const unavailable = checked && !aiStatus?.configured;

  const actions = [
    {
      id: "analyze" as const,
      icon: FileSearch,
      title: isTr ? "CV'mi analiz et" : "Analyze my CV",
      desc: isTr
        ? "ATS uyumu, eksikler ve anlatım kalitesi."
        : "ATS fit, gaps, and writing clarity.",
    },
    {
      id: "match" as const,
      icon: Briefcase,
      title: isTr ? "İş ilanına göre CV hazırla" : "Tailor for a job post",
      desc: isTr
        ? "İlan metni veya görselle uyum kontrolü."
        : "Match against job text or screenshot.",
    },
    {
      id: "improve" as const,
      icon: PenLine,
      title: isTr ? "CV metinlerimi geliştir" : "Improve CV writing",
      desc: isTr
        ? "Özet ve deneyim metinlerini güçlendir."
        : "Refine summary and experience entries.",
    },
  ];

  return (
    <section
      id="kariyol-ai"
      aria-labelledby="kariyol-ai-heading"
      className="scroll-mt-24 rounded-2xl border border-brand-teal/25 bg-card p-5 sm:p-6 shadow-[0_1px_2px_rgba(18,43,69,0.03)]"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-md space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal-soft px-2.5 py-1 text-[11px] font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5 text-brand-teal" />
              <span>Kariyol AI</span>
            </span>
            {unavailable && (
              <Badge
                variant="outline"
                className="gap-1 border-amber-500/35 bg-amber-500/10 text-[11px] font-medium text-amber-800 dark:text-amber-300"
              >
                <CircleAlert className="h-3 w-3" />
                {isTr ? "API yapılandırılmadı" : "API not configured"}
              </Badge>
            )}
          </div>

          <h2
            id="kariyol-ai-heading"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground"
          >
            {isTr ? "CV'nizi bir adım ileri taşıyın." : "Take your CV one step further."}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {isTr
              ? "Kariyol AI ile özgeçmişinizi analiz edin, deneyimlerinizi geliştirin ve iş ilanlarına uygun CV hazırlayın."
              : "Analyze your CV, strengthen your experience descriptions, and align with target job postings."}
          </p>

          {!hasCVs && !unavailable && (
            <p className="text-xs font-medium text-brand-teal">
              {isTr
                ? "AI özelliklerini kullanmak için önce bir CV oluşturun."
                : "Create a CV first to use AI tools."}
            </p>
          )}
          {unavailable && (
            <p className="text-xs text-muted-foreground">
              {isTr
                ? "Gemini API şu anda sunucuda etkin değil. Yapılandırıldığında bu aksiyonlar otomatik olarak açılır."
                : "Gemini API is not currently configured on the server. These actions become active once configured."}
            </p>
          )}
        </div>

        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3 lg:max-w-[700px]">
          {actions.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                disabled={unavailable}
                onClick={() => onAction(item.id)}
                className="group flex flex-col justify-between gap-3 rounded-xl border border-border bg-background/60 p-4 text-left transition-all duration-150 hover:border-brand-teal/55 hover:bg-brand-teal-soft/35 disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="space-y-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-teal-soft text-brand-teal">
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="text-sm font-semibold text-foreground leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:text-brand-teal">
                  <span>{hasCVs ? (isTr ? "Başlat" : "Open") : (isTr ? "Önce CV oluştur" : "Create CV first")}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {unavailable && (
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm" onClick={() => onAction("improve")}>
            {isTr ? "Editöre git (manuel düzenleme)" : "Open editor (manual editing)"}
          </Button>
        </div>
      )}
    </section>
  );
}
