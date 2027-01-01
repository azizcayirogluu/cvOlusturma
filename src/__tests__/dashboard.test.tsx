import * as React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { DashboardClient } from "@/components/dashboard/dashboard-client";
import { clearAllLocalData, saveCV } from "@/lib/db";
import { createSampleCVRecord } from "@/lib/sample-data";
import { useCVStore } from "@/store/cv-store";
import { useSettingsStore } from "@/store/settings-store";
import { createEmptyCVData } from "@/lib/schema";
import { TooltipProvider } from "@/components/ui/tooltip";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => "/dashboard",
}));

function renderDashboard() {
  return render(
    <TooltipProvider>
      <DashboardClient />
    </TooltipProvider>
  );
}

describe("Dashboard 2.0", () => {
  beforeEach(async () => {
    await clearAllLocalData();
    useCVStore.setState({ cvs: [], listLoaded: false, activeCV: null, saveStatus: "idle" });
    useSettingsStore.getState().reset();
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        provider: "gemini",
        configured: false,
        models: { fast: "gemini-3.5-flash-lite", complex: "gemini-2.5-flash" },
      }),
    }) as unknown as typeof fetch;
  });

  it("renders empty state, AI unavailable notice, and all 6 templates when no CVs exist", async () => {
    renderDashboard();

    expect(await screen.findByText("Henüz bir özgeçmişiniz yok.")).toBeInTheDocument();
    expect(screen.getByText("İlk CV'mi oluştur")).toBeInTheDocument();
    expect(screen.getByText("CV'nizi bir adım ileri taşıyın.")).toBeInTheDocument();
    expect(await screen.findByText("API yapılandırılmadı")).toBeInTheDocument();

    for (const name of [
      "ATS Classic",
      "Modern Professional",
      "Executive",
      "Minimal",
      "Creative",
      "Academic",
      "Corporate",
      "Timeline",
      "Nordic",
      "Compact",
    ]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }
  });

  it("renders populated CV grid and supports search and language filtering", async () => {
    const trCV = createSampleCVRecord("tr", "modern-professional");
    trCV.title = "Türkçe Frontend CV";
    const enCV = createSampleCVRecord("en", "creative");
    enCV.title = "English Product CV";
    const incompleteCV = {
      ...createSampleCVRecord("tr", "minimal"),
      title: "Taslak CV",
      data: createEmptyCVData(),
    };

    await saveCV(trCV);
    await saveCV(enCV);
    await saveCV(incompleteCV);

    renderDashboard();

    expect(await screen.findByRole("heading", { name: "Türkçe Frontend CV" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "English Product CV" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Taslak CV" })).toBeInTheDocument();

    // Filter by English language
    fireEvent.click(screen.getByRole("button", { name: "İngilizce" }));
    expect(screen.queryByRole("heading", { name: "Türkçe Frontend CV" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "English Product CV" })).toBeInTheDocument();

    // Switch back to All and search
    fireEvent.click(screen.getByRole("button", { name: "Tümü" }));
    fireEvent.change(screen.getByLabelText("CV ara..."), { target: { value: "Taslak" } });
    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Taslak CV" })).toBeInTheDocument();
      expect(screen.queryByRole("heading", { name: "English Product CV" })).not.toBeInTheDocument();
    });
  });
});
