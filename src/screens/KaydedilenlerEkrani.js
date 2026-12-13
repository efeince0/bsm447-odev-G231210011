import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { getKaydedilenler } from '../storage';
import { magRengi, zamanOnce } from '../utils';

// Kaydedilenler ekranı - AsyncStorage'daki kayıtlı depremleri listeler
export default function KaydedilenlerEkrani({ navigation }) {
  const [liste, setListe] = useState([]);

  // Sekmeye her gelişte yeniden oku
  useEffect(() => {
    return navigation.addListener('focus', () => {
      getKaydedilenler().then(setListe);
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={liste}
        keyExtractor={item => item.earthquake_id}
        ListEmptyComponent={<Text style={styles.bos}>Henüz kayıt yok</Text>}
        renderItem={({ item }) => (
          // Kayda dokununca Detay ekranına gider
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
  bos: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: 'gray',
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
