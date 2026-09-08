import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, SafeAreaView } from 'react-native';

// Import các bài tập
import CounterScreen from './src/baimau/CounterScreen';
import FormScreen from './src/baimau/FormScreen';
import TimerScreen from './src/baimau/TimerScreen';
import ConnectionScreen from './src/baimau/ConnectionScreen';
import ProfileScreen from './src/baimau/ProfileScreen';
import HomeScreen from './src/baimau/HomeScreen';
import CartScreen from './src/baimau/CartScreen';
import LoginFormScreen from './src/baimau/LoginFormScreen';
import ProductScreen from './src/baimau/ProductScreen';
import SearchAndTotalScreen from './src/baimau/SearchAndTotalScreen';
import TodoScreen from './src/baimau/TodoScreen'; // Thêm import bài tổng hợp
import { UserContext } from './src/baimau/UserContext';
import { ThemeContext } from './src/baimau/ThemeContext';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('menu');
  
  const [isDarkMode, setIsDarkMode] = useState(false);
  const toggleTheme = () => {
    setIsDarkMode(previousMode => !previousMode);
  };

  if (currentScreen === 'counter') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.navBar}>
          <Button title="← Quay lại Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
        <CounterScreen />
      </SafeAreaView>
    );
  }

  if (currentScreen === 'form') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.navBar}>
          <Button title="← Quay lại Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
        <FormScreen />
      </SafeAreaView>
    );
  }

  if (currentScreen === 'timer') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.navBar}>
          <Button title="← Quay lại Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
        <TimerScreen />
      </SafeAreaView>
    );
  }

  if (currentScreen === 'connection') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.navBar}>
          <Button title="← Quay lại Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
        <ConnectionScreen />
      </SafeAreaView>
    );
  }

  if (currentScreen === 'profile') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.navBar}>
          <Button title="← Quay lại Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
        <UserContext.Provider 
          value={{ 
            name: 'Nguyễn Văn An', 
            email: 'an.nguyen@example.com', 
            avatar: 'https://reactnative.dev/img/tiny_logo.png' 
          }}
        >
          <ProfileScreen />
        </UserContext.Provider>
      </SafeAreaView>
    );
  }

  if (currentScreen === 'theme') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.navBar}>
          <Button title="← Quay lại Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
          <HomeScreen />
        </ThemeContext.Provider>
      </SafeAreaView>
    );
  }

  if (currentScreen === 'cart') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.navBar}>
          <Button title="← Quay lại Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
        <CartScreen />
      </SafeAreaView>
    );
  }

  if (currentScreen === 'login') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.navBar}>
          <Button title="← Quay lại Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
        <LoginFormScreen />
      </SafeAreaView>
    );
  }

  if (currentScreen === 'product') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.navBar}>
          <Button title="← Quay lại Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
        <ProductScreen />
      </SafeAreaView>
    );
  }

  if (currentScreen === 'searchTotal') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.navBar}>
          <Button title="← Quay lại Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
        <SearchAndTotalScreen />
      </SafeAreaView>
    );
  }

  if (currentScreen === 'todoApp') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.navBar}>
          <Button title="← Quay lại Menu" onPress={() => setCurrentScreen('menu')} />
        </View>
        <TodoScreen />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.menuContainer}>
        <Text style={styles.headerTitle}>DANH SÁCH BÀI TẬP THỰC HÀNH</Text>
        
        <View style={styles.buttonSpacing}>
          <Button 
            title="Bài 1: Bộ đếm số (Counter)" 
            onPress={() => setCurrentScreen('counter')} 
          />
        </View>

        <View style={styles.buttonSpacing}>
          <Button 
            title="Bài 2: Form nhập họ tên" 
            onPress={() => setCurrentScreen('form')} 
          />
        </View>

        <View style={styles.buttonSpacing}>
          <Button 
            title="Bài 3: Đồng hồ đếm giây (Timer)" 
            onPress={() => setCurrentScreen('timer')} 
          />
        </View>

        <View style={styles.buttonSpacing}>
          <Button 
            title="Bài 4: Theo dõi kết nối (Connection)" 
            onPress={() => setCurrentScreen('connection')} 
          />
        </View>

        <View style={styles.buttonSpacing}>
          <Button 
            title="Bài 5: Chia sẻ thông tin (Profile Context)" 
            onPress={() => setCurrentScreen('profile')} 
          />
        </View>

        <View style={styles.buttonSpacing}>
          <Button 
            title="Bài 6: Chế độ sáng và tối (Theme Context)" 
            onPress={() => setCurrentScreen('theme')} 
          />
        </View>

        <View style={styles.buttonSpacing}>
          <Button 
            title="Bài 7: Quản lý giỏ hàng (useReducer)" 
            onPress={() => setCurrentScreen('cart')} 
          />
        </View>

        <View style={styles.buttonSpacing}>
          <Button 
            title="Bài 8: Quản lý Form Đăng Nhập (Login useReducer)" 
            onPress={() => setCurrentScreen('login')} 
          />
        </View>

        <View style={styles.buttonSpacing}>
          <Button 
            title="Bài 9: Lọc danh sách sản phẩm (Product Filter)" 
            onPress={() => setCurrentScreen('product')} 
          />
        </View>

        <View style={styles.buttonSpacing}>
          <Button 
            title="Bài 10: Tìm kiếm và tính tổng (Search & Total)" 
            onPress={() => setCurrentScreen('searchTotal')} 
          />
        </View>

        <View style={styles.buttonSpacing}>
          <Button 
            title="🌟 Tổng hợp: Quản lý công việc cá nhân" 
            color="#2e7d32"
            onPress={() => setCurrentScreen('todoApp')} 
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  menuContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
    color: '#333',
  },
  buttonSpacing: {
    marginBottom: 16,
  },
  navBar: {
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'flex-start',
  },
});