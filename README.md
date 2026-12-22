# Ares: Mars Dünyalaştırma

Three.js ile geliştirilmiş gerçekçi 3D Mars temizleme ve dünyalaştırma simülasyon oyunu.

**Canlı Oyun (GitHub Pages):** https://hakanviolet.github.io/ares-mars-terraforming/

## Özellikler
- **512px PBR Dokular ve 3D Kabartma**: Wind-rippled Mars regoliti, koyu ıslak bazalt toprak, çok tonlu çim/yosun, katmanlı kaya normal haritaları ve temizlenen alanların kenarında fiziksel 3D toz eğimi (bevel).
- **4 Dünyalaştırma Fazı**: Toksik kabuk temizliği → yosun ve ilk bitki örtüsü → sıvı su ve göller → mavi gökyüzü, bulutlar ve kuş sürüleri.
- **Etkileşimli Mars Dünyası**: 135 fiziksel toz yığını (kombo ödülleri), 32 İlmenit ve Su Buzu kristali, 4 buzul gayzeri, 3 gömülü Mars enkazı (kalıcı güçlendirme) ve kargo roketi sevkiyatı.
- **Dinamik Atmosfer ve IBL**: `PMREMGenerator` yansımaları, seçici Bloom ve **`T`** tuşuyla değişen Mars güneş döngüsü (Altın Saat, Öğle, Mavi Gün Batımı, Phobos Gecesi, Otomatik Sol).
- **Araçlar ve Otomasyon**: 5 alet, 4 kıyafet geliştirmesi, 2 sürülebilir araç (Rover & Terra-Crawler), 2 otonom yardımcı (Mars-Bot Mk.I & Aero-Drone Mk.II) ve inşa edilebilir tesisler.

## Kontroller
- **WASD / Ok Tuşları**: Hareket ve araç sürüşü (`Shift` koşu, `Space` zıpla / jetpack)
- **Sol Tık**: Yüzey süpür · **Sağ Tık Sürükle**: Bakış · **`P`**: FPS fare kilidi
- **`Q`**: Oto-süpürge · **`1–5`**: Alet seçimi · **`F`**: Rover bin/in
- **`B`**: Mağaza · **`M`**: Taktik harita ve hızlı seyahat · **`G`**: Yüzey tarayıcı · **`T`**: Güneş saati · **`V`**: 1./3. şahıs kamera

## Yerel Geliştirme
```bash
npm install
npm run dev
```
