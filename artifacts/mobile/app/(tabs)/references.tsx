import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { refs } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function ReferencesScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 + 84 : insets.bottom + 49;

  const totalRefs = refs.reduce((sum, s) => sum + s.items.length, 0);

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
        <Text style={[styles.headerTitle, { color: colors.text }]}>Free References</Text>
        <Text style={[styles.headerSub, { color: colors.text2 }]}>
          {totalRefs} curated free resources across all 8 phases — no paid courses required.
        </Text>
        <View style={[styles.noteBanner, { backgroundColor: colors.greenBg, borderColor: colors.greenBorder }]}>
          <Text style={[styles.noteText, { color: colors.green }]}>
            All resources listed here are free or have a free tier. Audit mode covers all paid courses.
          </Text>
        </View>
      </View>

      {refs.map((section, si) => (
        <View key={si}>
          <Text style={[styles.phaseTitle, { color: colors.text3, borderBottomColor: colors.border }]}>
            {section.phase.toUpperCase()}
          </Text>
          {section.items.map((ref, ri) => (
            <TouchableOpacity
              key={ri}
              style={[styles.refCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
              onPress={() => Linking.openURL(ref.url)}
              activeOpacity={0.75}
            >
              <View style={styles.refTop}>
                <Text style={[styles.refName, { color: colors.blue }]} numberOfLines={2}>
                  {ref.n}
                </Text>
                <View style={[styles.refTypeBadge, { backgroundColor: colors.surface2 }]}>
                  <Text style={[styles.refTypeText, { color: colors.text3 }]}>{ref.type}</Text>
                </View>
              </View>
              <Text style={[styles.refDesc, { color: colors.text2 }]}>{ref.desc}</Text>
              <View style={styles.refLinkRow}>
                <Feather name="external-link" size={11} color={colors.blue} />
                <Text style={[styles.refLinkText, { color: colors.blue }]} numberOfLines={1}>
                  {ref.url.replace("https://", "").replace("http://", "")}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 14 },
  headerCard: { borderWidth: 1, borderRadius: 10, padding: 16, marginBottom: 16 },
  headerTitle: { fontFamily: "Inter_700Bold", fontSize: 18, marginBottom: 6 },
  headerSub: { fontFamily: "Inter_400Regular", fontSize: 12, lineHeight: 18, marginBottom: 10 },
  noteBanner: { borderWidth: 1, borderRadius: 7, padding: 9 },
  noteText: { fontFamily: "Inter_400Regular", fontSize: 11, lineHeight: 16 },
  phaseTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 11,
    letterSpacing: 0.5,
    paddingVertical: 10,
    borderBottomWidth: 1,
    marginBottom: 8,
  },
  refCard: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 11,
    marginBottom: 7,
  },
  refTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 5,
  },
  refName: { fontFamily: "Inter_600SemiBold", fontSize: 12, flex: 1 },
  refTypeBadge: { borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 },
  refTypeText: { fontFamily: "Inter_400Regular", fontSize: 9 },
  refDesc: { fontFamily: "Inter_400Regular", fontSize: 11, lineHeight: 16, marginBottom: 7 },
  refLinkRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  refLinkText: { fontFamily: "Inter_400Regular", fontSize: 10, flex: 1 },
});
