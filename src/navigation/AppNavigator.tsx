import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CoursesHome } from '@features/courses/screens/CoursesHome';
import { ScheduleCalendar } from '@features/schedule/screens/ScheduleCalendar';
import { ProfileScreen } from '@features/profile/screens/ProfileScreen';
import { useTheme } from '@theme/index';

export type AppTabParamList = {
  Courses: undefined;
  Schedule: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<AppTabParamList>();

export const AppNavigator: React.FC = () => {
  const theme = useTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.mutedText,
        tabBarStyle: { backgroundColor: theme.colors.surface },
        tabBarIcon: ({ color }) => <Text style={{ color }}>{getIcon(route.name)}</Text>,
      })}
    >
      <Tab.Screen name="Courses" component={CoursesHome} options={{ title: '课程' }} />
      <Tab.Screen name="Schedule" component={ScheduleCalendar} options={{ title: '课表' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: '我的' }} />
    </Tab.Navigator>
  );
};

const getIcon = (routeName: keyof AppTabParamList) => {
  switch (routeName) {
    case 'Courses':
      return 'C';
    case 'Schedule':
      return 'S';
    case 'Profile':
      return 'P';
    default:
      return '-';
  }
};

