import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { StyleSheet, Text, View, type ColorValue } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

type IconName = keyof typeof Ionicons.glyphMap;

/** Active tab: lime fill with an ink outline, so the icon stays visible on white. */
function icon(name: IconName, active: IconName) {
  function TabIcon({ focused, color }: { focused: boolean; color: ColorValue }) {
    if (!focused) return <Ionicons name={name} size={24} color={color as string} />;
    return (
      <View style={styles.icon}>
        <Ionicons name={active} size={24} color={Colors.lime} style={StyleSheet.absoluteFill} />
        <Ionicons name={name} size={24} color={Colors.ink} />
      </View>
    );
  }
  return TabIcon;
}

const styles = StyleSheet.create({
  icon: { width: 24, height: 24 },
  label: { fontFamily: Fonts.bodySemi, fontSize: 11 },
  labelActive: { fontFamily: Fonts.bodyExtraBold },
});

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.ink,
        tabBarLabel: ({ focused, color, children }) => (
          <Text style={[styles.label, { color: color as string }, focused && styles.labelActive]}>{children}</Text>
        ),
        tabBarInactiveTintColor: Colors.muted,
        tabBarStyle: { backgroundColor: Colors.white, borderTopColor: Colors.line },
        sceneStyle: { backgroundColor: Colors.cream },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Plans', tabBarIcon: icon('compass-outline', 'compass') }}
      />
      <Tabs.Screen
        name="mine"
        options={{ title: 'My plans', tabBarIcon: icon('calendar-outline', 'calendar') }}
      />
      <Tabs.Screen
        name="chats"
        options={{ title: 'Chats', tabBarIcon: icon('chatbubbles-outline', 'chatbubbles') }}
      />
      <Tabs.Screen
        name="cerchia"
        options={{ title: 'Cerchia', tabBarIcon: icon('people-outline', 'people') }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Profile', tabBarIcon: icon('person-outline', 'person') }}
      />
    </Tabs>
  );
}
