import * as React from "react";
import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { CVRecord } from "@/lib/schema";
import { getCVLabels, getProficiencyDots } from "@/lib/i18n/cv-labels";
import { formatCVDate, formatDateRange } from "@/lib/date-utils";
import { PdfContactText, PdfExternalText } from "@/components/pdf/pdf-link";
import {
  cleanDegreeLine,
  formatSkillLabel,
  getContactEntries,
  getVisibleSections,
  groupSkillsByCategory,
} from "@/components/cv-preview/template-helpers";

const MAIN_ORDER = new Set(["summary", "experience", "projects", "education", "custom"]);

const s = StyleSheet.create({
  page: {
    fontFamily: "Inter",
    fontSize: 8.6,
    lineHeight: 1.42,
    color: "#27272a",
    backgroundColor: "#ffffff",
    paddingBottom: 28,
  },
  banner: {
    paddingHorizontal: 34,
    paddingTop: 26,
    paddingBottom: 22,
  },
  name: {
    fontFamily: "Plus Jakarta Sans",
    fontSize: 20,
    fontWeight: 700,
    color: "#ffffff",
    lineHeight: 1.2,
  },
  jobTitle: {
    fontSize: 10,
    fontWeight: 500,
    color: "#e2e8f0",
    marginTop: 3,
  },
  accentRule: {
    width: 44,
    height: 2,
    backgroundColor: "#36B69A",
    marginTop: 10,
    borderRadius: 1,
  },
  columns: {
    flexDirection: "row",
  },
  sideCol: {
    width: "33%",
    backgroundColor: "#f8fafc",
    borderRightWidth: 0.7,
    borderRightColor: "#e2e8f0",
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 20,
  },
  mainCol: {
    width: "67%",
    paddingLeft: 24,
    paddingRight: 30,
    paddingTop: 20,
  },
  sideHeading: {
    fontSize: 7.4,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1,
    borderBottomWidth: 0.7,
    borderBottomColor: "#cbd5e1",
    paddingBottom: 3,
    marginBottom: 6,
  },
  mainHeading: {
    fontSize: 8,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1,
    borderBottomWidth: 1.3,
    paddingBottom: 2.5,
    marginBottom: 7,
  },
  section: { marginBottom: 13 },
  item: { marginBottom: 8.5 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 8,
  },
  itemTitle: { fontSize: 9.2, fontWeight: 700, color: "#09090b" },
  date: { fontSize: 7.4, color: "#64748b", fontWeight: 500 },
  body: { fontSize: 8.2, color: "#3f3f46", marginTop: 1.5 },
  bulletRow: { flexDirection: "row", marginTop: 1.5, paddingLeft: 5 },
  bulletDot: { width: 8, fontSize: 8, color: "#475569" },
  bulletText: { flex: 1, fontSize: 8.1, color: "#3f3f46" },
  contactLabel: {
    fontSize: 6.7,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    color: "#94a3b8",
  },
  contactValue: { fontSize: 7.7, fontWeight: 500, color: "#1e293b" },
});

