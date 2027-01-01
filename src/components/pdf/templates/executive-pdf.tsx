import * as React from "react";
import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { CVRecord } from "@/lib/schema";
import { getCVLabels } from "@/lib/i18n/cv-labels";
import { formatCVDate, formatDateRange } from "@/lib/date-utils";
import { PdfContactText, PdfExternalText } from "@/components/pdf/pdf-link";
import {
  cleanDegreeLine,
  getContactEntries,
  getVisibleSections,
  formatSkillLabel,
  groupSkillsByCategory,
} from "@/components/cv-preview/template-helpers";

const s = StyleSheet.create({
  page: {
    fontFamily: "Lora",
    fontSize: 9.2,
    lineHeight: 1.46,
    color: "#18181b",
    paddingTop: 42,
    paddingBottom: 42,
    paddingHorizontal: 50,
    backgroundColor: "#ffffff",
  },
  header: { textAlign: "center", marginBottom: 18 },
  name: {
    fontSize: 22,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: 1.4,
    color: "#09090b",
    lineHeight: 1.3,
    marginBottom: 8,
  },
  jobTitle: {
    fontFamily: "Inter",
    fontSize: 8.6,
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: 1.8,
    lineHeight: 1.35,
    marginTop: 3,
    marginBottom: 10,
  },
  doubleRule: {
    borderTopWidth: 1.6,
    borderBottomWidth: 0.7,
    height: 3.5,
    marginBottom: 7,
  },
  contact: {
    fontFamily: "Inter",
    fontSize: 7.9,
    color: "#52525b",
    textAlign: "center",
  },
  summaryBox: {
    borderLeftWidth: 2,
    paddingLeft: 12,
    paddingVertical: 5,
    backgroundColor: "#fafafa",
    marginBottom: 15,
  },
  summaryText: { fontSize: 9, fontStyle: "italic", color: "#27272a" },
  section: { marginBottom: 14 },
  sectionTitle: {
    fontFamily: "Inter",
    fontSize: 8,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1.5,
    borderBottomWidth: 0.7,
    borderBottomColor: "#d4d4d8",
    paddingBottom: 3,
    marginBottom: 8,
  },
  item: { marginBottom: 9 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 10,
  },
  company: { fontSize: 9.8, fontWeight: 600, color: "#09090b" },
  date: { fontFamily: "Inter", fontSize: 7.8, color: "#52525b" },
  sub: { fontSize: 8.9, fontStyle: "italic", color: "#3f3f46", marginBottom: 2 },
  body: { fontSize: 8.8, color: "#27272a" },
  bulletRow: { flexDirection: "row", marginTop: 1.5, paddingLeft: 6 },
  bulletDot: { width: 9, fontSize: 8.6, color: "#3f3f46" },
  bulletText: { flex: 1, fontSize: 8.6, color: "#27272a" },
  twoColGrid: { flexDirection: "row", flexWrap: "wrap" },
  halfCol: { width: "50%", paddingRight: 14, marginBottom: 6 },
  footer: {
    position: "absolute",
    bottom: 18,
    left: 50,
    right: 50,
    textAlign: "center",
    fontFamily: "Inter",
    fontSize: 7.5,
    color: "#71717a",
  },
});

