import IconButton from "@/src/components/IconButton";
import SecondaryButton from "@/src/components/SecondaryButton";
import PrimaryButton from "@/src/PrimaryButton";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import AnnouncementsSectionList from "../../src/components/AnnouncementsSectionList";

export default function HomeScreen() {
  const showExercises = false; // hide Exercise 4 and 5 while working on Exercise 6

  return (
    <ScrollView contentContainerStyle={styles.container}>
      

      {showExercises ? (
        <>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>PrimaryButton</Text>

            <PrimaryButton
              label="Primary button"
              onPress={() => console.log("Primary pressed")}
            />

            <PrimaryButton label="Disabled button" disabled />

            <PrimaryButton label="Loading button" loading />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>SecondaryButton</Text>

            <SecondaryButton
              label="Secondary button"
              onPress={() => console.log("Secondary pressed")}
            />

            <SecondaryButton label="Disabled button" disabled />

            <SecondaryButton label="Loading button" loading />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>IconButton</Text>

            <View style={styles.iconRow}>
              <IconButton
                icon="↻"
                label="Refresh courses"
                onPress={() => console.log("Refresh")}
              />

              <IconButton icon="★" label="Favorite course" />

              <IconButton icon="×" label="Close" disabled />

              <IconButton icon="..." label="Loading" loading />
            </View>
          </View>
        </>
      ) : (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Exercise 6 — Announcements (SectionList)
          </Text>
          <AnnouncementsSectionList />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 8,
    lineHeight: 24,
  },

  section: {
    marginTop: 28,
    gap: 12,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 4,
  },

  iconRow: {
    flexDirection: "row",
    gap: 16,
  },
});
