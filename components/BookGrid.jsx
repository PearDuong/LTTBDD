import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const sampleBooks = [
  {
    id: '1',
    title: 'Lập Trình React Native',
    price: '150.000 đ',
    image: 'https://via.placeholder.com/150x200/312E81/FFFFFF?text=Book+1',
  },
  {
    id: '2',
    title: 'Cấu Trúc Dữ Liệu JavaScript',
    price: '200.000 đ',
    image: 'https://via.placeholder.com/150x200/3730A3/FFFFFF?text=Book+2',
  },
  {
    id: '3',
    title: 'Thiết Kế UX/UI Mobile',
    price: '180.000 đ',
    image: 'https://via.placeholder.com/150x200/4338CA/FFFFFF?text=Book+3',
  },
  {
    id: '4',
    title: 'Học Nhanh Expo Framework',
    price: '120.000 đ',
    image: 'https://via.placeholder.com/150x200/4F46E5/FFFFFF?text=Book+4',
  },
  {
    id: '5',
    title: 'Tối Ưu Hiệu Năng App',
    price: '220.000 đ',
    image: 'https://via.placeholder.com/150x200/6366F1/FFFFFF?text=Book+5',
  },
  {
    id: '6',
    title: 'Lập Trình Fullstack Nodejs',
    price: '190.000 đ',
    image: 'https://via.placeholder.com/150x200/4338CA/FFFFFF?text=Book+6',
  },
];

export default function BookGrid() {
  const [columns, setColumns] = useState(2);

  return (
    <View style={styles.container}>
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[styles.toggleButton, columns === 2 && styles.toggleActive]}
          onPress={() => setColumns(2)}
        >
          <Text style={[styles.toggleText, columns === 2 && styles.toggleTextActive]}>
            Lưới 2 cột
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.toggleButton, columns === 3 && styles.toggleActive]}
          onPress={() => setColumns(3)}
        >
          <Text style={[styles.toggleText, columns === 3 && styles.toggleTextActive]}>
            Lưới 3 cột (Thử thách)
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {columns === 2 ? (
          <View style={styles.gridContainer2Col}>
            {sampleBooks.map((book) => (
              <View key={book.id} style={styles.card2Col}>
                <Image source={{ uri: book.image }} style={styles.coverImage} />
                <View style={styles.infoBox}>
                  <Text style={styles.bookTitle} numberOfLines={1}>
                    {book.title}
                  </Text>
                  <Text style={styles.bookPrice}>{book.price}</Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.gridContainer3Col}>
            {sampleBooks.map((book) => (
              <View key={book.id} style={styles.card3Col}>
                <Image source={{ uri: book.image }} style={styles.coverImage} />
                <View style={styles.infoBox}>
                  <Text style={styles.bookTitle} numberOfLines={1}>
                    {book.title}
                  </Text>
                  <Text style={styles.bookPrice}>{book.price}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  toggleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 6,
    backgroundColor: '#E5E7EB',
  },
  toggleActive: {
    backgroundColor: '#3730A3',
  },
  toggleText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#374151',
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  gridContainer2Col: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card2Col: {
    width: '48%',
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  gridContainer3Col: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  card3Col: {
    width: '31.5%',
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  coverImage: {
    width: '100%',
    aspectRatio: 3 / 4,
    backgroundColor: '#E5E7EB',
  },
  infoBox: {
    padding: 8,
  },
  bookTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  bookPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#16A34A',
    marginTop: 4,
  },
});