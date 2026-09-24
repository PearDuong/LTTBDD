import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/* ==========================================================================
   COMPONENT CHUNG: CUSTOM TAB BAR (Bài tập 1: Thanh Tab Bar dưới cùng)
   ========================================================================== */
const tabItems = [
  { key: 'home', label: 'Trang chủ', activeIcon: 'home', inactiveIcon: 'home-outline' },
  { key: 'category', label: 'Danh mục', activeIcon: 'grid', inactiveIcon: 'grid-outline' },
  { key: 'cart', label: 'Giỏ hàng', activeIcon: 'cart', inactiveIcon: 'cart-outline' },
  { key: 'profile', label: 'Tài khoản', activeIcon: 'person', inactiveIcon: 'person-outline' },
];

function CustomTabBar({ activeTabKey = 'home', onSelectTab }) {
  const [activeTab, setActiveTab] = useState(activeTabKey);

  const handlePress = (key) => {
    setActiveTab(key);
    if (onSelectTab) onSelectTab(key);
  };

  return (
    <View style={tabStyles.tabBarContainer}>
      {tabItems.map((item) => {
        const isActive = activeTab === item.key;
        return (
          <TouchableOpacity
            key={item.key}
            style={tabStyles.tabItem}
            activeOpacity={0.7}
            onPress={() => handlePress(item.key)}
          >
            <Ionicons
              name={isActive ? item.activeIcon : item.inactiveIcon}
              size={22}
              color={isActive ? '#4338CA' : '#6B7280'}
            />
            <Text style={[tabStyles.tabLabel, isActive && tabStyles.tabLabelActive]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const tabStyles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    elevation: 8,
  },
  tabItem: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 4,
  },
  tabLabelActive: {
    color: '#4338CA',
    fontWeight: 'bold',
  },
});

/* ==========================================================================
   DỮ LIỆU MAU DÙNG CHUNG
   ========================================================================== */
const categoriesData = ['Văn học', 'Kinh tế', 'Thiếu nhi', 'Kỹ năng sống', 'Truyện tranh', 'Ngoại ngữ'];

const sampleBooksData = [
  { id: '1', title: 'Lập Trình React Native Từ Cơ Bản Đến Nâng Cao', price: '150.000 đ', badge: '-20%', badgeType: 'sale', image: 'https://via.placeholder.com/150x200/312E81/FFFFFF?text=Book+1' },
  { id: '2', title: 'Cấu Trúc Dữ Liệu JavaScript', price: '200.000 đ', badge: 'Mới', badgeType: 'new', image: 'https://via.placeholder.com/150x200/3730A3/FFFFFF?text=Book+2' },
  { id: '3', title: 'Thiết Kế UX/UI Mobile', price: '180.000 đ', badge: '-15%', badgeType: 'sale', image: 'https://via.placeholder.com/150x200/4338CA/FFFFFF?text=Book+3' },
  { id: '4', title: 'Học Nhanh Expo Framework', price: '120.000 đ', badge: '-30%', badgeType: 'sale', image: 'https://via.placeholder.com/150x200/4F46E5/FFFFFF?text=Book+4' },
];

/* ==========================================================================
   1. BÀI TẬP 1: HEADER UNG DUNG BOOKSTORE
   ========================================================================== */
function HeaderDemo() {
  return (
    <View style={headerStyles.container}>
      <View style={headerStyles.header}>
        <Text style={headerStyles.title}>BookStore</Text>
      </View>
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 14, color: '#4B5563' }}>Đây là Header ứng dụng BookStore tĩnh, hiển thị chữ ở chính giữa thanh tiêu đề[cite: 10].</Text>
      </View>
    </View>
  );
}

const headerStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  header: { height: 56, backgroundColor: '#1E1B4B', justifyContent: 'center', alignItems: 'center' },
  title: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});

/* ==========================================================================
   2. BÀI TẬP 2: THE SACH (BOOK CARD) DON
   ========================================================================== */
function BookCardDemo() {
  const book = sampleBooksData[0];
  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: '#F3F4F6', alignItems: 'center' }}>
      <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 16 }}>Thẻ sách đơn độc lập[cite: 10]:</Text>
      <View style={cardStyles.card}>
        <Image source={{ uri: book.image }} style={cardStyles.cover} />
        <View style={cardStyles.info}>
          <Text style={cardStyles.title} numberOfLines={2}>{book.title}</Text>
          <Text style={cardStyles.price}>{book.price}</Text>
        </View>
      </View>
    </View>
  );
}

