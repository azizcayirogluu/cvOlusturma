import * as React from "react";
import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { CVRecord } from "@/lib/schema";
import { getCVLabels, getProficiencyDots } from "@/lib/i18n/cv-labels";
import { formatCVDate, formatDateRange } from "@/lib/date-utils";
import { getInitials } from "@/lib/utils";
import { PdfContactText, PdfExternalText } from "@/components/pdf/pdf-link";
import {
  cleanDegreeLine,
  getContactEntries,
  formatSkillLabel,
  getVisibleSections,
} from "@/components/cv-preview/template-helpers";

const MAIN_ORDER = new Set(["summary", "experience", "projects", "education", "custom"]);

const s = StyleSheet.create({
  page: {
    fontFamily: "Inter",
    fontSize: 8.6,
    lineHeight: 1.44,
    color: "#27272a",
    backgroundColor: "#ffffff",
    paddingTop: 30,
    paddingBottom: 30,
  },
  sidebarBg: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: "34%",
    backgroundColor: "#18181b",
  },
  columns: { flexDirection: "row" },
  sideCol: {
    width: "34%",
    paddingHorizontal: 22,
    color: "#f4f4f5",
  },
  mainCol: {
    width: "66%",
    paddingLeft: 26,
    paddingRight: 28,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    fontFamily: "Plus Jakarta Sans",
    fontSize: 15,
    fontWeight: 700,
    color: "#ffffff",
  },
  name: {
    fontFamily: "Plus Jakarta Sans",
    fontSize: 16.5,
    fontWeight: 700,
    color: "#ffffff",
    lineHeight: 1.2,
  },
  jobTitle: { fontSize: 8.8, color: "#d4d4d8", marginTop: 3 },
  sideSection: {
    borderTopWidth: 0.7,
    borderTopColor: "#27272a",
    paddingTop: 12,
    marginTop: 14,
  },
  sideHeading: {
    fontSize: 7.2,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    color: "#a1a1aa",
    marginBottom: 7,
  },
  mainSection: { marginBottom: 14 },
  mainHeadingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 7,
    gap: 6,
  },
  mainDot: { width: 6, height: 6, borderRadius: 3 },
  mainHeading: {
    fontFamily: "Plus Jakarta Sans",
    fontSize: 8.4,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#09090b",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 6,
  },
  item: { marginBottom: 9 },
  itemTitle: { fontSize: 9.3, fontWeight: 700, color: "#09090b" },
  date: { fontSize: 7.4, color: "#71717a" },
  body: { fontSize: 8.2, color: "#3f3f46" },
  chipWrap: { flexDirection: "row", flexWrap: "wrap", gap: 4 },
  chip: {
    backgroundColor: "#27272a",
    borderRadius: 3,
    paddingVertical: 2.5,
    paddingHorizontal: 6,
    fontSize: 7.4,
    color: "#f4f4f5",
  },
  bulletRow: { flexDirection: "row", marginTop: 1.5, paddingLeft: 6 },
  bulletDot: { width: 8, fontSize: 8, color: "#52525b" },
  bulletText: { flex: 1, fontSize: 8, color: "#3f3f46" },
  projectCard: {
    borderWidth: 0.6,
    borderColor: "#e4e4e7",
    borderRadius: 4,
    backgroundColor: "#fafafa",
    padding: 8,
    marginBottom: 7,
  },
});

