import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

const bookDetail = {
  title: 'Lập Trình React Native Từ Cơ Bản Đến Nâng Cao',
  author: 'Nguyễn Văn A',
  price: '150.000 đ',
  originalPrice: '190.000 đ',
  image: 'https://via.placeholder.com/300x400/312E81/FFFFFF?text=Book+Cover',
  description:
    'Cuốn sách này giúp bạn nắm vững kiến thức từ nền tảng đến chuyên sâu về React Native, Flexbox layout, State Management, Navigation, và tích hợp các API phổ biến. Được thiết kế tối ưu cho sinh viên và lập trình viên muốn xây dựng ứng dụng di động đa nền tảng một cách nhanh chóng và hiệu quả nhất.\n\nNội dung chính bao gồm:\n- Tổng quan về React Native & Expo Framework\n- Xây dựng Giao diện linh hoạt với Flexbox & Absolute Positioning\n- Tương tác dữ liệu và Quản lý State\n- Tối ưu hiệu năng và Đóng gói ứng dụng lên App Store/Google Play.',
};

export default function BookDetailScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* SCROLLVIEW BÊN TRONG (Chứa Ảnh bìa, Tên, Tác giả, Giá và Mô tả) */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Ảnh bìa lớn ở phía trên (Căn giữa) */}
          <Image source={{ uri: bookDetail.image }} style={styles.coverImage} />

          {/* Tên sách & Tác giả */}
          <Text style={styles.bookTitle}>{bookDetail.title}</Text>
          <Text style={styles.bookAuthor}>Tác giả: {bookDetail.author}</Text>

          {/* Giá sách */}
          <View style={styles.priceContainer}>
            <Text style={styles.bookPrice}>{bookDetail.price}</Text>
            <Text style={styles.originalPrice}>{bookDetail.originalPrice}</Text>
          </View>

          {/* Phần mô tả dài */}
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionTitle}>Mô tả sản phẩm</Text>
            <Text style={styles.descriptionText}>{bookDetail.description}</Text>
          </View>
        </ScrollView>

        {/* THANH 'THÊM VÀO GIỎ' CỐ ĐỊNH DƯỚI CÙNG (Nằm ngoài ScrollView) */}
        <View style={styles.bottomBar}>
          <View style={styles.totalPriceWrapper}>
            <Text style={styles.totalLabel}>Tạm tính</Text>
            <Text style={styles.totalPrice}>{bookDetail.price}</Text>
          </View>

          <TouchableOpacity style={styles.addToCartButton} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Thêm vào giỏ</Text>
          </TouchableOpacity>
        </View>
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
    backgroundColor: '#F9FAFB',
  },

  // 1. ScrollView Styles
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  coverImage: {
    width: '60%',
    aspectRatio: 3 / 4, // Tỉ lệ ảnh chuẩn giúp giữ kích thước cân đối
    alignSelf: 'center', // Căn giữa ảnh bìa lớn
    borderRadius: 8,
    marginBottom: 16,
  },
  bookTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 6,
  },
  bookAuthor: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  bookPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#16A34A',
  },
  originalPrice: {
    fontSize: 14,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  descriptionContainer: {
    marginTop: 4,
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#4B5563',
  },

  // 2. Bottom Bar Styles (Cố định ở đáy)
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  totalPriceWrapper: {
    justifyContent: 'center',
  },
  totalLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#16A34A',
  },
  addToCartButton: {
    backgroundColor: '#4338CA',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});