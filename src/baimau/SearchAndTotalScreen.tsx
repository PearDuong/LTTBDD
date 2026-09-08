import React, { memo, useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from 'react-native';

type Product = {
  id: string;
  name: string;
  price: number;
};

type ProductItemProps = {
  item: Product;
  onSelect: (product: Product) => void;
};

// Mở rộng: Sử dụng React.memo để tối ưu component hiển thị từng sản phẩm
const ProductItem = memo(function ProductItem({ item, onSelect }: ProductItemProps) {
  return (
    <View style={styles.itemContainer}>
      <Button
        title={`${item.name} - ${item.price.toLocaleString('vi-VN')}đ`}
        onPress={() => onSelect(item)}
      />
    </View>
  );
});

// Chuyển mảng sản phẩm ra ngoài component để tránh tạo mới sau mỗi lần render
const PRODUCTS: Product[] = [
  { id: '1', name: 'Áo thun', price: 200000 },
  { id: '2', name: 'Quần jean', price: 450000 },
  { id: '3', name: 'Giày thể thao', price: 800000 },
];

export default function SearchAndTotalScreen() {
  const [keyword, setKeyword] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null); // Mở rộng: Sắp xếp giá

  // Bước 3: Dùng useMemo để lọc sản phẩm theo từ khóa
  const filteredProducts = useMemo(() => {
    const result = PRODUCTS.filter(product =>
      product.name.toLowerCase().includes(keyword.trim().toLowerCase())
    );

    // Mở rộng: Sắp xếp giá tăng dần hoặc giảm dần nếu có chọn
    if (sortOrder === 'asc') {
      return [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'desc') {
      return [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [keyword, sortOrder]);

  // Bước 4: Dùng useMemo để tính tổng giá các sản phẩm đang hiển thị
  const totalPrice = useMemo(() => {
    return filteredProducts.reduce(
      (total, product) => total + product.price,
      0
    );
  }, [filteredProducts]);

  // Bước 5: Tạo hàm chọn sản phẩm bằng useCallback
  const handleSelect = useCallback((product: Product) => {
    console.log('Đã chọn:', product.name);
  }, []);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={keyword}
        onChangeText={setKeyword}
        placeholder="Tìm kiếm sản phẩm..."
        placeholderTextColor="#888"
      />

      {/* Mở rộng: Nút sắp xếp giá */}
      <View style={styles.sortContainer}>
        <Button 
          title={`Giá tăng dần ${sortOrder === 'asc' ? '✓' : ''}`} 
          onPress={() => setSortOrder('asc')} 
        />
        <Button 
          title={`Giá giảm dần ${sortOrder === 'desc' ? '✓' : ''}`} 
          onPress={() => setSortOrder('desc')} 
        />
        <Button 
          title="Mặc định" 
          color="#888"
          onPress={() => setSortOrder(null)} 
        />
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ProductItem item={item} onSelect={handleSelect} />
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Không tìm thấy sản phẩm</Text>}
      />

      <Text style={styles.totalText}>
        Tổng giá: {totalPrice.toLocaleString('vi-VN')}đ
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    padding: 24,
    backgroundColor: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  sortContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  itemContainer: {
    marginBottom: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    marginTop: 20,
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
    marginTop: 8,
  },
});