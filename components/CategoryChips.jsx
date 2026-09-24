import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

const categories = [
  'Văn học',
  'Kinh tế',
  'Thiếu nhi',
  'Kỹ năng sống',
  'Truyện tranh',
  'Ngoại ngữ',
  'Lịch sử',
  'Khoa học',
  'Tâm lý học',
];

export default function CategoryChips() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Category Chips</Text>
      <View style={styles.chipsContainer}>
        {categories.map((item, index) => (
          <TouchableOpacity key={index} style={styles.chip} activeOpacity={0.7}>
            <Text style={styles.chipText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
    color: '#1F2937',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignContent: 'flex-start',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#4338CA',
    backgroundColor: '#FFFFFF',
  },
  chipText: {
    fontSize: 14,
    color: '#4338CA',
    fontWeight: '500',
  },
});