const cardStyles = StyleSheet.create({
  card: { width: 160, backgroundColor: '#FFF', borderRadius: 8, overflow: 'hidden', borderWidth: 1, borderColor: '#E5E7EB', elevation: 3 },
  cover: { width: '100%', aspectRatio: 3 / 4 },
  info: { padding: 8 },
  title: { fontSize: 13, fontWeight: 'bold', color: '#1F2937' },
  price: { fontSize: 12, color: '#16A34A', marginTop: 4, fontWeight: 'bold' },
});

/* ==========================================================================
   3. BÀI TẬP 1: DANH SACH DANH MUC DANG CHIP (CATEGORY CHIPS)
   ========================================================================== */
function CategoryChipsDemo() {
  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#F3F4F6' }}>
      <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 12 }}>Danh mục dạng chip (cuộn ngang & xuống dòng)[cite: 10]:</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {categoriesData.map((item, idx) => (
          <TouchableOpacity key={idx} style={chipStyles.chip}>
            <Text style={chipStyles.chipText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const chipStyles = StyleSheet.create({
  chip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#4338CA', backgroundColor: '#FFF' },
  chipText: { fontSize: 13, color: '#4338CA', fontWeight: '500' },
});

/* ==========================================================================
   4. BÀI TẬP 2: LUOI SAN PHAM 2 COT (BOOK GRID)
   ========================================================================== */
function BookGridDemo() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F3F4F6' }} contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 12 }}>Lưới sản phẩm 2 cột[cite: 10]:</Text>
      <View style={gridStyles.gridContainer}>
        {sampleBooksData.map((book) => (
          <View key={book.id} style={gridStyles.card}>
            <Image source={{ uri: book.image }} style={gridStyles.coverImage} />
            <View style={gridStyles.infoBox}>
              <Text style={gridStyles.bookTitle} numberOfLines={1}>{book.title}</Text>
              <Text style={gridStyles.bookPrice}>{book.price}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const gridStyles = StyleSheet.create({
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', marginBottom: 16, backgroundColor: '#FFF', borderRadius: 8, overflow: 'hidden', borderWidth: 1, borderColor: '#E5E7EB' },
  coverImage: { width: '100%', aspectRatio: 3 / 4 },
  infoBox: { padding: 8 },
  bookTitle: { fontSize: 13, fontWeight: 'bold', color: '#1F2937' },
  bookPrice: { fontSize: 12, color: '#16A34A', marginTop: 4, fontWeight: 'bold' },
});

/* ==========================================================================
   5. BÀI TẬP 1: BADGE GIAM GIA / NHAN 'MOI' TREN BIA SACH
   ========================================================================== */
function BadgeDemo() {
  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: '#F3F4F6', alignItems: 'center' }}>
      <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 16 }}>Thẻ sách có Badge Giảm giá & Nhãn 'Mới'[cite: 10]:</Text>
      <View style={{ flexDirection: 'row', gap: 16 }}>
        {/* Card 1: Badge Giảm giá */}
        <View style={badgeStyles.card}>
          <View style={[badgeStyles.badge, { backgroundColor: '#EF4444' }]}>
            <Text style={badgeStyles.badgeText}>-20%</Text>
          </View>
          <Image source={{ uri: sampleBooksData[0].image }} style={badgeStyles.cover} />
          <View style={badgeStyles.info}>
            <Text style={badgeStyles.title} numberOfLines={1}>{sampleBooksData[0].title}</Text>
            <Text style={badgeStyles.price}>{sampleBooksData[0].price}</Text>
          </View>
        </View>

        {/* Card 2: Nhãn Mới */}
        <View style={badgeStyles.card}>
          <View style={[badgeStyles.badge, { backgroundColor: '#10B981' }]}>
            <Text style={badgeStyles.badgeText}>Mới</Text>
          </View>
          <Image source={{ uri: sampleBooksData[1].image }} style={badgeStyles.cover} />
          <View style={badgeStyles.info}>
            <Text style={badgeStyles.title} numberOfLines={1}>{sampleBooksData[1].title}</Text>
            <Text style={badgeStyles.price}>{sampleBooksData[1].price}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const badgeStyles = StyleSheet.create({
  card: { width: 140, backgroundColor: '#FFF', borderRadius: 8, overflow: 'hidden', borderWidth: 1, borderColor: '#E5E7EB', position: 'relative' },
  cover: { width: '100%', aspectRatio: 3 / 4 },
  info: { padding: 8 },
  title: { fontSize: 12, fontWeight: 'bold', color: '#1F2937' },
  price: { fontSize: 12, color: '#16A34A', marginTop: 2, fontWeight: 'bold' },
  badge: { position: 'absolute', top: 6, left: 6, zIndex: 10, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
});

/* ==========================================================================
   6. BÀI TẬP 2: NUT GIO HANG NOI (FLOATING CART BUTTON)
   ========================================================================== */
function FloatingCartDemo() {
  const [count, setCount] = useState(3);
  return (
    <View style={{ flex: 1, backgroundColor: '#F3F4F6', position: 'relative', padding: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Nút Giỏ hàng Nổi (Floating Action Button) ở góc dưới[cite: 10]:</Text>
      <TouchableOpacity style={floatingStyles.btn} onPress={() => setCount(count + 1)}>
        <Ionicons name="cart" size={24} color="#FFF" />
        <View style={floatingStyles.badge}>
          <Text style={{ color: '#FFF', fontSize: 10, fontWeight: 'bold' }}>{count}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const floatingStyles = StyleSheet.create({
  btn: { position: 'absolute', bottom: 24, right: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: '#3B82F6', justifyContent: 'center', alignItems: 'center', elevation: 6 },
  badge: { position: 'absolute', top: -2, right: -2, backgroundColor: '#EF4444', minWidth: 20, height: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
});

/* ==========================================================================
   7. BÀI TẬP 1: MAN HINH TRANG CHU BOOKSTORE HOAN CHINH
   ========================================================================== */
function HomeScreen() {
  const [cartCount, setCartCount] = useState(4);

  return (
    <View style={{ flex: 1, backgroundColor: '#F3F4F6', position: 'relative' }}>
      {/* Header */}
      <View style={headerStyles.header}>
        <Text style={headerStyles.title}>BookStore</Text>
      </View>

      {/* Content */}
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, paddingBottom: 90 }}>
        <Text style={{ fontSize: 15, fontWeight: 'bold', marginBottom: 10, color: '#1F2937' }}>Danh mục sản phẩm</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {categoriesData.map((item, idx) => (
            <TouchableOpacity key={idx} style={chipStyles.chip}>
              <Text style={chipStyles.chipText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={{ fontSize: 15, fontWeight: 'bold', marginBottom: 10, color: '#1F2937' }}>Sách nổi bật</Text>
        <View style={gridStyles.gridContainer}>
          {sampleBooksData.map((book) => (
            <TouchableOpacity key={book.id} style={gridStyles.card} onPress={() => setCartCount(cartCount + 1)}>
              <View style={[badgeStyles.badge, { backgroundColor: book.badgeType === 'sale' ? '#EF4444' : '#10B981' }]}>
                <Text style={badgeStyles.badgeText}>{book.badge}</Text>
              </View>
              <Image source={{ uri: book.image }} style={gridStyles.coverImage} />
              <View style={gridStyles.infoBox}>
                <Text style={gridStyles.bookTitle} numberOfLines={1}>{book.title}</Text>
                <Text style={gridStyles.bookPrice}>{book.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Floating Button */}
      <TouchableOpacity style={floatingStyles.btn}>
        <Ionicons name="cart" size={24} color="#FFF" />
        <View style={floatingStyles.badge}>
          <Text style={{ color: '#FFF', fontSize: 10, fontWeight: 'bold' }}>{cartCount}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

/* ==========================================================================
   8. BÀI TẬP 2: MAN HINH CHI TIET SACH (BOOK DETAIL)
   ========================================================================== */
function BookDetailScreen() {
  return (
    <View style={detailStyles.container}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16 }} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: 'https://via.placeholder.com/300x400/312E81/FFFFFF?text=Book+Cover' }} style={detailStyles.coverImage} />
        <Text style={detailStyles.bookTitle}>Lập Trình React Native Từ Cơ Bản Đến Nâng Cao</Text>
        <Text style={detailStyles.bookAuthor}>Tác giả: Lê Văn Dương</Text>
        <Text style={detailStyles.bookPrice}>150.000 đ</Text>
        <Text style={detailStyles.descriptionTitle}>Mô tả sản phẩm</Text>
        <Text style={detailStyles.descriptionText}>
          Cuốn sách này giúp bạn nắm vững kiến thức từ nền tảng đến chuyên sâu về React Native, Flexbox layout, State Management, Navigation... Đảm bảo ứng dụng hiển thị mượt mà trên cả iOS và Android[cite: 12].
        </Text>
      </ScrollView>

      {/* Bottom Fixed Bar */}
      <View style={detailStyles.bottomBar}>
        <Text style={detailStyles.bookPrice}>150.000 đ</Text>
        <TouchableOpacity style={detailStyles.addToCartButton}>
          <Text style={{ color: '#FFF', fontWeight: 'bold' }}>Thêm vào giỏ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const detailStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  coverImage: { width: '60%', aspectRatio: 3 / 4, alignSelf: 'center', borderRadius: 8, marginBottom: 16 },
  bookTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 6, color: '#1F2937' },
  bookAuthor: { fontSize: 14, color: '#6B7280', marginBottom: 12 },
  bookPrice: { fontSize: 18, fontWeight: 'bold', color: '#16A34A' },
  descriptionTitle: { fontSize: 15, fontWeight: 'bold', marginBottom: 8, color: '#1F2937', marginTop: 12 },
  descriptionText: { fontSize: 14, lineHeight: 22, color: '#4B5563' },
  bottomBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderTopWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFF' },
  addToCartButton: { backgroundColor: '#4338CA', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
});

/* ==========================================================================
   9. BÀI TẬP 1: THANH TAB BAR DUOI CUNG (GIAO DIEN TINH)
   ========================================================================== */
function TabBarDemoScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#F3F4F6' }}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 16, color: '#1F2937' }}>Màn hình Minh họa Tab Bar</Text>
        {Array.from({ length: 8 }).map((_, i) => (
          <View key={i} style={{ backgroundColor: '#FFF', padding: 16, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#E5E7EB' }}>
            <Text style={{ color: '#374151' }}>Mục nội dung mẫu #{i + 1}</Text>
          </View>
        ))}
      </ScrollView>
      <CustomTabBar />
    </View>
  );
}

/* ==========================================================================
   10. BÀI TẬP 2: MAN HINH GIO HANG (CART SCREEN)
   ========================================================================== */
const initialCart = [
  { id: '1', title: 'Lập Trình React Native', price: 150000, quantity: 1, image: 'https://via.placeholder.com/100x100/312E81/FFFFFF?text=Book+1' },
  { id: '2', title: 'Cấu Trúc Dữ Liệu JavaScript', price: 200000, quantity: 2, image: 'https://via.placeholder.com/100x100/3730A3/FFFFFF?text=Book+2' },
  { id: '3', title: 'Thiết Kế UX/UI Mobile', price: 180000, quantity: 1, image: 'https://via.placeholder.com/100x100/4338CA/FFFFFF?text=Book+3' },
];

function CartScreen() {
  const [cartItems, setCartItems] = useState(initialCart);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <View style={{ flex: 1, backgroundColor: '#F3F4F6' }}>
      {/* 1. Danh sách sản phẩm cuộn được */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 16, color: '#1F2937' }}>Giỏ hàng của tôi</Text>
        {cartItems.map((item) => (
          <View key={item.id} style={cartStyles.cartRow}>
            <Image source={{ uri: item.image }} style={{ width: 60, height: 60, borderRadius: 6, backgroundColor: '#E5E7EB' }} />
            <View style={{ flex: 1, marginHorizontal: 12 }}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: '#1F2937' }}>{item.title}</Text>
              <Text style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>SL: {item.quantity}</Text>
            </View>
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#16A34A', width: 85, textAlign: 'right' }}>
              {(item.price * item.quantity).toLocaleString('vi-VN')} đ
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* 2. Thanh Tổng tiền + Thanh toán cố định ngay trên Tab Bar */}
      <View style={cartStyles.checkoutBar}>
        <View>
          <Text style={{ fontSize: 12, color: '#6B7280' }}>Tổng tiền:</Text>
          <Text style={{ fontSize: 17, fontWeight: 'bold', color: '#DC2626', marginTop: 2 }}>
            {totalPrice.toLocaleString('vi-VN')} đ
          </Text>
        </View>
        <TouchableOpacity style={{ backgroundColor: '#4338CA', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 }}>
          <Text style={{ color: '#FFF', fontWeight: 'bold' }}>Thanh toán</Text>
        </TouchableOpacity>
      </View>

      {/* 3. Tab Bar cố định ở đáy */}
      <CustomTabBar activeTabKey="cart" />
    </View>
  );
}

const cartStyles = StyleSheet.create({
  cartRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', padding: 12, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#E5E7EB' },
  checkoutBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#FFF', borderTopWidth: 1, borderColor: '#E5E7EB' },
});

/* ==========================================================================
   APP CHÍNH: QUẢN LÝ ĐIỀU HƯỚNG TẤT CẢ 10 BÀI TẬP
   ========================================================================== */
export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'header':
        return <HeaderDemo />;
      case 'card':
        return <BookCardDemo />;
      case 'chips':
        return <CategoryChipsDemo />;
      case 'grid':
        return <BookGridDemo />;
      case 'badge':
        return <BadgeDemo />;
      case 'floating':
        return <FloatingCartDemo />;
      case 'home':
        return <HomeScreen />;
      case 'detail':
        return <BookDetailScreen />;
      case 'tabbar':
        return <TabBarDemoScreen />;
      case 'cart':
        return <CartScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#111827" />

      {/* Thanh Menu điều hướng ngang phía trên */}
      <View style={styles.menuContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.menuScroll}>
          <TouchableOpacity style={[styles.menuBtn, activeTab === 'home' && styles.activeMenuBtn]} onPress={() => setActiveTab('home')}>
            <Text style={[styles.menuText, activeTab === 'home' && styles.activeMenuText]}>Màn Trang Chủ</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuBtn, activeTab === 'detail' && styles.activeMenuBtn]} onPress={() => setActiveTab('detail')}>
            <Text style={[styles.menuText, activeTab === 'detail' && styles.activeMenuText]}>Màn Chi Tiết</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuBtn, activeTab === 'cart' && styles.activeMenuBtn]} onPress={() => setActiveTab('cart')}>
            <Text style={[styles.menuText, activeTab === 'cart' && styles.activeMenuText]}>Màn Giỏ Hàng</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuBtn, activeTab === 'tabbar' && styles.activeMenuBtn]} onPress={() => setActiveTab('tabbar')}>
            <Text style={[styles.menuText, activeTab === 'tabbar' && styles.activeMenuText]}>Tab Bar Tĩnh</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuBtn, activeTab === 'header' && styles.activeMenuBtn]} onPress={() => setActiveTab('header')}>
            <Text style={[styles.menuText, activeTab === 'header' && styles.activeMenuText]}>BT1: Header</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuBtn, activeTab === 'card' && styles.activeMenuBtn]} onPress={() => setActiveTab('card')}>
            <Text style={[styles.menuText, activeTab === 'card' && styles.activeMenuText]}>BT2: Book Card</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuBtn, activeTab === 'chips' && styles.activeMenuBtn]} onPress={() => setActiveTab('chips')}>
            <Text style={[styles.menuText, activeTab === 'chips' && styles.activeMenuText]}>BT1: Chips</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuBtn, activeTab === 'grid' && styles.activeMenuBtn]} onPress={() => setActiveTab('grid')}>
            <Text style={[styles.menuText, activeTab === 'grid' && styles.activeMenuText]}>BT2: Grid</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuBtn, activeTab === 'badge' && styles.activeMenuBtn]} onPress={() => setActiveTab('badge')}>
            <Text style={[styles.menuText, activeTab === 'badge' && styles.activeMenuText]}>BT1: Badge</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuBtn, activeTab === 'floating' && styles.activeMenuBtn]} onPress={() => setActiveTab('floating')}>
            <Text style={[styles.menuText, activeTab === 'floating' && styles.activeMenuText]}>BT2: Floating Btn</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Hiển thị màn hình/component tương ứng */}
      <View style={{ flex: 1 }}>{renderContent()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#111827' },
  menuContainer: { backgroundColor: '#1F2937', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#374151' },
  menuScroll: { paddingHorizontal: 12, gap: 8 },
  menuBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: '#374151' },
  activeMenuBtn: { backgroundColor: '#4338CA' },
  menuText: { fontSize: 12, fontWeight: '600', color: '#9CA3AF' },
  activeMenuText: { color: '#FFFFFF' },
});