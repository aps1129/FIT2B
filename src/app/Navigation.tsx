import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DashboardScreen } from '../screens/home/DashboardScreen';
import { FoodSearchScreen } from '../screens/food/FoodSearchScreen';
import { FoodDetailScreen } from '../screens/food/FoodDetailScreen';
import { WorkoutHomeScreen } from '../screens/workout/WorkoutHomeScreen';
import { ActivityHomeScreen } from '../screens/activity/ActivityHomeScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';

import { colors, palette } from '../theme/colors';
import { typography } from '../theme/typography';
import { radius, spacing } from '../theme/spacing';
import { RootStackParamList, TabParamList } from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// ─── Tab icons ────────────────────────────────────────────────────
const TAB_ICONS: Record<string, { icon: string; activeIcon: string }> = {
  Home:     { icon: '○', activeIcon: '●' },
  Food:     { icon: '⊙', activeIcon: '⊙' },
  Workout:  { icon: '△', activeIcon: '▲' },
  Activity: { icon: '◻', activeIcon: '◼' },
  Profile:  { icon: '◇', activeIcon: '◆' },
};

const TAB_LABELS: Record<string, string> = {
  Home: 'Today', Food: 'Food', Workout: 'Gym', Activity: 'Activity', Profile: 'Profile',
};

// ─── Custom Tab Bar ────────────────────────────────────────────────
function CustomTabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[tabStyles.wrapper, { paddingBottom: insets.bottom }]}>
      <View style={tabStyles.container}>
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          const label = TAB_LABELS[route.name] ?? route.name;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={tabStyles.tab}
              activeOpacity={0.7}
            >
              {/* Center tab (Workout) gets special treatment */}
              {route.name === 'Workout' ? (
                <View style={[tabStyles.centerBtn, isFocused && tabStyles.centerBtnActive]}>
                  <Text style={[tabStyles.centerIcon, isFocused && tabStyles.centerIconActive]}>
                    {isFocused ? '▲' : '△'}
                  </Text>
                </View>
              ) : (
                <>
                  <View style={[tabStyles.iconWrap, isFocused && tabStyles.iconWrapActive]}>
                    <Text style={[tabStyles.icon, isFocused && tabStyles.iconActive]}>
                      {isFocused ? TAB_ICONS[route.name].activeIcon : TAB_ICONS[route.name].icon}
                    </Text>
                  </View>
                  <Text style={[tabStyles.label, isFocused && tabStyles.labelActive]}>
                    {label}
                  </Text>
                </>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ─── Tab Navigator ─────────────────────────────────────────────────
function TabNavigator() {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="Food" component={FoodSearchScreen} />
      <Tab.Screen name="Workout" component={WorkoutHomeScreen} />
      <Tab.Screen name="Activity" component={ActivityHomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// ─── Root Stack Navigator ──────────────────────────────────────────
export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.bg },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Tabs" component={TabNavigator} />
        <Stack.Screen
          name="FoodSearch"
          component={FoodSearchScreen}
          options={{ animation: 'slide_from_bottom' }}
        />
        <Stack.Screen
          name="FoodDetail"
          component={FoodDetailScreen}
          options={{ animation: 'slide_from_right' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ─── Tab bar styles ───────────────────────────────────────────────

const tabStyles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    paddingHorizontal: spacing.lg,
    paddingTop: 8,
  },
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 20,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  iconWrapActive: {
    backgroundColor: colors.caloriesDim,
  },
  icon: {
    fontSize: 14,
    color: colors.textMuted,
  },
  iconActive: {
    color: colors.accent,
  },
  label: {
    ...typography.tab,
    color: colors.textMuted,
  },
  labelActive: {
    color: colors.accent,
  },
  // Center workout button
  centerBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  centerBtnActive: {
    backgroundColor: colors.caloriesDim,
    borderColor: colors.accent,
    shadowColor: colors.accent,
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  centerIcon: {
    fontSize: 18,
    color: colors.textMuted,
  },
  centerIconActive: {
    color: colors.accent,
  },
});
