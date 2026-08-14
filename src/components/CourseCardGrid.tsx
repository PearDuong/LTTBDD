import React from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import CourseCard from "./CourseCard";

type Course = {
  id: string;
  title: string;
  code: string;
};

const SAMPLE_COURSES: Course[] = Array.from({ length: 8 }).map((_, i) => ({
  id: String(i + 1),
  title: `Course ${i + 1}`,
  code: `CS${100 + i}`,
}));

export default function CourseCardGrid({
  data = SAMPLE_COURSES,
}: {
  data?: Course[];
}) {
  const { width } = useWindowDimensions();

  // Flex-based responsive layout: uses flexBasis/minWidth/maxWidth/flexGrow + wrap
  // Each item has a flexBasis so it occupies available space without explicit column math.

  // Manual width arithmetic: compute columns based on a target column width
  const containerPadding = 48; // approximate horizontal padding from parent
  const gap = 16;
  const targetColWidth = 320; // desired minimum column width
  const available = Math.max(320, width - containerPadding);
  const columns = Math.max(1, Math.floor(available / targetColWidth));
  const manualItemWidth = Math.floor(
    (available - gap * (columns - 1)) / columns,
  );

  return (
    <View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Flex Grid (flexBasis / minWidth / maxWidth)
        </Text>
        <View style={styles.flexGrid}>
          {data.map((c) => (
            <View key={c.id} style={styles.flexItemWrapper}>
              <CourseCard title={c.title} code={c.code} mode="local" />
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Manual Grid (width arithmetic)</Text>
        <Text style={styles.explainText}>
          Columns: {columns} — item width: {manualItemWidth}px
        </Text>
        <View style={styles.manualGrid}>
          {data.map((c) => (
            <View
              key={c.id}
              style={[styles.manualItemWrapper, { width: manualItemWidth }]}
            >
              <CourseCard title={c.title} code={c.code} mode="local" />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  explainText: {
    marginBottom: 8,
    color: "#444",
  },
  flexGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -8,
  },
  flexItemWrapper: {
    paddingHorizontal: 8,
    paddingVertical: 8,
    flexBasis: 320, // try to take ~320px base
    minWidth: 220,
    maxWidth: 420,
    flexGrow: 1,
  },
  manualGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  manualItemWrapper: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
});
