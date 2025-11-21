import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useTheme } from '@theme/index';
import type { CourseDTO } from '@api/types';
import { formatPrice } from '@utils/format';

interface CourseCardProps {
  course: CourseDTO;
  onPress?: (course: CourseDTO) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onPress }) => {
  const theme = useTheme();
  const statusColor = STATUS_COLOR_MAP[course.status] ?? theme.colors.primary;

  return (
    <TouchableOpacity onPress={() => onPress?.(course)} style={[styles.card, { backgroundColor: theme.colors.card }]}>
      <View style={styles.row}>
        <View style={styles.badge}>
          <Text style={[styles.badgeText, { color: statusColor }]}>{STATUS_COPY[course.status]}</Text>
        </View>
        <Text style={[styles.subject, { color: theme.colors.mutedText }]}>{course.subject}</Text>
      </View>
      <Text style={[styles.title, { color: theme.colors.text }]} numberOfLines={2}>
        {course.title}
      </Text>
      <Text style={[styles.meta, { color: theme.colors.mutedText }]}>{`${course.teacher} · ${course.campus}`}</Text>
      <View style={styles.row}>
        <Text style={[styles.price, { color: theme.colors.primary }]}>
          {formatPrice(course.price, course.currency)}
        </Text>
        <Text style={[styles.duration, { color: theme.colors.mutedText }]}>{course.duration}</Text>
      </View>
      <View style={styles.tagContainer}>
        {course.tags.map(tag => (
          <View key={tag} style={[styles.tag, { borderColor: theme.colors.border }]}>
            <Text style={[styles.tagText, { color: theme.colors.mutedText }]}>{tag}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
};

const STATUS_COLOR_MAP: Record<string, string> = {
  enrolling: '#34C759',
  in_progress: '#FFB020',
  sold_out: '#FF453A',
};

const STATUS_COPY: Record<string, string> = {
  enrolling: '报名中',
  in_progress: '进行中',
  sold_out: '已满员',
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.04)',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  subject: {
    fontSize: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  meta: {
    fontSize: 14,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
  },
  duration: {
    fontSize: 14,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 12,
  },
});

