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

const MAIN_ORDER = new Set(["summary", "experience", "projects", "education", "custom"]);

const s = StyleSheet.create({
  page: {
    fontFamily: "Inter",
    fontSize: 8.8,
    lineHeight: 1.42,
    color: "#27272a",
    backgroundColor: "#ffffff",
    paddingTop: 28,
    paddingBottom: 32,
  },
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 5,
  },
  sidebarBg: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 0,
    width: "34%",
    backgroundColor: "#fafafa",
    borderLeftWidth: 0.7,
    borderLeftColor: "#e4e4e7",
  },
  columns: {
    flexDirection: "row",
  },
  mainCol: {
    width: "66%",
    paddingLeft: 32,
    paddingRight: 22,
  },
  sideCol: {
    width: "34%",
    paddingLeft: 18,
    paddingRight: 22,
  },
  header: {
    borderBottomWidth: 0.7,
    borderBottomColor: "#e4e4e7",
    paddingBottom: 10,
    marginBottom: 14,
  },
  name: {
    fontFamily: "Plus Jakarta Sans",
    fontSize: 19,
    lineHeight: 1.3,
    fontWeight: 700,
    color: "#09090b",
    marginBottom: 6,
  },
  jobTitle: { fontSize: 10, lineHeight: 1.3, fontWeight: 500, marginTop: 3 },
  section: { marginBottom: 13 },
  sectionTitle: {
    fontSize: 7.8,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
  },
  sideSectionTitle: {
    fontSize: 7.6,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1,
    borderBottomWidth: 0.6,
    borderBottomColor: "#e4e4e7",
    paddingBottom: 3,
    marginBottom: 6,
  },
  item: { marginBottom: 9 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 6,
  },
  itemTitle: { fontSize: 9.4, fontWeight: 600, color: "#09090b" },
  date: { fontSize: 7.5, color: "#71717a", fontWeight: 500 },
  company: { fontSize: 8.4, color: "#52525b", fontWeight: 500, marginBottom: 2 },
  body: { fontSize: 8.3, color: "#3f3f46" },
  bulletRow: { flexDirection: "row", marginTop: 2, paddingLeft: 6 },
  bulletDot: { width: 8, fontSize: 8.2, color: "#52525b" },
  bulletText: { flex: 1, fontSize: 8.2, color: "#3f3f46" },
  chipWrap: { flexDirection: "row", flexWrap: "wrap", gap: 3, marginTop: 3 },
  chip: {
    backgroundColor: "#ffffff",
    borderWidth: 0.6,
    borderColor: "#e4e4e7",
    borderRadius: 3,
    paddingVertical: 2,
    paddingHorizontal: 5,
    fontSize: 7.6,
    fontWeight: 500,
    color: "#27272a",
  },
  contactLabel: {
    fontSize: 7,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    color: "#a1a1aa",
  },
  contactValue: { fontSize: 7.9, fontWeight: 500, color: "#27272a" },
});

