import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function BookBadge() {
  return (
    <View style={styles.container}>
      <View style={styles.imageWrapper}>
        <Image
          source={{
            uri: 'https://via.placeholder.com/200x280/312E81/FFFFFF?text=Book+Cover',
          }}
          style={styles.coverImage}
        />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>-20%</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  imageWrapper: {
    position: 'relative',
    width: 200,
    height: 280,
    borderRadius: 8,
    overflow: 'hidden',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});