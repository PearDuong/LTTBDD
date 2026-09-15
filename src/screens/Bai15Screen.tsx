import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { API } from '../api';

type Product = {
  id: number;
  title: string;
  price: number;
};

type ProductResponse = {
  products: Product[];
};

export default function Bai15Screen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const getProducts = async () => {
    try {
      const response = await fetch(
        `${API.PRODUCTS}?limit=10`
      );

      const data =
        (await response.json()) as ProductResponse;

      setProducts(data.products);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const firstLoad = async () => {
      setLoading(true);
      await getProducts();
      setLoading(false);
    };

    firstLoad();
  }, []);

  const refresh = async () => {
    setRefreshing(true);

    await getProducts();

    setRefreshing(false);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loading}>
          Đang chuẩn bị cửa hàng...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>LATEST</Text>
      <Text style={styles.title}>Sản phẩm mới</Text>

      <View style={styles.tip}>
        <Text style={styles.tipIcon}>↓</Text>

        <View>
          <Text style={styles.tipTitle}>
            Kéo xuống để cập nhật
          </Text>

          <Text style={styles.tipText}>
            Danh sách sẽ được tải lại từ API
          </Text>
        </View>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        refreshing={refreshing}
        onRefresh={refresh}
        renderItem={({ item }) => (
          <View style={styles.product}>
            <View style={styles.number}>
              <Text style={styles.numberText}>
                {item.id}
              </Text>
            </View>

            <Text style={styles.productName}>
              {item.title}
            </Text>

            <Text style={styles.price}>
              ${item.price}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F7F3EA',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F7F3EA',
  },
  loading: {
    color: '#777',
    marginTop: 10,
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
  },
  tip: {
    flexDirection: 'row',
    backgroundColor: '#E4ECE6',
    borderRadius: 16,
    padding: 15,
    marginVertical: 18,
    alignItems: 'center',
  },
  tipIcon: {
    fontSize: 26,
    marginRight: 13,
    color: '#31473A',
  },
  tipTitle: {
    fontWeight: '700',
    color: '#31473A',
  },
  tipText: {
    color: '#718477',
    fontSize: 12,
    marginTop: 3,
  },
  product: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 14,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },
  number: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: '#E8EFE9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberText: {
    color: '#31473A',
    fontWeight: '700',
  },
  productName: {
    flex: 1,
    marginHorizontal: 12,
    fontWeight: '600',
    color: '#26352C',
  },
  price: {
    fontWeight: '800',
    color: '#56705F',
  },
});