import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { BOOKS } from './data';

export default function LibraryScreen() {
  const router = useRouter();

  const handlePress = (item) => {
    // Utilise le chemin relatif vers le fichier de détails dans Expo Router
    router.push({
      pathname: "/(tabs)/screens/DetailsScreen",
      params: item, // Passe l'objet du livre 
    });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => handlePress(item)} // ✅ APPEL CORRIGÉ ICI
    >
      <View style={[styles.avatar, { backgroundColor: item.color }]}>
        <Text style={styles.avatarText}>{item.title.charAt(0)}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.author}>{item.author}</Text>
        <Text style={styles.subtitle}>{item.year} · {item.genre}</Text>
      </View>
      <Text style={styles.arrow}>〉</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>📖 Bibliothèque</Text>
      <FlatList 
        data={BOOKS}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', padding: 15 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#1a1a1a' },
  card: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    borderRadius: 15, 
    padding: 15, 
    marginBottom: 15,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  avatar: { width: 60, height: 60, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  info: { flex: 1, marginLeft: 15 },
  title: { fontSize: 16, fontWeight: 'bold' },
  author: { color: '#7f8c8d', fontSize: 14 },
  subtitle: { color: '#bdc3c7', fontSize: 12, marginTop: 4 },
  arrow: { color: '#bdc3c7', fontSize: 18 }
});