import * as React from "react";
import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { CVRecord } from "@/lib/schema";
import { getCVLabels } from "@/lib/i18n/cv-labels";
import { formatCVDate, formatDateRange } from "@/lib/date-utils";
import { PdfContactText, PdfExternalText } from "@/components/pdf/pdf-link";
import {
  cleanDegreeLine,
  formatSkillLabel,
  getContactEntries,
  getVisibleSections,
  groupSkillsByCategory,
} from "@/components/cv-preview/template-helpers";

const s = StyleSheet.create({
  page: {
    fontFamily: "Inter",
    fontSize: 7.7,
    lineHeight: 1.32,
    color: "#27272a",
    paddingTop: 24,
    paddingBottom: 24,
    paddingHorizontal: 26,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    borderBottomWidth: 1.6,
    paddingBottom: 7,
    marginBottom: 10,
    gap: 12,
  },
  name: { fontSize: 16.5, fontWeight: 700, color: "#09090b", lineHeight: 1.15 },
  jobTitle: { fontSize: 8.6, fontWeight: 600, marginTop: 2 },
  contactBox: { maxWidth: 260, textAlign: "right", fontSize: 7, color: "#52525b" },
  columns: { flexDirection: "row", gap: 14 },
  mainCol: { width: "66%" },
  sideCol: {
    width: "34%",
    borderLeftWidth: 0.6,
    borderLeftColor: "#e4e4e7",
    paddingLeft: 12,
  },
  section: { marginBottom: 9 },
  heading: {
    fontSize: 7,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 0.9,
    borderBottomWidth: 0.6,
    borderBottomColor: "#e4e4e7",
    paddingBottom: 2,
    marginBottom: 4,
  },
  item: { marginBottom: 5.5 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 6,
  },
  itemTitle: { fontSize: 8, fontWeight: 700, color: "#09090b" },
  date: { fontSize: 6.7, color: "#71717a" },
  body: { fontSize: 7.4, color: "#3f3f46", marginTop: 1 },
  bulletRow: { flexDirection: "row", marginTop: 1, paddingLeft: 4 },
  bulletDot: { width: 6, fontSize: 7.3, color: "#52525b" },
  bulletText: { flex: 1, fontSize: 7.3, color: "#3f3f46" },
});

