import React, { useState, useMemo } from "react";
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
import { monthlyProjects, phases } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

const DIFF_LABELS: Record<string, string> = { b: "Beginner", i: "Intermediate", h: "Advanced" };

function MonthBlock({ group }: { group: (typeof monthlyProjects)[0] }) {
  const [open, setOpen] = useState(false);
  const colors = useColors();

  return (
    <View style={[styles.monthCard, { borderColor: colors.border, backgroundColor: colors.surface }]}>
      <TouchableOpacity
        style={[styles.monthHeader, { backgroundColor: colors.surface2 }]}
        onPress={() => setOpen(!open)}
        activeOpacity={0.7}
      >
        <Text style={[styles.monthLabel, { color: colors.text }]}>
          Month {group.m}{" "}
          <Text style={[styles.monthCount, { color: colors.text3 }]}>
            · {group.projects.length} projects
          </Text>
        </Text>
        <View style={[styles.monthTag, { backgroundColor: group.phaseFill }]}>
          <Text style={[styles.monthTagText, { color: group.phaseColor }]}>{group.phase}</Text>
        </View>
        <Feather name={open ? "chevron-up" : "chevron-down"} size={14} color={colors.text3} />
      </TouchableOpacity>

      {open && (
        <View style={styles.monthBody}>
          {group.projects.map((proj, i) => {
            const diffStyle =
              proj.d === "b"
                ? { bg: colors.greenBg, text: colors.green }
                : proj.d === "i"
                ? { bg: colors.blueBg, text: colors.blue }
                : { bg: colors.orangeBg, text: colors.orange };

            return (
              <View key={i} style={[styles.projCard, { backgroundColor: colors.surface2, borderColor: colors.border }]}>
                <View style={styles.projTop}>
                  <Text style={[styles.projName, { color: colors.text }]} numberOfLines={2}>
                    {i + 1}. {proj.n}
                  </Text>
                  <View style={[styles.diffBadge, { backgroundColor: diffStyle.bg }]}>
                    <Text style={[styles.diffText, { color: diffStyle.text }]}>
                      {DIFF_LABELS[proj.d]}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.projDesc, { color: colors.text2 }]}>{proj.desc}</Text>
                <View style={styles.skillsRow}>
                  {proj.skills.map((s, si) => (
                    <View
                      key={si}
                      style={[styles.skillChip, { backgroundColor: colors.purpleBg, borderColor: colors.purpleBorder }]}
                    >
                      <Text style={[styles.skillText, { color: colors.purple }]}>{s}</Text>
                    </View>
                  ))}
                </View>
                <View style={[styles.layerNote, { borderTopColor: colors.greenBorder }]}>
                  <Text style={[styles.layerText, { color: colors.green }]}>↳ {proj.layer}</Text>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}

export default function ProjectsScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 + 84 : insets.bottom + 49;

  const totalProjects = useMemo(
    () => monthlyProjects.reduce((sum, g) => sum + g.projects.length, 0),
    []
  );

  const phaseGroups = useMemo(() => {
    const groups: { phase: string; color: string; fill: string; months: typeof monthlyProjects }[] = [];
    let lastPhase = "";
    for (const g of monthlyProjects) {
      if (g.phase !== lastPhase) {
        const phaseData = phases.find((p) => p.label === g.phase);
        groups.push({
          phase: g.phase,
          color: g.phaseColor,
          fill: g.phaseFill,
          months: [],
        });
        lastPhase = g.phase;
      }
      groups[groups.length - 1].months.push(g);
    }
    return groups;
  }, []);

  const advancedCount = useMemo(
    () => monthlyProjects.flatMap((g) => g.projects).filter((p) => p.d === "h").length,
    []
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: topPad + 16, paddingBottom: bottomPad + 20 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Summary */}
      <View style={[styles.summaryCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.summaryTitle, { color: colors.text }]}>Portfolio Summary</Text>
        <View style={styles.summaryGrid}>
          {[
            { num: String(totalProjects), label: "Total Projects" },
            { num: "36", label: "Months" },
            { num: "8", label: "Phases" },
            { num: String(advancedCount), label: "Advanced" },
          ].map((item, i) => (
            <View key={i} style={[styles.summaryCell, { backgroundColor: colors.surface2, borderColor: colors.border }]}>
              <Text style={[styles.summaryNum, { color: colors.text }]}>{item.num}</Text>
              <Text style={[styles.summaryLabel, { color: colors.text3 }]}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Phase groups with months */}
      {phaseGroups.map((group, gi) => (
        <View key={gi}>
          <View style={[styles.phaseGroupHeader, { borderBottomColor: colors.border }]}>
            <View style={[styles.phaseGroupDot, { backgroundColor: group.color }]} />
            <Text style={[styles.phaseGroupTitle, { color: colors.text3 }]}>
              {group.phase.toUpperCase()} — {phases.find((p) => p.label === group.phase)?.title || ""}
            </Text>
          </View>
          {group.months.map((month, mi) => (
            <MonthBlock key={mi} group={month} />
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 14 },
  summaryCard: { borderWidth: 1, borderRadius: 10, padding: 14, marginBottom: 16 },
  summaryTitle: { fontFamily: "Inter_700Bold", fontSize: 14, marginBottom: 12 },
  summaryGrid: { flexDirection: "row", gap: 8 },
  summaryCell: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    alignItems: "center",
  },
  summaryNum: { fontFamily: "Inter_700Bold", fontSize: 24 },
  summaryLabel: { fontFamily: "Inter_400Regular", fontSize: 10, marginTop: 2 },
  phaseGroupHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
    borderBottomWidth: 1,
    marginBottom: 8,
  },
  phaseGroupDot: { width: 8, height: 8, borderRadius: 4 },
  phaseGroupTitle: { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 0.5 },
  monthCard: { borderWidth: 1, borderRadius: 10, marginBottom: 7, overflow: "hidden" },
  monthHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  monthLabel: { fontFamily: "Inter_600SemiBold", fontSize: 13, flex: 1 },
  monthCount: { fontFamily: "Inter_400Regular", fontSize: 11 },
  monthTag: { borderRadius: 4, paddingHorizontal: 7, paddingVertical: 2 },
  monthTagText: { fontFamily: "Inter_700Bold", fontSize: 9 },
  monthBody: { padding: 10 },
  projCard: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 7 },
  projTop: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 5 },
  projName: { fontFamily: "Inter_600SemiBold", fontSize: 12, flex: 1 },
  diffBadge: { borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2 },
  diffText: { fontFamily: "Inter_700Bold", fontSize: 9 },
  projDesc: { fontFamily: "Inter_400Regular", fontSize: 10, lineHeight: 15, marginBottom: 6 },
  skillsRow: { flexDirection: "row", flexWrap: "wrap", gap: 3, marginBottom: 5 },
  skillChip: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 5, paddingVertical: 1 },
  skillText: { fontFamily: "Inter_400Regular", fontSize: 9 },
  layerNote: { borderTopWidth: 1, paddingTop: 5, marginTop: 2 },
  layerText: { fontFamily: "Inter_400Regular", fontSize: 9 },
});
