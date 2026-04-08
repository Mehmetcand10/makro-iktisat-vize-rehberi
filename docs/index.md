---
layout: home

hero:
  name: Makro İktisat
  text: Vize Çalışma Rehberi
  tagline: Documentation / Web-Portal tarzında — AD–AS, beklentiler, yeni klasik & yeni Keynesyen modeller, çarpan–hızlandıran.
  actions:
    - theme: brand
      text: Rehbere Başla
      link: /01-giris-as-modeli
    - theme: alt
      text: Sınav Stratejisi
      link: /07-ozet-sinav-stratejisi

features:
  - title: LaTeX & Türetim
    details: Kısa dönem arz, AD–AS kapalı çözüm, politika etkisizliği — adım adım matematik.
  - title: Okul Karşılaştırması
    details: Lucas eksik bilgi, Friedman yanılması, yapışkan ücret/fiyat, piyasa temizlenmesi.
  - title: Grafik Anlatımı
    details: SRAS–LRAS, talep şokları, daralma/genişleme fazları metinle “web görsel” tarzı.
  - title: Vercel’e Hazır
    details: Bu klasörü GitHub’a itin; Vercel’de kök dizin olarak bağlayıp yayınlayın.
---

## Dokümantasyon haritası

Bu site, el notlarınızda geçen **konjonktür**, **toplam talep–arz**, **IS–LM → AD**, **yapışkan fiyat/ücret**, **Lucas arz eğrisi**, **Friedman işçi yanılması**, **Samuelson çoğaltan–hızlandıran** ve **stagflasyon** başlıklarını tek çatı altında toplar.

| Bölüm | Konu |
| ------ | ----- |
| [1. Temel AS](/01-giris-as-modeli) | $y = \bar{y} + \alpha(P-P^e)$, fiyat sürprizi |
| [2. Türetimler](/02-matematiksel-turetimler) | $\frac{\beta}{1+\beta}(m-p^e)$ denge çıktısı |
| [3. Rasyonel beklentiler](/03-rasyonel-beklentiler-para-soklari) | $M-M^e$, politika etkisizliği |
| [4. Piyasa modelleri](/04-piyasa-modelleri-aksaikliklar) | Yeni klasik vs yeni Keynesyen tablo |
| [5. AD–AS grafik](/05-ad-as-grafik-analizi) | Kaymalar, kesişimler, fazlar |
| [6. Konjonktür](/06-konjonktur-carpan-hizlandiran) | Çarpan & hızlandıran matematiği |
| [7. Sınav](/07-ozet-sinav-stratejisi) | “Baba” soru taslakları |
| [8. Örnek sınav](/08-ornek-sinav-formullu) | Formüllü sorular, **Çözümü göster** düğmesi |

::: tip ÖNEMLİ (PDF / Baskı)
**PDF:** Tarayıcıda herhangi bir sayfayı **Yazdır → PDF olarak kaydet** ile dışa aktarabilirsiniz. Çok sayfalı çıktı için `npm run docs:build` sonrası `npm run docs:preview` ile siteyi açıp yazdırın.
:::

::: warning Ders uyumu
Semboller ($\alpha,\beta,m$) farklı notlarda farklı tanımlanabilir. Sınavda **hocanızın tanımını** esas alın.
:::

### Hızlı yerel çalıştırma

```bash
cd makro-rehber
npm install
npm run docs:dev
```

### Vercel yayını (özet)

1. Bu `makro-rehber` klasörünü bir GitHub reposunun köküne koyun (veya monorepo alt klasörü seçin).
2. [Vercel](https://vercel.com) → New Project → repoyu içe aktarın.
3. **Root Directory:** `makro-rehber` (veya projenizin yolu).
4. Build: `npm run docs:build` — Output: `docs/.vitepress/dist` (`vercel.json` ile tanımlı).

---

*Son güncelleme: içerik öğrenci notları ve standart makro iktisat ders kitapları ile hizalanacak şekilde derlenmiştir.*
