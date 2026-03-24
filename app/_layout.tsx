import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#4a69bd' }, // Le bleu du TP 
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        {/* L'écran principal avec les onglets */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        
        {/* Déclaration de l'écran de détails pour qu'il soit accessible via router.push */}
        <Stack.Screen 
          name="(tabs)/screens/DetailsScreen" 
          options={{ title: 'TP5 — Détails du livre' }} 
        />
        
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}