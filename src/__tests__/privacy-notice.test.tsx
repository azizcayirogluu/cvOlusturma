import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PrivacyNotice } from "@/components/privacy/privacy-notice";
import { getDefaultSettings } from "@/lib/db";
import { useSettingsStore } from "@/store/settings-store";

describe("Privacy notice", () => {
  beforeEach(() => {
    useSettingsStore.setState({
      settings: getDefaultSettings(),
      hydrated: true,
    });
  });

  it("shows the controller and privacy contact in Turkish", () => {
    render(<PrivacyNotice />);

    expect(screen.getByText("Aziz ÇAYIROĞLU")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "azizcayirogluu@gmail.com" })
    ).toHaveAttribute("href", "mailto:azizcayirogluu@gmail.com");
  });

  it("renders the controller and privacy contact in English", () => {
    useSettingsStore.setState({
      settings: { ...getDefaultSettings(), uiLanguage: "en" },
      hydrated: true,
    });
    render(<PrivacyNotice />);

    expect(screen.getByText("Aziz ÇAYIROĞLU")).toBeInTheDocument();
  });
});
