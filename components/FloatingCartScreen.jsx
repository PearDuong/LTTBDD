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
    badge: '-20%',
    image: 'https://via.placeholder.com/150x200/312E81/FFFFFF?text=Book+1',
  },
  {
    id: '2',
    title: 'Cấu Trúc Dữ Liệu JavaScript',
    price: '200.000 đ',
    badge: 'Mới',
    image: 'https://via.placeholder.com/150x200/3730A3/FFFFFF?text=Book+2',
  },
  {
    id: '3',
    title: 'Thiết Kế UX/UI Mobile',
    price: '180.000 đ',
    badge: '-15%',
    image: 'https://via.placeholder.com/150x200/4338CA/FFFFFF?text=Book+3',
  },
  {
    id: '4',
    title: 'Học Nhanh Expo Framework',
    price: '120.000 đ',
    badge: '-30%',
    image: 'https://via.placeholder.com/150x200/4F46E5/FFFFFF?text=Book+4',
  },
  {
    id: '5',
    title: 'Tối Ưu Hiệu Năng App',
    price: '220.000 đ',
    badge: 'Mới',
    image: 'https://via.placeholder.com/150x200/6366F1/FFFFFF?text=Book+5',
  },
  {
    id: '6',
    title: 'Lập Trình Fullstack Nodejs',
    price: '190.000 đ',
    badge: '-10%',
    image: 'https://via.placeholder.com/150x200/4338CA/FFFFFF?text=Book+6',
  },
];

export default function FloatingCartScreen() {
  const [cartCount, setCartCount] = useState(4);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <View style={styles.screenContainer}>
      {/* Danh sách cuộn dạng lưới sách 2 cột */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerTitle}>Thử thách giờ 3: Book Grid & Cart</Text>

        <View style={styles.gridContainer}>
          {sampleBooks.map((book) => (
            <TouchableOpacity
              key={book.id}
              style={styles.card}
              activeOpacity={0.8}
              onPress={handleAddToCart}
            >
              {/* Container chứa ảnh + Badge absolute */}
              <View style={styles.imageWrapper}>
                <Image source={{ uri: book.image }} style={styles.coverImage} />
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{book.badge}</Text>
                </View>
              </View>

              {/* Thông tin tên và giá phía dưới */}
              <View style={styles.infoBox}>
                <Text style={styles.bookTitle} numberOfLines={1}>
                  {book.title}
                </Text>
                <Text style={styles.bookPrice}>{book.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Floating Cart Button (Nút giỏ hàng nổi góc dưới - phải) */}
      <TouchableOpacity style={styles.floatingCartBtn} activeOpacity={0.8}>
        <Text style={styles.cartBtnText}>Giỏ hàng</Text>

        {/* Badge đếm số lượng giỏ hàng */}
        <View style={styles.cartBadge}>
          <Text style={styles.cartBadgeText}>{cartCount}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  // Container chính có flex: 1 và position: 'relative' để cố định nút giỏ hàng nổi
  screenContainer: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#F3F4F6',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 90, // Chừa khoảng trống phía dưới để không bị nút giỏ hàng đè mất thông tin
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#1F2937',
  },
  // Lưới 2 cột dùng Flexbox
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  // Wrapper ảnh làm containing block cho Badge giảm giá
  imageWrapper: {
    position: 'relative',
    width: '100%',
  },
  coverImage: {
    width: '100%',
    aspectRatio: 3 / 4, // Tỉ lệ ảnh chuẩn giúp badge không bị lệch khi đổi kích thước
    backgroundColor: '#E5E7EB',
  },
  badge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#EF4444',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  infoBox: {
    padding: 8,
  },
  bookTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  bookPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#16A34A',
    marginTop: 4,
  },

  // Style cho Nút giỏ hàng nổi (Floating Button)
  floatingCartBtn: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 64,
    height: 64,
    borderRadius: 32, // width / 2 để tạo hình tròn chuẩn
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
  },
  cartBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  // Badge hiển thị số lượng giỏ hàng đè góc trên-phải của nút tròn
  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#EF4444',
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
});