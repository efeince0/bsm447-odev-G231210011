import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { magRengi } from '../utils';

// Detay ekranı - Seçilen depremin detaylarını route.params üzerinden gösterir
export default function DetayEkrani({ route }) {
  // Liste ekranından gönderilen deprem kaydı
  const deprem = route.params.deprem;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.baslik}>{deprem.title}</Text>

      {/* Büyüklüğe göre arka plan rengi değişen rozet */}
      <View style={[styles.rozet, { backgroundColor: magRengi(deprem.mag) }]}>
        <Text style={styles.rozetYazi}>{'Büyüklük: ' + deprem.mag}</Text>
      </View>

      <Text style={styles.satir}>{'Tarih: ' + deprem.date_time}</Text>
      <Text style={styles.satir}>{'Derinlik: ' + deprem.depth + ' km'}</Text>
      {/* coordinates = [boylam, enlem], önce boylam */}
      <Text style={styles.satir}>{'Enlem: ' + deprem.geojson.coordinates[1]}</Text>
      <Text style={styles.satir}>{'Boylam: ' + deprem.geojson.coordinates[0]}</Text>
      <Text style={styles.satir}>
        {'En yakın il: ' + deprem.location_properties.closestCity.name}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  baslik: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  rozet: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginBottom: 12,
  },
  rozetYazi: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  satir: {
    fontSize: 16,
    marginBottom: 10,
  },
});
