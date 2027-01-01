"use client";

import * as React from "react";
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  FileSearch,
  ImagePlus,
  Link2,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import type {
  AIAnalysisResult,
  AIJobMatchImage,
  AIJobMatchResult,
} from "@/lib/ai/types";
import type { CVRecord, UILanguage } from "@/lib/schema";

interface AIWorkspaceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cv: CVRecord;
  uiLanguage: UILanguage;
  onJobTextChange: (value: string) => void;
  initialTab?: "analyze" | "match";
}

const ALLOWED_IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

export function AIWorkspaceDialog({
  open,
  onOpenChange,
  cv,
  uiLanguage,
  onJobTextChange,
  initialTab = "analyze",
}: AIWorkspaceDialogProps) {
  const isTr = uiLanguage === "tr";
  const fileRef = React.useRef<HTMLInputElement>(null);
  const abortRef = React.useRef<AbortController | null>(null);
  const [activeTab, setActiveTab] = React.useState<"analyze" | "match">(initialTab);

  React.useEffect(() => {
    if (open) setActiveTab(initialTab);
  }, [open, initialTab]);

  const [analysisConsent, setAnalysisConsent] = React.useState(false);
  const [analysisLoading, setAnalysisLoading] = React.useState(false);
  const [analysisError, setAnalysisError] = React.useState("");
  const [analysisResult, setAnalysisResult] = React.useState<AIAnalysisResult | null>(null);

  const [matchConsent, setMatchConsent] = React.useState(false);
  const [matchMode, setMatchMode] = React.useState<"text" | "url" | "image">("text");
  const [jobUrl, setJobUrl] = React.useState("");
  const [jobImage, setJobImage] = React.useState<{ name: string; data: AIJobMatchImage } | null>(null);
  const [matchLoading, setMatchLoading] = React.useState(false);
  const [matchError, setMatchError] = React.useState("");
  const [matchResult, setMatchResult] = React.useState<AIJobMatchResult | null>(null);

  React.useEffect(() => () => abortRef.current?.abort(), []);

  const buildSanitizedCV = React.useCallback(() => {
    const d = cv.data;
    return {
      targetRole: d.personal.jobTitle,
      summary: d.summary,
      experience: d.experience
        .map((item) =>
          [
            `${item.position}${item.company ? ` — ${item.company}` : ""}`,
            item.description,
            ...item.highlights,
          ]
            .filter(Boolean)
            .join("\n")
        )
        .filter(Boolean)
        .slice(0, 12),
      education: d.education
        .map((item) =>
          [
            `${item.degree} ${item.field}${item.school ? ` — ${item.school}` : ""}`.trim(),
            item.description,
          ]
            .filter(Boolean)
            .join("\n")
        )
        .filter(Boolean)
        .slice(0, 8),
      skills: d.skills.map((s) => `${s.name}${s.category ? ` (${s.category})` : ""}`).filter(Boolean).slice(0, 50),
      languages: d.languages.map((l) => `${l.name} (${l.proficiency})`).filter(Boolean).slice(0, 12),
      certifications: d.certifications.map((c) => `${c.name}${c.issuer ? ` — ${c.issuer}` : ""}`).filter(Boolean).slice(0, 15),
      projects: d.projects
        .map((p) => [p.name, p.role, p.technologies, p.description].filter(Boolean).join(" — "))
        .filter(Boolean)
        .slice(0, 10),
      customSections: d.customSections
        .map((cs) => `${cs.title}: ${cs.items.map((i) => [i.title, i.subtitle, i.description].filter(Boolean).join(" — ")).join("; ")}`)
        .filter(Boolean)
        .slice(0, 8),
    };
  }, [cv]);

  const runAnalysis = async () => {
    setAnalysisError("");
    if (!analysisConsent) {
      setAnalysisError(
        isTr
          ? "CV içeriğini analiz için göndermeden önce onay kutusunu işaretleyin."
          : "Please check the consent box before sending CV content for analysis."
      );
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setAnalysisLoading(true);
    try {
      const response = await fetch("/api/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          language: cv.language,
          consent: true,
          ...buildSanitizedCV(),
        }),
      });
      const payload = (await response.json()) as AIAnalysisResult & { error?: string };
      if (!response.ok || typeof payload.overallScore !== "number") {
        setAnalysisError(
          payload.error || (isTr ? "CV analizi tamamlanamadı." : "CV analysis failed.")
        );
        return;
      }
      setAnalysisResult(payload);
    } catch (caught) {
      if (caught instanceof DOMException && caught.name === "AbortError") return;
      setAnalysisError(isTr ? "Bağlantı hatası oluştu." : "A network error occurred.");
    } finally {
      setAnalysisLoading(false);
    }
  };

  const handleImagePick = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setMatchError(
        isTr
          ? "Yalnızca PNG, JPEG veya WebP ekran görüntüsü yükleyebilirsiniz."
          : "Only PNG, JPEG, or WebP screenshots are supported."
      );
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setMatchError(
        isTr
          ? "Görsel boyutu en fazla 4 MB olabilir."
          : "Image size must not exceed 4 MB."
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result ?? "");
      const base64Data = dataUrl.split(",")[1] ?? "";
      if (!base64Data) return;
      setJobImage({
        name: file.name,
        data: {
          mimeType: file.type as AIJobMatchImage["mimeType"],
          base64Data,
        },
      });
      setMatchError("");
    };
    reader.readAsDataURL(file);
  };

  const runJobMatch = async () => {
    setMatchError("");
    if (!matchConsent) {
      setMatchError(
        isTr
          ? "CV ve iş ilanı verisini göndermeden önce onay kutusunu işaretleyin."
          : "Please check the consent box before sending CV and job posting data."
      );
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setMatchLoading(true);
    try {
      const sanitized = buildSanitizedCV();
      const response = await fetch("/api/ai/job-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          language: cv.language,
          consent: true,
          ...(matchMode === "text" ? { jobText: cv.data.jobPosting } : {}),
          ...(matchMode === "url" ? { jobUrl } : {}),
          ...(matchMode === "image" && jobImage ? { jobImage: jobImage.data } : {}),
          cv: {
            targetRole: sanitized.targetRole,
            summary: sanitized.summary,
            experience: sanitized.experience,
            education: sanitized.education,
            skills: sanitized.skills,
            projects: sanitized.projects,
          },
        }),
      });
      const payload = (await response.json()) as AIJobMatchResult & { error?: string; code?: string };
      if (!response.ok || typeof payload.matchScore !== "number") {
        setMatchError(
          payload.error || (isTr ? "İş ilanı analizi tamamlanamadı." : "Job match failed.")
        );
        if (payload.code === "URL_UNREACHABLE") {
          setMatchMode("text");
        }
        return;
      }
      setMatchResult(payload);
    } catch (caught) {
      if (caught instanceof DOMException && caught.name === "AbortError") return;
      setMatchError(isTr ? "Bağlantı hatası oluştu." : "A network error occurred.");
    } finally {
      setMatchLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display">
            <Sparkles className="h-4 w-4 text-brand-teal" />
            <span>{isTr ? "Kariyol AI" : "Kariyol AI"}</span>
          </DialogTitle>
          <DialogDescription>
            {isTr
              ? "Gerçek Gemini API analizi. E-posta, telefon ve diğer iletişim bilgileriniz asla gönderilmez."
              : "Real Gemini API analysis. Email, phone, and personal contact details are never sent."}
          </DialogDescription>
        </DialogHeader>

        <Tabs
          value={activeTab}
          onValueChange={(v: string) => setActiveTab(v as "analyze" | "match")}
          className="mt-1"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="analyze" className="gap-1.5">
              <FileSearch className="h-3.5 w-3.5" />
              {isTr ? "CV Analizi" : "CV Analysis"}
            </TabsTrigger>
            <TabsTrigger value="match" className="gap-1.5">
              <Briefcase className="h-3.5 w-3.5" />
              {isTr ? "İş İlanına Göre" : "Job Match"}
            </TabsTrigger>
          </TabsList>

          {/* CV Analysis Tab */}
          <TabsContent value="analyze" className="space-y-4">
            <label className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/35 p-3 text-xs leading-relaxed text-muted-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={analysisConsent}
                onChange={(e) => {
                  setAnalysisConsent(e.target.checked);
                  if (e.target.checked) setAnalysisError("");
                }}
                className="mt-0.5 h-3.5 w-3.5 rounded accent-[#36B69A]"
              />
              <span>
                <ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-brand-teal" />
                {isTr
                  ? "Profil ve iletişim alanları hariç CV bölümlerimin analiz için Kariyol sunucusu üzerinden Google Gemini'ye gönderilmesini onaylıyorum. Serbest metin kişisel bilgi içerebilir; göndermeden önce kontrol ettim."
                  : "I consent to sending my CV sections (excluding profile and contact fields) through Kariyol's server to Google Gemini for analysis. Free text may contain personal details; I have reviewed it before sending."}
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <Button type="button" onClick={() => void runAnalysis()} disabled={analysisLoading}>
                {analysisLoading ? (
                  <LoaderCircle className="mr-1.5 h-4 w-4 animate-spin" />
                ) : (
                  <FileSearch className="mr-1.5 h-4 w-4" />
                )}
                {analysisLoading
                  ? (isTr ? "Analiz ediliyor…" : "Analyzing…")
                  : (isTr ? "CV'yi analiz et" : "Analyze CV")}
              </Button>
              {analysisLoading && (
                <Button type="button" variant="ghost" size="sm" onClick={() => abortRef.current?.abort()}>
                  {isTr ? "İptal" : "Cancel"}
                </Button>
              )}
            </div>

            {analysisError && (
              <div role="alert" className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-xs text-foreground">
                {analysisError}
              </div>
            )}

            {analysisResult && (
              <div className="space-y-4 rounded-xl border border-border bg-card p-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-muted/45 p-3 text-center">
                    <p className="text-[11px] text-muted-foreground">{isTr ? "Genel" : "Overall"}</p>
                    <p className="font-display text-2xl font-bold text-primary tabular-nums">{analysisResult.overallScore}</p>
                  </div>
                  <div className="rounded-lg bg-muted/45 p-3 text-center">
                    <p className="text-[11px] text-muted-foreground">ATS</p>
                    <p className="font-display text-2xl font-bold text-brand-teal tabular-nums">{analysisResult.atsScore}</p>
                  </div>
                  <div className="rounded-lg bg-muted/45 p-3 text-center">
                    <p className="text-[11px] text-muted-foreground">{isTr ? "Anlatım" : "Clarity"}</p>
                    <p className="font-display text-2xl font-bold text-primary tabular-nums">{analysisResult.clarityScore}</p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-foreground">{analysisResult.summary}</p>

                {analysisResult.strengths.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-foreground">{isTr ? "Güçlü yönler" : "Strengths"}</p>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      {analysisResult.strengths.map((item, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {analysisResult.missingInfo.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-foreground">{isTr ? "Eksik bilgiler" : "Missing info"}</p>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-muted-foreground">
                      {analysisResult.missingInfo.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                )}

                {analysisResult.repetitions.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-foreground">{isTr ? "Tekrarlar" : "Repetitions"}</p>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-muted-foreground">
                      {analysisResult.repetitions.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                )}

                {analysisResult.keywords.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-foreground">{isTr ? "Anahtar kelimeler" : "Keywords"}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.keywords.map((kw, i) => (
                        <Badge key={i} variant="secondary" className="text-[11px]">{kw}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                {analysisResult.suggestions.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-foreground">{isTr ? "Geliştirme önerileri" : "Suggestions"}</p>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-muted-foreground">
                      {analysisResult.suggestions.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* Job Match Tab */}
          <TabsContent value="match" className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              <Button
                type="button"
                size="sm"
                variant={matchMode === "text" ? "default" : "outline"}
                onClick={() => setMatchMode("text")}
              >
                {isTr ? "İlan metni" : "Job text"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={matchMode === "url" ? "default" : "outline"}
                onClick={() => setMatchMode("url")}
              >
                <Link2 className="mr-1.5 h-3.5 w-3.5" />
                {isTr ? "İlan linki" : "Job URL"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={matchMode === "image" ? "default" : "outline"}
                onClick={() => setMatchMode("image")}
              >
                <ImagePlus className="mr-1.5 h-3.5 w-3.5" />
                {isTr ? "Ekran görüntüsü" : "Screenshot"}
              </Button>
            </div>

            {matchMode === "text" && (
              <Textarea
                rows={5}
                maxLength={16_000}
                value={cv.data.jobPosting}
                onChange={(e) => onJobTextChange(e.target.value)}
                placeholder={isTr ? "İş ilanı metnini buraya yapıştırın…" : "Paste the job posting text here…"}
              />
            )}

            {matchMode === "url" && (
              <div className="space-y-1.5">
                <Input
                  type="url"
                  value={jobUrl}
                  onChange={(e) => setJobUrl(e.target.value)}
                  placeholder="https://..."
                />
                <p className="text-[11px] text-muted-foreground">
                  {isTr
                    ? "Bağlantı erişilemiyorsa (giriş veya bot koruması), ilan metnini yapıştırma sekmesine yönlendirilirsiniz."
                    : "If the URL is unreachable (sign-in or bot protection), you can paste the text directly."}
                </p>
              </div>
            )}

            {matchMode === "image" && (
              <div className="space-y-2 rounded-lg border border-dashed border-border p-4">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={handleImagePick}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                    <ImagePlus className="mr-1.5 h-3.5 w-3.5" />
                    {isTr ? "Görsel seç (PNG/JPG/WebP, maks. 4 MB)" : "Choose image (PNG/JPG/WebP, max 4 MB)"}
                  </Button>
                  {jobImage && (
                    <span className="inline-flex items-center gap-1 rounded bg-muted px-2 py-1 text-xs">
                      {jobImage.name}
                      <button type="button" onClick={() => setJobImage(null)} aria-label="Remove image">
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                </div>
              </div>
            )}

            <label className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/35 p-3 text-xs leading-relaxed text-muted-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={matchConsent}
                onChange={(e) => {
                  setMatchConsent(e.target.checked);
                  if (e.target.checked) setMatchError("");
                }}
                className="mt-0.5 h-3.5 w-3.5 rounded accent-[#36B69A]"
              />
              <span>
                <ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-brand-teal" />
                {isTr
                  ? "Profil ve iletişim alanları hariç CV bölümlerimin ve eklediğim ilan verisinin Kariyol sunucusu üzerinden Google Gemini'ye gönderilmesini onaylıyorum. Bağlantı verirsem sunucu ilan sayfasına istek yapar; serbest metin kişisel bilgi içerebilir."
                  : "I consent to sending my CV sections (excluding profile and contact fields) and the job data I provide through Kariyol's server to Google Gemini. If I provide a URL, the server will fetch that page. Free text may contain personal details."}
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <Button type="button" onClick={() => void runJobMatch()} disabled={matchLoading}>
                {matchLoading ? (
                  <LoaderCircle className="mr-1.5 h-4 w-4 animate-spin" />
                ) : (
                  <Briefcase className="mr-1.5 h-4 w-4" />
                )}
                {matchLoading
                  ? (isTr ? "Karşılaştırılıyor…" : "Matching…")
                  : (isTr ? "İlanla eşleştir" : "Match with job")}
              </Button>
              {matchLoading && (
                <Button type="button" variant="ghost" size="sm" onClick={() => abortRef.current?.abort()}>
                  {isTr ? "İptal" : "Cancel"}
                </Button>
              )}
            </div>

            {matchError && (
              <div role="alert" className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-xs text-foreground">
                {matchError}
              </div>
            )}

            {matchResult && (
              <div className="space-y-4 rounded-xl border border-border bg-card p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{matchResult.roleTitle || (isTr ? "Uyum Analizi" : "Match Result")}</p>
                    {matchResult.sourceNote && (
                      <p className="text-[11px] text-muted-foreground">{matchResult.sourceNote}</p>
                    )}
                  </div>
                  <Badge variant="outline" className="text-base font-bold text-brand-teal px-3 py-1 tabular-nums">
                    {matchResult.matchScore}%
                  </Badge>
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground">{matchResult.summary}</p>

                {matchResult.matchedSkills.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-foreground">{isTr ? "Örtüşen yetkinlikler" : "Matched skills"}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {matchResult.matchedSkills.map((sk, i) => (
                        <Badge key={i} variant="secondary" className="text-[11px]">{sk}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                {matchResult.missingRequirements.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-foreground">{isTr ? "CV'de bulunmayan gereksinimler" : "Missing requirements"}</p>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-muted-foreground">
                      {matchResult.missingRequirements.map((req, i) => <li key={i}>{req}</li>)}
                    </ul>
                  </div>
                )}

                {matchResult.suggestedUpdates.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-foreground">{isTr ? "Dürüst düzenleme önerileri" : "Honest improvement suggestions"}</p>
                    <div className="space-y-2">
                      {matchResult.suggestedUpdates.map((item, i) => (
                        <div key={i} className="rounded-md border border-border bg-muted/30 p-2.5 text-xs">
                          <span className="font-semibold text-primary">{item.section}: </span>
                          <span className="text-muted-foreground">{item.suggestion}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {matchResult.warning && (
                  <p className="flex items-start gap-2 rounded-md border border-amber-500/25 bg-amber-500/5 p-2.5 text-[11px] text-foreground">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                    <span>{matchResult.warning}</span>
                  </p>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
