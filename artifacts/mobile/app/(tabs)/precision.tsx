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
import { fieldPrecision } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

function FieldCard({ item }: { item: (typeof fieldPrecision)[0] }) {
  const [open, setOpen] = useState(false);
  const colors = useColors();

  return (
    <View style={[styles.card, { borderColor: colors.border, backgroundColor: colors.surface }]}>
      <TouchableOpacity
        style={[styles.cardHeader, { backgroundColor: colors.surface2 }]}
        onPress={() => setOpen(!open)}
        activeOpacity={0.7}
      >
        <View style={styles.cardHeaderInner}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>{item.title}</Text>
          <View style={[styles.timePill, { backgroundColor: colors.goldBg, borderColor: colors.goldBorder }]}>
            <Text style={[styles.timePillText, { color: colors.gold }]}>{item.time}</Text>
          </View>
        </View>
        <Feather name={open ? "chevron-up" : "chevron-down"} size={16} color={colors.text3} />
      </TouchableOpacity>

      {open && (
        <View style={styles.cardBody}>
          {/* Deep */}
          <View style={styles.columnSection}>
            <Text style={[styles.colHeader, { color: colors.green, borderBottomColor: colors.border }]}>
              GO DEEP — MASTER THIS
            </Text>
            {item.sections.deep.map((d, i) => (
              <View key={i} style={[styles.fieldItem, { borderLeftColor: colors.greenBorder }]}>
                <Text style={[styles.fieldItemText, { color: colors.text2 }]}>{d}</Text>
              </View>
            ))}
          </View>

          {/* Integrate */}
          <View style={styles.columnSection}>
            <Text style={[styles.colHeader, { color: colors.blue, borderBottomColor: colors.border }]}>
              INTEGRATE ONLY — KNOW + USE
            </Text>
            {item.sections.integrate.map((d, i) => (
              <View key={i} style={[styles.fieldItem, { borderLeftColor: colors.blueBorder }]}>
                <Text style={[styles.fieldItemText, { color: colors.text2 }]}>{d}</Text>
              </View>
            ))}
          </View>

          {/* Skip */}
          <View style={styles.columnSection}>
            <Text style={[styles.colHeader, { color: colors.red, borderBottomColor: colors.border }]}>
              SKIP / SKIM — NOT WORTH IT NOW
            </Text>
            {item.sections.skip.map((d, i) => (
              <View key={i} style={[styles.fieldItem, { borderLeftColor: colors.redBorder }]}>
                <Text style={[styles.fieldItemText, { color: colors.text3 }]}>{d}</Text>
              </View>
            ))}
          </View>

          {/* Why */}
          <View style={[styles.whyBox, { backgroundColor: colors.surface2, borderLeftColor: colors.border2 }]}>
            <Text style={[styles.whyText, { color: colors.text2 }]}>
              <Text style={{ fontWeight: "700", color: colors.text }}>Why this allocation: </Text>
              {item.why}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

export default function PrecisionScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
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
      <View style={[styles.headerCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Field Precision Guide</Text>
        <Text style={[styles.headerSub, { color: colors.text2 }]}>
          {fieldPrecision.length} topics · Each broken into: Go Deep, Integrate Only, and Skip. This is the anti-tutorial-collector guide.
        </Text>
        <View style={styles.legendRow}>
          {[
            { color: colors.green, bg: colors.greenBg, label: "Go Deep" },
            { color: colors.blue, bg: colors.blueBg, label: "Integrate" },
            { color: colors.red, bg: colors.redBg, label: "Skip" },
          ].map((l, i) => (
            <View key={i} style={[styles.legendItem, { backgroundColor: l.bg }]}>
              <View style={[styles.legendDot, { backgroundColor: l.color }]} />
              <Text style={[styles.legendText, { color: l.color }]}>{l.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {fieldPrecision.map((item, i) => (
        <FieldCard key={i} item={item} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 14 },
  headerCard: { borderWidth: 1, borderRadius: 10, padding: 16, marginBottom: 14 },
  headerTitle: { fontFamily: "Inter_700Bold", fontSize: 18, marginBottom: 6 },
  headerSub: { fontFamily: "Inter_400Regular", fontSize: 12, lineHeight: 18, marginBottom: 12 },
  legendRow: { flexDirection: "row", gap: 8 },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 5, borderRadius: 6, paddingHorizontal: 10, paddingVertical: 5 },
  legendDot: { width: 7, height: 7, borderRadius: 3.5 },
  legendText: { fontFamily: "Inter_600SemiBold", fontSize: 11 },
  card: {
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 9,
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 13,
    gap: 8,
  },
  cardHeaderInner: { flex: 1 },
  cardTitle: { fontFamily: "Inter_700Bold", fontSize: 14, marginBottom: 5 },
  timePill: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
    alignSelf: "flex-start",
  },
  timePillText: { fontFamily: "Inter_400Regular", fontSize: 9 },
  cardBody: { padding: 14 },
  columnSection: { marginBottom: 14 },
  colHeader: {
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    letterSpacing: 0.4,
    paddingBottom: 6,
    borderBottomWidth: 1,
    marginBottom: 8,
  },
  fieldItem: { borderLeftWidth: 2, paddingLeft: 8, marginBottom: 5, paddingVertical: 2 },
  fieldItemText: { fontFamily: "Inter_400Regular", fontSize: 11, lineHeight: 16 },
  whyBox: { borderLeftWidth: 3, paddingLeft: 11, paddingVertical: 8, borderRadius: 5 },
  whyText: { fontFamily: "Inter_400Regular", fontSize: 11, lineHeight: 18 },
});
