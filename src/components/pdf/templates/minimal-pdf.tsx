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
    fontFamily: "Inter",
    fontSize: 8.6,
    lineHeight: 1.46,
    color: "#18181b",
    paddingTop: 42,
    paddingBottom: 38,
    paddingHorizontal: 42,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    borderBottomWidth: 0.7,
    borderBottomColor: "#e4e4e7",
    paddingBottom: 14,
    marginBottom: 14,
    gap: 16,
  },
  name: { fontSize: 21, lineHeight: 1.25, fontWeight: 600, letterSpacing: -0.5, color: "#09090b", marginBottom: 4 },
  jobTitle: { fontSize: 9.8, lineHeight: 1.3, color: "#71717a", marginTop: 4 },
  contactCol: { textAlign: "right", fontSize: 7.7, color: "#71717a", lineHeight: 1.5 },
  band: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
    borderBottomColor: "#f4f4f5",
    paddingVertical: 9,
    gap: 14,
  },
  labelCol: {
    width: "24%",
    fontSize: 7.4,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    paddingTop: 1,
  },
  contentCol: { width: "76%" },
  item: { marginBottom: 8 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 8,
  },
  itemTitle: { fontSize: 9.2, fontWeight: 600, color: "#09090b" },
  date: { fontSize: 7.5, color: "#a1a1aa" },
  sub: { fontSize: 7.9, fontStyle: "italic", color: "#52525b", marginTop: 1 },
  body: { fontSize: 8.3, color: "#3f3f46", marginTop: 1.5 },
  dashRow: { flexDirection: "row", marginTop: 1.5 },
  dash: { width: 10, fontSize: 8.1, color: "#d4d4d8" },
  dashText: { flex: 1, fontSize: 8.1, color: "#52525b" },
});

