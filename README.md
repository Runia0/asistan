# Runia0 Asistan

**İnternet olmadan çalışan ilk yardım ve acil durum bilgi asistanı.** Sorununu kendi kelimelerinle yazarsın, asistan adım adım ne yapman gerektiğini anlatır.

> ⚠️ Bu uygulama profesyonel tıbbi yardımın ve ilk yardım eğitiminin yerini tutmaz. Ciddi bir durumda vakit kaybetmeden **112**'yi ara.

## Özellikler

- **Animasyonlu açılış:** Runia0 logosuna dokununca asistan açılır. Arkada dağlar, sis, yıldızlar ve kalp ritmi çizgisi var.
- **Sohbet arayüzü:** *"elimi fırında yaktım"*, *"çocuk bir şey yuttu nefes alamıyor"* gibi doğal cümleler anlaşılır. Türkçe ekleri, Türkçe karakter kullanılmadan yazılanları ve küçük yazım hatalarını tolere eder.
- **41 konu, 10 kategori:** kalp masajı, boğulma, kanama, yanık, kırık, bayılma, zehirlenme, sokma ve ısırma, deprem, yangın, gaz kaçağı ve daha fazlası.
- **Tek dokunuşla arama:** 112, 114 ve 187 düğmeleri telefonda doğrudan arar.
- **Tamamen internetsiz:** Ana ekrana eklendikten sonra internet olmadan açılır.
- **Eski cihaz desteği:** ES5 ile yazıldı, iPhone 4S (iOS 9) üzerinde de çalışır. Telefonda ve geniş ekranda farklı yerleşim kullanır.

## Nasıl çalışır?

Runia0 Asistan **gerçek bir yapay zekâ değildir**. Yazdığın cümleyi sadeleştirir: Türkçe karakterleri dönüştürür ve gereksiz kelimeleri atar. Sonra kelime kökleri ve ifadelerle `data.js` içindeki konuları puanlar ve en uygun cevabı gösterir. Puanlar birbirine yakınsa diğer olası konuları da önerir.

## Kaynaklar

- American Heart Association, 2025 CPR ve Acil Kardiyovasküler Bakım kılavuzu (boğulmada 5 sırt vuruşu + 5 karın basısı)
- Kızılay ve Avrupa Resüsitasyon Konseyi ilk yardım önerileri
- İngiliz Kızılhaçı ve NHS yanık önerileri (20 dakika serin akan su)
- AFAD afete hazırlık bilgileri (çök-kapan-tutun, acil durum çantası)
- T.C. Sağlık Bakanlığı Ulusal Zehir Danışma Merkezi (ALO 114)

## iPhone'a kurma (internetsiz)

1. Safari'de **runia0.github.io/asistan** adresini internet varken aç.
2. Paylaş düğmesine dokun ve **Ana Ekrana Ekle**'yi seç.
3. **Ana ekrandaki simgeyi internet varken bir kez aç**, 10–15 saniye bekle.
4. Bundan sonra internetsiz çalışır.

## Yeni konu ekleme

`data.js` içindeki `topics` listesine yeni bir nesne ekle:

```js
{
  id: 'ornek', cat: 'diger', icon: '🩹', title: 'Konu başlığı', urgent: false,
  kw: ['anahtar', 'kelime koku', 'birden fazla kelimeli ifade'], // Türkçe karakter olmadan
  intro: 'Kısa giriş.',
  steps: ['1. adım', '2. adım'],
  dont: ['Yapılmaması gereken'],          // isteğe bağlı
  when: ['Şu durumda 112\'yi ara'],         // isteğe bağlı
  note: 'Ek not', rel: ['ilgili-konu-id']   // isteğe bağlı
}
```

Değişiklikten sonra `offline.appcache` içindeki sürüm numarasını ve `sw.js` içindeki `CACHE` adını artır.

## Lisans

[MIT](LICENSE) © Runia0
