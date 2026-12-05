import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Kaydedilenler ekranı - Favoriye eklenen depremlerin listeleneceği sekme ekranı
export default function KaydedilenlerEkrani() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Kaydedilenler Ekranı</Text>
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