export function MinimalPDF({ cv }: { cv: CVRecord }) {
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
          <View style={{ flex: 1 }}>
            <Text style={s.name}>{data.personal.fullName.trim() || labels.emptyName}</Text>
            {data.personal.jobTitle.trim() ? (
              <Text style={s.jobTitle}>{data.personal.jobTitle}</Text>
            ) : null}
          </View>
          <View style={s.contactCol}>
            {contacts.map((c) => (
              <PdfContactText key={c.kind} kind={c.kind} value={c.value} />
            ))}
          </View>
        </View>

        {sections.map((section) => {
          if (section === "summary") {
            return (
              <View key={section} style={s.band} wrap={false}>
                <Text style={{ ...s.labelCol, color: accent }}>{labels.sections.summary}</Text>
                <Text style={{ ...s.contentCol, fontSize: 8.4, color: "#3f3f46" }}>
                  {data.summary}
                </Text>
              </View>
            );
          }

          if (section === "experience") {
            return (
              <View key={section} style={s.band}>
                <Text style={{ ...s.labelCol, color: accent }}>{labels.sections.experience}</Text>
                <View style={s.contentCol}>
                  {data.experience.map((item) => (
                    <View key={item.id} style={s.item} wrap={false}>
                      <View style={s.row}>
                        <Text style={s.itemTitle}>
                          {item.position}
                          {item.company ? (
                            <Text style={{ fontWeight: 400, color: "#71717a" }}>
                              {" "}
                              · {item.company}
                            </Text>
                          ) : null}
                        </Text>
                        <Text style={s.date}>
                          {formatDateRange(item.startDate, item.endDate, item.current, language)}
                        </Text>
                      </View>
                      {item.description.trim() ? (
                        <Text style={s.body}>{item.description}</Text>
                      ) : null}
                      {item.highlights
                        .filter((h) => h.trim())
                        .map((h, i) => (
                          <View key={i} style={s.dashRow}>
                            <Text style={s.dash}>—</Text>
                            <Text style={s.dashText}>{h}</Text>
                          </View>
                        ))}
                    </View>
                  ))}
                </View>
              </View>
            );
          }

          if (section === "education") {
            return (
              <View key={section} style={s.band} wrap={false}>
                <Text style={{ ...s.labelCol, color: accent }}>{labels.sections.education}</Text>
                <View style={s.contentCol}>
                  {data.education.map((item) => (
                    <View key={item.id} style={{ ...s.row, marginBottom: 5 }}>
                      <View style={{ flex: 1 }}>
                        <Text style={s.itemTitle}>{item.school}</Text>
                        <Text style={{ fontSize: 8.1, color: "#52525b" }}>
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
              </View>
            );
          }

          if (section === "skills") {
            return (
              <View key={section} style={s.band} wrap={false}>
                <Text style={{ ...s.labelCol, color: accent }}>{labels.sections.skills}</Text>
                <View style={s.contentCol}>
                  {skillGroups.map((g) => (
                    <View key={g.category} style={{ flexDirection: "row", marginBottom: 3 }}>
                      <Text style={{ width: 82, fontSize: 8.1, fontWeight: 500, color: "#a1a1aa" }}>
                        {g.category}
                      </Text>
                      <Text style={{ flex: 1, fontSize: 8.2, color: "#27272a" }}>
                        {g.items.map((sk) => formatSkillLabel(sk, labels.skillLevels)).join(", ")}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            );
          }

          if (section === "projects") {
            return (
              <View key={section} style={s.band}>
                <Text style={{ ...s.labelCol, color: accent }}>{labels.sections.projects}</Text>
                <View style={s.contentCol}>
                  {data.projects.map((item) => (
                    <View key={item.id} style={s.item} wrap={false}>
                      <View style={s.row}>
                        <Text style={s.itemTitle}>
                          {item.name}
                          {item.role ? (
                            <Text style={{ fontWeight: 400, color: "#71717a" }}>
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
                        <Text style={{ fontSize: 7.5, color: "#a1a1aa" }}>{item.technologies}</Text>
                      ) : null}
                      {item.description ? <Text style={s.body}>{item.description}</Text> : null}
                      {item.url.trim() ? <PdfExternalText value={item.url} style={{ fontSize: 7.8, marginTop: 1 }} /> : null}
                    </View>
                  ))}
                </View>
              </View>
            );
          }

          if (section === "certifications") {
            return (
              <View key={section} style={s.band} wrap={false}>
                <Text style={{ ...s.labelCol, color: accent }}>{labels.sections.certifications}</Text>
                <View style={s.contentCol}>
                  {data.certifications.map((item) => (
                    <View key={item.id} style={{ marginBottom: 3 }}>
                      <View style={s.row}>
                        <Text style={{ fontSize: 8.2, color: "#27272a" }}>
                          <Text style={{ fontWeight: 500, color: "#09090b" }}>{item.name}</Text>
                          {item.issuer ? ` — ${item.issuer}` : ""}
                        </Text>
                        <Text style={s.date}>{formatCVDate(item.date, language)}</Text>
                      </View>
                      {item.description.trim() ? <Text style={s.sub}>{item.description}</Text> : null}
                      {item.url.trim() ? <PdfExternalText value={item.url} style={{ fontSize: 7.8 }} /> : null}
                    </View>
                  ))}
                </View>
              </View>
            );
          }

          if (section === "languages") {
            return (
              <View key={section} style={s.band} wrap={false}>
                <Text style={{ ...s.labelCol, color: accent }}>{labels.sections.languages}</Text>
                <View style={{ ...s.contentCol, flexDirection: "row", flexWrap: "wrap", gap: 14 }}>
                  {data.languages
                    .filter((l) => l.name.trim())
                    .map((l) => (
                      <Text key={l.id} style={{ fontSize: 8.2 }}>
                        <Text style={{ fontWeight: 500, color: "#09090b" }}>{l.name}</Text>{" "}
                        <Text style={{ color: "#a1a1aa" }}>
                          {labels.languageProficiencies[l.proficiency]}{l.description.trim() ? ` — ${l.description}` : ""}
                        </Text>
                      </Text>
                    ))}
                </View>
              </View>
            );
          }

          if (section === "custom") {
            return (
              <React.Fragment key={section}>
                {data.customSections.map((cs) => (
                  <View key={cs.id} style={s.band}>
                    <Text style={{ ...s.labelCol, color: accent }}>{cs.title}</Text>
                    <View style={s.contentCol}>
                      {cs.items.map((entry) => (
                        <View key={entry.id} style={s.item} wrap={false}>
                          <View style={s.row}>
                            <Text style={s.itemTitle}>{entry.title}</Text>
                            <Text style={s.date}>{formatCVDate(entry.date, language)}</Text>
                          </View>
                          {entry.subtitle ? (
                            <Text style={{ fontSize: 7.9, color: "#71717a" }}>{entry.subtitle}</Text>
                          ) : null}
                          {entry.description ? <Text style={s.body}>{entry.description}</Text> : null}
                        </View>
                      ))}
                    </View>
                  </View>
                ))}
              </React.Fragment>
            );
          }

          return null;
        })}
      </Page>
    </Document>
  );
}
