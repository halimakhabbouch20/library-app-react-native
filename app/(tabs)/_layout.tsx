import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: '#4a69bd',
      headerStyle: { backgroundColor: '#4a69bd' },
      headerTintColor: '#fff'
    }}>
       <Tabs.Screen name="index" options={{ title: 'TP5', tabBarIcon: ({color}) => <Ionicons name="book" size={22} color={color}/> }} />
             <Tabs.Screen name="tp4" options={{ title: 'TP4', tabBarIcon: ({color}) => <Ionicons name="cart" size={22} color={color}/> }} />
                   <Tabs.Screen name="tp2" options={{ title: 'TP2', tabBarIcon: ({color}) => <Ionicons name="list" size={22} color={color}/> }} />
      <Tabs.Screen name="tp1" options={{ title: 'TP1', tabBarIcon: ({color}) => <Ionicons name="calculator" size={22} color={color}/> }} />
    </Tabs>
  );
}