export function CompactPDF({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#1e3a8a";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <Document title={cv.title} author={data.personal.fullName || "Kariyol"}>
      <Page size="A4" style={s.page}>
        <View style={{ ...s.header, borderBottomColor: accent }}>
          <View style={{ flex: 1 }}>
            <Text style={s.name}>{data.personal.fullName.trim() || labels.emptyName}</Text>
            {data.personal.jobTitle.trim() ? (
              <Text style={{ ...s.jobTitle, color: accent }}>{data.personal.jobTitle}</Text>
            ) : null}
          </View>
          <View style={s.contactBox}>
            {contacts.map((c) => (
              <PdfContactText key={c.kind} kind={c.kind} value={c.value} />
            ))}
          </View>
        </View>

        <View style={s.columns}>
          <View style={s.mainCol}>
            {sections.includes("summary") ? (
              <View style={s.section} wrap={false}>
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.summary}</Text>
                <Text style={s.body}>{data.summary}</Text>
              </View>
            ) : null}

            {sections.includes("experience") ? (
              <View style={s.section}>
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.experience}</Text>
                {data.experience.map((item) => (
                  <View key={item.id} style={s.item} wrap={false}>
                    <View style={s.row}>
                      <Text style={s.itemTitle}>
                        {item.position}
                        {item.company ? (
                          <Text style={{ fontWeight: 500, color: "#52525b" }}>
                            {" "}
                            — {item.company}
                          </Text>
                        ) : null}
                      </Text>
                      <Text style={s.date}>
                        {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      </Text>
                    </View>
                    {item.description.trim() ? <Text style={s.body}>{item.description}</Text> : null}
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
            ) : null}

            {sections.includes("projects") ? (
              <View style={s.section}>
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.projects}</Text>
                {data.projects.map((item) => (
                  <View key={item.id} style={s.item} wrap={false}>
                    <View style={s.row}>
                      <Text style={{ fontSize: 7.7, fontWeight: 700, color: "#09090b" }}>
                        {item.name}
                        {item.technologies ? (
                          <Text style={{ fontWeight: 400, color: "#71717a" }}>
                            {" "}
                            · {item.technologies}
                          </Text>
                        ) : null}
                      </Text>
                      <Text style={s.date}>
                        {formatDateRange(item.startDate, item.endDate, false, language)}
                      </Text>
                    </View>
                    {item.description ? <Text style={s.body}>{item.description}</Text> : null}
                    {item.url.trim() ? (
                      <PdfExternalText value={item.url} style={{ fontSize: 6.9, marginTop: 0.5 }} />
                    ) : null}
                  </View>
                ))}
              </View>
            ) : null}

            {sections.includes("custom")
              ? data.customSections.map((cs) => (
                  <View key={cs.id} style={s.section}>
                    <Text style={{ ...s.heading, color: accent }}>{cs.title}</Text>
                    {cs.items.map((entry) => (
                      <View key={entry.id} style={s.item} wrap={false}>
                        <View style={s.row}>
                          <Text style={s.itemTitle}>{entry.title}</Text>
                          <Text style={s.date}>{formatCVDate(entry.date, language)}</Text>
                        </View>
                        {entry.description ? <Text style={s.body}>{entry.description}</Text> : null}
                      </View>
                    ))}
                  </View>
                ))
              : null}
          </View>

          <View style={s.sideCol}>
            {sections.includes("education") ? (
              <View style={s.section}>
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.education}</Text>
                {data.education.map((item) => (
                  <View key={item.id} style={s.item} wrap={false}>
                    <Text style={{ fontSize: 7.5, fontWeight: 700, color: "#09090b" }}>
                      {item.school}
                    </Text>
                    <Text style={{ fontSize: 7.2, color: "#3f3f46" }}>
                      {cleanDegreeLine(item.degree, item.field)}
                    </Text>
                    <Text style={{ fontSize: 6.6, color: "#71717a" }}>
                      {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      {item.gpa ? ` · ${item.gpa}` : ""}
                    </Text>
                  </View>
                ))}
              </View>
            ) : null}

            {sections.includes("skills") ? (
              <View style={s.section}>
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.skills}</Text>
                {skillGroups.map((g) => (
                  <View key={g.category} style={{ marginBottom: 4 }}>
                    <Text style={{ fontSize: 6.9, fontWeight: 600, color: "#71717a" }}>
                      {g.category}
                    </Text>
                    <Text style={{ fontSize: 7.1, color: "#27272a" }}>
                      {g.items.map((sk) => formatSkillLabel(sk, labels.skillLevels)).join(", ")}
                    </Text>
                  </View>
                ))}
              </View>
            ) : null}

            {sections.includes("certifications") ? (
              <View style={s.section}>
                <Text style={{ ...s.heading, color: accent }}>
                  {labels.sections.certifications}
                </Text>
                {data.certifications.map((cert) => (
                  <View key={cert.id} style={{ marginBottom: 4 }} wrap={false}>
                    <Text style={{ fontSize: 7.2, fontWeight: 600, color: "#09090b" }}>
                      {cert.name}
                    </Text>
                    <Text style={{ fontSize: 6.6, color: "#71717a" }}>
                      {[cert.issuer, formatCVDate(cert.date, language)].filter(Boolean).join(" · ")}
                    </Text>
                    {cert.url.trim() ? (
                      <PdfExternalText value={cert.url} style={{ fontSize: 6.6 }} />
                    ) : null}
                  </View>
                ))}
              </View>
            ) : null}

            {sections.includes("languages") ? (
              <View style={s.section}>
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.languages}</Text>
                {data.languages
                  .filter((l) => l.name.trim())
                  .map((l) => (
                    <View key={l.id} style={{ ...s.row, marginBottom: 2 }}>
                      <Text style={{ fontSize: 7.1, fontWeight: 600, color: "#09090b" }}>
                        {l.name}
                      </Text>
                      <Text style={{ fontSize: 6.6, color: "#71717a" }}>
                        {labels.languageProficiencies[l.proficiency]}
                      </Text>
                    </View>
                  ))}
              </View>
            ) : null}
          </View>
        </View>
      </Page>
    </Document>
  );
}
