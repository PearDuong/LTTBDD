import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function FormScreen() {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');

  const handleClear = () => {
    setFullName('');
    setAge('');
  };

  const numericAge = parseInt(age, 10);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Bài tập: Form nhập họ tên</Text>

      <TextInput
        style={styles.input}
        value={fullName}
        onChangeText={setFullName}
        placeholder="Nhập họ tên"
        placeholderTextColor="#888"
      />

      <TextInput
        style={styles.input}
        value={age}
        onChangeText={setAge}
        placeholder="Nhập tuổi"
        placeholderTextColor="#888"
        keyboardType="numeric"
      />

      <Text style={styles.greeting}>
        {fullName ? `Xin chào, ${fullName}!` : 'Vui lòng nhập họ tên'}
      </Text>

      {age !== '' && !isNaN(numericAge) && numericAge < 18 && (
        <Text style={styles.warning}>Bạn chưa đủ 18 tuổi (Dưới 18 tuổi)</Text>
      )}

      <View style={styles.buttonContainer}>
        <Button title="Xóa dữ liệu" color="#d9534f" onPress={handleClear} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 16,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  greeting: {
    fontSize: 18,
    textAlign: 'center',
    color: '#333',
  },
  warning: {
    fontSize: 14,
    textAlign: 'center',
    color: '#d9534f',
    fontWeight: '600',
  },
  buttonContainer: {
    marginTop: 8,
  },
});