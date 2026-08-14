import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Bảng điều khiển học tập và thông tin sinh viên trong khuôn viên trường
      </Text>

      <Text style={styles.subtitle}>
        Chào mừng bạn đến với hệ thống quản lý học tập và các dịch vụ học vụ của trường đại học
      </Text>

      <View style={styles.cardRow}>
        <Pressable style={styles.card}>
          <Text style={styles.cardTitle}>
            Thông tin hồ sơ sinh viên và tình trạng học tập hiện tại
          </Text>

          <Text style={styles.cardValue}>
            Xem thông tin cá nhân, mã số sinh viên và các thông tin học vụ liên quan
          </Text>
        </Pressable>

        <Pressable style={styles.card}>
          <Text style={styles.cardTitle}>
            Danh sách các học phần và môn học đang được đăng ký trong học kỳ hiện tại
          </Text>

          <Text style={styles.cardValue}>
            Có năm học phần đang được đăng ký và theo dõi tiến độ học tập
          </Text>
        </Pressable>
      </View>

      <View style={styles.announcementSection}>
        <Text style={styles.sectionTitle}>
          Thông báo học vụ và những thông tin quan trọng dành cho sinh viên
        </Text>

        <Pressable style={styles.announcementItem}>
          <Text style={styles.announcementText}>
            Lịch thi cuối kỳ và thời gian kiểm tra của các học phần đã được cập nhật
          </Text>

          <Text style={styles.arrow}>→</Text>
        </Pressable>

        <Pressable style={styles.announcementItem}>
          <Text style={styles.announcementText}>
            Hạn cuối cùng để hoàn thành học phí và các thủ tục tài chính của học kỳ
          </Text>

          <Text style={styles.arrow}>→</Text>
        </Pressable>

        <Pressable style={styles.allButton}>
          <Text style={styles.allButtonText}>
            Xem toàn bộ danh sách thông báo và những cập nhật mới nhất từ nhà trường
          </Text>
        </Pressable>
      </View>

      <View style={styles.navigation}>
        <Pressable style={styles.navItem}>
          <Text style={styles.navLabel}>
            Trang chủ và bảng điều khiển chính
          </Text>
        </Pressable>

        <Pressable style={styles.navItem}>
          <Text style={styles.navLabel}>
            Danh sách học phần và khóa học của sinh viên
          </Text>
        </Pressable>

        <Pressable style={styles.navItem}>
          <Text style={styles.navLabel}>
            Hồ sơ cá nhân và thông tin tài khoản sinh viên
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },

  title: {
  fontSize: 24,
  fontWeight: '700',
},

  subtitle: {
  marginTop: 8,
  marginBottom: 24,
  fontSize: 20,
  lineHeight: 28,
},

  cardRow: {
    flexDirection: 'row',
    gap: 12,
  },

 card: {
  flex: 1,
  minWidth: 0,
  padding: 20,
  borderRadius: 12,
  backgroundColor: '#eeeeee',
},

  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
  },

  cardValue: {
  marginTop: 8,
  fontSize: 18,
  lineHeight: 26,
},

  announcementSection: {
    marginTop: 24,
  },

  sectionTitle: {
  fontSize: 22,
  fontWeight: '700',
  marginBottom: 12,
  lineHeight: 30,
},

  announcementItem: {
  flexDirection: 'row',
  alignItems: 'flex-start',
  paddingVertical: 14,
  borderBottomWidth: 1,
  borderBottomColor: '#dddddd',
},

  announcementText: {
  flex: 1,
  minWidth: 0,
  fontSize: 18,
  lineHeight: 26,
},
  arrow: {
  fontSize: 24,
  marginLeft: 12,
},

  allButton: {
  marginTop: 20,
  paddingHorizontal: 16,
  paddingVertical: 14,
  borderRadius: 8,
  alignItems: 'center',
  backgroundColor: '#222222',
},

  allButtonText: {
  color: '#ffffff',
  fontSize: 18,
  fontWeight: '600',
  textAlign: 'center',
  lineHeight: 26,
},

  navigation: {
  marginTop: 24,
  flexDirection: 'row',
  paddingVertical: 12,
},

  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 4,
  },

  navLabel: {
  fontSize: 18,
  lineHeight: 24,
  textAlign: 'center',
},
});