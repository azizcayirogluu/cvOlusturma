import { Font } from "@react-pdf/renderer";

let registered = false;

export function registerPDFFonts(baseUrl?: string): void {
  if (registered) return;
  const prefix = baseUrl ?? (typeof window !== "undefined" ? window.location.origin : "");

  const resolveFont = (filename: string) =>
    prefix ? `${prefix}/fonts/${filename}` : `public/fonts/${filename}`;

  Font.register({
    family: "Inter",
    fonts: [
      { src: resolveFont("Inter_400Regular.ttf"), fontWeight: 400, fontStyle: "normal" },
      { src: resolveFont("Inter_400Regular_Italic.ttf"), fontWeight: 400, fontStyle: "italic" },
      { src: resolveFont("Inter_500Medium.ttf"), fontWeight: 500, fontStyle: "normal" },
      { src: resolveFont("Inter_600SemiBold.ttf"), fontWeight: 600, fontStyle: "normal" },
      { src: resolveFont("Inter_700Bold.ttf"), fontWeight: 700, fontStyle: "normal" },
    ],
  });

  Font.register({
    family: "Lora",
    fonts: [
      { src: resolveFont("Lora_400Regular.ttf"), fontWeight: 400, fontStyle: "normal" },
      { src: resolveFont("Lora_400Regular_Italic.ttf"), fontWeight: 400, fontStyle: "italic" },
      { src: resolveFont("Lora_600SemiBold.ttf"), fontWeight: 600, fontStyle: "normal" },
      { src: resolveFont("Lora_700Bold.ttf"), fontWeight: 700, fontStyle: "normal" },
    ],
  });

  Font.register({
    family: "Plus Jakarta Sans",
    fonts: [
      { src: resolveFont("PlusJakartaSans_500Medium.ttf"), fontWeight: 500, fontStyle: "normal" },
      { src: resolveFont("PlusJakartaSans_600SemiBold.ttf"), fontWeight: 600, fontStyle: "normal" },
      { src: resolveFont("PlusJakartaSans_700Bold.ttf"), fontWeight: 700, fontStyle: "normal" },
    ],
  });

  // Disable mid-word hyphenation for cleaner Turkish & English CV rendering
  Font.registerHyphenationCallback((word) => [word]);
  registered = true;
}