export function ModernProfessionalPDF({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#1e3a8a";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const mainSections = sections.filter((k) => MAIN_ORDER.has(k));
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <Document title={cv.title} author={data.personal.fullName || "Kariyol"}>
      <Page size="A4" style={s.page}>
        <View fixed style={{ ...s.topBar, backgroundColor: accent }} />
        <View fixed style={s.sidebarBg} />

        <View style={s.columns}>
          <View style={s.mainCol}>
            <View style={s.header}>
              <Text style={s.name}>{data.personal.fullName.trim() || labels.emptyName}</Text>
              {data.personal.jobTitle.trim() ? (
                <Text style={{ ...s.jobTitle, color: accent }}>
                  {data.personal.jobTitle}
                </Text>
              ) : null}
            </View>

            {mainSections.map((section) => {
              if (section === "summary") {
                return (
                  <View key={section} style={s.section}>
                    <Text style={{ ...s.sectionTitle, color: accent }}>
                      {labels.sections.summary}
                    </Text>
                    <Text style={s.body}>{data.summary}</Text>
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
                          <Text style={s.itemTitle}>{item.position}</Text>
                          <Text style={s.date}>
                            {formatDateRange(item.startDate, item.endDate, item.current, language)}
                          </Text>
                        </View>
                        {item.company || item.location ? (
                          <Text style={s.company}>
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
              if (section === "projects") {
                return (
                  <View key={section} style={s.section}>
                    <Text style={{ ...s.sectionTitle, color: accent }}>
                      {labels.sections.projects}
                    </Text>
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
                          <Text style={{ fontSize: 7.8, color: "#71717a", marginBottom: 1.5 }}>
                            {item.technologies}
                          </Text>
                        ) : null}
                        {item.description.trim() ? (
                          <Text style={s.body}>{item.description}</Text>
                        ) : null}
                        {item.url.trim() ? <PdfExternalText value={item.url} style={{ fontSize: 7.8, marginTop: 1 }} /> : null}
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
                      <View key={item.id} style={s.item} wrap={false}>
                        <View style={s.row}>
                          <Text style={s.itemTitle}>{item.school}</Text>
                          <Text style={s.date}>
                            {formatDateRange(item.startDate, item.endDate, item.current, language)}
                          </Text>
                        </View>
                        <Text style={s.body}>
                          {cleanDegreeLine(item.degree, item.field)}
                          {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                        </Text>
                        {item.description ? (
                          <Text style={{ ...s.body, color: "#52525b", marginTop: 1 }}>
                            {item.description}
                          </Text>
                        ) : null}
                      </View>
                    ))}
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
                              <Text style={s.itemTitle}>{entry.title}</Text>
                              <Text style={s.date}>{formatCVDate(entry.date, language)}</Text>
                            </View>
                            {entry.subtitle ? (
                              <Text style={{ fontSize: 8, color: "#52525b" }}>{entry.subtitle}</Text>
                            ) : null}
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
          </View>

          <View style={s.sideCol}>
            {contacts.length > 0 ? (
              <View style={s.section}>
                <Text style={{ ...s.sideSectionTitle, color: accent }}>
                  {language === "tr" ? "İletişim" : "Contact"}
                </Text>
                {contacts.map((c) => (
                  <View key={c.kind} style={{ marginBottom: 5 }}>
                    <Text style={s.contactLabel}>{labels.contact[c.kind]}</Text>
                    <PdfContactText kind={c.kind} value={c.value} style={s.contactValue} />
                  </View>
                ))}
              </View>
            ) : null}

            {data.sectionVisibility.skills && data.skills.length > 0 ? (
              <View style={s.section}>
                <Text style={{ ...s.sideSectionTitle, color: accent }}>
                  {labels.sections.skills}
                </Text>
                {skillGroups.map((group) => (
                  <View key={group.category} style={{ marginBottom: 7 }}>
                    <Text style={{ fontSize: 7.7, fontWeight: 600, color: "#71717a" }}>
                      {group.category}
                    </Text>
                    <View style={s.chipWrap}>
                      {group.items.map((sk) => (
                        <Text key={sk.id} style={s.chip}>
                          {formatSkillLabel(sk, labels.skillLevels)}
                        </Text>
                      ))}
                    </View>
                  </View>
                ))}
              </View>
            ) : null}

            {data.sectionVisibility.languages && data.languages.length > 0 ? (
              <View style={s.section}>
                <Text style={{ ...s.sideSectionTitle, color: accent }}>
                  {labels.sections.languages}
                </Text>
                {data.languages
                  .filter((l) => l.name.trim())
                  .map((lang) => (
                    <View key={lang.id} style={{ ...s.row, marginBottom: 4 }}>
                      <Text style={{ fontSize: 8.1, fontWeight: 500, color: "#18181b" }}>
                        {lang.name}
                      </Text>
                      <Text style={{ fontSize: 7.4, color: "#71717a" }}>
                        {labels.languageProficiencies[lang.proficiency]}{lang.description.trim() ? ` — ${lang.description}` : ""}
                      </Text>
                    </View>
                  ))}
              </View>
            ) : null}

            {data.sectionVisibility.certifications && data.certifications.length > 0 ? (
              <View style={s.section}>
                <Text style={{ ...s.sideSectionTitle, color: accent }}>
                  {labels.sections.certifications}
                </Text>
                {data.certifications.map((cert) => (
                  <View key={cert.id} style={{ marginBottom: 6 }} wrap={false}>
                    <Text style={{ fontSize: 8, fontWeight: 600, color: "#18181b" }}>
                      {cert.name}
                    </Text>
                    <Text style={{ fontSize: 7.3, color: "#71717a" }}>
                      {[cert.issuer, formatCVDate(cert.date, language)].filter(Boolean).join(" · ")}
                    </Text>
                    {cert.description.trim() ? <Text style={{ fontSize: 7.3, color: "#52525b" }}>{cert.description}</Text> : null}
                    {cert.url.trim() ? <PdfExternalText value={cert.url} style={{ fontSize: 7.3 }} /> : null}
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
