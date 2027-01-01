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
  type OrderableSectionKey,
} from "@/components/cv-preview/template-helpers";

const s = StyleSheet.create({
  page: {
    fontFamily: "Lora",
    fontSize: 8.8,
    lineHeight: 1.4,
    color: "#18181b",
    paddingTop: 36,
    paddingBottom: 40,
    paddingHorizontal: 42,
    backgroundColor: "#ffffff",
  },
  header: { textAlign: "center", marginBottom: 14 },
  name: { fontSize: 18, lineHeight: 1.3, fontWeight: 700, color: "#09090b", marginBottom: 5 },
  jobTitle: { fontSize: 9.6, lineHeight: 1.3, fontStyle: "italic", color: "#3f3f46", marginTop: 3, marginBottom: 6 },
  contact: { fontSize: 8.1, color: "#3f3f46" },
  section: { marginBottom: 11 },
  sectionTitle: {
    fontSize: 8.5,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#09090b",
    borderBottomWidth: 0.9,
    borderBottomColor: "#18181b",
    paddingBottom: 2,
    marginBottom: 6,
  },
  row: { flexDirection: "row", gap: 10, marginBottom: 5.5 },
  dateCol: { width: "22%", fontSize: 8, color: "#52525b", paddingTop: 1 },
  mainCol: { width: "78%" },
  itemTitle: { fontSize: 9.1, fontWeight: 700, color: "#09090b" },
  sub: { fontSize: 8.5, fontStyle: "italic", color: "#3f3f46" },
  body: { fontSize: 8.4, color: "#27272a", marginTop: 1 },
  bulletRow: { flexDirection: "row", marginTop: 1.5, paddingLeft: 6 },
  bulletDot: { width: 8, fontSize: 8.3, color: "#27272a" },
  bulletText: { flex: 1, fontSize: 8.3, color: "#27272a" },
  footer: {
    position: "absolute",
    bottom: 18,
    left: 42,
    right: 42,
    textAlign: "center",
    fontSize: 7.5,
    color: "#71717a",
    fontFamily: "Inter",
  },
});

