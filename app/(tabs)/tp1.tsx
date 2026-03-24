import React from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';

/**
 * Composant réutilisable pour l'Exercice 2
 * @param title - Texte du bouton
 * @param onPress - Fonction de l'alerte
 * @param color - Couleur de fond du bouton
 */
const MyButton = ({ title, onPress, color }: { title: string, onPress: () => void, color: string }) => (
  <TouchableOpacity 
    onPress={onPress} 
    style={[styles.customButton, { backgroundColor: color }]}
  >
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);

export default function TP1Screen() {
  return (
    <ScrollView style={styles.container}>
      
      {/* EXERCICE 1 : BOUTONS STANDARDS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Exercice 1 : Un seul composant appelé</Text>
        <View style={styles.card}>
          {/* Bouton TEST1 */}
          <Button 
            title="TEST1" 
            onPress={() => Alert.alert('Alert', 'ceci est un test1')} 
          />
          
          <View style={{ height: 20 }} />

          {/* Bouton TEST2 */}
          <TouchableOpacity 
            style={[styles.customButton, { backgroundColor: 'green' }]} 
            onPress={() => Alert.alert('Alert', 'ceci est un test2')}
          >
            <Text style={styles.buttonText}>Test2</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* EXERCICE 2 : PASSAGE DE PROPS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Exercice 2 : Deux composants avec props</Text>
        <View style={styles.card}>
          {/* Bouton Début du Test2 */}
          <MyButton 
            title="Début du Test2" 
            color="#4a69bd" 
            onPress={() => Alert.alert('Alert', 'ceci est le debut du test2')} 
          />
          
          <View style={{ height: 20 }} />
          
          {/* Bouton Fin du Test2 */}
          <MyButton 
            title="Fin du Test2" 
            color="#eb4d4b" 
            onPress={() => Alert.alert('Alert', 'ceci est la fin du test2')} 
          />
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f0f4f8' 
  },
  section: { 
    padding: 20 
  },
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#555', 
    marginBottom: 10, 
    textAlign: 'center' 
  },
  card: { 
    backgroundColor: '#fff', 
    borderRadius: 15, 
    padding: 25, 
    elevation: 4, 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 10 
  },
  customButton: { 
    padding: 12, 
    borderRadius: 8, 
    alignItems: 'center' 
  },
  buttonText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
});