"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, FilePlus2, FileText, Globe2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { TEMPLATES } from "@/lib/templates";
import {
  cvLanguageSchema,
  templateIdSchema,
  type CVLanguage,
  type TemplateId,
  type UILanguage,
} from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";

const formSchema = z.object({
  title: z.string().trim().min(1).max(120),
  language: cvLanguageSchema,
  templateId: templateIdSchema,
  withSample: z.boolean().default(false),
});

type FormValues = z.infer<typeof formSchema>;

export function TemplateSchematic({ id, className }: { id: TemplateId; className?: string }) {
  return (
    <div className={cn("relative h-32 w-full overflow-hidden rounded-lg border border-border/80 bg-white shadow-[inset_0_0_0_1px_rgba(15,41,66,0.03)] p-2.5", className)}>
      {id === "ats-classic" && (
        <div className="flex h-full flex-col gap-1.5">
          <div className="mx-auto h-2 w-16 rounded-sm bg-zinc-900" />
          <div className="mx-auto h-1 w-20 rounded-sm bg-zinc-300" />
          <div className="mt-0.5 h-[1.5px] w-full bg-zinc-800" />
          <div className="h-1 w-10 rounded-sm bg-zinc-700 mt-0.5" />
          <div className="h-1 w-full rounded-sm bg-zinc-200" />
          <div className="h-1 w-5/6 rounded-sm bg-zinc-200" />
          <div className="h-px w-full bg-zinc-300 mt-0.5" />
          <div className="h-1 w-12 rounded-sm bg-zinc-700" />
          <div className="h-1 w-full rounded-sm bg-zinc-200" />
          <div className="h-1 w-3/4 rounded-sm bg-zinc-200" />
        </div>
      )}
      {id === "modern-professional" && (
        <div className="flex h-full flex-col -m-2.5">
          <div className="h-1.5 w-full bg-[#1e3a8a]" />
          <div className="flex flex-1 gap-2 p-2.5">
            <div className="flex w-[64%] flex-col gap-1.5">
              <div className="h-2 w-14 rounded-sm bg-zinc-900" />
              <div className="h-1 w-9 rounded-sm bg-[#1e3a8a]" />
              <div className="h-px w-full bg-zinc-200" />
              <div className="h-1 w-full rounded-sm bg-zinc-200" />
              <div className="h-1 w-4/5 rounded-sm bg-zinc-200" />
              <div className="mt-0.5 h-1 w-10 rounded-sm bg-[#1e3a8a]/80" />
              <div className="h-1 w-full rounded-sm bg-zinc-200" />
              <div className="h-1 w-3/4 rounded-sm bg-zinc-200" />
            </div>
            <div className="flex w-[36%] flex-col gap-1.5 rounded bg-slate-50 border border-slate-200/80 p-1.5">
              <div className="h-1 w-7 rounded-sm bg-[#1e3a8a]/80" />
              <div className="h-1 w-full rounded-sm bg-slate-300/80" />
              <div className="h-1 w-4/5 rounded-sm bg-slate-300/80" />
              <div className="mt-1 h-1 w-8 rounded-sm bg-[#1e3a8a]/80" />
              <div className="flex flex-wrap gap-0.5">
                <div className="h-1.5 w-4 rounded-sm bg-white border border-slate-200" />
                <div className="h-1.5 w-5 rounded-sm bg-white border border-slate-200" />
                <div className="h-1.5 w-4 rounded-sm bg-white border border-slate-200" />
              </div>
            </div>
          </div>
        </div>
      )}
      {id === "executive" && (
        <div className="flex h-full flex-col items-center gap-1.5 pt-0.5">
          <div className="h-2 w-20 rounded-sm bg-zinc-900" />
          <div className="h-1 w-12 rounded-sm bg-zinc-400" />
          <div className="my-0.5 h-[3px] w-full border-t-[1.5px] border-b border-zinc-800" />
          <div className="w-full border-l-2 border-zinc-900 bg-zinc-50 px-1.5 py-1.5 space-y-1">
            <div className="h-1 w-full rounded-sm bg-zinc-300" />
            <div className="h-1 w-4/5 rounded-sm bg-zinc-300" />
          </div>
          <div className="w-full space-y-1 pt-0.5">
            <div className="h-1 w-12 rounded-sm bg-zinc-700" />
            <div className="h-px w-full bg-zinc-300" />
            <div className="h-1 w-full rounded-sm bg-zinc-200" />
            <div className="h-1 w-5/6 rounded-sm bg-zinc-200" />
          </div>
        </div>
      )}
      {id === "minimal" && (
        <div className="flex h-full flex-col gap-2 pt-0.5">
          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <div className="h-2 w-16 rounded-sm bg-zinc-900" />
              <div className="h-1 w-10 rounded-sm bg-zinc-400" />
            </div>
            <div className="space-y-0.5 text-right">
              <div className="h-0.5 w-10 rounded-sm bg-zinc-300 ml-auto" />
              <div className="h-0.5 w-8 rounded-sm bg-zinc-300 ml-auto" />
            </div>
          </div>
          <div className="h-px w-full bg-zinc-200" />
          <div className="grid grid-cols-12 gap-2 flex-1">
            <div className="col-span-3 space-y-3 pt-0.5">
              <div className="h-1 w-full rounded-sm bg-zinc-500" />
              <div className="h-1 w-4/5 rounded-sm bg-zinc-500" />
            </div>
            <div className="col-span-9 space-y-1.5">
              <div className="h-1 w-full rounded-sm bg-zinc-200" />
              <div className="h-1 w-5/6 rounded-sm bg-zinc-200" />
              <div className="h-px w-full bg-zinc-100 my-1" />
              <div className="h-1 w-full rounded-sm bg-zinc-200" />
              <div className="h-1 w-2/3 rounded-sm bg-zinc-200" />
            </div>
          </div>
        </div>
      )}
      {id === "creative" && (
        <div className="flex h-full -m-2.5">
          <div className="flex w-[36%] flex-col gap-1.5 bg-zinc-900 p-2">
            <div className="h-6 w-6 rounded-md bg-teal-600" />
            <div className="h-1.5 w-10 rounded-sm bg-white/90" />
            <div className="mt-1 h-px w-full bg-zinc-700" />
            <div className="h-1 w-full rounded-sm bg-zinc-500" />
            <div className="h-1 w-3/4 rounded-sm bg-zinc-500" />
            <div className="mt-1 flex gap-0.5">
              <div className="h-1 flex-1 rounded-full bg-teal-500" />
              <div className="h-1 flex-1 rounded-full bg-teal-500" />
              <div className="h-1 flex-1 rounded-full bg-teal-500" />
              <div className="h-1 flex-1 rounded-full bg-zinc-700" />
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-1.5 p-2.5">
            <div className="flex items-center gap-1">
              <div className="h-1.5 w-1.5 rounded-full bg-teal-600" />
              <div className="h-1 w-12 rounded-sm bg-zinc-900" />
            </div>
            <div className="h-1 w-full rounded-sm bg-zinc-200" />
            <div className="h-1 w-5/6 rounded-sm bg-zinc-200" />
            <div className="mt-1 flex items-center gap-1">
              <div className="h-1.5 w-1.5 rounded-full bg-teal-600" />
              <div className="h-1 w-10 rounded-sm bg-zinc-900" />
            </div>
            <div className="rounded border border-zinc-200 bg-zinc-50 p-1 space-y-1">
              <div className="h-1 w-full rounded-sm bg-zinc-300" />
              <div className="h-1 w-3/4 rounded-sm bg-zinc-200" />
            </div>
          </div>
        </div>
      )}
      {id === "academic" && (
        <div className="flex h-full flex-col gap-1.5">
          <div className="mx-auto h-2 w-[72px] rounded-sm bg-zinc-900" />
          <div className="mx-auto h-0.5 w-20 rounded-sm bg-zinc-400" />
          <div className="mt-0.5 space-y-1">
            <div className="h-1 w-10 rounded-sm bg-zinc-800" />
            <div className="h-px w-full bg-zinc-800" />
            <div className="grid grid-cols-12 gap-1.5">
              <div className="col-span-3 h-1 rounded-sm bg-zinc-400 mt-0.5" />
              <div className="col-span-9 space-y-1">
                <div className="h-1 w-full rounded-sm bg-zinc-200" />
                <div className="h-1 w-4/5 rounded-sm bg-zinc-200" />
              </div>
            </div>
          </div>
          <div className="mt-1 space-y-1">
            <div className="h-1 w-12 rounded-sm bg-zinc-800" />
            <div className="h-px w-full bg-zinc-800" />
            <div className="grid grid-cols-12 gap-1.5">
              <div className="col-span-3 h-1 rounded-sm bg-zinc-400 mt-0.5" />
              <div className="col-span-9 space-y-1">
                <div className="h-1 w-full rounded-sm bg-zinc-200" />
                <div className="h-1 w-3/4 rounded-sm bg-zinc-200" />
              </div>
            </div>
          </div>
        </div>
      )}
      {id === "corporate" && (
        <div className="flex h-full flex-col -m-2.5">
          <div className="bg-[#122B45] px-2.5 py-2 space-y-1">
            <div className="h-2 w-16 rounded-sm bg-white/95" />
            <div className="h-1 w-10 rounded-sm bg-[#36B69A]" />
          </div>
          <div className="flex flex-1 gap-2 p-2.5">
            <div className="w-[34%] space-y-1.5 border-r border-zinc-200 pr-1.5">
              <div className="h-1 w-7 rounded-sm bg-[#122B45]/80" />
              <div className="h-1 w-full rounded-sm bg-zinc-200" />
              <div className="h-1 w-4/5 rounded-sm bg-zinc-200" />
              <div className="mt-1 h-1 w-6 rounded-sm bg-[#122B45]/80" />
              <div className="h-1 w-full rounded-sm bg-zinc-200" />
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="h-1 w-10 rounded-sm bg-[#122B45]" />
              <div className="h-1 w-full rounded-sm bg-zinc-200" />
              <div className="h-1 w-5/6 rounded-sm bg-zinc-200" />
              <div className="mt-1 h-1 w-9 rounded-sm bg-[#122B45]" />
              <div className="h-1 w-full rounded-sm bg-zinc-200" />
            </div>
          </div>
        </div>
      )}
      {id === "timeline" && (
        <div className="flex h-full flex-col gap-1.5">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-1">
            <div className="h-2 w-16 rounded-sm bg-zinc-900" />
            <div className="h-1 w-10 rounded-sm bg-teal-600" />
          </div>
          <div className="flex-1 flex flex-col justify-center gap-2 pl-2 border-l-[1.5px] border-teal-600/60 ml-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="relative flex flex-col gap-0.5">
                <div className="absolute -left-[12px] top-0.5 h-2 w-2 rounded-full bg-teal-600 border border-white" />
                <div className="h-1 w-12 rounded-sm bg-zinc-700" />
                <div className="h-1 w-full rounded-sm bg-zinc-200" />
              </div>
            ))}
          </div>
        </div>
      )}
      {id === "nordic" && (
        <div className="flex h-full flex-col -m-2.5">
          <div className="bg-slate-100 border-b border-slate-200 px-2.5 py-2.5 flex items-end justify-between">
            <div className="space-y-1">
              <div className="h-2 w-16 rounded-sm bg-slate-800" />
              <div className="h-1 w-10 rounded-sm bg-slate-400" />
            </div>
            <div className="space-y-0.5">
              <div className="h-0.5 w-8 rounded-sm bg-slate-400 ml-auto" />
              <div className="h-0.5 w-6 rounded-sm bg-slate-400 ml-auto" />
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 p-2.5 flex-1">
            <div className="col-span-7 space-y-1.5">
              <div className="h-1 w-10 rounded-sm bg-slate-700" />
              <div className="h-1 w-full rounded-sm bg-slate-200" />
              <div className="h-1 w-5/6 rounded-sm bg-slate-200" />
              <div className="mt-1 h-1 w-9 rounded-sm bg-slate-700" />
              <div className="h-1 w-full rounded-sm bg-slate-200" />
            </div>
            <div className="col-span-5 space-y-1.5 border-l border-slate-100 pl-1.5">
              <div className="h-1 w-8 rounded-sm bg-slate-700" />
              <div className="h-1 w-full rounded-sm bg-slate-200" />
              <div className="h-1 w-4/5 rounded-sm bg-slate-200" />
            </div>
          </div>
        </div>
      )}
      {id === "compact" && (
        <div className="flex h-full flex-col gap-1">
          <div className="flex items-center justify-between bg-zinc-50 border-b-2 border-blue-900 px-1.5 py-1">
            <div className="h-1.5 w-14 rounded-sm bg-zinc-900" />
            <div className="h-1 w-12 rounded-sm bg-zinc-400" />
          </div>
          <div className="grid grid-cols-12 gap-1.5 flex-1 pt-0.5">
            <div className="col-span-8 space-y-1">
              <div className="h-1 w-10 rounded-sm bg-blue-900" />
              <div className="h-0.5 w-full rounded-sm bg-zinc-300" />
              <div className="h-0.5 w-5/6 rounded-sm bg-zinc-200" />
              <div className="h-0.5 w-full rounded-sm bg-zinc-200" />
              <div className="mt-0.5 h-1 w-10 rounded-sm bg-blue-900" />
              <div className="h-0.5 w-full rounded-sm bg-zinc-300" />
              <div className="h-0.5 w-3/4 rounded-sm bg-zinc-200" />
            </div>
            <div className="col-span-4 space-y-1 border-l border-zinc-200 pl-1">
              <div className="h-1 w-6 rounded-sm bg-blue-900" />
              <div className="h-0.5 w-full rounded-sm bg-zinc-200" />
              <div className="h-0.5 w-4/5 rounded-sm bg-zinc-200" />
              <div className="mt-0.5 h-1 w-6 rounded-sm bg-blue-900" />
              <div className="h-0.5 w-full rounded-sm bg-zinc-200" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface CreateCVDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  uiLanguage: UILanguage;
  defaultCVLanguage: CVLanguage;
  initialTemplateId?: TemplateId;
  onSubmit: (values: FormValues) => Promise<void> | void;
}

export function CreateCVDialog({
  open,
  onOpenChange,
  uiLanguage,
  defaultCVLanguage,
  initialTemplateId = "modern-professional",
  onSubmit,
}: CreateCVDialogProps) {
  const t = getUIStrings(uiLanguage);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      language: defaultCVLanguage,
      templateId: initialTemplateId,
      withSample: false,
    },
  });

  React.useEffect(() => {
    if (open) {
      reset({
        title: "",
        language: defaultCVLanguage,
        templateId: initialTemplateId,
        withSample: false,
      });
    }
  }, [open, defaultCVLanguage, initialTemplateId, reset]);

  const selectedLanguage = watch("language");
  const selectedTemplate = watch("templateId");
  const withSample = watch("withSample");

  const handleFormSubmit = async (values: FormValues) => {
    await onSubmit(values);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-1rem)] max-w-3xl max-h-[90dvh] overflow-y-auto p-0 gap-0">
        {/* Top Accent Strip */}
        <div className="h-0.5 w-full bg-primary rounded-t-2xl" />

        <div className="p-4 sm:p-6 space-y-5 sm:space-y-6">
          <DialogHeader className="flex-row items-start gap-3.5 space-y-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
              <FilePlus2 className="h-5 w-5" />
            </span>
            <div className="space-y-1">
              <DialogTitle className="font-display text-lg font-semibold">
                {t.createDialog.title}
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm">
                {t.createDialog.description}
              </DialogDescription>
            </div>
          </DialogHeader>

          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
              <div className="sm:col-span-3 space-y-1.5">
                <Label htmlFor="cv-title-input" className="text-xs font-semibold">
                  {t.createDialog.nameLabel}
                </Label>
                <Input
                  id="cv-title-input"
                  placeholder={t.createDialog.namePlaceholder}
                  autoFocus
                  className="h-10"
                  {...register("title")}
                />
                {errors.title && (
                  <p className="text-xs font-medium text-destructive">
                    {t.createDialog.nameRequired}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <Label className="text-xs font-semibold inline-flex items-center gap-1.5">
                  <Globe2 className="h-3.5 w-3.5 text-brand-teal" />
                  <span>{t.createDialog.cvLanguageLabel}</span>
                </Label>
                <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-border bg-muted/50 p-1">
                  {(["tr", "en"] as const).map((lang) => {
                    const active = selectedLanguage === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setValue("language", lang)}
                        className={cn(
                          "rounded-md py-2 text-xs font-semibold transition-all",
                          active
                            ? "bg-primary text-primary-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground hover:bg-card/70"
                        )}
                      >
                        {lang === "tr" ? t.createDialog.langTr : t.createDialog.langEn}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] leading-snug text-muted-foreground">
                  {t.createDialog.cvLanguageHint}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-semibold">
                  {t.createDialog.templateLabel}
                </Label>
                <span className="text-[11px] text-muted-foreground">
                  {TEMPLATES.length} A4
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3">
                {TEMPLATES.map((tpl) => {
                  const active = selectedTemplate === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setValue("templateId", tpl.id)}
                      className={cn(
                        "group relative flex flex-col gap-2 sm:gap-2.5 rounded-xl border p-2 sm:p-2.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
                        active
                          ? "border-brand-teal bg-brand-teal-soft/55 ring-2 ring-brand-teal/25 shadow-sm"
                          : "border-border bg-card hover:border-foreground/25 hover:shadow-sm"
                      )}
                    >
                      <TemplateSchematic id={tpl.id} className="h-24 sm:h-32" />
                      <div className="flex items-start justify-between gap-2 px-0.5">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-foreground">
                            {tpl.name}
                          </p>
                          <p className="truncate text-[10.5px] font-medium text-brand-teal mt-0.5">
                            {tpl.tag[uiLanguage]}
                          </p>
                        </div>
                        {active && (
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-teal text-white shadow-sm">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-muted/35 px-4 py-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-teal-soft text-brand-teal">
                  <FileText className="h-4 w-4" />
                </span>
                <div className="space-y-0.5">
                  <Label
                    htmlFor="prefill-sample-toggle"
                    className="text-xs font-semibold text-foreground cursor-pointer"
                  >
                    {t.createDialog.startWithSample}
                  </Label>
                  <p className="text-[11px] leading-relaxed text-muted-foreground">
                    {t.createDialog.startWithSampleDesc}
                  </p>
                </div>
              </div>
              <Switch
                id="prefill-sample-toggle"
                checked={withSample}
                onCheckedChange={(checked) => setValue("withSample", checked)}
              />
            </div>

            <DialogFooter className="border-t border-border pt-4 flex-col-reverse sm:flex-row gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="w-full sm:w-auto"
              >
                {t.createDialog.cancel}
              </Button>
              <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto sm:min-w-[130px]">
                <FilePlus2 className="h-4 w-4" />
                {t.createDialog.create}
              </Button>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
