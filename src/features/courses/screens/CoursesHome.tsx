import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { CourseCard } from '../components/CourseCard';
import { mockCourses } from '@mock';
import { SectionHeader } from '@components/common/SectionHeader';
import { LoadingView } from '@components/common/LoadingView';
import { useCourseStore } from '@store/courseStore';
import { useTheme } from '@theme/index';
import type { CourseDTO } from '@api/types';

export const CoursesHome: React.FC = () => {
  const theme = useTheme();
  const { loading, courses, hydrateFromMock } = useCourseStore();
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    hydrateFromMock(mockCourses as CourseDTO[]);
  }, [hydrateFromMock]);

  const filteredCourses = useMemo(() => {
    if (!keyword) {
      return courses;
    }
    return courses.filter(course =>
      course.title.toLowerCase().includes(keyword.toLowerCase()) ||
      course.subject.toLowerCase().includes(keyword.toLowerCase()),
    );
  }, [keyword, courses]);

  if (loading) {
    return <LoadingView />;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <SectionHeader title="热门课程" subtitle="基于最近的报名热度" />
      <TextInput
        placeholder="搜索课程 / 老师 / 科目"
        placeholderTextColor={theme.colors.mutedText}
        value={keyword}
        onChangeText={setKeyword}
        style={[
          styles.search,
          {
            backgroundColor: theme.colors.surface,
            color: theme.colors.text,
            borderColor: theme.colors.border,
          },
        ]}
      />
      <FlashList
        estimatedItemSize={140}
        data={filteredCourses}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <CourseCard course={item} />}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={{ color: theme.colors.mutedText }}>暂无课程匹配</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  search: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 24,
  },
});