export function CorporatePDF({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#122B45";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const mainSections = sections.filter((k) => MAIN_ORDER.has(k));
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <Document title={cv.title} author={data.personal.fullName || "Kariyol"}>
      <Page size="A4" style={s.page}>
        <View style={{ ...s.banner, backgroundColor: accent }}>
          <Text style={s.name}>{data.personal.fullName.trim() || labels.emptyName}</Text>
          {data.personal.jobTitle.trim() ? (
            <Text style={s.jobTitle}>{data.personal.jobTitle}</Text>
          ) : null}
          <View style={s.accentRule} />
        </View>

        <View style={s.columns}>
          <View style={s.sideCol}>
            {contacts.length > 0 ? (
              <View style={s.section}>
                <Text style={{ ...s.sideHeading, color: accent }}>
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
                <Text style={{ ...s.sideHeading, color: accent }}>{labels.sections.skills}</Text>
                {skillGroups.map((g) => (
                  <View key={g.category} style={{ marginBottom: 6 }}>
                    <Text style={{ fontSize: 7.4, fontWeight: 600, color: "#64748b", marginBottom: 2 }}>
                      {g.category}
                    </Text>
                    {g.items.map((sk) => (
                      <View key={sk.id} style={{ flexDirection: "row", marginBottom: 1.5, alignItems: "flex-start" }}>
                        <View
                          style={{
                            width: 3.5,
                            height: 3.5,
                            borderRadius: 2,
                            backgroundColor: accent,
                            marginTop: 3.5,
                            marginRight: 5,
                          }}
                        />
                        <Text style={{ flex: 1, fontSize: 7.7, color: "#1e293b" }}>
                          {formatSkillLabel(sk, labels.skillLevels)}
                        </Text>
                      </View>
                    ))}
                  </View>
                ))}
              </View>
            ) : null}

            {data.sectionVisibility.languages && data.languages.length > 0 ? (
              <View style={s.section}>
                <Text style={{ ...s.sideHeading, color: accent }}>{labels.sections.languages}</Text>
                {data.languages
                  .filter((l) => l.name.trim())
                  .map((lang) => {
                    const dots = getProficiencyDots(lang.proficiency);
                    return (
                      <View key={lang.id} style={{ marginBottom: 5 }}>
                        <View style={{ ...s.row, marginBottom: 2 }}>
                          <Text style={{ fontSize: 7.8, fontWeight: 600, color: "#0f172a" }}>
                            {lang.name}
                          </Text>
                          <Text style={{ fontSize: 6.9, color: "#64748b" }}>
                            {labels.languageProficiencies[lang.proficiency]}
                          </Text>
                        </View>
                        <View style={{ flexDirection: "row", gap: 2.5 }}>
                          {[1, 2, 3, 4, 5].map((i) => (
                            <View
                              key={i}
                              style={{
                                flex: 1,
                                height: 2.5,
                                borderRadius: 2,
                                backgroundColor: i <= dots ? accent : "#e2e8f0",
                              }}
                            />
                          ))}
                        </View>
                      </View>
                    );
                  })}
              </View>
            ) : null}

            {data.sectionVisibility.certifications && data.certifications.length > 0 ? (
              <View style={s.section}>
                <Text style={{ ...s.sideHeading, color: accent }}>
                  {labels.sections.certifications}
                </Text>
                {data.certifications.map((cert) => (
                  <View key={cert.id} style={{ marginBottom: 5 }} wrap={false}>
                    <Text style={{ fontSize: 7.7, fontWeight: 600, color: "#0f172a" }}>
                      {cert.name}
                    </Text>
                    <Text style={{ fontSize: 7.1, color: "#64748b" }}>
                      {[cert.issuer, formatCVDate(cert.date, language)].filter(Boolean).join(" · ")}
                    </Text>
                    {cert.url.trim() ? (
                      <PdfExternalText value={cert.url} style={{ fontSize: 7.1, marginTop: 1 }} />
                    ) : null}
                  </View>
                ))}
              </View>
            ) : null}
          </View>

          <View style={s.mainCol}>
            {mainSections.map((section) => {
              if (section === "summary") {
                return (
                  <View key={section} style={s.section} wrap={false}>
                    <Text style={{ ...s.mainHeading, color: accent, borderBottomColor: accent }}>
                      {labels.sections.summary}
                    </Text>
                    <Text style={s.body}>{data.summary}</Text>
                  </View>
                );
              }
              if (section === "experience") {
                return (
                  <View key={section} style={s.section}>
                    <Text style={{ ...s.mainHeading, color: accent, borderBottomColor: accent }}>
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
                          <Text style={{ fontSize: 8.1, fontWeight: 600, color: accent }}>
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
                );
              }
              if (section === "education") {
                return (
                  <View key={section} style={s.section}>
                    <Text style={{ ...s.mainHeading, color: accent, borderBottomColor: accent }}>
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
                        {item.description ? <Text style={s.body}>{item.description}</Text> : null}
                      </View>
                    ))}
                  </View>
                );
              }
              if (section === "projects") {
                return (
                  <View key={section} style={s.section}>
                    <Text style={{ ...s.mainHeading, color: accent, borderBottomColor: accent }}>
                      {labels.sections.projects}
                    </Text>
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
                          <Text style={{ fontSize: 7.5, color: "#64748b" }}>{item.technologies}</Text>
                        ) : null}
                        {item.description ? <Text style={s.body}>{item.description}</Text> : null}
                        {item.url.trim() ? (
                          <PdfExternalText value={item.url} style={{ fontSize: 7.5, marginTop: 1 }} />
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
                        <Text style={{ ...s.mainHeading, color: accent, borderBottomColor: accent }}>
                          {cs.title}
                        </Text>
                        {cs.items.map((entry) => (
                          <View key={entry.id} style={s.item} wrap={false}>
                            <View style={s.row}>
                              <Text style={s.itemTitle}>{entry.title}</Text>
                              <Text style={s.date}>{formatCVDate(entry.date, language)}</Text>
                            </View>
                            {entry.subtitle ? (
                              <Text style={{ fontSize: 7.9, color: "#64748b" }}>{entry.subtitle}</Text>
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
        </View>
      </Page>
    </Document>
  );
}
