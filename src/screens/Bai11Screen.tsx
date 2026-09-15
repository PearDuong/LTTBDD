import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { API } from '../api';

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
};

type ProductResponse = {
  products: Product[];
  total: number;
};

export default function Bai11Screen() {
  const [keyword, setKeyword] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async (
    keyword: string,
    limit: number
  ) => {
    try {
      setLoading(true);

      const response = await fetch(
        `${API.PRODUCT_SEARCH}?q=${encodeURIComponent(keyword)}&limit=${limit}`
      );

      const data =
        (await response.json()) as ProductResponse;

      setProducts(data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>DISCOVER</Text>
      <Text style={styles.title}>Tìm sản phẩm</Text>

      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          value={keyword}
          onChangeText={setKeyword}
          placeholder="Bạn muốn tìm gì?"
        />

        <TouchableOpacity
          style={styles.searchButton}
          onPress={() => fetchProducts(keyword, 10)}
        >
          <Text style={styles.searchText}>Tìm</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.product}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>
                  {item.title}
                </Text>

                <Text style={styles.category}>
                  {item.category}
                </Text>
              </View>

              <Text style={styles.price}>
                ${item.price}
              </Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Nhập từ khóa để bắt đầu tìm kiếm
            </Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F7F3EA',
  },
  label: {
    color: '#718477',
    fontWeight: '700',
    letterSpacing: 2,
    fontSize: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#26352C',
    marginTop: 5,
    marginBottom: 20,
  },
  searchBox: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 6,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    paddingHorizontal: 12,
  },
  searchButton: {
    backgroundColor: '#31473A',
    paddingHorizontal: 22,
    justifyContent: 'center',
    borderRadius: 12,
  },
  searchText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  product: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontWeight: '700',
    color: '#26352C',
    fontSize: 15,
  },
  category: {
    color: '#89938C',
    marginTop: 4,
    fontSize: 12,
  },
  price: {
    color: '#31473A',
    fontSize: 17,
    fontWeight: '800',
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    marginTop: 40,
  },
});