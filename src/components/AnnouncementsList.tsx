import React from "react";
import { FlatList, ListRenderItem, StyleSheet, Text, View } from "react-native";

export type Announcement = {
  id: string;
  title: string;
  body?: string;
};

const SAMPLE_ANNOUNCEMENTS: Announcement[] = [
  { id: "1", title: "Welcome to the course", body: "We are glad to have you!" },
  {
    id: "2",
    title: "New assignment posted",
    body: "Check the assignments tab.",
  },
  {
    id: "3",
    title: "Lecture cancelled",
    body: "Today's lecture is cancelled.",
  },
];

function AnnouncementItem({ item }: { item: Announcement }) {
  return (
    <View
      style={styles.item}
      accessible={true}
      accessibilityLabel={`${item.title}. ${item.body ?? ""}`}
    >
      <Text style={styles.itemTitle}>{item.title}</Text>
      {item.body ? <Text style={styles.itemBody}>{item.body}</Text> : null}
    </View>
  );
}

export default function AnnouncementsList({
  data = SAMPLE_ANNOUNCEMENTS,
}: {
  data?: Announcement[];
}) {
  const renderItem: ListRenderItem<Announcement> = ({ item }) => (
    <AnnouncementItem item={item} />
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListHeaderComponent={() => (
        <View style={styles.header} accessible accessibilityRole="header">
          <Text style={styles.headerText}>Announcements</Text>
        </View>
      )}
      ListFooterComponent={() => (
        <View style={styles.footer}>
          <Text style={styles.footerText}>End of announcements</Text>
        </View>
      )}
      ListEmptyComponent={() => (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No announcements</Text>
        </View>
      )}
      contentContainerStyle={
        data.length === 0 ? styles.emptyContainer : undefined
      }
    />
  );
}

const styles = StyleSheet.create({
  header: {
    paddingVertical: 8,
  },
  headerText: {
    fontWeight: "700",
    fontSize: 18,
  },
  footer: {
    paddingVertical: 8,
  },
  footerText: {
    color: "#444",
    fontSize: 12,
  },
  separator: {
    height: 1,
    backgroundColor: "#e6e6e6",
    marginVertical: 8,
  },
  item: {
    paddingVertical: 12,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  itemBody: {
    marginTop: 4,
    color: "#333",
  },
  empty: {
    padding: 24,
    alignItems: "center",
  },
  emptyText: {
    color: "#444",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
  },
});
