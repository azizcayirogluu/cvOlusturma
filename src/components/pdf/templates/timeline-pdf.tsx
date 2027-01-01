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
    lineHeight: 1.42,
    color: "#27272a",
    paddingTop: 34,
    paddingBottom: 34,
    paddingHorizontal: 38,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    borderBottomWidth: 0.8,
    borderBottomColor: "#e4e4e7",
    paddingBottom: 12,
    marginBottom: 14,
    gap: 14,
  },
  name: {
    fontFamily: "Plus Jakarta Sans",
    fontSize: 20,
    fontWeight: 700,
    color: "#09090b",
    lineHeight: 1.15,
  },
  jobTitle: { fontSize: 10, fontWeight: 600, marginTop: 3 },
  contactCol: { textAlign: "right", fontSize: 7.5, color: "#71717a", lineHeight: 1.45 },
  summaryBox: {
    backgroundColor: "#f8fafc",
    borderWidth: 0.6,
    borderColor: "#e2e8f0",
    borderRadius: 5,
    padding: 10,
    marginBottom: 14,
  },
  heading: {
    fontFamily: "Plus Jakarta Sans",
    fontSize: 8.4,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  section: { marginBottom: 13 },
  tlRow: { flexDirection: "row", marginBottom: 8 },
  tlDate: {
    width: "24%",
    textAlign: "right",
    paddingRight: 10,
    paddingTop: 1,
    fontSize: 7.4,
    fontWeight: 600,
    color: "#71717a",
  },
  tlBody: {
    width: "76%",
    borderLeftWidth: 1.4,
    borderLeftColor: "#e4e4e7",
    paddingLeft: 12,
    position: "relative",
  },
  tlDot: {
    position: "absolute",
    left: -3.7,
    top: 2.5,
    width: 6,
    height: 6,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: "#ffffff",
  },
  itemTitle: { fontSize: 9.2, fontWeight: 700, color: "#09090b" },
  body: { fontSize: 8.2, color: "#3f3f46", marginTop: 1.5 },
  bulletRow: { flexDirection: "row", marginTop: 1.5, paddingLeft: 4 },
  bulletDot: { width: 8, fontSize: 8, color: "#52525b" },
  bulletText: { flex: 1, fontSize: 8, color: "#3f3f46" },
  chipWrap: { flexDirection: "row", flexWrap: "wrap", gap: 3, marginTop: 2 },
  chip: {
    borderWidth: 0.6,
    borderColor: "#e4e4e7",
    backgroundColor: "#fafafa",
    borderRadius: 8,
    paddingVertical: 1.8,
    paddingHorizontal: 5.5,
    fontSize: 7.4,
    color: "#27272a",
  },
  twoCol: { flexDirection: "row", flexWrap: "wrap" },
  halfCol: { width: "50%", paddingRight: 12, marginBottom: 6 },
});

