import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';

// Composant Exercice3 (Gestion de l'état local)
const Exercice3 = ({ title }: { title: string }) => {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.exerciceContainer}>
      <Text style={styles.titleLabel}>{title}</Text>
      <Text style={styles.countText}>you clicked me {count} fois</Text>
      <View style={styles.buttonWrapper}>
        <Button 
          title="PRESS ME" 
          onPress={() => setCount(count + 1)} 
          color="#4a69bd"
        />
      </View>
    </View>
  );
};

export default function TP2Screen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Exercice 1 & 2 : Gestion de l'état</Text>
        
        {/* Premier composant avec son propre état */}
        <View style={styles.card}>
          <Exercice3 title="Instance 1" />
        </View>

        {/* Deuxième composant avec un état indépendant */}
        <View style={styles.card}>
          <Exercice3 title="Instance 2" />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#4a69bd', // Bordure bleue comme dans la solution
    shadowColor: '#000',
    shadowOpacity: 0.1,
    elevation: 4,
  },
  exerciceContainer: {
    alignItems: 'center',
  },
  titleLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5,
    fontStyle: 'italic',
  },
  countText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2d3436',
    marginBottom: 15,
  },
  buttonWrapper: {
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden', // Pour arrondir les bords du bouton natif
  },
});