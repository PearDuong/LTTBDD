import React, { useMemo } from "react";
import { SectionList, StyleSheet, Text, View } from "react-native";

export type Announcement = {
  id: string;
  title: string;
  body?: string;
  timestamp: string; // ISO date
};

const SAMPLE_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "1",
    title: "Welcome",
    body: "We are glad to have you!",
    timestamp: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Assignment",
    body: "New assignment posted",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  }, // 1 day ago
  {
    id: "3",
    title: "Event",
    body: "Workshop this week",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
  }, // 3 days
  {
    id: "4",
    title: "Old news",
    body: "Term dates updated",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
  }, // 10 days
];

type SectionType = {
  title: string;
  data: Announcement[];
};

function groupAnnouncements(items: Announcement[]): SectionType[] {
  const now = new Date();
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );
  const startOfWeek = new Date(
    startOfToday.getTime() - 1000 * 60 * 60 * 24 * 7,
  );

  const today: Announcement[] = [];
  const thisWeek: Announcement[] = [];
  const earlier: Announcement[] = [];

  items.forEach((a) => {
    const ts = new Date(a.timestamp);
    if (ts >= startOfToday) {
      today.push(a);
    } else if (ts >= startOfWeek) {
      thisWeek.push(a);
    } else {
      earlier.push(a);
    }
  });

  const sections: SectionType[] = [];
  if (today.length) sections.push({ title: "Today", data: today });
  if (thisWeek.length) sections.push({ title: "This Week", data: thisWeek });
  if (earlier.length) sections.push({ title: "Earlier", data: earlier });

  return sections;
}

function Item({ item }: { item: Announcement }) {
  return (
    <View
      style={styles.item}
      accessible={true}
      accessibilityLabel={`${item.title}. ${item.body ?? ""}. ${new Date(
        item.timestamp,
      ).toLocaleString()}`}
    >
      <Text style={styles.itemTitle}>{item.title}</Text>
      {item.body ? <Text style={styles.itemBody}>{item.body}</Text> : null}
      <Text style={styles.itemTime}>
        {new Date(item.timestamp).toLocaleString()}
      </Text>
    </View>
  );
}

export default function AnnouncementsSectionList({
  data = SAMPLE_ANNOUNCEMENTS,
}: {
  data?: Announcement[];
}) {
  const sections = useMemo(() => groupAnnouncements(data), [data]);

  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <Item item={item} />}
      renderSectionHeader={({ section }) => (
        <View
          style={styles.sectionHeader}
          accessible
          accessibilityRole="header"
        >
          <Text style={styles.sectionHeaderText}>{section.title}</Text>
        </View>
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListEmptyComponent={() => (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No announcements</Text>
        </View>
      )}
      stickySectionHeadersEnabled={true}
    />
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    paddingVertical: 8,
    backgroundColor: "#f8f8f8",
  },
  sectionHeaderText: {
    fontWeight: "700",
    fontSize: 16,
  },
  separator: {
    height: 1,
    backgroundColor: "#e6e6e6",
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  itemBody: {
    marginTop: 4,
    color: "#333",
  },
  itemTime: {
    marginTop: 6,
    fontSize: 12,
    color: "#444",
  },
  empty: {
    padding: 24,
    alignItems: "center",
  },
  emptyText: {
    color: "#444",
  },
});
