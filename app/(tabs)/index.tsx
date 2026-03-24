import React, { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function HomeScreen() {
  // මෙතන 'fconst' වෙනුවට 'const' විය යුතුයි
  const [count, setCount] = useState<number>(0);

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Hello Reshika!</Text>
      
      <View style={styles.counterBox}>
        <Text style={styles.countLabel}>ඔයා Button එක එබූ වාර ගණන:</Text>
        <Text style={styles.countNumber}>{count}</Text>
      </View>

      <Button 
        title="Click Me!" 
        onPress={() => setCount(count + 1)} 
        color="#3498db"
      />

      <View style={{ marginTop: 10 }}>
        <Button 
          title="Reset" 
          onPress={() => setCount(0)} 
          color="#e74c3c"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#2c3e50',
  },
  counterBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  countLabel: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  countNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
});