"use client";

import * as React from "react";
import {
  Check,
  LoaderCircle,
  Pencil,
  RotateCw,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { AICVContext, AIFieldType, AIRewriteStyle } from "@/lib/ai/types";
import type { CVLanguage } from "@/lib/schema";

const options: Record<AIFieldType, Array<{ style: AIRewriteStyle; tr: string; en: string }>> = {
  "professional-summary": [
    { style: "professional", tr: "Daha profesyonel", en: "More professional" },
    { style: "concise", tr: "Kısa ve etkili", en: "Concise and strong" },
    { style: "corporate", tr: "Kurumsal", en: "Corporate" },
    { style: "engaging", tr: "Dikkat çekici", en: "More engaging" },
    { style: "job-optimized", tr: "İlana göre", en: "Match job post" },
  ],
  "experience-description": [
    { style: "professional", tr: "Profesyonel anlat", en: "Write professionally" },
    { style: "concise", tr: "Kısalt ve netleştir", en: "Make concise" },
    { style: "achievements", tr: "Katkıyı vurgula", en: "Highlight impact" },
    { style: "job-optimized", tr: "İlana göre", en: "Match job post" },
  ],
  "experience-bullets": [
    { style: "bullets", tr: "Maddeleri düzenle", en: "Organize bullets" },
    { style: "strong-verbs", tr: "Güçlü fiiller", en: "Stronger verbs" },
    { style: "achievements", tr: "Katkıyı vurgula", en: "Highlight impact" },
    { style: "job-optimized", tr: "İlana göre", en: "Match job post" },
  ],
  "education-description": [
    { style: "professional", tr: "Profesyonel yaz", en: "Write professionally" },
    { style: "concise", tr: "Kısalt", en: "Make concise" },
    { style: "clarity", tr: "Netleştir", en: "Make clearer" },
  ],
  "technical-skills": [
    { style: "professional", tr: "Düzenle ve grupla", en: "Organize and group" },
    { style: "concise", tr: "Kısa ve okunaklı", en: "Clear and concise" },
    { style: "job-optimized", tr: "İlana göre", en: "Match job post" },
  ],
  "project-description": [
    { style: "professional", tr: "Profesyonel anlat", en: "Write professionally" },
    { style: "achievements", tr: "Sonucu vurgula", en: "Highlight outcomes" },
    { style: "concise", tr: "Kısalt", en: "Make concise" },
    { style: "job-optimized", tr: "İlana göre", en: "Match job post" },
  ],
  "certificate-description": [
    { style: "professional", tr: "Profesyonel yaz", en: "Write professionally" },
    { style: "clarity", tr: "Açıkla ve netleştir", en: "Clarify" },
    { style: "concise", tr: "Kısalt", en: "Make concise" },
  ],
  "language-description": [
    { style: "professional", tr: "Seviyeyi net anlat", en: "Describe proficiency clearly" },
    { style: "concise", tr: "Kısalt", en: "Make concise" },
    { style: "clarity", tr: "Daha açık yaz", en: "Make clearer" },
  ],
  "custom-section": [
    { style: "professional", tr: "Profesyonel yaz", en: "Write professionally" },
    { style: "clarity", tr: "Düzenle ve netleştir", en: "Clarify and organize" },
    { style: "concise", tr: "Kısalt", en: "Make concise" },
  ],
};

interface AIFieldAssistantProps {
  fieldType: AIFieldType;
  currentValue: string;
  language: CVLanguage;
  uiLanguage: "tr" | "en";
  cvContext: AICVContext;
  jobContext: string;
  onAccept: (value: string) => void;
  onJobContextChange: (value: string) => void;
  className?: string;
}

export function AIFieldAssistant({
  fieldType,
  currentValue,
  language,
  uiLanguage,
  cvContext,
  jobContext,
  onAccept,
  onJobContextChange,
  className,
}: AIFieldAssistantProps) {
  const isTr = uiLanguage === "tr";
  const [open, setOpen] = React.useState(false);
  const [consented, setConsented] = React.useState(false);
  const [selectedStyle, setSelectedStyle] = React.useState<AIRewriteStyle>(
    jobContext.trim() ? "job-optimized" : "professional"
  );
  const [loading, setLoading] = React.useState(false);
  const [suggestion, setSuggestion] = React.useState("");
  const [draft, setDraft] = React.useState("");
  const [editing, setEditing] = React.useState(false);
  const [error, setError] = React.useState("");
  const abortRef = React.useRef<AbortController | null>(null);

  React.useEffect(() => () => abortRef.current?.abort(), []);

  const hasFacts = Boolean(
    currentValue.trim() || cvContext.targetRole.trim() || jobContext.trim()
  );

  const runRewrite = async (style: AIRewriteStyle, explicitConsent: boolean) => {
    setSelectedStyle(style);
    setError("");
    setSuggestion("");
    setDraft("");
    setEditing(false);

    if (!explicitConsent) {
      setError(
        isTr
          ? "Devam etmek için önce veri paylaşım onayını işaretleyin."
          : "Please confirm data sharing consent before continuing."
      );
      return;
    }

    if (!hasFacts) {
      setError(
        isTr
          ? "Modelin doğru bilgi üretmesi için önce bu alana metin veya hedef pozisyon ekleyin."
          : "Add text to this field or a target role first so the assistant stays factual."
      );
      return;
    }

    const controller = new AbortController();
    abortRef.current?.abort();
    abortRef.current = controller;
    setLoading(true);

    try {
      const response = await fetch("/api/ai/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          fieldType,
          currentValue,
          language,
          style,
          consent: true,
          includeContext: Boolean(!currentValue.trim() && cvContext.targetRole.trim()),
          // Minimum-data principle: send only current field (+ targetRole if field empty) + optional job posting
          context: {
            ...(!currentValue.trim() && cvContext.targetRole.trim()
              ? { targetRole: cvContext.targetRole.trim() }
              : {}),
            ...(jobContext.trim() && !(style !== "job-optimized" && /^https?:\/\/\S+$/i.test(jobContext.trim()))
              ? { jobPosting: jobContext.trim() }
              : {}),
          },
        }),
      });
      const payload = (await response.json()) as { text?: string; error?: string };
      if (!response.ok || !payload.text) {
        setError(
          payload.error ||
            (isTr
              ? "Kariyol AI şu anda yanıt veremedi."
              : "Kariyol AI could not respond right now.")
        );
        return;
      }
      setSuggestion(payload.text);
      setDraft(payload.text);
    } catch (caught) {
      if (caught instanceof DOMException && caught.name === "AbortError") return;
      setError(
        isTr
          ? "AI isteği sırasında bağlantı hatası oluştu."
          : "A connection error occurred while contacting Kariyol AI."
      );
    } finally {
      setLoading(false);
    }
  };

  const cancel = () => {
    abortRef.current?.abort();
    setLoading(false);
    setOpen(false);
    setSuggestion("");
    setDraft("");
    setError("");
  };

  return (
    <div className={className}>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setOpen((prev) => !prev)}
        className="h-8 border-brand-teal/25 bg-brand-teal-soft/75 px-2.5 text-xs font-medium text-primary hover:border-brand-teal/50 hover:bg-brand-teal-soft"
      >
        <Sparkles className="mr-1.5 h-3.5 w-3.5 text-brand-teal" />
        {isTr ? "Yapay zekâdan yardım al" : "Get AI help"}
      </Button>

      {open && (
        <section
          className="mt-2.5 rounded-lg border border-brand-teal/25 bg-brand-teal-soft/30 p-3 sm:p-3.5 space-y-2.5"
          aria-live="polite"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-primary">
              {isTr ? "Kariyol AI (Google Gemini)" : "Kariyol AI (Google Gemini)"}
            </p>
            <button
              type="button"
              onClick={cancel}
              className="rounded p-0.5 text-muted-foreground hover:text-foreground"
              aria-label={isTr ? "Kapat" : "Close"}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Explicit consent disclosure */}
          <label className="flex items-start gap-2 rounded-md border border-border bg-card/90 p-2.5 text-[11px] leading-relaxed text-muted-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={consented}
              onChange={(event) => {
                setConsented(event.target.checked);
                if (event.target.checked) setError("");
              }}
              className="mt-0.5 h-3.5 w-3.5 rounded border-input accent-[#36B69A]"
            />
            <span>
              <ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-brand-teal" />
              {isTr
                ? "Bu alandaki metin ve eklediğim ilan bağlamı Kariyol sunucusu üzerinden Google Gemini'ye iletilir; bağlantı verirsem sunucu ilan sayfasına istek yapar. Serbest metin kişisel bilgi içerebilir; göndermeden önce kontrol ederim."
                : "This field and any job context I add are sent through Kariyol's server to Google Gemini. If I provide a URL, the server will fetch that job page. Free text may contain personal details, so I have reviewed it before sending."}
            </span>
          </label>

          <Textarea
            className="min-h-14 resize-y bg-card text-xs"
            rows={2}
            maxLength={16_000}
            value={jobContext}
            onChange={(event) => onJobContextChange(event.target.value)}
            placeholder={
              isTr
                ? "İsteğe bağlı: iş ilanı metnini (başlık + gereksinimler) buraya yapıştırın…"
                : "Optional: paste the job posting text (title + requirements) here…"
            }
            aria-label={isTr ? "İş ilanı bağlamı" : "Job posting context"}
          />

          {/^https?:\/\/\S+$/i.test(jobContext.trim()) && (
            <div className="flex items-start justify-between gap-2 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] leading-snug text-amber-800 dark:text-amber-300">
              <span>
                {isTr
                  ? "Yalnızca bağlantı yapıştırdınız. LinkedIn gibi siteler doğrudan okumayı engellediği için ilan metnini (pozisyon adı, sorumluluklar, nitelikler) yapıştırmanız en doğru sonucu verir."
                  : "You pasted a link only. Sites like LinkedIn block automated reading, so pasting the job description text directly gives the most accurate result."}
              </span>
              <button
                type="button"
                onClick={() => onJobContextChange("")}
                className="shrink-0 rounded border border-amber-600/30 px-1.5 py-0.5 text-[10px] font-semibold hover:bg-amber-500/20"
              >
                {isTr ? "Temizle" : "Clear"}
              </button>
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {options[fieldType].map((option) => (
              <button
                key={option.style}
                type="button"
                disabled={loading}
                onClick={() => void runRewrite(option.style, consented)}
                className={`rounded-full border px-2.5 py-1 text-[10.5px] font-medium transition disabled:opacity-50 ${
                  selectedStyle === option.style
                    ? "border-brand-teal bg-brand-teal-soft text-primary"
                    : "border-border bg-card text-foreground/85 hover:border-brand-teal/50"
                }`}
              >
                {isTr ? option.tr : option.en}
              </button>
            ))}
          </div>

          {!loading && !suggestion && (
            <div className="flex justify-end">
              <Button
                type="button"
                size="sm"
                className="h-8"
                onClick={() => void runRewrite(selectedStyle, consented)}
              >
                <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                {isTr ? "Öneri oluştur" : "Generate suggestion"}
              </Button>
            </div>
          )}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <LoaderCircle className="h-4 w-4 animate-spin text-brand-teal" />
              <span>
                {isTr
                  ? "Gemini öneriyi hazırlıyor…"
                  : "Gemini is generating a suggestion…"}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="ml-auto h-7 px-2 text-xs"
                onClick={cancel}
              >
                {isTr ? "İptal" : "Cancel"}
              </Button>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-md border border-amber-500/25 bg-amber-500/5 p-2.5 text-xs leading-relaxed text-foreground"
            >
              <p>{error}</p>
            </div>
          )}

          {suggestion && (
            <div className="space-y-2 border-t border-border/70 pt-2.5">
              <p className="text-[11px] font-semibold text-primary">
                {isTr
                  ? "Öneri — kabul etmeden mevcut metniniz değişmez"
                  : "Suggestion — your text changes only after you accept"}
              </p>
              {editing ? (
                <Textarea
                  rows={4}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  className="bg-card text-sm leading-relaxed"
                  aria-label={isTr ? "AI önerisini düzenle" : "Edit AI suggestion"}
                />
              ) : (
                <p className="whitespace-pre-wrap rounded-md border border-border/70 bg-card/90 p-2.5 text-sm leading-relaxed text-foreground">
                  {suggestion}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  className="h-8"
                  onClick={() => {
                    onAccept(draft.trim() || suggestion);
                    setOpen(false);
                  }}
                >
                  <Check className="mr-1.5 h-3.5 w-3.5" />
                  {isTr ? "Öneriyi kabul et" : "Accept suggestion"}
                </Button>
                {!editing && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="h-8"
                    onClick={() => setEditing(true)}
                  >
                    <Pencil className="mr-1.5 h-3.5 w-3.5" />
                    {isTr ? "Düzenle" : "Edit"}
                  </Button>
                )}
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-8"
                  onClick={() => void runRewrite(selectedStyle, consented)}
                >
                  <RotateCw className="mr-1.5 h-3.5 w-3.5" />
                  {isTr ? "Yeniden oluştur" : "Regenerate"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-8 text-muted-foreground"
                  onClick={cancel}
                >
                  <X className="mr-1.5 h-3.5 w-3.5" />
                  {isTr ? "Reddet" : "Reject"}
                </Button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
