import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenler';

// Kaydedilen depremler listesini AsyncStorage'dan okur
export async function getKaydedilenler() {
  const metin = await AsyncStorage.getItem(ANAHTAR);
  return metin ? JSON.parse(metin) : [];
}

// Deprem listede yoksa ekler ve AsyncStorage'a kaydeder
export async function kaydet(deprem) {
  const liste = await getKaydedilenler();
  const varMi = liste.some(d => d.earthquake_id === deprem.earthquake_id);
  if (!varMi) {
    liste.push(deprem);
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));
  }
}

// Verilen id'ye sahip depremi listeden çıkarıp kaydeder
export async function cikar(id) {
  const liste = await getKaydedilenler();
  const yeniListe = liste.filter(d => d.earthquake_id !== id);
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeniListe));
}

// Verilen id'ye sahip depremin kayıtlı olup olmadığını kontrol eder
export async function kayitliMi(id) {
  const liste = await getKaydedilenler();
  return liste.some(d => d.earthquake_id === id);
}
