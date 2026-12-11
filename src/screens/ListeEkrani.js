import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { magRengi, zamanOnce } from '../utils';

// Liste ekranı - Kandilli API'den çekilen depremlerin listelendiği ekran
export default function ListeEkrani({ navigation }) {
  // API'den gelen deprem dizisini tutan state
  const [depremler, setDepremler] = useState([]);
  // Arama kutusuna yazılan metni tutan state
  const [arama, setArama] = useState('');
  // Sıralama yönünü tutan state: true = A→Z, başlangıç A→Z
  const [azSira, setAzSira] = useState(true);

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

  // Önce süz sonra sırala, [...] ile kopya alınarak asıl dizi bozulmaz
  const sirali = [...gosterilen].sort((a, b) =>
    azSira ? a.title.localeCompare(b.title, 'tr') : b.title.localeCompare(a.title, 'tr')
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.arama}
        placeholder='Deprem ara...'
        value={arama}
        onChangeText={setArama}
      />
      {/* Sıralama düğmesi: yazı o anki sırayı gösterir, basınca yön değişir */}
      <Button title={azSira ? 'A→Z' : 'Z→A'} onPress={() => setAzSira(!azSira)} />
      <FlatList
        data={sirali}
        keyExtractor={item => item.earthquake_id}
        renderItem={({ item }) => (
          // Tek satır: dokununca seçilen deprem kaydıyla Detay ekranına gider
          <TouchableOpacity
            style={styles.satir}
            onPress={() => navigation.navigate('Detay', { deprem: item })}
          >
            <View style={{ flex: 1, marginRight: 10 }}>
              <Text style={styles.baslik}>{item.title}</Text>
              <Text style={styles.zaman}>{zamanOnce(item.created_at)}</Text>
            </View>
            <View style={[styles.rozet, { backgroundColor: magRengi(item.mag) }]}>
              <Text style={styles.mag}>{item.mag}</Text>
            </View>
          </TouchableOpacity>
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
