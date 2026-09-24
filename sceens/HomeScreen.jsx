import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

// --- DATA MẪU ---
const categories = [
  'Văn học',
  'Kinh tế',
  'Thiếu nhi',
  'Kỹ năng sống',
  'Truyện tranh',
  'Ngoại ngữ',
  'Lịch sử',
];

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

export default function HomeScreen() {
  const [cartCount, setCartCount] = useState(4);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* 1. HEADER (Cố định, nằm ngoài ScrollView) */}
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>BookStore</Text>
        </View>

        {/* 2. SCROLLVIEW (Chứa Category Chips + Book Grid) */}
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Section: Category Chips */}
          <View style={styles.chipsSection}>
            <Text style={styles.sectionTitle}>Category Chips</Text>
            <View style={styles.chipsContainer}>
              {categories.map((item, index) => (
                <TouchableOpacity key={index} style={styles.chip} activeOpacity={0.7}>
                  <Text style={styles.chipText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Section: Book Grid */}
          <View style={styles.gridSection}>
            <Text style={styles.sectionTitle}>Book Grid</Text>
            <View style={styles.gridContainer}>
              {sampleBooks.map((book) => (
                <TouchableOpacity
                  key={book.id}
                  style={styles.card}
                  activeOpacity={0.8}
                  onPress={handleAddToCart}
                >
                  <View style={styles.imageWrapper}>
                    <Image source={{ uri: book.image }} style={styles.coverImage} />
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{book.badge}</Text>
                    </View>
                  </View>

                  <View style={styles.infoBox}>
                    <Text style={styles.bookTitle} numberOfLines={1}>
                      {book.title}
                    </Text>
                    <Text style={styles.bookPrice}>{book.price}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* 3. FLOATING CART BUTTON (Position: absolute, cùng cấp với ScrollView) */}
        <TouchableOpacity style={styles.floatingCartBtn} activeOpacity={0.8}>
          <Text style={styles.cartBtnText}>Giỏ hàng</Text>
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{cartCount}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#F3F4F6',
  },

  // 1. Header Styles
  headerContainer: {
    height: 56,
    backgroundColor: '#1E1B4B',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    zIndex: 10,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // 2. ScrollView Styles
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 90, // Đủ lớn để nút giỏ hàng không che phần tử cuối
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1F2937',
  },

  // Chips Styles
  chipsSection: {
    marginBottom: 20,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignContent: 'flex-start',
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#4338CA',
    backgroundColor: '#FFFFFF',
  },
  chipText: {
    fontSize: 13,
    color: '#4338CA',
    fontWeight: '500',
  },

  // Grid Styles
  gridSection: {},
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
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  imageWrapper: {
    position: 'relative',
    width: '100%',
  },
  coverImage: {
    width: '100%',
    aspectRatio: 3 / 4,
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

  // 3. Floating Cart Button Styles
  floatingCartBtn: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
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
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },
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