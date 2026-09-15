import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { API } from '../api';

type Product = {
  id: number;
  title: string;
  price: number;
};

interface ApiResponse<T> {
  data: T[];
  total: number;
  page: number;
}

type DummyResponse = {
  products: Product[];
  total: number;
};

export default function Bai14Screen() {
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const [result, setResult] =
    useState<ApiResponse<Product> | null>(null);

  const limit = 5;

  const loadPage = async (pageNumber: number) => {
    try {
      setLoading(true);

      const skip = (pageNumber - 1) * limit;

      const response = await fetch(
        `${API.PRODUCTS}?limit=${limit}&skip=${skip}`
      );

      const data =
        (await response.json()) as DummyResponse;

      const formatted: ApiResponse<Product> = {
        data: data.products,
        total: data.total,
        page: pageNumber,
      };

      setResult(formatted);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPage(page);
  }, [page]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>CATALOG</Text>
      <Text style={styles.title}>Danh mục sản phẩm</Text>

      <View style={styles.summary}>
        <View>
          <Text style={styles.summaryLabel}>TRANG</Text>
          <Text style={styles.summaryValue}>{page}</Text>
        </View>

        <View>
          <Text style={styles.summaryLabel}>TỔNG</Text>
          <Text style={styles.summaryValue}>
            {result?.total ?? 0}
          </Text>
        </View>
      </View>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={result?.data ?? []}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.product}>
              <Text style={styles.productName}>
                {item.title}
              </Text>

              <Text style={styles.price}>
                ${item.price}
              </Text>
            </View>
          )}
        />
      )}

      <View style={styles.navigation}>
        <TouchableOpacity
          disabled={page === 1}
          onPress={() => setPage(page - 1)}
          style={[
            styles.navButton,
            page === 1 && styles.disabled,
          ]}
        >
          <Text style={styles.navText}>←</Text>
        </TouchableOpacity>

        <Text style={styles.pageText}>
          Trang {page}
        </Text>

        <TouchableOpacity
          onPress={() => {
            if (
              result &&
              page * limit < result.total
            ) {
              setPage(page + 1);
            }
          }}
          style={styles.navButton}
        >
          <Text style={styles.navText}>→</Text>
        </TouchableOpacity>
      </View>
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
    fontSize: 27,
    fontWeight: '800',
    color: '#26352C',
    marginTop: 5,
    marginBottom: 18,
  },
  summary: {
    backgroundColor: '#31473A',
    padding: 18,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 18,
  },
  summaryLabel: {
    color: '#BFD0C3',
    fontSize: 11,
    textAlign: 'center',
  },
  summaryValue: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 3,
  },
  product: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 14,
    marginBottom: 9,
    flexDirection: 'row',
  },
  productName: {
    flex: 1,
    fontWeight: '600',
    color: '#26352C',
  },
  price: {
    fontWeight: '800',
    color: '#56705F',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    paddingTop: 12,
  },
  navButton: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#31473A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    color: '#FFFFFF',
    fontSize: 20,
  },
  pageText: {
    fontWeight: '700',
    color: '#26352C',
  },
  disabled: {
    opacity: 0.3,
  },
});