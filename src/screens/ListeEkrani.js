import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Liste ekranı - Depremlerin listeleneceği ana sekme ekranı
export default function ListeEkrani() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Liste Ekranı</Text>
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
