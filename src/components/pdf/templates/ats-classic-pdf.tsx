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
    lineHeight: 1.42,
    color: "#18181b",
    paddingTop: 38,
    paddingBottom: 42,
    paddingHorizontal: 44,
    backgroundColor: "#ffffff",
  },
  header: {
    textAlign: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#18181b",
    paddingBottom: 10,
    marginBottom: 12,
  },
  name: { fontSize: 19, lineHeight: 1.25, fontWeight: 700, color: "#09090b", marginBottom: 6 },
  title: { fontSize: 10, lineHeight: 1.3, color: "#3f3f46", marginTop: 2, marginBottom: 6 },
  contactRow: {
    fontSize: 8.4,
    color: "#3f3f46",
    textAlign: "center",
  },
  section: { marginBottom: 11 },
  sectionTitle: {
    fontSize: 8.8,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 0.9,
    color: "#09090b",
    borderBottomWidth: 0.6,
    borderBottomColor: "#a1a1aa",
    paddingBottom: 2.5,
    marginBottom: 6,
  },
  item: { marginBottom: 7 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 10,
  },
  itemTitle: { fontSize: 9.5, fontWeight: 700, color: "#09090b" },
  date: { fontSize: 8.2, color: "#52525b" },
  sub: { fontSize: 8.8, fontStyle: "italic", color: "#3f3f46", marginBottom: 2 },
  body: { fontSize: 8.9, color: "#27272a" },
  bulletRow: { flexDirection: "row", marginTop: 1.5, paddingLeft: 6 },
  bulletDot: { width: 9, fontSize: 8.8, color: "#27272a" },
  bulletText: { flex: 1, fontSize: 8.8, color: "#27272a" },
  footer: {
    position: "absolute",
    bottom: 18,
    left: 44,
    right: 44,
    textAlign: "right",
    fontSize: 7.5,
    color: "#71717a",
    fontFamily: "Inter",
  },
});

export function ATSClassicPDF({ cv }: { cv: CVRecord }) {
  const { data, language } = cv;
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
            <Text style={s.title}>{data.personal.jobTitle}</Text>
          ) : null}
          {contacts.length > 0 ? (
            <Text style={s.contactRow}>
              {contacts.map((c, index) => (
                <React.Fragment key={c.kind}>
                  {index > 0 ? "  |  " : ""}
                  <PdfContactText kind={c.kind} value={c.value} />
                </React.Fragment>
              ))}
            </Text>
          ) : null}
        </View>

        {sections.map((section) => {
          if (section === "summary") {
            return (
              <View key={section} style={s.section}>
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
                  <View key={item.id} style={s.item} wrap={false}>
                    <View style={s.row}>
                      <Text style={s.itemTitle}>{item.position}</Text>
                      <Text style={s.date}>
                        {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      </Text>
                    </View>
                    {item.company || item.location ? (
                      <Text style={s.sub}>
                        {[item.company, item.location].filter(Boolean).join(" · ")}
                      </Text>
                    ) : null}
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
                <Text style={s.sectionTitle}>{labels.sections.education}</Text>
                {data.education.map((item) => (
                  <View key={item.id} style={s.item} wrap={false}>
                    <View style={s.row}>
                      <Text style={s.itemTitle}>{item.school}</Text>
                      <Text style={s.date}>
                        {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      </Text>
                    </View>
                    <Text style={s.sub}>
                      {cleanDegreeLine(item.degree, item.field)}
                      {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                    </Text>
                    {item.description.trim() ? (
                      <Text style={s.body}>{item.description}</Text>
                    ) : null}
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
                  <Text key={g.category} style={{ ...s.body, marginBottom: 2 }}>
                    <Text style={{ fontWeight: 700, color: "#09090b" }}>{g.category}: </Text>
                    {g.items.map((sk) => formatSkillLabel(sk, labels.skillLevels)).join(", ")}
                  </Text>
                ))}
              </View>
            );
          }

          if (section === "projects") {
            return (
              <View key={section} style={s.section}>
                <Text style={s.sectionTitle}>{labels.sections.projects}</Text>
                {data.projects.map((item) => (
                  <View key={item.id} style={s.item} wrap={false}>
                    <View style={s.row}>
                      <Text style={s.itemTitle}>
                        {item.name}
                        {item.role ? (
                          <Text style={{ fontWeight: 400, fontStyle: "italic" }}>
                            {" "}
                            — {item.role}
                          </Text>
                        ) : null}
                      </Text>
                      <Text style={s.date}>
                        {formatDateRange(item.startDate, item.endDate, false, language)}
                      </Text>
                    </View>
                    {item.technologies ? <Text style={s.sub}>{item.technologies}</Text> : null}
                    {item.description.trim() ? (
                      <Text style={s.body}>{item.description}</Text>
                    ) : null}
                    {item.url.trim() ? (
                      <PdfExternalText value={item.url} style={{ fontSize: 8.2, marginTop: 1 }} />
                    ) : null}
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
                  <View key={item.id} style={{ marginBottom: 3 }}>
                    <View style={s.row}>
                      <Text style={s.body}>
                        <Text style={{ fontWeight: 700, color: "#09090b" }}>{item.name}</Text>
                        {item.issuer ? ` — ${item.issuer}` : ""}
                        {item.credentialId ? ` (${labels.credentialId}: ${item.credentialId})` : ""}
                      </Text>
                      <Text style={s.date}>{formatCVDate(item.date, language)}</Text>
                    </View>
                    {item.description.trim() ? <Text style={s.sub}>{item.description}</Text> : null}
                    {item.url.trim() ? <PdfExternalText value={item.url} style={{ fontSize: 7.8 }} /> : null}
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
                    .map((l) => `${l.name} (${labels.languageProficiencies[l.proficiency]})${l.description.trim() ? ` — ${l.description}` : ""}`)
                    .join("  ·  ")}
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
                      <View key={entry.id} style={s.item} wrap={false}>
                        <View style={s.row}>
                          <Text style={s.itemTitle}>{entry.title}</Text>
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
