import type { Metadata } from "next";
import { EditorClient } from "@/components/editor/editor-client";

export const metadata: Metadata = {
  title: "CV Düzenleyici",
  robots: { index: false, follow: false },
};

export default async function CVEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EditorClient id={id} />;
}
