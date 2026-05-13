import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import {
  phases,
  defaultStack,
  executionCards,
  filterCards,
  weeklyRhythm,
  milestones,
  rules,
  realities,
  analysisGood,
  analysisMiss,
} from "@/constants/data";
import { useColors } from "@/hooks/useColors";

function PhaseCard({ phase }: { phase: (typeof phases)[0] }) {
  const [open, setOpen] = useState(false);
  const colors = useColors();
  const pct = parseInt(phase.range.split("→")[1]);

  return (
    <View style={[styles.card, { borderColor: colors.border, backgroundColor: colors.surface }]}>
      <TouchableOpacity
        style={[styles.phaseHeader, { backgroundColor: colors.surface2 }]}
        onPress={() => setOpen(!open)}
        activeOpacity={0.7}
      >
        <View style={[styles.phaseBadge, { backgroundColor: phase.fill }]}>
          <Text style={[styles.phaseBadgeText, { color: phase.color }]}>{phase.label}</Text>
        </View>
        <View style={styles.phaseTitleWrap}>
          <Text style={[styles.phaseTitle, { color: colors.text }]} numberOfLines={1}>
            {phase.title}
          </Text>
          <Text style={[styles.phaseMeta, { color: colors.text3 }]}>{phase.time}</Text>
        </View>
        <Feather
          name={open ? "chevron-up" : "chevron-down"}
          size={16}
          color={colors.text3}
        />
      </TouchableOpacity>

      {open && (
        <View style={styles.phaseBody}>
          {phase.note && (
            <View style={[styles.noteBox, { backgroundColor: colors.goldBg, borderColor: colors.goldBorder }]}>
              <Text style={[styles.noteText, { color: colors.gold }]}>
                {phase.note}
              </Text>
            </View>
          )}
          <View style={[styles.overviewBox, { backgroundColor: colors.surface2, borderLeftColor: colors.border2 }]}>
            <Text style={[styles.overviewText, { color: colors.text2 }]}>{phase.overview}</Text>
          </View>

          {phase.sections.map((section, si) => (
            <View key={si} style={[styles.section, { backgroundColor: colors.surface2, borderColor: colors.border }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>{section.title}</Text>
              {section.items.map((item, ii) => (
                <View key={ii} style={styles.itemRow}>
                  <View
                    style={[
                      styles.itemBar,
                      {
                        backgroundColor: item.skip
                          ? "#ddd"
                          : item.isNew
                          ? colors.green
                          : colors.border2,
                      },
                    ]}
                  />
                  <Text
                    style={[
                      styles.itemText,
                      {
                        color: item.skip ? colors.text3 : item.isNew ? colors.green : colors.text2,
                        textDecorationLine: item.skip ? "line-through" : "none",
                      },
                    ]}
                  >
                    {item.t}
                    {item.isNew && (
                      <Text style={[styles.newBadge, { color: colors.green }]}> NEW</Text>
                    )}
                    {item.skip && (
                      <Text style={[styles.skipBadge, { color: colors.text3 }]}> SKIP</Text>
                    )}
                  </Text>
                </View>
              ))}
            </View>
          ))}

          <View style={[styles.bottomRow, { borderTopColor: colors.border }]}>
            <View style={styles.bottomBlock}>
              <Text style={[styles.bottomLabel, { color: colors.text3 }]}>DELIVERABLES</Text>
              <View style={styles.chipRow}>
                {phase.deliverables.map((d, i) => (
                  <View key={i} style={[styles.chip, { borderColor: colors.border, backgroundColor: colors.surface }]}>
                    <Text style={[styles.chipText, { color: colors.text2 }]}>{d}</Text>
                  </View>
                ))}
              </View>
            </View>
            {phase.reinforce.length > 0 && (
              <View style={styles.bottomBlock}>
                <Text style={[styles.bottomLabel, { color: colors.text3 }]}>REINFORCE</Text>
                <View style={styles.chipRow}>
                  {phase.reinforce.map((r, i) => (
                    <View key={i} style={[styles.chip, { borderColor: colors.purpleBorder, backgroundColor: colors.purpleBg }]}>
                      <Text style={[styles.chipText, { color: colors.purple }]}>{r}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
            <View style={styles.bottomBlock}>
              <Text style={[styles.bottomLabel, { color: colors.text3 }]}>EXIT CRITERIA</Text>
              <View style={styles.chipRow}>
                {phase.exit.map((e, i) => (
                  <View key={i} style={[styles.chip, { borderColor: colors.greenBorder, backgroundColor: colors.greenBg }]}>
                    <Text style={[styles.chipText, { color: colors.green }]}>{e}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
            <View style={[styles.progressFill, { width: `${pct}%` as any, backgroundColor: phase.color }]} />
          </View>
        </View>
      )}
    </View>
  );
}

function CollapsibleBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const colors = useColors();
  return (
    <View style={[styles.card, { borderColor: colors.border, backgroundColor: colors.surface }]}>
      <TouchableOpacity
        style={[styles.infoHeader, { backgroundColor: colors.surface2 }]}
        onPress={() => setOpen(!open)}
        activeOpacity={0.7}
      >
        <Text style={[styles.infoTitle, { color: colors.text }]}>{title}</Text>
        <Feather name={open ? "chevron-up" : "chevron-down"} size={16} color={colors.text3} />
      </TouchableOpacity>
      {open && <View style={styles.infoBody}>{children}</View>}
    </View>
  );
}

export default function RoadmapScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 + 84 : insets.bottom + 49;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: topPad + 16, paddingBottom: bottomPad + 20 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <View style={styles.headerDecor} />
        <Text style={styles.headerTitle}>Ultimate Full-Stack AI Systems Engineer Roadmap</Text>
        <Text style={styles.headerSub}>
          Merged master · Engineering corrections · Cognitive fragmentation fix · 144 portfolio projects · 36 months
        </Text>
        <View style={styles.chipRow}>
          <View style={[styles.scoreChipGold]}>
            <Text style={styles.scoreChipGoldText}>Score: 8.5 / 10</Text>
          </View>
          {["8 Phases", "144 Projects", "40+ Free Refs", "15 Field Guides"].map((c, i) => (
            <View key={i} style={styles.scoreChip}>
              <Text style={styles.scoreChipText}>{c}</Text>
            </View>
          ))}
        </View>
        <View style={[styles.goldenRule]}>
          <Text style={styles.goldenRuleText}>
            <Text style={{ fontWeight: "700" }}>Golden Execution Rule: </Text>
            Every project in a new phase must reuse skills from all previous phases. New knowledge stacks — it never replaces.
          </Text>
        </View>
      </View>

      {/* Analysis Toggle */}
      <TouchableOpacity
        style={[styles.analysisToggle, { backgroundColor: colors.goldBg, borderColor: colors.goldBorder }]}
        onPress={() => setAnalysisOpen(!analysisOpen)}
        activeOpacity={0.7}
      >
        <Text style={[styles.analysisToggleText, { color: colors.gold }]}>
          Deep Analysis of Your Uploaded Roadmap
        </Text>
        <Feather name={analysisOpen ? "chevron-up" : "chevron-down"} size={16} color={colors.gold} />
      </TouchableOpacity>

      {analysisOpen && (
        <View style={[styles.analysisPanel, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.analysisCard, { backgroundColor: colors.greenBg, borderColor: colors.greenBorder }]}>
            <Text style={[styles.analysisCardTitle, { color: colors.green }]}>What works brilliantly (why 8.5, not 5)</Text>
            {analysisGood.map((item, i) => (
              <View key={i} style={[styles.analysisItem, { borderLeftColor: colors.greenBorder }]}>
                <Text style={[styles.analysisItemText, { color: "#2a5a44" }]}>{item}</Text>
              </View>
            ))}
          </View>
          <View style={[styles.analysisCard, { backgroundColor: colors.orangeBg, borderColor: colors.orangeBorder, marginTop: 10 }]}>
            <Text style={[styles.analysisCardTitle, { color: colors.orange }]}>What was missing (why not 10)</Text>
            {analysisMiss.map((item, i) => (
              <View key={i} style={[styles.analysisItem, { borderLeftColor: colors.orangeBorder }]}>
                <Text style={[styles.analysisItemText, { color: "#7a3a10" }]}>{item}</Text>
              </View>
            ))}
          </View>
          <View style={[styles.verdictBox, { backgroundColor: colors.surface2, borderColor: colors.border2 }]}>
            <Text style={[styles.verdictText, { color: colors.text2 }]}>
              <Text style={{ color: colors.text, fontWeight: "600" }}>Overall verdict: </Text>
              The uploaded roadmap is genuinely one of the best self-taught engineering roadmaps available. The execution philosophy — WIP limits, scope filtering, exit proof, ship cadence — is stronger than 95% of what exists online.
            </Text>
          </View>
        </View>
      )}

      {/* Default Stack */}
      <View style={[styles.stackBox, { backgroundColor: colors.primary }]}>
        <Text style={styles.stackTitle}>Your Default Tool Stack — Learn these deep, everything else to integration level only</Text>
        <View style={styles.stackGrid}>
          {defaultStack.map((item, i) => (
            <View key={i} style={styles.stackItem}>
              <Text style={styles.stackLabel}>{item.label}</Text>
              <Text style={styles.stackValue}>{item.value}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Execution Cards */}
      <View style={styles.cardGrid}>
        {executionCards.map((card, i) => (
          <View key={i} style={[styles.execCard, { backgroundColor: colors.surface, borderColor: colors.blueBorder }]}>
            <Text style={[styles.execCardTitle, { color: colors.blue }]}>{card.title}</Text>
            <Text style={[styles.execCardBody, { color: colors.text2 }]}>{card.body}</Text>
          </View>
        ))}
      </View>

      {/* Weekly Rhythm */}
      <CollapsibleBlock title="Execution Rhythm — Weekly Template">
        <View style={[styles.table, { borderColor: colors.border }]}>
          <View style={[styles.tableRow, styles.tableHeader, { backgroundColor: colors.surface2 }]}>
            <Text style={[styles.tableHead, { color: colors.text, flex: 1 }]}>Day</Text>
            <Text style={[styles.tableHead, { color: colors.text, flex: 1.5 }]}>Focus</Text>
            <Text style={[styles.tableHead, { color: colors.text, flex: 2.5 }]}>Rule</Text>
          </View>
          {weeklyRhythm.map((row, i) => (
            <View key={i} style={[styles.tableRow, { borderTopColor: colors.border }]}>
              <Text style={[styles.tableCell, { color: colors.text2, flex: 1 }]}>{row.day}</Text>
              <Text style={[styles.tableCell, { color: colors.text2, flex: 1.5 }]}>{row.focus}</Text>
              <Text style={[styles.tableCell, { color: colors.text2, flex: 2.5 }]}>{row.rule}</Text>
            </View>
          ))}
        </View>
      </CollapsibleBlock>

      {/* Filter Cards */}
      <View style={styles.cardGrid}>
        {filterCards.map((card, i) => (
          <View key={i} style={[styles.execCard, { backgroundColor: colors.surface, borderColor: colors.purpleBorder }]}>
            <Text style={[styles.execCardTitle, { color: colors.purple }]}>{card.title}</Text>
            <Text style={[styles.execCardBody, { color: colors.text2 }]}>{card.body}</Text>
          </View>
        ))}
      </View>

      {/* Phases */}
      <Text style={[styles.sectionHeader, { color: colors.text3 }]}>PHASES — 8 PHASES · 36 MONTHS</Text>
      {phases.map((phase) => (
        <PhaseCard key={phase.id} phase={phase} />
      ))}

      {/* Milestone Checkpoints */}
      <CollapsibleBlock title="Milestone Checkpoints — Exit Proof Required">
        <View style={[styles.table, { borderColor: colors.border }]}>
          <View style={[styles.tableRow, styles.tableHeader, { backgroundColor: colors.surface2 }]}>
            <Text style={[styles.tableHead, { color: colors.text, flex: 1 }]}>Phase end</Text>
            <Text style={[styles.tableHead, { color: colors.text, flex: 2 }]}>Min checkpoint</Text>
            <Text style={[styles.tableHead, { color: colors.text, flex: 2 }]}>Exit proof</Text>
          </View>
          {milestones.map((m, i) => (
            <View key={i} style={[styles.tableRow, { borderTopColor: colors.border }]}>
              <Text style={[styles.tableCell, { color: colors.text2, flex: 1 }]}>{m.phase}</Text>
              <Text style={[styles.tableCell, { color: colors.text2, flex: 2 }]}>{m.checkpoint}</Text>
              <Text style={[styles.tableCell, { color: colors.text2, flex: 2 }]}>{m.exit}</Text>
            </View>
          ))}
        </View>
      </CollapsibleBlock>

      {/* Golden Rules */}
      <CollapsibleBlock title="Golden Rules — Non-Negotiable">
        {rules.map((rule, i) => (
          <View key={i} style={[styles.ruleItem, { backgroundColor: colors.surface2 }]}>
            <Text style={[styles.ruleCheck, { color: colors.green }]}>✓</Text>
            <Text style={[styles.ruleText, { color: colors.text2 }]}>
              {rule}
              {i >= 7 && (
                <Text style={[styles.newBadge, { color: colors.green }]}> NEW</Text>
              )}
            </Text>
          </View>
        ))}
      </CollapsibleBlock>

      {/* Reality Check */}
      <CollapsibleBlock title="Reality Check — Read This When You Feel Like Quitting">
        {realities.map((r, i) => (
          <View key={i} style={[styles.realityItem, { borderLeftColor: colors.goldBorder }]}>
            <Text style={[styles.realityText, { color: colors.gold }]}>{r}</Text>
          </View>
        ))}
      </CollapsibleBlock>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 14 },
  header: {
    borderRadius: 14,
    padding: 20,
    marginBottom: 14,
    overflow: "hidden",
    position: "relative",
  },
  headerDecor: {
    position: "absolute",
    top: -40,
    right: -40,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  headerTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 18,
    color: "#fff",
    letterSpacing: -0.3,
    marginBottom: 6,
  },
  headerSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
    lineHeight: 17,
    marginBottom: 12,
  },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  scoreChipGold: {
    backgroundColor: "rgba(255,200,50,0.15)",
    borderWidth: 1,
    borderColor: "rgba(255,200,50,0.4)",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  scoreChipGoldText: { fontFamily: "Inter_600SemiBold", fontSize: 11, color: "#ffd566" },
  scoreChip: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  scoreChipText: { fontFamily: "Inter_500Medium", fontSize: 11, color: "rgba(255,255,255,0.85)" },
  goldenRule: {
    backgroundColor: "rgba(29,185,120,0.15)",
    borderWidth: 1,
    borderColor: "rgba(29,185,120,0.3)",
    borderRadius: 8,
    padding: 10,
    marginTop: 12,
  },
  goldenRuleText: { fontFamily: "Inter_400Regular", fontSize: 11, color: "#5de8b0", lineHeight: 17 },
  analysisToggle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  analysisToggleText: { fontFamily: "Inter_700Bold", fontSize: 13, flex: 1 },
  analysisPanel: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
    marginBottom: 14,
  },
  analysisCard: { borderWidth: 1, borderRadius: 8, padding: 14 },
  analysisCardTitle: { fontFamily: "Inter_700Bold", fontSize: 12, marginBottom: 8 },
  analysisItem: { borderLeftWidth: 2, paddingLeft: 8, marginBottom: 4 },
  analysisItemText: { fontFamily: "Inter_400Regular", fontSize: 11, lineHeight: 16 },
  verdictBox: { borderWidth: 1, borderRadius: 8, padding: 12, marginTop: 10 },
  verdictText: { fontFamily: "Inter_400Regular", fontSize: 11, lineHeight: 18 },
  stackBox: { borderRadius: 10, padding: 16, marginBottom: 14 },
  stackTitle: { fontFamily: "Inter_700Bold", fontSize: 12, color: "#fff", marginBottom: 12 },
  stackGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  stackItem: {
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    borderRadius: 6,
    padding: 8,
    minWidth: "45%",
    flex: 1,
  },
  stackLabel: { fontFamily: "Inter_400Regular", fontSize: 9, color: "rgba(255,255,255,0.45)", marginBottom: 2, letterSpacing: 0.5 },
  stackValue: { fontFamily: "Inter_500Medium", fontSize: 12, color: "#fff" },
  cardGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 14 },
  execCard: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 11,
    flex: 1,
    minWidth: "45%",
  },
  execCardTitle: { fontFamily: "Inter_700Bold", fontSize: 11, marginBottom: 5 },
  execCardBody: { fontFamily: "Inter_400Regular", fontSize: 10, lineHeight: 15 },
  sectionHeader: {
    fontFamily: "Inter_700Bold",
    fontSize: 11,
    letterSpacing: 0.6,
    marginBottom: 10,
    marginTop: 6,
  },
  card: {
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 9,
    overflow: "hidden",
  },
  phaseHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 13,
  },
  phaseBadge: {
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  phaseBadgeText: { fontFamily: "Inter_700Bold", fontSize: 10, letterSpacing: 0.4 },
  phaseTitleWrap: { flex: 1 },
  phaseTitle: { fontFamily: "Inter_700Bold", fontSize: 13 },
  phaseMeta: { fontFamily: "Inter_400Regular", fontSize: 10, marginTop: 1 },
  phaseBody: { padding: 14 },
  noteBox: { borderWidth: 1, borderRadius: 6, padding: 9, marginBottom: 10 },
  noteText: { fontFamily: "Inter_400Regular", fontSize: 10, lineHeight: 15 },
  overviewBox: { borderLeftWidth: 3, paddingLeft: 11, paddingVertical: 8, borderRadius: 5, marginBottom: 12 },
  overviewText: { fontFamily: "Inter_400Regular", fontSize: 11, lineHeight: 18 },
  section: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 8 },
  sectionTitle: { fontFamily: "Inter_600SemiBold", fontSize: 11, marginBottom: 7 },
  itemRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 3 },
  itemBar: { width: 2, height: "100%" as any, borderRadius: 1, marginRight: 7, marginTop: 3, minHeight: 14 },
  itemText: { fontFamily: "Inter_400Regular", fontSize: 10, lineHeight: 15, flex: 1 },
  newBadge: { fontFamily: "Inter_600SemiBold", fontSize: 9 },
  skipBadge: { fontFamily: "Inter_400Regular", fontSize: 9 },
  bottomRow: { borderTopWidth: 1, paddingTop: 11, marginTop: 4 },
  bottomBlock: { marginBottom: 10 },
  bottomLabel: { fontFamily: "Inter_600SemiBold", fontSize: 10, letterSpacing: 0.4, marginBottom: 6 },
  chip: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 7, paddingVertical: 2, marginRight: 4, marginBottom: 4 },
  chipText: { fontFamily: "Inter_400Regular", fontSize: 10 },
  progressBar: { height: 2, borderRadius: 2, marginTop: 10 },
  progressFill: { height: 2, borderRadius: 2 },
  infoHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 12 },
  infoTitle: { fontFamily: "Inter_600SemiBold", fontSize: 13, flex: 1 },
  infoBody: { padding: 13 },
  table: { borderWidth: 1, borderRadius: 8, overflow: "hidden" },
  tableHeader: { borderBottomWidth: 1 },
  tableRow: { flexDirection: "row", padding: 8, borderTopWidth: 1 },
  tableHead: { fontFamily: "Inter_600SemiBold", fontSize: 10, letterSpacing: 0.4 },
  tableCell: { fontFamily: "Inter_400Regular", fontSize: 10, lineHeight: 15 },
  ruleItem: { flexDirection: "row", alignItems: "flex-start", gap: 8, padding: 8, borderRadius: 6, marginBottom: 5 },
  ruleCheck: { fontFamily: "Inter_700Bold", fontSize: 12, marginTop: 1 },
  ruleText: { fontFamily: "Inter_400Regular", fontSize: 11, lineHeight: 16, flex: 1 },
  realityItem: { borderLeftWidth: 2, paddingLeft: 10, paddingVertical: 4, marginBottom: 5 },
  realityText: { fontFamily: "Inter_400Regular", fontSize: 11, lineHeight: 16 },
});
