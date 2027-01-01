import * as React from "react";
import { Link, Text } from "@react-pdf/renderer";
import type { StyleProp } from "@react-pdf/types";

type PdfTextStyle = StyleProp;

export function getPdfExternalHref(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed || /[\s<>\u0000-\u001f]/.test(trimmed)) return undefined;
  if (/^[a-z][a-z\d+.-]*:/i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) {
    return undefined;
  }

  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed.replace(/^\/\//, "")}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return undefined;
    return parsed.toString();
  } catch {
    return undefined;
  }
}

export function getPdfContactHref(
  kind: "email" | "phone" | "location" | "website" | "linkedin" | "github",
  value: string
): string | undefined {
  const trimmed = value.trim();
  if (kind === "email" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return `mailto:${trimmed}`;
  }
  if (kind === "phone") {
    const number = trimmed.replace(/[^\d+#*]/g, "");
    return number.replace(/\D/g, "").length >= 3 ? `tel:${number}` : undefined;
  }
  if (kind === "website" || kind === "linkedin" || kind === "github") {
    return getPdfExternalHref(trimmed);
  }
  return undefined;
}

export function PdfLinkText({
  href,
  children,
  style,
  linkStyle,
}: {
  href?: string;
  children: React.ReactNode;
  style?: PdfTextStyle;
  linkStyle?: PdfTextStyle;
}) {
  if (!href) return <Text style={style}>{children}</Text>;
  return (
    <Link
      src={href}
      style={linkStyle ?? [style, { color: "#176b67", textDecoration: "underline" }]}
    >
      {children}
    </Link>
  );
}

export function PdfContactText({
  kind,
  value,
  style,
  linkStyle,
}: {
  kind: "email" | "phone" | "location" | "website" | "linkedin" | "github";
  value: string;
  style?: PdfTextStyle;
  linkStyle?: PdfTextStyle;
}) {
  return (
    <PdfLinkText href={getPdfContactHref(kind, value)} style={style} linkStyle={linkStyle}>
      {value}
    </PdfLinkText>
  );
}

export function PdfExternalText({
  value,
  style,
  linkStyle,
}: {
  value: string;
  style?: PdfTextStyle;
  linkStyle?: PdfTextStyle;
}) {
  return (
    <PdfLinkText href={getPdfExternalHref(value)} style={style} linkStyle={linkStyle}>
      {value}
    </PdfLinkText>
  );
}
