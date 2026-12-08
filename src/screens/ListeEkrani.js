import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet } from 'react-native';
import { magRengi, zamanOnce } from '../utils';

// Liste ekranı - Kandilli API'den çekilen depremlerin listelendiği ekran
export default function ListeEkrani() {
  // API'den gelen deprem dizisini tutan state
  const [depremler, setDepremler] = useState([]);
  // Arama kutusuna yazılan metni tutan state
  const [arama, setArama] = useState('');

  // Ekran ilk açıldığında API'den son depremleri çekiyoruz
  useEffect(() => {
    fetch('https://api.orhanaydogdu.com.tr/deprem/kandilli/live')
      .then(cevap => cevap.json())
      .then(json => {
        console.log(json.result[0]); // İlk kaydı yazdırıp alan adlarını doğruluyoruz
        setDepremler(json.result);
      });
  }, []);

  // Arama metnine göre süzme (büyük/küçük harf duyarsız, Türkçe I/İ için tr-TR)
  const gosterilen = depremler.filter(item =>
    item.title.toLocaleLowerCase('tr-TR').includes(arama.toLocaleLowerCase('tr-TR'))
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.arama}
        placeholder='Deprem ara...'
        value={arama}
        onChangeText={setArama}
      />
      <FlatList
        data={gosterilen}
        keyExtractor={item => item.earthquake_id}
        renderItem={({ item }) => (
          // Tek satır: solda başlık ve geçen süre, sağda renkli büyüklük rozeti
          <View style={styles.satir}>
            <View style={{ flex: 1, marginRight: 10 }}>
              <Text style={styles.baslik}>{item.title}</Text>
              <Text style={styles.zaman}>{zamanOnce(item.created_at)}</Text>
            </View>
            <View style={[styles.rozet, { backgroundColor: magRengi(item.mag) }]}>
              <Text style={styles.mag}>{item.mag}</Text>
            </View>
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
  arama: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    margin: 10,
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
    fontSize: 15,
  },
  zaman: {
    fontSize: 12,
    color: 'gray',
    marginTop: 4,
  },
  rozet: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  mag: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
