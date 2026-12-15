# Deprem İzleyici — BSM447 Dönem Ödevi

| | |
|---|---|
| **Öğrenci no** | G231210011 |
| **Konu** | K13 · Deprem İzleyici (Kandilli verisi) |
| **Varyant** | a · Tüm son depremler |
| **Ek kural** | 2 · A→Z / Z→A sıralama |
| **Kalıcı veri** | AsyncStorage |
| **API** | https://api.orhanaydogdu.com.tr/deprem/kandilli/live |

## Özellikler
- **Liste:** Son depremler API'den çekilir; arama kutusu (büyük/küçük harf duyarsız); büyüklüğe göre renk (<3 yeşil, 3–3,9 turuncu, ≥4 kırmızı); "x dk önce" zaman.
- **A→Z / Z→A:** Düğme sırayı değiştirir, yazısı o anki sırayı gösterir.
- **Detay:** Derinlik, koordinatlar, en yakın il; Kaydet / Kaydedilenlerden çıkar.
- **Kaydedilenler:** AsyncStorage'da saklanır, uygulama kapatılıp açılınca durur.

## Ekran görüntüleri
| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](docs/liste.png) | ![Detay](docs/detay.png) | ![Kaydedilenler](docs/kaydedilenler.png) |

## Bağlantılar
- **APK:** https://expo.dev/accounts/efeince/projects/deprem-izleyici-g231210011/builds/38fa1950-e49d-4f55-bd5c-cab4e2527b9f
- **Ekran kaydı (≤1 dk):** https://drive.google.com/file/d/17KwHyUvji4b51a21WAJ3eQJaRF3f7FlZ/view?usp=sharing

## Çalıştırma
```bash
npm install
npx expo start
```
