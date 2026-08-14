import { ScrollView, StyleSheet, Text } from 'react-native';
import CourseCard from '../../src/components/CourseCard';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Exercise 3 — Image Resilience</Text>

      <Text style={styles.subtitle}>
        Every card keeps its course information and action available
        even when its image is unavailable.
      </Text>

      <CourseCard
        code="SE101"
        title="Local Image — Software Engineering"
        mode="local"
      />

      <CourseCard
        code="SE102"
        title="Remote Image — Mobile Development"
        mode="remote"
      />

      <CourseCard
        code="SE103"
        title="Loading Image — Database Systems"
        mode="loading"
      />

      <CourseCard
        code="SE104"
        title="Failed Image — Distributed Systems"
        mode="failed"
      />

      <CourseCard
        code="SE105"
        title="Informative Image — Artificial Intelligence"
        mode="informative"
      />

      <CourseCard
        code="SE106"
        title="Decorative Image — Software Testing"
        mode="decorative"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
  },

  subtitle: {
    marginTop: 8,
    marginBottom: 20,
    fontSize: 16,
    lineHeight: 24,
  },
});