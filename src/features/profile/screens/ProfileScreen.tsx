import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useUserStore } from '@store/userStore';
import { SectionHeader } from '@components/common/SectionHeader';
import { useTheme } from '@theme/index';

export const ProfileScreen: React.FC = () => {
  const theme = useTheme();
  const { profile, hydrateFromMock } = useUserStore();

  useEffect(() => {
    if (!profile) {
      hydrateFromMock();
    }
  }, [profile, hydrateFromMock]);

  if (!profile) {
    return null;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Image
          source={{
            uri:
              profile.avatar ??
              'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=facearea&w=200&q=80',
          }}
          style={styles.avatar}
        />
        <View>
          <Text style={[styles.name, { color: theme.colors.text }]}>{profile.name}</Text>
          <Text style={{ color: theme.colors.mutedText }}>{profile.grade}</Text>
        </View>
        <View style={styles.points}>
          <Text style={[styles.pointsValue, { color: theme.colors.secondary }]}>
            {profile.points}
          </Text>
          <Text style={{ color: theme.colors.mutedText }}>积分</Text>
        </View>
      </View>

      <SectionHeader title="常用联系人" />
      {profile.guardians.map(guardian => (
        <View key={guardian.phone} style={[styles.guardian, { borderColor: theme.colors.border }]}>
          <Text style={[styles.guardianName, { color: theme.colors.text }]}>{guardian.name}</Text>
          <Text style={{ color: theme.colors.mutedText }}>{guardian.relation}</Text>
          <Text style={[styles.phone, { color: theme.colors.primary }]}>{guardian.phone}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
  },
  points: {
    marginLeft: 'auto',
    alignItems: 'flex-end',
  },
  pointsValue: {
    fontSize: 24,
    fontWeight: '700',
  },
  guardian: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  guardianName: {
    fontSize: 16,
    fontWeight: '500',
  },
  phone: {
    marginTop: 4,
    fontSize: 14,
  },
});

