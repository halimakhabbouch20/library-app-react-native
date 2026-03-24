import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  Alert, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';

export default function TP4Screen() {
  // --- ÉTATS EXERCICE 1 ---
  const [nameHello, setNameHello] = useState('');

  // --- ÉTATS EXERCICE 2 ---
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // État pour l'affichage final du formulaire
  const [result, setResult] = useState<{ first: string, last: string, email: string, phone: string } | null>(null);

  const handleShowForm = () => {
    setResult({
      first: firstName,
      last: lastName,
      email: email,
      phone: phone
    });
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* ================= EXERCICE 1 : SAY HELLO ================= */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Exercice 1 : Say Hello</Text>
          <View style={styles.card}>
            <Text style={styles.label}>What is your name?</Text>
            <TextInput
              style={styles.input}
              placeholder="Entrez votre nom pour le test"
              value={nameHello}
              onChangeText={setNameHello}
            />
            <TouchableOpacity 
              style={styles.buttonBlue} 
              onPress={() => Alert.alert('Alert', `Hello, ${nameHello}`)}
            >
              <Text style={styles.buttonText}>SAY HELLO</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ================= EXERCICE 2 : FORMULAIRE COMPLET ================= */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Exercice 2 : Formulaire de saisie</Text>
          <View style={styles.card}>
            
            <Text style={styles.label}>Prénom :</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Ahmed"
              value={firstName}
              onChangeText={setFirstName}
            />

            <Text style={styles.label}>Nom :</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Alami"
              value={lastName}
              onChangeText={setLastName}
            />

            <Text style={styles.label}>Email :</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: contact@univ.ma"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.label}>Téléphone :</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 0612345678"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />

            <TouchableOpacity style={styles.buttonGreen} onPress={handleShowForm}>
              <Text style={styles.buttonText}>AFFICHER</Text>
            </TouchableOpacity>

            {/* Affichage des données saisies (seulement si le bouton est cliqué) */}
            {result && (
              <View style={styles.resultContainer}>
                <Text style={styles.resultTitle}>Résultat de la saisie :</Text>
                <Text style={styles.resultText}>Prénom : <Text style={styles.bold}>{result.first}</Text></Text>
                <Text style={styles.resultText}>Nom : <Text style={styles.bold}>{result.last}</Text></Text>
                <Text style={styles.resultText}>Email : <Text style={styles.bold}>{result.email}</Text></Text>
                <Text style={styles.resultText}>Tél : <Text style={styles.bold}>{result.phone}</Text></Text>
              </View>
            )}
          </View>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f6fa' 
  },
  scrollContent: { 
    paddingBottom: 40 
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2f3640',
    marginBottom: 10,
    textAlign: 'center',
  },
  card: { 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    padding: 25, 
    elevation: 5, 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 8 
  },
  label: { 
    fontSize: 14, 
    color: '#7f8c8d', 
    marginBottom: 5, 
    fontWeight: '600' 
  },
  input: { 
    backgroundColor: '#f9f9f9', 
    borderWidth: 1, 
    borderColor: '#dcdde1', 
    borderRadius: 10, 
    padding: 12, 
    marginBottom: 15,
    fontSize: 16 
  },
  buttonBlue: { 
    backgroundColor: '#4a69bd', 
    borderRadius: 10, 
    padding: 15, 
    alignItems: 'center' 
  },
  buttonGreen: { 
    backgroundColor: '#44bd32', 
    borderRadius: 10, 
    padding: 15, 
    alignItems: 'center', 
    marginTop: 10 
  },
  buttonText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold',
    letterSpacing: 0.5
  },
  resultContainer: { 
    marginTop: 25, 
    padding: 15, 
    backgroundColor: '#effaf0', 
    borderRadius: 12, 
    borderLeftWidth: 5, 
    borderLeftColor: '#44bd32' 
  },
  resultTitle: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#2f3640', 
    marginBottom: 8 
  },
  resultText: { 
    fontSize: 15, 
    color: '#353b48', 
    marginBottom: 4 
  },
  bold: { 
    fontWeight: 'bold', 
    color: '#000' 
  }
});