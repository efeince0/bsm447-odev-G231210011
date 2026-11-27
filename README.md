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
- **APK:** <EAS build linkini buraya yaz>
- **Ekran kaydı (≤1 dk):** <video linkini buraya yaz>

## Çalıştırma
```bash
npm install
npx expo start
```
