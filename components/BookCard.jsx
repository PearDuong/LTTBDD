import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function BookCard({ title, author, price, image }) {
  return (
    <View style={styles.cardContainer}>
      <Image source={{ uri: image }} style={styles.coverImage} />
      <View style={styles.infoColumn}>
        <View>
          <Text style={styles.bookTitle} numberOfLines={2}>
            {title}
          </Text>
          <Text style={styles.bookAuthor}>{author}</Text>
        </View>
        <Text style={styles.bookPrice}>{price}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  coverImage: {
    width: 80,
    height: 110,
    borderRadius: 6,
    backgroundColor: '#E5E7EB',
  },
  infoColumn: {
    flex: 1,
    marginLeft: 12,
    height: 110,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  bookTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1F2937',
    lineHeight: 20,
  },
  bookAuthor: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  bookPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#16A34A',
  },
});