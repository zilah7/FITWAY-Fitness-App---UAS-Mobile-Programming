// SimpleApp.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎯 FITWAY FITNESS APP</Text>
      <Text style={styles.subtitle}>Aplikasi UAS - React Native dengan Expo</Text>
      <View style={styles.box}>
        <Text style={styles.feature}>✅ Track Workout & Exercises</Text>
        <Text style={styles.feature}>✅ Nutrition & Calorie Tracking</Text>
        <Text style={styles.feature}>✅ Progress Monitoring</Text>
        <Text style={styles.feature}>✅ Community Features</Text>
      </View>
      <Text style={styles.footer}>By: Nazilah | Teknik Informatika</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: 'white',
    marginBottom: 30,
    textAlign: 'center',
    opacity: 0.9,
  },
  box: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    width: '90%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  feature: {
    fontSize: 18,
    marginVertical: 8,
    color: '#333',
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    color: 'white',
    opacity: 0.8,
    fontSize: 14,
  },
});