export function CreativePDF({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#0f766e";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const mainSections = sections.filter((k) => MAIN_ORDER.has(k));

  return (
    <Document title={cv.title} author={data.personal.fullName || "Kariyol"}>
      <Page size="A4" style={s.page}>
        <View fixed style={s.sidebarBg} />

        <View style={s.columns}>
          <View style={s.sideCol}>
            <View style={{ ...s.avatar, backgroundColor: accent }}>
              <Text style={s.avatarText}>{getInitials(data.personal.fullName)}</Text>
            </View>
            <Text style={s.name}>{data.personal.fullName.trim() || labels.emptyName}</Text>
            {data.personal.jobTitle.trim() ? (
              <Text style={s.jobTitle}>{data.personal.jobTitle}</Text>
            ) : null}

            {contacts.length > 0 ? (
              <View style={s.sideSection}>
                <Text style={s.sideHeading}>
                  {language === "tr" ? "İletişim" : "Contact"}
                </Text>
                {contacts.map((c) => (
                  <View key={c.kind} style={{ marginBottom: 5 }}>
                    <Text style={{ fontSize: 6.5, textTransform: "uppercase", color: "#71717a" }}>
                      {labels.contact[c.kind]}
                    </Text>
                    <PdfContactText
                      kind={c.kind}
                      value={c.value}
                      style={{ fontSize: 7.7, color: "#e4e4e7" }}
                      linkStyle={{ fontSize: 7.7, color: "#5eead4", textDecoration: "underline" }}
                    />
                  </View>
                ))}
              </View>
            ) : null}

            {data.sectionVisibility.skills && data.skills.length > 0 ? (
              <View style={s.sideSection}>
                <Text style={s.sideHeading}>{labels.sections.skills}</Text>
                <View style={s.chipWrap}>
                  {data.skills
                    .filter((sk) => sk.name.trim())
                    .map((sk) => (
                      <Text key={sk.id} style={s.chip}>
                        {formatSkillLabel(sk, labels.skillLevels)}
                      </Text>
                    ))}
                </View>
              </View>
            ) : null}

            {data.sectionVisibility.languages && data.languages.length > 0 ? (
              <View style={s.sideSection}>
                <Text style={s.sideHeading}>{labels.sections.languages}</Text>
                {data.languages
                  .filter((l) => l.name.trim())
                  .map((lang) => {
                    const dots = getProficiencyDots(lang.proficiency);
                    return (
                      <View key={lang.id} style={{ marginBottom: 6 }}>
                        <View style={{ ...s.row, marginBottom: 2 }}>
                          <Text style={{ fontSize: 7.8, fontWeight: 500, color: "#f4f4f5" }}>
                            {lang.name}
                          </Text>
                          <Text style={{ fontSize: 6.8, color: "#a1a1aa" }}>
                            {labels.languageProficiencies[lang.proficiency]}
                          </Text>
                        </View>
                        <View style={{ flexDirection: "row", gap: 3 }}>
                          {[1, 2, 3, 4, 5].map((i) => (
                            <View
                              key={i}
                              style={{
                                flex: 1,
                                height: 3.5,
                                borderRadius: 2,
                                backgroundColor: i <= dots ? accent : "#27272a",
                              }}
                            />
                          ))}
                        </View>
                        {lang.description.trim() ? <Text style={{ fontSize: 6.8, color: "#d4d4d8", marginTop: 2 }}>{lang.description}</Text> : null}
                      </View>
                    );
                  })}
              </View>
            ) : null}

            {data.sectionVisibility.certifications && data.certifications.length > 0 ? (
              <View style={s.sideSection}>
                <Text style={s.sideHeading}>{labels.sections.certifications}</Text>
                {data.certifications.map((cert) => (
                  <View key={cert.id} style={{ marginBottom: 6 }} wrap={false}>
                    <Text style={{ fontSize: 7.7, fontWeight: 500, color: "#f4f4f5" }}>
                      {cert.name}
                    </Text>
                    <Text style={{ fontSize: 7, color: "#a1a1aa" }}>
                      {[cert.issuer, formatCVDate(cert.date, language)].filter(Boolean).join(" · ")}
                    </Text>
                    {cert.description.trim() ? <Text style={{ fontSize: 7, color: "#d4d4d8" }}>{cert.description}</Text> : null}
                    {cert.url.trim() ? <PdfExternalText value={cert.url} style={{ fontSize: 7 }} linkStyle={{ fontSize: 7, color: "#5eead4", textDecoration: "underline" }} /> : null}
                  </View>
                ))}
              </View>
            ) : null}
          </View>

          <View style={s.mainCol}>
            {mainSections.map((section) => {
              if (section === "summary") {
                return (
                  <View key={section} style={s.mainSection}>
                    <View style={s.mainHeadingRow}>
                      <View style={{ ...s.mainDot, backgroundColor: accent }} />
                      <Text style={s.mainHeading}>{labels.sections.summary}</Text>
                    </View>
                    <Text style={s.body}>{data.summary}</Text>
                  </View>
                );
              }
              if (section === "experience") {
                return (
                  <View key={section} style={s.mainSection}>
                    <View style={s.mainHeadingRow}>
                      <View style={{ ...s.mainDot, backgroundColor: accent }} />
                      <Text style={s.mainHeading}>{labels.sections.experience}</Text>
                    </View>
                    {data.experience.map((item) => (
                      <View key={item.id} style={s.item} wrap={false}>
                        <View style={s.row}>
                          <Text style={s.itemTitle}>{item.position}</Text>
                          <Text style={s.date}>
                            {formatDateRange(item.startDate, item.endDate, item.current, language)}
                          </Text>
                        </View>
                        {item.company || item.location ? (
                          <Text style={{ fontSize: 8.1, fontWeight: 500, color: accent, marginBottom: 2 }}>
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
                  <View key={section} style={s.mainSection}>
                    <View style={s.mainHeadingRow}>
                      <View style={{ ...s.mainDot, backgroundColor: accent }} />
                      <Text style={s.mainHeading}>{labels.sections.projects}</Text>
                    </View>
                    {data.projects.map((item) => (
                      <View key={item.id} style={s.projectCard} wrap={false}>
                        <View style={s.row}>
                          <Text style={{ ...s.itemTitle, fontSize: 8.8 }}>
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
                          <Text style={{ fontSize: 7.4, fontWeight: 500, color: accent, marginTop: 1 }}>
                            {item.technologies}
                          </Text>
                        ) : null}
                        {item.description ? (
                          <Text style={{ ...s.body, marginTop: 2 }}>{item.description}</Text>
                        ) : null}
                        {item.url.trim() ? <PdfExternalText value={item.url} style={{ fontSize: 7.5, marginTop: 1 }} linkStyle={{ fontSize: 7.5, color: "#0f766e", textDecoration: "underline" }} /> : null}
                      </View>
                    ))}
                  </View>
                );
              }
              if (section === "education") {
                return (
                  <View key={section} style={s.mainSection}>
                    <View style={s.mainHeadingRow}>
                      <View style={{ ...s.mainDot, backgroundColor: accent }} />
                      <Text style={s.mainHeading}>{labels.sections.education}</Text>
                    </View>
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
                      </View>
                    ))}
                  </View>
                );
              }
              if (section === "custom") {
                return (
                  <React.Fragment key={section}>
                    {data.customSections.map((cs) => (
                      <View key={cs.id} style={s.mainSection}>
                        <View style={s.mainHeadingRow}>
                          <View style={{ ...s.mainDot, backgroundColor: accent }} />
                          <Text style={s.mainHeading}>{cs.title}</Text>
                        </View>
                        {cs.items.map((entry) => (
                          <View key={entry.id} style={s.item} wrap={false}>
                            <View style={s.row}>
                              <Text style={{ ...s.itemTitle, fontSize: 8.8 }}>{entry.title}</Text>
                              <Text style={s.date}>{formatCVDate(entry.date, language)}</Text>
                            </View>
                            {entry.subtitle ? (
                              <Text style={{ fontSize: 7.9, color: "#52525b" }}>{entry.subtitle}</Text>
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