export function TimelinePDF({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#0d9488";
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
              <Text style={{ ...s.jobTitle, color: accent }}>{data.personal.jobTitle}</Text>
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
              <View key={section} style={s.summaryBox} wrap={false}>
                <Text style={{ ...s.heading, fontSize: 7.6, color: accent, marginBottom: 4 }}>
                  {labels.sections.summary}
                </Text>
                <Text style={s.body}>{data.summary}</Text>
              </View>
            );
          }

          if (section === "experience") {
            return (
              <View key={section} style={s.section}>
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.experience}</Text>
                {data.experience.map((item) => (
                  <View key={item.id} style={s.tlRow} wrap={false}>
                    <Text style={s.tlDate}>
                      {formatDateRange(item.startDate, item.endDate, item.current, language)}
                    </Text>
                    <View style={s.tlBody}>
                      <View style={{ ...s.tlDot, backgroundColor: accent }} />
                      <Text style={s.itemTitle}>{item.position}</Text>
                      {item.company || item.location ? (
                        <Text style={{ fontSize: 8.1, fontWeight: 500, color: accent }}>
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
                  </View>
                ))}
              </View>
            );
          }

          if (section === "education") {
            return (
              <View key={section} style={s.section}>
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.education}</Text>
                {data.education.map((item) => (
                  <View key={item.id} style={s.tlRow} wrap={false}>
                    <Text style={s.tlDate}>
                      {formatDateRange(item.startDate, item.endDate, item.current, language)}
                    </Text>
                    <View style={s.tlBody}>
                      <View style={{ ...s.tlDot, backgroundColor: "#94a3b8" }} />
                      <Text style={s.itemTitle}>{item.school}</Text>
                      <Text style={s.body}>
                        {cleanDegreeLine(item.degree, item.field)}
                        {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                      </Text>
                      {item.description ? <Text style={s.body}>{item.description}</Text> : null}
                    </View>
                  </View>
                ))}
              </View>
            );
          }

          if (section === "skills") {
            return (
              <View
                key={section}
                style={{ ...s.section, borderTopWidth: 0.7, borderTopColor: "#e4e4e7", paddingTop: 10 }}
                wrap={false}
              >
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.skills}</Text>
                <View style={s.twoCol}>
                  {skillGroups.map((g) => (
                    <View key={g.category} style={s.halfCol}>
                      <Text style={{ fontSize: 7.4, fontWeight: 600, color: "#71717a", marginBottom: 2 }}>
                        {g.category}
                      </Text>
                      <View style={s.chipWrap}>
                        {g.items.map((sk) => (
                          <Text key={sk.id} style={s.chip}>
                            {formatSkillLabel(sk, labels.skillLevels)}
                          </Text>
                        ))}
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            );
          }

          if (section === "projects") {
            return (
              <View
                key={section}
                style={{ ...s.section, borderTopWidth: 0.7, borderTopColor: "#e4e4e7", paddingTop: 10 }}
              >
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.projects}</Text>
                <View style={s.twoCol}>
                  {data.projects.map((item) => (
                    <View key={item.id} style={s.halfCol} wrap={false}>
                      <View
                        style={{
                          borderWidth: 0.6,
                          borderColor: "#e4e4e7",
                          borderRadius: 4,
                          padding: 7,
                        }}
                      >
                        <Text style={{ fontSize: 8.6, fontWeight: 700, color: "#09090b" }}>
                          {item.name}
                        </Text>
                        {item.technologies ? (
                          <Text style={{ fontSize: 7.2, fontWeight: 500, color: accent, marginTop: 1 }}>
                            {item.technologies}
                          </Text>
                        ) : null}
                        {item.description ? <Text style={s.body}>{item.description}</Text> : null}
                        {item.url.trim() ? (
                          <PdfExternalText value={item.url} style={{ fontSize: 7.2, marginTop: 1 }} />
                        ) : null}
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            );
          }

          if (section === "certifications") {
            return (
              <View
                key={section}
                style={{ ...s.section, borderTopWidth: 0.7, borderTopColor: "#e4e4e7", paddingTop: 10 }}
                wrap={false}
              >
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.certifications}</Text>
                <View style={s.twoCol}>
                  {data.certifications.map((cert) => (
                    <View key={cert.id} style={s.halfCol}>
                      <Text style={{ fontSize: 8.2, fontWeight: 600, color: "#09090b" }}>
                        {cert.name}
                      </Text>
                      <Text style={{ fontSize: 7.3, color: "#71717a" }}>
                        {[cert.issuer, formatCVDate(cert.date, language)].filter(Boolean).join(" · ")}
                      </Text>
                      {cert.url.trim() ? (
                        <PdfExternalText value={cert.url} style={{ fontSize: 7.2 }} />
                      ) : null}
                    </View>
                  ))}
                </View>
              </View>
            );
          }

          if (section === "languages") {
            return (
              <View
                key={section}
                style={{ ...s.section, borderTopWidth: 0.7, borderTopColor: "#e4e4e7", paddingTop: 10 }}
                wrap={false}
              >
                <Text style={{ ...s.heading, color: accent }}>{labels.sections.languages}</Text>
                <Text style={s.body}>
                  {data.languages
                    .filter((l) => l.name.trim())
                    .map((l) => `${l.name} (${labels.languageProficiencies[l.proficiency]})`)
                    .join("   ·   ")}
                </Text>
              </View>
            );
          }

          if (section === "custom") {
            return (
              <React.Fragment key={section}>
                {data.customSections.map((cs) => (
                  <View
                    key={cs.id}
                    style={{ ...s.section, borderTopWidth: 0.7, borderTopColor: "#e4e4e7", paddingTop: 10 }}
                  >
                    <Text style={{ ...s.heading, color: accent }}>{cs.title}</Text>
                    {cs.items.map((entry) => (
                      <View key={entry.id} style={s.tlRow} wrap={false}>
                        <Text style={s.tlDate}>{formatCVDate(entry.date, language)}</Text>
                        <View style={{ width: "76%" }}>
                          <Text style={s.itemTitle}>{entry.title}</Text>
                          {entry.subtitle ? (
                            <Text style={{ fontSize: 7.8, color: "#71717a" }}>{entry.subtitle}</Text>
                          ) : null}
                          {entry.description ? <Text style={s.body}>{entry.description}</Text> : null}
                        </View>
                      </View>
                    ))}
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
