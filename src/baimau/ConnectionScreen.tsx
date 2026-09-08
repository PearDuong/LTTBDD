import React, { useEffect, useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

export default function ConnectionScreen() {
  const [isConnected, setIsConnected] = useState(false);
  const [message, setMessage] = useState('Chưa kết nối');
  const [lastConnectedTime, setLastConnectedTime] = useState('');

  useEffect(() => {
    if (isConnected) {
      setMessage('Thiết bị đã kết nối');
      // Lấy thời gian hiện tại khi kết nối thành công (Mở rộng)
      const currentTime = new Date().toLocaleTimeString();
      setLastConnectedTime(currentTime);
    } else {
      setMessage('Thiết bị đã ngắt kết nối');
    }
  }, [isConnected]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Bài tập: Theo dõi kết nối</Text>

      <View style={styles.switchRow}>
        <Text style={styles.label}>Trạng thái công tắc:</Text>
        <Switch value={isConnected} onValueChange={setIsConnected} />
      </View>

      {/* Hiển thị thông báo với màu sắc thay đổi theo trạng thái (Mở rộng) */}
      <Text style={[styles.message, isConnected ? styles.connectedText : styles.disconnectedText]}>
        {message}
      </Text>

      {/* Hiển thị thời điểm kết nối gần nhất (Mở rộng) */}
      {lastConnectedTime !== '' && (
        <Text style={styles.subText}>Kết nối lần cuối lúc: {lastConnectedTime}</Text>
      )}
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
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
  },
  message: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  connectedText: {
    color: 'green', // Đổi màu xanh khi kết nối (Mở rộng)
  },
  disconnectedText: {
    color: 'red',   // Đổi màu đỏ khi mất kết nối (Mở rộng)
  },
  subText: {
    fontSize: 14,
    color: '#666',
  },
});