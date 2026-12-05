import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Detay ekranı - Seçilen depremin detaylarının gösterileceği ekran
export default function DetayEkrani() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Detay Ekranı</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
