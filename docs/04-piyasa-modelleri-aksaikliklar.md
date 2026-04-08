# 4. Piyasa Modelleri ve Aksaklıklar (Karşılaştırmalı Analiz)

Bu sayfa, **Yeni Klasik** ve **Yeni Keynesyen** geleneklerini; notlarınızdaki **Lucas / eksik bilgi**, **Friedman işçi yanılması**, **yapışkan ücret** ve **yapışkan fiyat** başlıklarıyla bir tabloda birleştirir. Son bölümde **piyasa temizlenmesi** kavramı iki okul için yan yana konur.

---

## 4.1. Kavram haritası

```
Yeni Keynesyen ─────────────────────────────► SRAS (+): nominal katılık
  ├─ Yapışkan nominal ücret
  └─ Yapışkan fiyat / menü maliyeti

Yeni Klasik / rasyonel beklenti ───────────► SRAS (+): algı & sinyal hatası
  ├─ Friedman: işçi yanılması
  └─ Lucas: eksik bilgi (“ada” modeli)
```

---

## 4.2. Detaylı karşılaştırma tablosu

| Özellik | Yeni Klasik: Friedman (işçi yanılması) | Yeni Klasik: Lucas (eksik bilgi) | Yeni Keynesyen: Yapışkan ücret | Yeni Keynesyen: Yapışkan fiyat |
| ------- | -------------------------------------- | -------------------------------- | ------------------------------ | ------------------------------ |
| **Temel aksaklık** | İşçiler **$P^e$**’yi gecikmeli günceller; nominal ücret artışını reel ücret sanır. | Firmalar **genel fiyat** ile **nispi fiyat**ı karıştırır; toplam talep şokunu sektörel talep sanır. | Nominal ücret sözleşmeleri, kurallar, sosyal normlar nedeniyle **yavaş** ayarlanır. | Firmalar menü maliyeti, müşteri ilişkisi vb. ile fiyatı **sıklıkla değiştirmez**. |
| **Beklenti** | Genelde **uyumlu** ($P^e=P_{-1}$ vb.) | **Rasyonel**; hata ortalaması sıfır, sürpriz anlık | Uyumlu veya hibrit; çoğu modelde **$P^e$** sözleşmede kilitli | Çoğu modelde **önceden belirlenen fiyat** + esnek alt küme |
| **İşgücü piyasası** | Arz, algılanan reel ücrete $W/P^e$ tepki verir | Mikro: ada bazlı işgücü; agregede sinyal problemi | Talep, **gerçek** reel ücrete tepki verir; ücret yapışkınsa istihdam talep tarafından belirlenir | Üretim, talep yönetimi + kısmi fiyat esnekliği |
| **SRAS eğimi** | Pozitif: $P>P^e$ → daha fazla çalışma | Pozitif: yanlış nispi fiyat → fazla üretim | Pozitif: $P↑$, $W$ sabit → $W/P↓$ → $L↑$ → $y↑$ | Pozitif: ortalama fiyat, çıktı açığına duyarlı (Calvo/Rotemberg dışı sezgisel anlatım) |
| **Politika** | Öngörülemeyen para kısa vadede reel etki yaratabilir | Aynı; ayrıca **kural şeffaflığı** etkisizliği güçlendirir | **Öngörülen** politika bile kısa vadede reel etki (katılık) | Benzer şekilde nominal tepki gecikir |
| **Mikro temel** | Bilgi işleme maliyeti (basit) | Sinyal ayıklama, istatistiksel ayrım | Sözleşme teorisi, verim ücreti, iç piyasa | Menü maliyeti, Calvo lotaryası (ileri düzey) |

::: tip ÖNEMLİ
Friedman çoğu sınıflandırmada **“yeni klasik öncesi monetarist”** sayılsa da, SRAS’ı **yanlış algı** ile açıklama biçimi açısından **eksik bilgi ailesine** yakındır. Sınavda hocanızın etiketini kullanın.
:::

---

## 4.3. Lucas: “eksik bilgi” özeti

