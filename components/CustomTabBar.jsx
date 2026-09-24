import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const tabItems = [
  { key: 'home', label: 'Trang chủ', activeIcon: 'home', inactiveIcon: 'home-outline' },
  { key: 'category', label: 'Danh mục', activeIcon: 'grid', inactiveIcon: 'grid-outline' },
  { key: 'cart', label: 'Giỏ hàng', activeIcon: 'cart', inactiveIcon: 'cart-outline' },
  { key: 'profile', label: 'Tài khoản', activeIcon: 'person', inactiveIcon: 'person-outline' },
];

export default function CustomTabBar() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <View style={styles.tabBarContainer}>
      {tabItems.map((item) => {
        const isActive = activeTab === item.key;
        return (
          <TouchableOpacity
            key={item.key}
            style={styles.tabItem}
            activeOpacity={0.7}
            onPress={() => setActiveTab(item.key)}
          >
            <Ionicons
              name={isActive ? item.activeIcon : item.inactiveIcon}
              size={22}
              color={isActive ? '#4338CA' : '#6B7280'}
            />
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  // Container tab bar chia đều 4 mục theo chiều ngang
  tabBarContainer: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  // Mỗi mục có flex: 1, canh giữa theo cột
  tabItem: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 4,
  },
  tabLabelActive: {
    color: '#4338CA',
    fontWeight: 'bold',
  },
});