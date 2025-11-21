import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Calendar, DateObject } from 'react-native-calendars';
import { mockSchedule } from '@mock';
import { useTheme } from '@theme/index';
import type { ScheduleSlotDTO } from '@api/types';

const markedDates = mockSchedule.reduce<Record<string, { marked: boolean; dotColor: string }>>(
  (acc, slot) => {
    acc[slot.date] = { marked: true, dotColor: '#34C759' };
    return acc;
  },
  {},
);

export const ScheduleCalendar: React.FC = () => {
  const theme = useTheme();
  const slotsByDate = useMemo(() => groupByDate(mockSchedule), []);
  const today = new Date().toISOString().split('T')[0];

  const renderSlots = (date: string) => {
    const slots = slotsByDate[date];
    if (!slots) {
      return <Text style={{ color: theme.colors.mutedText }}>该日暂无课程安排</Text>;
    }
    return slots.map(slot => (
      <View key={slot.id} style={[styles.slot, { borderColor: theme.colors.border }]}>
        <Text style={[styles.slotTitle, { color: theme.colors.text }]}>{slot.courseId}</Text>
        <Text style={{ color: theme.colors.mutedText }}>
          {slot.start} - {slot.end}
        </Text>
      </View>
    ));
  };

  const [selectedDate, setSelectedDate] = React.useState(today);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Calendar
        markedDates={{
          ...markedDates,
          [selectedDate]: { selected: true, selectedColor: theme.colors.primary, marked: !!markedDates[selectedDate] },
        }}
        onDayPress={(day: DateObject) => setSelectedDate(day.dateString)}
        theme={{
          calendarBackground: theme.colors.background,
          dayTextColor: theme.colors.text,
          monthTextColor: theme.colors.text,
          arrowColor: theme.colors.primary,
          textSectionTitleColor: theme.colors.mutedText,
        }}
      />
      <View style={styles.slotContainer}>{renderSlots(selectedDate)}</View>
    </View>
  );
};

const groupByDate = (slots: ScheduleSlotDTO[]) =>
  slots.reduce<Record<string, ScheduleSlotDTO[]>>((acc, slot) => {
    if (!acc[slot.date]) {
      acc[slot.date] = [];
    }
    acc[slot.date].push(slot);
    return acc;
  }, {});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  slotContainer: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  slot: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  slotTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
});

