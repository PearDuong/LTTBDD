import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Book = {
  id: number;
  name: string;
  author: string;
};

const books: Book[] = [
  { id: 1, name: 'Clean Code', author: 'Robert C. Martin' },
  { id: 2, name: 'Atomic Habits', author: 'James Clear' },
  { id: 3, name: 'The Pragmatic Programmer', author: 'Andrew Hunt' },
  { id: 4, name: 'Design Patterns', author: 'Erich Gamma' },
  { id: 5, name: 'Refactoring', author: 'Martin Fowler' },
];

function filterByName<T extends { name: string }>(
  list: T[],
  keyword: string
): T[] {
  return list.filter((item) =>
    item.name
      .toLowerCase()
      .includes(keyword.trim().toLowerCase())
  );
}

export default function Bai13Screen() {
  const [keyword, setKeyword] = useState('');

  const result = filterByName<Book>(
    books,
    keyword
  );

  return (
    <View style={styles.container}>
      <Text style={styles.label}>LIBRARY</Text>
      <Text style={styles.title}>Tìm trong thư viện</Text>

      <TextInput
        value={keyword}
        onChangeText={setKeyword}
        style={styles.input}
        placeholder="Tên sách..."
      />

      <Text style={styles.result}>
        {result.length} kết quả
      </Text>

      <FlatList
        data={result}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.book}>
            <View style={styles.bookIcon}>
              <Text>📘</Text>
            </View>

            <View>
              <Text style={styles.bookName}>
                {item.name}
              </Text>

              <Text style={styles.author}>
                {item.author}
              </Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Không tìm thấy sách
          </Text>
        }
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
  input: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
  },
  result: {
    color: '#777',
    marginVertical: 15,
  },
  book: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookIcon: {
    width: 45,
    height: 45,
    backgroundColor: '#E8EFE9',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  bookName: {
    fontWeight: '700',
    color: '#26352C',
  },
  author: {
    color: '#89938C',
    fontSize: 12,
    marginTop: 4,
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    marginTop: 30,
  },
});