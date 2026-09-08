import React, { useContext } from 'react';
import { View, Text, Button, StyleSheet, Image } from 'react-native';
import { UserContext } from './UserContext';

export default function ProfileScreen() {
  const user = useContext(UserContext);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Bài tập: Chia sẻ thông tin người dùng</Text>

      {/* Hiển thị ảnh đại diện (Mở rộng) */}
      <Image 
        source={{ uri: user.avatar }} 
        style={styles.avatar} 
      />

      {/* Hiển thị tên người dùng */}
      <Text style={styles.text}>Xin chào, {user.name}!</Text>

      {/* Hiển thị email (Mở rộng) */}
      <Text style={styles.text}>Email: {user.email}</Text>

      {/* Nút đăng xuất (Mở rộng) */}
      <View style={styles.buttonContainer}>
        <Button 
          title="Đăng xuất" 
          color="#d9534f" 
          onPress={() => alert('Đã đăng xuất thành công!')} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
    gap: 12,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
  buttonContainer: {
    marginTop: 16,
    width: '100%',
    paddingHorizontal: 32,
  },
});