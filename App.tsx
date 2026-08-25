import { useMemo, useState } from 'react';

import {
  Alert,
  Pressable,
  SafeAreaView,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  Student,
  studentSections,
} from './src/data/students';


// ===============================
// StudentRow
// ===============================

interface StudentRowProps {
  student: Student;
  onPress: (student: Student) => void;
}

function StudentRow({
  student,
  onPress,
}: StudentRowProps) {
  const isActive = student.status === 'Đang học';

  return (
    <Pressable
      onPress={() => onPress(student)}
      style={({ pressed }) => [
        styles.studentCard,
        pressed && styles.studentCardPressed,
      ]}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {getInitials(student.fullName)}
        </Text>
      </View>

      <View style={styles.studentContent}>
        <Text style={styles.studentName}>
          {student.fullName}
        </Text>

        <Text style={styles.studentMeta}>
          {student.studentId} · {student.className}
        </Text>
      </View>

      <View
        style={[
          styles.statusBadge,
          isActive
            ? styles.activeBadge
            : styles.pausedBadge,
        ]}
      >
        <Text
          style={[
            styles.statusText,
            isActive
              ? styles.activeText
              : styles.pausedText,
          ]}
        >
          {student.status}
        </Text>
      </View>
    </Pressable>
  );
}


// ===============================
// Lấy chữ cái đầu
// ===============================

function getInitials(fullName: string) {
  const words = fullName.trim().split(/\s+/);

  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return `${words[0][0]}${
    words[words.length - 1][0]
  }`.toUpperCase();
}


// ===============================
// Student Directory
// ===============================

function StudentDirectoryScreen() {
  const [query, setQuery] = useState('');

  // Bật / tắt sticky section header
  const [stickyHeadersEnabled, setStickyHeadersEnabled] =
    useState(true);

  // ===============================
  // Lọc sinh viên
  // ===============================

  const filteredSections = useMemo(() => {
    const normalizedQuery = query
      .trim()
      .toLocaleLowerCase('vi');

    if (!normalizedQuery) {
      return studentSections;
    }

    return studentSections
      .map((section) => ({
        ...section,

        data: section.data.filter((student) =>
          `${student.fullName} ${student.studentId} ${student.className}`
            .toLocaleLowerCase('vi')
            .includes(normalizedQuery),
        ),
      }))
      .filter((section) => section.data.length > 0);
  }, [query]);


  // ===============================
  // Tổng số sinh viên
  // ===============================

  const totalStudents = filteredSections.reduce(
    (total, section) =>
      total + section.data.length,
    0,
  );


  // ===============================
  // Xem thông tin sinh viên
  // ===============================

  const openStudent = (student: Student) => {
    Alert.alert(
      student.fullName,
      `Mã sinh viên: ${student.studentId}\nLớp: ${student.className}\nTrạng thái: ${student.status}`,
    );
  };


  return (
    <SectionList
      sections={filteredSections}

      keyExtractor={(item) => item.id}

      renderItem={({ item }) => (
        <StudentRow
          student={item}
          onPress={openStudent}
        />
      )}

      // ===============================
      // Tên khoa
      // ===============================

      renderSectionHeader={({ section }) => (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {section.title}
          </Text>
        </View>
      )}

      // ===============================
      // Header của toàn bộ danh sách
      // ===============================

      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.screenTitle}>
            Student Directory
          </Text>

          <Text style={styles.subtitle}>
            Danh bạ sinh viên theo khoa
          </Text>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Tìm tên, mã sinh viên hoặc lớp"
            placeholderTextColor="#8A8F98"
            returnKeyType="search"
            autoCorrect={false}
            style={styles.searchInput}
          />

          <Text style={styles.resultText}>
            Tìm thấy {totalStudents} sinh viên
          </Text>

          <Pressable
            onPress={() =>
              setStickyHeadersEnabled(
                (current) => !current,
              )
            }
            style={({ pressed }) => [
              styles.toggleButton,
              pressed && styles.toggleButtonPressed,
            ]}
          >
            <Text style={styles.toggleButtonText}>
              Sticky header:{' '}
              {stickyHeadersEnabled
                ? 'BẬT'
                : 'TẮT'}
            </Text>
          </Pressable>
        </View>
      }

      // ===============================
      // Không tìm thấy
      // ===============================

      ListEmptyComponent={
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>
            Không tìm thấy sinh viên
          </Text>

          <Text style={styles.emptyText}>
            Không có sinh viên phù hợp với
            {' '}
            “{query.trim()}”.
          </Text>
        </View>
      }

      // ===============================
      // Khoảng cách giữa sinh viên
      // ===============================

      ItemSeparatorComponent={() => (
        <View style={styles.separator} />
      )}

      // ===============================
      // Khoảng cách giữa các khoa
      // ===============================

      SectionSeparatorComponent={() => (
        <View style={styles.sectionSeparator} />
      )}

      // ===============================
      // Sticky Section Header
      // ===============================

      stickySectionHeadersEnabled={
        stickyHeadersEnabled
      }

      contentContainerStyle={styles.listContent}
    />
  );
}


// ===============================
// App
// ===============================

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StudentDirectoryScreen />
    </SafeAreaView>
  );
}


// ===============================
// Styles
// ===============================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },

  listContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },

  header: {
    padding: 20,
    paddingBottom: 10,
  },

  screenTitle: {
    color: '#182035',
    fontSize: 32,
    fontWeight: '800',
  },

  subtitle: {
    color: '#697080',
    fontSize: 15,
    marginTop: 6,
    marginBottom: 20,
  },

  searchInput: {
    minHeight: 52,
    color: '#182035',
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDE1E8',
    borderRadius: 14,
    paddingHorizontal: 16,
  },

  resultText: {
    color: '#4E5665',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 16,
  },

  toggleButton: {
    marginTop: 12,
    alignSelf: 'flex-start',
    backgroundColor: '#3157A4',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },

  toggleButtonPressed: {
    opacity: 0.7,
  },

  toggleButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  sectionHeader: {
    backgroundColor: '#E8F0FF',
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#DDE5F5',
  },

  sectionTitle: {
    color: '#3157A4',
    fontSize: 16,
    fontWeight: '800',
  },

  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E1E5EC',
  },

  studentCardPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.99 }],
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#E8F0FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: '#3157A4',
    fontSize: 15,
    fontWeight: '800',
  },

  studentContent: {
    flex: 1,
    marginLeft: 12,
  },

  studentName: {
    color: '#182035',
    fontSize: 16,
    fontWeight: '700',
  },

  studentMeta: {
    color: '#697080',
    fontSize: 13,
    marginTop: 5,
  },

  statusBadge: {
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },

  activeBadge: {
    backgroundColor: '#E5F7ED',
  },

  pausedBadge: {
    backgroundColor: '#FFF1E5',
  },

  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },

  activeText: {
    color: '#16834B',
  },

  pausedText: {
    color: '#B85C00',
  },

  separator: {
    height: 10,
  },

  sectionSeparator: {
    height: 16,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 300,
    paddingHorizontal: 24,
  },

  emptyTitle: {
    color: '#182035',
    fontSize: 19,
    fontWeight: '700',
  },

  emptyText: {
    color: '#747B88',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
});