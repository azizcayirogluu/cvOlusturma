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
    fontSize: 8.6,
    lineHeight: 1.46,
    color: "#1e293b",
    backgroundColor: "#ffffff",
    paddingBottom: 32,
  },
  header: {
    backgroundColor: "#f1f5f9",
    borderBottomWidth: 0.8,
    borderBottomColor: "#e2e8f0",
    paddingHorizontal: 40,
    paddingTop: 30,
    paddingBottom: 22,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 16,
  },
  name: { fontSize: 22, fontWeight: 600, letterSpacing: -0.5, color: "#0f172a" },
  jobTitle: { fontSize: 10, fontWeight: 500, marginTop: 3 },
  contactCol: { textAlign: "right", fontSize: 7.5, color: "#475569", lineHeight: 1.5 },
  summaryText: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 0.7,
    borderTopColor: "#cbd5e1",
    fontSize: 8.3,
    color: "#334155",
  },
  bodyCols: {
    flexDirection: "row",
    paddingHorizontal: 40,
    paddingTop: 22,
    gap: 24,
  },
  mainCol: { width: "61%" },
  sideCol: {
    width: "39%",
    borderLeftWidth: 0.7,
    borderLeftColor: "#e2e8f0",
    paddingLeft: 18,
  },
  heading: {
    fontSize: 7.5,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  section: { marginBottom: 15 },
  item: { marginBottom: 9 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 6,
  },
  itemTitle: { fontSize: 9.1, fontWeight: 600, color: "#0f172a" },
  date: { fontSize: 7.3, color: "#94a3b8" },
  body: { fontSize: 8.1, color: "#334155", marginTop: 1.5 },
  bulletRow: { flexDirection: "row", marginTop: 1.5, paddingLeft: 4 },
  bulletDot: { width: 8, fontSize: 8, color: "#64748b" },
  bulletText: { flex: 1, fontSize: 7.9, color: "#475569" },
});

export function NordicPDF({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#334155";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <Document title={cv.title} author={data.personal.fullName || "Kariyol"}>
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <View style={s.headerTop}>
            <View style={{ flex: 1 }}>
              <Text style={s.name}>{data.personal.fullName.trim() || labels.emptyName}</Text>
              {data.personal.jobTitle.trim() ? (
                <Text style={{ ...s.jobTitle, color: accent }}>{data.personal.jobTitle}</Text>
              ) : null}
            </View>
            <View style={s.contactCol}>
              {contacts.map((c) => (
                <PdfContactText key={c.kind} kind={c.kind} value={c.value} />
              ))}
            </View>
          </View>
          {sections.includes("summary") ? (
            <Text style={s.summaryText}>{data.summary}</Text>
          ) : null}
        </View>

        <View style={s.bodyCols}>
          <View style={s.mainCol}>
            {sections.includes("experience") ? (
              <View style={s.section}>
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.experience}</Text>
                {data.experience.map((item) => (
                  <View key={item.id} style={s.item} wrap={false}>
                    <View style={s.row}>
                      <Text style={s.itemTitle}>{item.position}</Text>
                      <Text style={s.date}>
                        {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      </Text>
                    </View>
                    {item.company || item.location ? (
                      <Text style={{ fontSize: 7.9, color: "#64748b" }}>
                        {[item.company, item.location].filter(Boolean).join(" · ")}
                      </Text>
                    ) : null}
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
                      <Text style={s.itemTitle}>
                        {item.name}
                        {item.role ? (
                          <Text style={{ fontWeight: 400, color: "#64748b" }}>
                            {" "}
                            · {item.role}
                          </Text>
                        ) : null}
                      </Text>
                      <Text style={s.date}>
                        {formatDateRange(item.startDate, item.endDate, false, language)}
                      </Text>
                    </View>
                    {item.technologies ? (
                      <Text style={{ fontSize: 7.4, color: "#64748b" }}>{item.technologies}</Text>
                    ) : null}
                    {item.description ? <Text style={s.body}>{item.description}</Text> : null}
                    {item.url.trim() ? (
                      <PdfExternalText value={item.url} style={{ fontSize: 7.3, marginTop: 1 }} />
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
                        {entry.subtitle ? (
                          <Text style={{ fontSize: 7.6, color: "#64748b" }}>{entry.subtitle}</Text>
                        ) : null}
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
                    <Text style={{ fontSize: 8.6, fontWeight: 600, color: "#0f172a" }}>
                      {item.school}
                    </Text>
                    <Text style={{ fontSize: 7.9, color: "#475569" }}>
                      {cleanDegreeLine(item.degree, item.field)}
                    </Text>
                    <Text style={{ fontSize: 7.2, color: "#94a3b8", marginTop: 1 }}>
                      {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                    </Text>
                  </View>
                ))}
              </View>
            ) : null}

            {sections.includes("skills") ? (
              <View style={s.section}>
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.skills}</Text>
                {skillGroups.map((g) => (
                  <View key={g.category} style={{ marginBottom: 6 }}>
                    <Text style={{ fontSize: 7.3, fontWeight: 600, color: "#94a3b8", marginBottom: 1.5 }}>
                      {g.category}
                    </Text>
                    <Text style={{ fontSize: 7.9, color: "#334155" }}>
                      {g.items.map((sk) => formatSkillLabel(sk, labels.skillLevels)).join(" · ")}
                    </Text>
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
                    <View key={l.id} style={{ ...s.row, marginBottom: 3 }}>
                      <Text style={{ fontSize: 7.9, fontWeight: 500, color: "#0f172a" }}>
                        {l.name}
                      </Text>
                      <Text style={{ fontSize: 7.2, color: "#94a3b8" }}>
                        {labels.languageProficiencies[l.proficiency]}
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
                  <View key={cert.id} style={{ marginBottom: 5 }} wrap={false}>
                    <Text style={{ fontSize: 7.8, fontWeight: 500, color: "#0f172a" }}>
                      {cert.name}
                    </Text>
                    <Text style={{ fontSize: 7.1, color: "#94a3b8" }}>
                      {[cert.issuer, formatCVDate(cert.date, language)].filter(Boolean).join(" · ")}
                    </Text>
                    {cert.url.trim() ? (
                      <PdfExternalText value={cert.url} style={{ fontSize: 7.1 }} />
                    ) : null}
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
