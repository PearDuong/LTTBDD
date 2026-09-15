import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { API } from '../api';

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
};

export default function Bai10Screen() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    try {
      const response = await fetch(API.USER);
      const data = await response.json();
      setUser(data as User);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>MY ACCOUNT</Text>
      <Text style={styles.title}>Hồ sơ cá nhân</Text>

      {user ? (
        <>
          <View style={styles.profile}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.name?.charAt(0)}
              </Text>
            </View>

            <Text style={styles.name}>{user?.name}</Text>
            <Text style={styles.username}>@{user?.username}</Text>
          </View>

          <View style={styles.information}>
            <Info title="EMAIL" value={user?.email} />
            <Info title="PHONE" value={user?.phone} />
            <Info title="WEBSITE" value={user?.website} />
          </View>
        </>
      ) : (
        <Text>Không có dữ liệu</Text>
      )}
    </View>
  );
}

function Info({
  title,
  value,
}: {
  title: string;
  value?: string;
}) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    backgroundColor: '#F7F3EA',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    letterSpacing: 2,
    color: '#718477',
    fontWeight: '700',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#26352C',
    marginTop: 5,
  },
  profile: {
    alignItems: 'center',
    backgroundColor: '#31473A',
    borderRadius: 24,
    padding: 25,
    marginTop: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F7F3EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#31473A',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
    marginTop: 12,
  },
  username: {
    color: '#C7D5CB',
    marginTop: 4,
  },
  information: {
    marginTop: 18,
  },
  infoRow: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
  },
  infoTitle: {
    color: '#89938C',
    fontSize: 11,
    fontWeight: '700',
  },
  infoValue: {
    color: '#26352C',
    fontSize: 15,
    marginTop: 5,
  },
});