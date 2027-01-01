import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PersonalInfoForm } from "@/components/editor/sections/personal-info-form";
import { SkillsForm } from "@/components/editor/sections/skills-form";
import { CreateCVDialog } from "@/components/dashboard/create-cv-dialog";

describe("Editor and creation forms", () => {
  it("updates PersonalInfoForm fields cleanly", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <PersonalInfoForm
        value={{
          fullName: "",
          jobTitle: "",
          email: "",
          phone: "",
          location: "",
          website: "",
          linkedin: "",
          github: "",
        }}
        uiLanguage="en"
        onChange={onChange}
      />
    );

    const nameInput = screen.getByLabelText("Full name");
    await user.type(nameInput, "A");
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ fullName: "A" })
    );
  });

  it("shows localized email and URL errors with screen-reader associations", async () => {
    const user = userEvent.setup();
    function FormHarness() {
      const [value, setValue] = React.useState({ fullName: "", jobTitle: "", email: "", phone: "", location: "", website: "", linkedin: "", github: "" });
      return <PersonalInfoForm value={value} uiLanguage="tr" onChange={setValue} />;
    }
    render(
      <FormHarness />
    );
    const email = screen.getByLabelText("E-posta");
    await user.type(email, "not-an-email");
    await user.tab();
    expect(await screen.findByText("Geçerli bir e-posta adresi girin.")).toBeInTheDocument();
    expect(email).toHaveAttribute("aria-invalid", "true");
    expect(email).toHaveAttribute("aria-describedby", "personal-email-error");
  });

  it("adds a new skill via Enter key in SkillsForm", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <SkillsForm
        items={[]}
        uiLanguage="en"
        cvLanguage="en"
        cvContext={{ targetRole: "", summary: "", experience: [], education: [], skills: [], projects: [], jobPosting: "" }}
        jobContext=""
        onJobContextChange={() => {}}
        onChange={onChange}
      />
    );

    const input = screen.getByPlaceholderText("Type a skill and press Enter...");
    await user.type(input, "TypeScript{Enter}");

    expect(onChange).toHaveBeenCalledTimes(1);
    const nextSkills = onChange.mock.calls[0]?.[0];
    expect(nextSkills).toHaveLength(1);
    expect(nextSkills[0].name).toBe("TypeScript");
  });

  it("validates required CV title and submits independent language in CreateCVDialog", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(
      <CreateCVDialog
        open
        onOpenChange={() => {}}
        uiLanguage="tr"
        defaultCVLanguage="tr"
        onSubmit={onSubmit}
      />
    );

    // Try empty submit -> shows validation message
    await user.click(screen.getByRole("button", { name: "Oluştur" }));
    expect(await screen.findByText("Lütfen bir CV adı girin.")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    // Fill title and switch CV language to English while app UI remains Turkish
    await user.type(screen.getByLabelText("CV adı"), "Global Engineer CV");
    await user.click(screen.getByRole("button", { name: "English" }));
    await user.click(screen.getByRole("button", { name: "Oluştur" }));

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Global Engineer CV",
        language: "en",
      })
    );
  });
});