export function AcademicPDF({ cv }: { cv: CVRecord }) {
  const { data, language } = cv;
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const visible = getVisibleSections(data);
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  const priorityOrder: OrderableSectionKey[] = [
    "education",
    "summary",
    "experience",
    "projects",
    "certifications",
    "skills",
    "languages",
    "custom",
  ];
  const sections = priorityOrder.filter((k) => visible.includes(k));

  return (
    <Document title={cv.title} author={data.personal.fullName || "Kariyol"}>
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <Text style={s.name}>{data.personal.fullName.trim() || labels.emptyName}</Text>
          {data.personal.jobTitle.trim() ? (
            <Text style={s.jobTitle}>{data.personal.jobTitle}</Text>
          ) : null}
          {contacts.length > 0 ? (
            <Text style={s.contact}>
              {contacts.map((c, index) => (
                <React.Fragment key={c.kind}>
                  {index > 0 ? "  ·  " : ""}
                  <PdfContactText kind={c.kind} value={c.value} />
                </React.Fragment>
              ))}
            </Text>
          ) : null}
        </View>

        {sections.map((section) => {
          if (section === "education") {
            return (
              <View key={section} style={s.section}>
                <Text style={s.sectionTitle}>{labels.sections.education}</Text>
                {data.education.map((item) => (
                  <View key={item.id} style={s.row} wrap={false}>
                    <Text style={s.dateCol}>
                      {formatDateRange(item.startDate, item.endDate, item.current, language)}
                    </Text>
                    <View style={s.mainCol}>
                      <Text style={s.itemTitle}>
                        {item.school}
                        {item.location ? (
                          <Text style={{ fontWeight: 400, color: "#52525b" }}>
                            , {item.location}
                          </Text>
                        ) : null}
                      </Text>
                      <Text style={s.sub}>
                        {cleanDegreeLine(item.degree, item.field)}
                        {item.gpa ? ` — ${labels.gpa}: ${item.gpa}` : ""}
                      </Text>
                      {item.description ? <Text style={s.body}>{item.description}</Text> : null}
                    </View>
                  </View>
                ))}
              </View>
            );
          }

          if (section === "summary") {
            return (
              <View key={section} style={s.section} wrap={false}>
                <Text style={s.sectionTitle}>{labels.sections.summary}</Text>
                <Text style={s.body}>{data.summary}</Text>
              </View>
            );
          }

          if (section === "experience") {
            return (
              <View key={section} style={s.section}>
                <Text style={s.sectionTitle}>{labels.sections.experience}</Text>
                {data.experience.map((item) => (
                  <View key={item.id} style={{ ...s.row, marginBottom: 7 }} wrap={false}>
                    <Text style={s.dateCol}>
                      {formatDateRange(item.startDate, item.endDate, item.current, language)}
                    </Text>
                    <View style={s.mainCol}>
                      <Text style={s.itemTitle}>{item.position}</Text>
                      <Text style={s.sub}>
                        {[item.company, item.location].filter(Boolean).join(", ")}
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
                  </View>
                ))}
              </View>
            );
          }

          if (section === "projects") {
            return (
              <View key={section} style={s.section}>
                <Text style={s.sectionTitle}>{labels.sections.projects}</Text>
                {data.projects.map((item) => (
                  <View key={item.id} style={s.row} wrap={false}>
                    <Text style={s.dateCol}>
                      {formatDateRange(item.startDate, item.endDate, false, language)}
                    </Text>
                    <View style={s.mainCol}>
                      <Text style={s.itemTitle}>
                        {item.name}
                        {item.role ? (
                          <Text style={{ fontWeight: 400, fontStyle: "italic", color: "#3f3f46" }}>
                            {" "}
                            ({item.role})
                          </Text>
                        ) : null}
                      </Text>
                      {item.description ? <Text style={s.body}>{item.description}</Text> : null}
                      {item.technologies ? (
                        <Text style={{ ...s.sub, fontSize: 7.9, color: "#52525b" }}>
                          {labels.technologies}: {item.technologies}
                        </Text>
                      ) : null}
                      {item.url.trim() ? <PdfExternalText value={item.url} style={{ fontSize: 7.9 }} /> : null}
                    </View>
                  </View>
                ))}
              </View>
            );
          }

          if (section === "certifications") {
            return (
              <View key={section} style={s.section} wrap={false}>
                <Text style={s.sectionTitle}>{labels.sections.certifications}</Text>
                {data.certifications.map((item) => (
                  <View key={item.id} style={{ ...s.row, marginBottom: 3 }}>
                    <Text style={s.dateCol}>{formatCVDate(item.date, language)}</Text>
                    <View style={s.mainCol}>
                      <Text style={{ fontSize: 8.5 }}>
                        <Text style={{ fontWeight: 700 }}>{item.name}</Text>
                        {item.issuer ? `, ${item.issuer}` : ""}
                        {item.credentialId ? ` (${item.credentialId})` : ""}
                      </Text>
                      {item.description.trim() ? <Text style={s.body}>{item.description}</Text> : null}
                      {item.url.trim() ? <PdfExternalText value={item.url} style={{ fontSize: 7.8 }} /> : null}
                    </View>
                  </View>
                ))}
              </View>
            );
          }

          if (section === "skills") {
            return (
              <View key={section} style={s.section} wrap={false}>
                <Text style={s.sectionTitle}>{labels.sections.skills}</Text>
                {skillGroups.map((g) => (
                  <View key={g.category} style={{ ...s.row, marginBottom: 3 }}>
                    <Text style={{ ...s.dateCol, fontWeight: 700, color: "#18181b" }}>
                      {g.category}
                    </Text>
                    <Text style={{ ...s.mainCol, fontSize: 8.5 }}>
                      {g.items.map((sk) => formatSkillLabel(sk, labels.skillLevels)).join(", ")}
                    </Text>
                  </View>
                ))}
              </View>
            );
          }

          if (section === "languages") {
            return (
              <View key={section} style={s.section} wrap={false}>
                <Text style={s.sectionTitle}>{labels.sections.languages}</Text>
                <Text style={s.body}>
                  {data.languages
                    .filter((l) => l.name.trim())
                    .map((l) => `${l.name} — ${labels.languageProficiencies[l.proficiency]}${l.description.trim() ? `: ${l.description}` : ""}`)
                    .join("; ")}
                </Text>
              </View>
            );
          }

          if (section === "custom") {
            return (
              <React.Fragment key={section}>
                {data.customSections.map((cs) => (
                  <View key={cs.id} style={s.section}>
                    <Text style={s.sectionTitle}>{cs.title}</Text>
                    {cs.items.map((entry) => (
                      <View key={entry.id} style={s.row} wrap={false}>
                        <Text style={s.dateCol}>{formatCVDate(entry.date, language)}</Text>
                        <View style={s.mainCol}>
                          <Text style={{ fontSize: 8.6 }}>
                            <Text style={{ fontWeight: 700 }}>{entry.title}</Text>
                            {entry.subtitle ? (
                              <Text style={{ fontStyle: "italic", color: "#3f3f46" }}>
                                {" "}
                                — {entry.subtitle}
                              </Text>
                            ) : null}
                          </Text>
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
