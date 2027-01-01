import { EditorClient } from "@/components/editor/editor-client";

export default async function CVEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EditorClient id={id} />;
}
