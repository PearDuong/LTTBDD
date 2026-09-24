import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import Header from './Header';
import BookCard from './BookCard';

const sampleBooks = [
  {
    id: '1',
    title: 'Lập Trình React Native Từ Cơ Bản Đến Nâng Cao',
    author: 'Nguyễn Văn A',
    price: '150.000 đ',
    image: 'https://via.placeholder.com/80x110/312E81/FFFFFF?text=Book+1',
  },
  {
    id: '2',
    title: 'Cấu Trúc Dữ Liệu Và Giải Thuật Với JavaScript',
    author: 'Trần Thị B',
    price: '200.000 đ',
    image: 'https://via.placeholder.com/80x110/3730A3/FFFFFF?text=Book+2',
  },
  {
    id: '3',
    title: 'Thiết Kế Giao Diện Mobile UX/UI',
    author: 'Lê Văn C',
    price: '180.000 đ',
    image: 'https://via.placeholder.com/80x110/4338CA/FFFFFF?text=Book+3',
  },
  {
    id: '4',
    title: 'Học Nhanh Expo Framework Trong 7 Ngày',
    author: 'Phạm Hoàng D',
    price: '120.000 đ',
    image: 'https://via.placeholder.com/80x110/4F46E5/FFFFFF?text=Book+4',
  },
  {
    id: '5',
    title: 'Tối Ưu Hiệu Năng Ứng Dụng Di Động',
    author: 'Đặng Quốc E',
    price: '220.000 đ',
    image: 'https://via.placeholder.com/80x110/6366F1/FFFFFF?text=Book+5',
  },
];

export default function BookListChallenge() {
  return (
    <View style={styles.container}>
      <Header />
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {sampleBooks.map((book) => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            price={book.price}
            image={book.image}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 12,
  },
});