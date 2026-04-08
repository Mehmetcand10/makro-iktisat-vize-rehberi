# 2. Matematiksel Türetimler (AD–AS Kapalı Çözüm)

Bu bölümde, **basitleştirilmiş toplam talep (AD)** ve **kısa dönem toplam arz (SRAS)** denklemlerini birlikte çözerek denge çıktısını türetiyoruz. Notlarınızdaki ifade

$$
y = \frac{\beta}{1+\beta}\, m - \frac{\beta}{1+\beta}\, p^e
$$

(log–doğrusal veya uyumlu ölçekte) bu çerçevenin doğal sonucudur.

---

## 2.1. Başlangıç denklemleri (standart sadeleştirme)

### Toplam arz (SRAS) — log form

Kısa dönemde çıktı, beklenmediş fiyat (veya enflasyon) ile hareket eder:

$$
y = \bar{y} + \beta \left( p - p^e \right)
$$

Burada $p = \ln P$, $p^e = \ln P^e$, $\beta > 0$. (Bazı kaynaklarda $\beta$ yerine $\alpha$ kullanılır; **aynı rol**.)

::: tip Not
Bölüm 1’de seviye formunda $\alpha(P-P^e)$ kullanmıştık. Küçük sapmalarda **log farkı** yaklaşık olarak oransal sapmayı verir; ders notunuz hangisini kullanıyorsa sınavda ona dönün.
:::

### Toplam talep (AD) — sade log doğrusal biçim

Para veya maliye kanallarının özü, çoğu sınav sorusunda şu minimal forma indirgenir:

$$
y = m - p
$$

Burada $m$, **log para arzı** (veya “nominal talebi özetleyen politika göstergesi”) olarak düşünülebilir; $p$ yükseldikçe reel para $m-p$ düşer, talep baskısı azalır — IS–LM’den gelen **negatif AD eğiminin** özeti.

---

## 2.2. Adım adım türetim

**Adım 1 — AD’den $p$’yi çöz:**

$$
p = m - y
$$

**Adım 2 — SRAS’e yerleştir:**

$$
y = \bar{y} + \beta \left( (m - y) - p^e \right)
$$

**Adım 3 — $y$ terimlerini sola topla:**

$$
y = \bar{y} + \beta m - \beta y - \beta p^e
$$

$$
y + \beta y = \bar{y} + \beta m - \beta p^e
$$

$$
y (1 + \beta) = \bar{y} + \beta \left( m - p^e \right)
$$

**Adım 4 — Denge çıktısı:**

$$
y = \frac{1}{1+\beta}\,\bar{y} + \frac{\beta}{1+\beta}\,\left( m - p^e \right)
$$

### Notlarınızdaki forma indirgeme

Eğer analiz **$\bar{y}=0$** ile normalize edilmiş log-sapma çıktısı üzerinde yapılıyorsa (yani $y$ zaten açık olarak tanımlanıyorsa), son terim basitleşir:

$$
y = \frac{\beta}{1+\beta}\, m - \frac{\beta}{1+\beta}\, p^e
$$

Bu, sizin prompt’ta verilen ifadeyle aynıdır (ikinci terimde eksi işareti, $p^e$’nin çıktıyı **aşağı** çekmesini gösterir).

---

## 2.3. Katsayıların ekonomik okuması

$$
y = \underbrace{\frac{\beta}{1+\beta}}_{\text{para kanalı payı}} \, m \;-\; \underbrace{\frac{\beta}{1+\beta}}_{\text{aynı katsayı}} \, p^e \quad (\bar{y}=0 \text{ normalizasyonunda})
$$

| Şok | Etki | Sezgi |
| --- | ---- | ----- |
| $m \uparrow$ (genişleme) | $y \uparrow$ | Nominal talep artar; kısa vadede çıktı yükselir. |
| $p^e \uparrow$ | $y \downarrow$ | Beklenen fiyat yükselmişse, aynı $m$ ile reel denge sıkılaşır; firmalar “daha yüksek maliyet / daha düşük reel talep” ile karşılaşır. |

::: danger ÖNEMLİ (Zıtlık)
**Para arzı** ($m$) ve **fiyat beklentisi** ($p^e$) denge çıktısı üzerinde **zıt yönde** işler: para genişlemesi çıktıyı desteklerken, **yüksek enflasyon beklentisi** arz–talep dengesini baskılayıcı etkiler (özellikle SRAS sola kaydığı yorumlarıyla birleştirildiğinde daha da güçlenir; burada kapalı çözümde $p^e$ doğrudan denklemde).
:::

---

## 2.4. Denge fiyat düzeyi (tamamlayıcı)

$p = m - y$ kullanarak:

$$
p = m - \frac{\beta}{1+\beta} m + \frac{\beta}{1+\beta} p^e = \frac{1}{1+\beta} m + \frac{\beta}{1+\beta} p^e
$$

Yani **gerçekleşen fiyat** hem **para** hem **beklentiler** ile artar; **çıktı** ise $m-p^e$ farkının ağırlıklı ortalamasıdır.

---

## 2.5. Grafik mantığı (web tarif stili)

1. **Dikey eksen $p$, yatay $y$:** AD aşağı eğimli ($y=m-p$), SRAS yukarı eğimli ($y=\bar{y}+\beta(p-p^e)$).
2. **$m$ artışı:** AD sağa kayar → kısa vadede hem $y$ hem $p$ yükselir.
3. **$p^e$ artışı:** SRAS sola kayar (beklenti sola kaydırır) → tipik olarak $y$ düşer, $p$ yükselir.

---

**Önceki:** [← Temel AS](/01-giris-as-modeli) · **Sonraki:** [Rasyonel beklentiler →](/03-rasyonel-beklentiler-para-soklari)
