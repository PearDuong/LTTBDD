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
import CustomTabBar from '../components/CustomTabBar';

// Dữ liệu mẫu giỏ hàng
const initialCartItems = [
  {
    id: '1',
    title: 'Lập Trình React Native Từ Cơ Bản Đến Nâng Cao',
    price: 150000,
    quantity: 1,
    image: 'https://via.placeholder.com/100x100/312E81/FFFFFF?text=Book+1',
  },
  {
    id: '2',
    title: 'Cấu Trúc Dữ Liệu JavaScript',
    price: 200000,
    quantity: 2,
    image: 'https://via.placeholder.com/100x100/3730A3/FFFFFF?text=Book+2',
  },
  {
    id: '3',
    title: 'Thiết Kế UX/UI Mobile',
    price: 180000,
    quantity: 1,
    image: 'https://via.placeholder.com/100x100/4338CA/FFFFFF?text=Book+3',
  },
  {
    id: '4',
    title: 'Học Nhanh Expo Framework',
    price: 120000,
    quantity: 3,
    image: 'https://via.placeholder.com/100x100/4F46E5/FFFFFF?text=Book+4',
  },
  {
    id: '5',
    title: 'Tối Ưu Hiệu Năng App React Native',
    price: 220000,
    quantity: 1,
    image: 'https://via.placeholder.com/100x100/6366F1/FFFFFF?text=Book+5',
  },
];

export default function CartScreen() {
  const [cartItems, setCartItems] = useState(initialCartItems);

  // Tăng/giảm số lượng
  const updateQuantity = (id, delta) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  // Tính tổng tiền
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mainContainer}>
        {/* VÙNG 1: NỘI DUNG CUỘN Ở GIỮA (ScrollView flex: 1) */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.screenTitle}>Giỏ hàng của tôi</Text>

          {cartItems.map((item) => (
            <View key={item.id} style={styles.cartRow}>
              {/* 1. Ảnh nhỏ cố định */}
              <Image source={{ uri: item.image }} style={styles.thumbImage} />

              {/* 2. Tên + Số lượng (flex: 1) */}
              <View style={styles.infoContainer}>
                <Text style={styles.itemTitle} numberOfLines={2}>
                  {item.title}
                </Text>

                {/* Bộ điều chỉnh số lượng */}
                <View style={styles.quantityContainer}>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => updateQuantity(item.id, -1)}
                  >
                    <Text style={styles.qtyBtnText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.qtyText}>SL: {item.quantity}</Text>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => updateQuantity(item.id, 1)}
                  >
                    <Text style={styles.qtyBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* 3. Giá tiền với width cố định */}
              <View style={styles.priceContainer}>
                <Text style={styles.itemPrice}>
                  {(item.price * item.quantity).toLocaleString('vi-VN')} đ
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* VÙNG 2: THANH TỔNG TIỀN + NÚT THANH TOÁN (Cố định ngay trên Tab Bar) */}
        <View style={styles.checkoutBar}>
          <View style={styles.totalInfo}>
            <Text style={styles.totalLabel}>Tổng tiền:</Text>
            <Text style={styles.totalAmount}>
              {totalPrice.toLocaleString('vi-VN')} đ
            </Text>
          </View>

          <TouchableOpacity style={styles.checkoutButton} activeOpacity={0.8}>
            <Text style={styles.checkoutButtonText}>Thanh toán</Text>
          </TouchableOpacity>
        </View>

        {/* VÙNG 3: TAB BAR CỐ ĐỊNH Ở ĐÁY MÀN HÌNH */}
        <CustomTabBar />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  // Main container dùng Flexbox dọc chia 3 phần rõ ràng
  mainContainer: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },

  // --- VÙNG 1: ScrollView ---
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  screenTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1F2937',
  },
  // Mỗi dòng sản phẩm dạng Row
  cartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  // Ảnh cố định kích thước
  thumbImage: {
    width: 60,
    height: 60,
    borderRadius: 6,
    backgroundColor: '#E5E7EB',
  },
  // Tên + số lượng chiếm phần lớn không gian (flex: 1)
  infoContainer: {
    flex: 1,
    marginHorizontal: 12,
    justifyContent: 'center',
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qtyBtn: {
    width: 22,
    height: 22,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyBtnText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#374151',
  },
  qtyText: {
    fontSize: 12,
    color: '#4B5563',
    marginHorizontal: 8,
  },
  // Khối giá có width cố định
  priceContainer: {
    width: 90,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  itemPrice: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#16A34A',
  },

  // --- VÙNG 2: Thanh Tổng tiền & Thanh toán ---
  checkoutBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  totalInfo: {
    justifyContent: 'center',
  },
  totalLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  totalAmount: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#DC2626',
    marginTop: 2,
  },
  checkoutButton: {
    backgroundColor: '#4338CA',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  checkoutButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});