import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { API } from '../api';

type CustomError = {
  message: string;
};

export default function Bai12Screen() {
  const [message, setMessage] = useState(
    'Hệ thống chưa được kiểm tra'
  );

  const testApi = async () => {
    try {
      setMessage('Đang kiểm tra kết nối...');

      const response = await fetch(API.WRONG_API);

      if (!response.ok) {
        throw new Error(
          `Request failed: HTTP ${response.status}`
        );
      }

      setMessage('API hoạt động bình thường');
    } catch (error) {
      const customError = error as CustomError;

      setMessage('Phát hiện lỗi API');

      Alert.alert(
        'Không thể kết nối',
        customError.message
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>SYSTEM CHECK</Text>
      <Text style={styles.title}>Kiểm tra API</Text>

      <View style={styles.statusCard}>
        <Text style={styles.icon}>⚠</Text>

        <Text style={styles.statusTitle}>
          Trạng thái hệ thống
        </Text>

        <Text style={styles.message}>
          {message}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={testApi}
      >
        <Text style={styles.buttonText}>
          Kiểm tra ngay
        </Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        API sai được sử dụng có chủ đích để kiểm tra xử lý lỗi.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    backgroundColor: '#F7F3EA',
  },
  label: {
    color: '#718477',
    letterSpacing: 2,
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#26352C',
    marginTop: 5,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 28,
    alignItems: 'center',
    marginTop: 25,
  },
  icon: {
    fontSize: 45,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#26352C',
    marginTop: 15,
  },
  message: {
    color: '#777',
    textAlign: 'center',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#31473A',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  note: {
    color: '#999',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 15,
  },
});