- Rekabetçi piyasalar, **rasyonel beklentiler**, **eksik bilgi** (ada modeli).
- Bireysel fiyat $p_i$ ve genel fiyat $p$ karıştırılır; üretim:

$$
y_i = \bar{y}_i + \alpha (p_i - p_i^e)
$$

Agregede tipik sonuç:

$$
y = \bar{y} + \alpha (p - p^e)
$$

**Sezgi:** Yalnızca **beklenmeyen** toplam fiyat hareketi, firmaları aldatır; beklenen politika **etkisizleşir** (Bölüm 3).

---

## 4.4. Friedman: işçi yanılması (workers’ misperception)

- İşçi arzı **algılanan reel ücrete** $W/P^e$ bağlıdır.
- $P$ ani yükselir, $P^e$ sabit kalırsa işçi **reel ücretin arttığını sanıp** daha çok çalışır; oysa $W/P$ düşmüş olabilir.
- Kısa vadede **istihdam ve çıktı** artar; beklentiler düzelince etki kaybolur.

---

## 4.5. Yeni Keynesyen: yapışkan ücret (nominal rigidities)

**Zincir (notlarınızla aynı):**

$$
P \uparrow \;\Rightarrow\; \frac{W}{P} \downarrow \;\Rightarrow\; L^d \uparrow \;\Rightarrow\; L \uparrow \;\Rightarrow\; y \uparrow
$$

**Varsayım:** $W$ kısa vadede **aşağı/yukarı** yeterince ayarlanamaz (aşağı rijitlik özellikle önemlidir).

Reel ücret bazen şöyle yazılır:

$$
\frac{W}{P} = w \cdot \frac{P^e}{P}
$$

($w$ nominal ücret kuralına göre değişir; sınavda hocanızın gösterimini kullanın.)

---

## 4.6. Yeni Keynesyen: yapışkan fiyat ve menü maliyeti

- Firmalar her dönem fiyatı değiştirmek istemez (**menu cost**): basılı katalog, pazarlama, müşteri kızgınlığı.
- Sonuç: genel şok geldiğinde tüm fiyatlar **senkron** ayarlanmaz; ortalama fiyat **yavaş** hareket eder → SRAS **yukarı eğimli** veya **hibrid** (Calvo: her dönem rastgele ayarlanan firmalar).

::: warning Stagflasyon bağlantısı
Negatif **arz** şoku (maliyet) SRAS’ı yukarı iter: $y \downarrow$, $P \uparrow$. Bu, **Keynesyen yapışkanlık** dünyasında da görülür; yani yapışkanlık “sadece talep yönetimi” değildir.
:::

---

## 4.7. Piyasa temizlenmesi (market clearing) — karşılaştırma

| Okul | Piyasa temizlenmesi | Kısa açıklama |
| ---- | ------------------- | ------------- |
| **Yeni klasik (standart)** | **Evet** (sürekli denge) | İşgücü ve mal piyasası sürekli **denge fiyatları** ile temizlenir; işsizlik **ihtiyari** (doğal oran). SRAS eğimi **bilgi** kaynaklıdır, **aşırı arz** değildir. |
| **Yeni Keynesyen** | **Kısa vadede zayıflar** | Nominal katılıklar nedeniyle **Walrasçı reel ücret** anında sağlanmayabilir; işsizlik **involuntary** görünümü (Keynesyen anlamda) tartışılır. |

::: danger ÖNEMLİ (Sınav ayrımı)
**“Temizlenme yok”** demek her zaman **Keynesyen** değildir: Lucas’ta piyasa **temizlenir**, fakat ajanlar **yanlış bilgi** ile optimumlarında kalır. **Keynesyen**’de ise fiyat/ücret **kilit** olduğu için denge **farklı bir kavramla** (kısmi denge, sabit fiyat dengesi) anlatılır.
:::

---

**Önceki:** [← Rasyonel beklentiler](/03-rasyonel-beklentiler-para-soklari) · **Sonraki:** [AD–AS grafik →](/05-ad-as-grafik-analizi)