export function ExecutivePDF({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#18181b";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <Document title={cv.title} author={data.personal.fullName || "Kariyol"}>
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <Text style={s.name}>{data.personal.fullName.trim() || labels.emptyName}</Text>
          {data.personal.jobTitle.trim() ? (
            <Text style={{ ...s.jobTitle, color: accent }}>{data.personal.jobTitle}</Text>
          ) : null}
          <View
            style={{
              ...s.doubleRule,
              borderTopColor: accent,
              borderBottomColor: accent,
            }}
          />
          {contacts.length > 0 ? (
            <Text style={s.contact}>
              {contacts.map((c, index) => (
                <React.Fragment key={c.kind}>
                  {index > 0 ? "   ·   " : ""}
                  <PdfContactText kind={c.kind} value={c.value} />
                </React.Fragment>
              ))}
            </Text>
          ) : null}
        </View>

        {sections.map((section) => {
          if (section === "summary") {
            return (
              <View key={section} style={{ ...s.summaryBox, borderLeftColor: accent }} wrap={false}>
                <Text style={s.summaryText}>{data.summary}</Text>
              </View>
            );
          }

          if (section === "experience") {
            return (
              <View key={section} style={s.section}>
                <Text style={{ ...s.sectionTitle, color: accent }}>
                  {labels.sections.experience}
                </Text>
                {data.experience.map((item) => (
                  <View key={item.id} style={s.item} wrap={false}>
                    <View style={s.row}>
                      <Text style={s.company}>{item.company || item.position}</Text>
                      <Text style={s.date}>
                        {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      </Text>
                    </View>
                    <Text style={s.sub}>
                      {[item.position, item.location].filter(Boolean).join(" — ")}
                    </Text>
                    {item.description.trim() ? (
                      <Text style={s.body}>{item.description}</Text>
                    ) : null}
                    {item.highlights
                      .filter((h) => h.trim())
                      .map((h, i) => (
                        <View key={i} style={s.bulletRow}>
                          <Text style={s.bulletDot}>•</Text>
                          <Text style={s.bulletText}>{h}</Text>
                        </View>
                      ))}
                  </View>
                ))}
              </View>
            );
          }

          if (section === "education") {
            return (
              <View key={section} style={s.section}>
                <Text style={{ ...s.sectionTitle, color: accent }}>
                  {labels.sections.education}
                </Text>
                {data.education.map((item) => (
                  <View key={item.id} style={{ ...s.row, marginBottom: 6 }} wrap={false}>
                    <View style={{ flex: 1 }}>
                      <Text style={{ ...s.company, fontSize: 9.3 }}>{item.school}</Text>
                      <Text style={s.sub}>
                        {cleanDegreeLine(item.degree, item.field)}
                        {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                      </Text>
                    </View>
                    <Text style={s.date}>
                      {formatDateRange(item.startDate, item.endDate, item.current, language)}
                    </Text>
                  </View>
                ))}
              </View>
            );
          }

          if (section === "skills") {
            return (
              <View key={section} style={s.section} wrap={false}>
                <Text style={{ ...s.sectionTitle, color: accent }}>
                  {labels.sections.skills}
                </Text>
                <View style={s.twoColGrid}>
                  {skillGroups.map((g) => (
                    <View key={g.category} style={s.halfCol}>
                      <Text
                        style={{
                          fontFamily: "Inter",
                          fontSize: 7.4,
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: 0.7,
                          color: "#71717a",
                          marginBottom: 1.5,
                        }}
                      >
                        {g.category}
                      </Text>
                      <Text style={s.body}>{g.items.map((sk) => formatSkillLabel(sk, labels.skillLevels)).join(" · ")}</Text>
                    </View>
                  ))}
                </View>
              </View>
            );
          }

          if (section === "projects") {
            return (
              <View key={section} style={s.section}>
                <Text style={{ ...s.sectionTitle, color: accent }}>
                  {labels.sections.projects}
                </Text>
                {data.projects.map((item) => (
                  <View key={item.id} style={s.item} wrap={false}>
                    <View style={s.row}>
                      <Text style={{ ...s.company, fontSize: 9.3 }}>
                        {item.name}
                        {item.role ? (
                          <Text style={{ fontWeight: 400, fontStyle: "italic", color: "#52525b" }}>
                            {" "}
                            — {item.role}
                          </Text>
                        ) : null}
                      </Text>
                      <Text style={s.date}>
                        {formatDateRange(item.startDate, item.endDate, false, language)}
                      </Text>
                    </View>
                    {item.description ? <Text style={s.body}>{item.description}</Text> : null}
                    {item.url.trim() ? <PdfExternalText value={item.url} style={{ fontSize: 7.8, marginTop: 1 }} /> : null}
                  </View>
                ))}
              </View>
            );
          }

          if (section === "certifications") {
            return (
              <View key={section} style={s.section} wrap={false}>
                <Text style={{ ...s.sectionTitle, color: accent }}>
                  {labels.sections.certifications}
                </Text>
                <View style={s.twoColGrid}>
                  {data.certifications.map((item) => (
                    <View key={item.id} style={s.halfCol}>
                      <Text style={{ fontSize: 8.6, fontWeight: 600, color: "#09090b" }}>
                        {item.name}
                      </Text>
                      <Text style={{ fontSize: 8, color: "#52525b" }}>
                        {[item.issuer, formatCVDate(item.date, language)].filter(Boolean).join(" · ")}
                      </Text>
                      {item.description.trim() ? <Text style={s.body}>{item.description}</Text> : null}
                      {item.url.trim() ? <PdfExternalText value={item.url} style={{ fontSize: 7.5 }} /> : null}
                    </View>
                  ))}
                </View>
              </View>
            );
          }

          if (section === "languages") {
            return (
              <View key={section} style={s.section} wrap={false}>
                <Text style={{ ...s.sectionTitle, color: accent }}>
                  {labels.sections.languages}
                </Text>
                <Text style={s.body}>
                  {data.languages
                    .filter((l) => l.name.trim())
                    .map((l) => `${l.name} (${labels.languageProficiencies[l.proficiency]})${l.description.trim() ? ` — ${l.description}` : ""}`)
                    .join("    ·    ")}
                </Text>
              </View>
            );
          }

          if (section === "custom") {
            return (
              <React.Fragment key={section}>
                {data.customSections.map((cs) => (
                  <View key={cs.id} style={s.section}>
                    <Text style={{ ...s.sectionTitle, color: accent }}>{cs.title}</Text>
                    {cs.items.map((entry) => (
                      <View key={entry.id} style={s.item} wrap={false}>
                        <View style={s.row}>
                          <Text style={{ ...s.company, fontSize: 9.2 }}>{entry.title}</Text>
                          <Text style={s.date}>{formatCVDate(entry.date, language)}</Text>
                        </View>
                        {entry.subtitle ? <Text style={s.sub}>{entry.subtitle}</Text> : null}
                        {entry.description ? <Text style={s.body}>{entry.description}</Text> : null}
                      </View>
                    ))}
                  </View>
                ))}
              </React.Fragment>
            );
          }

          return null;
        })}

        <Text
          fixed
          style={s.footer}
          render={({ pageNumber, totalPages }) =>
            totalPages > 1 ? labels.pageOf(pageNumber, totalPages) : ""
          }
        />
      </Page>
    </Document>
  );
}
