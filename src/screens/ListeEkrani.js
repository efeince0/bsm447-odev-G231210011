import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

// Liste ekranı - Kandilli API'den çekilen depremlerin listelendiği ekran
export default function ListeEkrani() {
  // API'den gelen deprem dizisini tutan state
  const [depremler, setDepremler] = useState([]);

  // Ekran ilk açıldığında API'den son depremleri çekiyoruz
  useEffect(() => {
    fetch('https://api.orhanaydogdu.com.tr/deprem/kandilli/live')
      .then(cevap => cevap.json())
      .then(json => {
        console.log(json.result[0]); // İlk kaydı yazdırıp alan adlarını doğruluyoruz
        setDepremler(json.result);
      });
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={depremler}
        keyExtractor={item => item.earthquake_id}
        renderItem={({ item }) => (
          // Tek satır görünümü: başlık solda, büyüklük (mag) sağda
          <View style={styles.satir}>
            <Text style={styles.baslik}>{item.title}</Text>
            <Text style={styles.mag}>{item.mag}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  baslik: {
    flex: 1,
    fontSize: 15,
    marginRight: 10,
  },
  mag: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
