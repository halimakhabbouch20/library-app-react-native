import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function DetailsScreen() {
  const book = useLocalSearchParams(); 
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={{ color: '#4a69bd', fontWeight: 'bold' }}>← Retour à la liste</Text>
      </TouchableOpacity>

      <View style={styles.mainCard}>
        <View style={styles.header}>
          <View style={[styles.avatar, { backgroundColor: book.color || '#f1c40f' }]}>
            <Text style={styles.avatarText}>{book.title ? book.title.charAt(0) : '?'}</Text>
          </View>
          <View>
            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.author}>{book.author}</Text>
          </View>
        </View>

        <View style={styles.grid}>
          <InfoBox label="Année" value={book.year} icon="📅" />
          <InfoBox label="Genre" value={book.genre} icon="📚" />
          <InfoBox label="Pages" value={book.pages || '96'} icon="📖" />
          <InfoBox label="ISBN" value={book.isbn || 'N/A'} icon="#" />
        </View>

        <Text style={styles.descTitle}>Description</Text>
        <Text style={styles.description}>{book.description}</Text>
      </View>
    </ScrollView>
  );
}

const InfoBox = ({ label, value, icon }) => (
  <View style={styles.infoBox}>
    <Text style={styles.label}>{icon} {label}</Text>
    <Text style={styles.boldValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8', padding: 15 },
  backButton: { marginBottom: 20 },
  mainCard: { backgroundColor: '#fff', borderRadius: 20, padding: 20, elevation: 5 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  avatar: { width: 70, height: 70, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  avatarText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  title: { fontSize: 22, fontWeight: 'bold' },
  author: { color: '#7f8c8d' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  infoBox: { width: '48%', backgroundColor: '#f8f9fa', padding: 12, borderRadius: 12, marginBottom: 10 },
  label: { color: '#7f8c8d', fontSize: 12 },
  boldValue: { fontWeight: 'bold', marginTop: 5 },
  descTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
  description: { color: '#555', lineHeight: 22, textAlign: 'justify' }
});