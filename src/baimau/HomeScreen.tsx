import React, { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { ThemeContext } from './ThemeContext';

export default function HomeScreen() {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#222222' : '#ffffff' },
      ]}
    >
      <Text style={[styles.text, { color: isDarkMode ? '#ffffff' : '#222222' }]}>
        {isDarkMode ? 'Chế độ tối' : 'Chế độ sáng'}
      </Text>

      <Button title="Đổi giao diện" onPress={toggleTheme} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
  },
});