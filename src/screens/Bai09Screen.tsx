import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { API } from '../api';

type Post = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export default function Bai09Screen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      const response = await fetch(API.TODOS);
      const data = await response.json();
      setPosts(data as Post[]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loading}>Đang cập nhật tin...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>NEWS FEED</Text>
      <Text style={styles.title}>Tin mới hôm nay</Text>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.number}>
              <Text style={styles.numberText}>{item.id}</Text>
            </View>

            <View style={styles.content}>
              <Text style={styles.postTitle}>
                {item.title}
              </Text>

              <Text style={styles.status}>
                {item.completed ? '✓ Hoàn thành' : '○ Chưa hoàn thành'}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F7F3EA',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7F3EA',
  },
  loading: {
    marginTop: 10,
    color: '#666',
  },
  label: {
    color: '#718477',
    fontWeight: '700',
    letterSpacing: 2,
    fontSize: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#26352C',
    marginTop: 5,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 16,
    marginBottom: 10,
  },
  number: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E5EDE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    color: '#31473A',
    fontWeight: '700',
  },
  content: {
    flex: 1,
    marginLeft: 13,
  },
  postTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#26352C',
  },
  status: {
    color: '#829087',
    marginTop: 5,
    fontSize: 12,
  },
});