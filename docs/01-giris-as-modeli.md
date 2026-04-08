# 1. Giriş: Temel Toplam Arz (AS) Modeli

Bu bölüm, kısa dönem toplam arzın **“beklenti güdümlü”** çekirdeğini ve **fiyat sürprizi** kavramını akademik düzeyde özetler. Notlarınızdaki Lucas arz eğrisi ve genel SRAS tartışması bu denkleme dayanır.

---

## 1.1. Kısa dönem toplam arz (SRAS) denklemi

Çıktıyı ($y$ veya $Y$) doğal (potansiyel) düzey $\bar{y}$ etrafında, **gerçekleşen fiyat düzeyi** ile **beklenen fiyat düzeyi** farkına bağlayan standart ifade:

$$
y = \bar{y} + \alpha \left( P - P^e \right)
$$

Burada:

| Sembol | Tipik ad | Ekonomik mantık |
| ------ | --------- | ----------------- |
| $y$ | Fiili / denge çıktısı | Ekonomide üretilen reel hasıla; kısa vadede talep ve arz koşullarına göre hareket eder. |
| $\bar{y}$ | Doğal çıktı, potansiyel çıktı | Uzun vadede fiyat esnekliği ve beklentilerin doğrulanması sonrası sürdürülebilir üretim; işgücü piyasası “doğal” istihdamda kabul edilir. |
| $P$ | Fiili fiyatlar genel düzeyi | GDP deflatörü, TÜFE veya ders notunuzda kullanılan genel endeks. |
| $P^e$ | Beklenen fiyat düzeyi | Sözleşmeler, ücret anlaşmaları ve fiyatlama kuralları bu beklentiye göre kurulur. |
| $\alpha > 0$ | Duyarlılık / eğim parametresi | Beklenmedik fiyat hareketinin çıktıya ne kadar yansıdığını ölçer; modelden modele değişir (yapışkan ücret, yapışkan fiyat, eksik bilgi vb.). |

::: tip ÖNEMLİ
$\alpha$ büyüdükçe, **aynı fiyat sürprizi** daha fazla çıktı hareketi yaratır. Ancak $\alpha$’nın büyüklüğü **hangi mikro temelin** (yapışkan ücret, menü maliyeti, sinyal karışıklığı) geçerli olduğuna bağlıdır — aşağıdaki bölüm 4’te ayrıştırılır.
:::

---

## 1.2. Beklenen fiyatlar ($P^e$): rolü ve belirlenmesi

**Beklenen fiyat**, ekonomik birimlerin **bugün aldığı kararları dün veya geçmiş veriye göre** şekillendirdiği “içsel model” değişkenidir:

- **Uyumlu beklenti (adaptive):** $P_t^e = P_{t-1}$ gibi basit kurallar; Friedman tipi işçi yanılması anlatımlarında sık görülür.
- **Rasyonel beklenti:** $P^e = \mathbb{E}[P \mid \Omega]$ — bilgi kümesi $\Omega$ altında fiyatın koşullu beklenen değeri; Lucas ve politika etkisizliği tartışmasının kalbidir.

Ekonomik mantık: nominal sözleşmeler **$P^e$**’ye göre yazılır. Gerçekleşen $P$ farklı olunca **reel ücret**, **reel marj** veya **nispi fiyat algısı** değişir; firmalar ve hanehalkı üretim–çalışma kararını revize eder.

---

## 1.3. “Fiyat sürprizi” (price surprise)

**Tanım (standart):**

$$
\text{Fiyat sürprizi} \equiv P - P^e
$$

- $P > P^e$: **Pozitif** sürpriz — fiyatlar beklenenden yüksek gerçekleşmiştir.
- $P < P^e$: **Negatif** sürpriz — fiyatlar beklenenden düşük gerçekleşmiştir.

### Yorum

SRAS denklemi, kısa vadede çıktının **sadece beklenmeyen fiyat hareketleriyle** sistematik biçimde sapabileceğini söyler:

$$
y - \bar{y} = \alpha (P - P^e)
$$

Yani **beklenen enflasyon** tek başına değil, **beklenenden farklı gerçekleşen enflasyon** (beklenmeyen bileşen) reel aktiviteyi kaydırır — bu ifade, **politika etkisizliği** tartışmasına köprüdür (Bölüm 3).

::: warning Dikkat: seviye vs log
Bazı derslerde aynı ilişki **log doğrusal** yazılır: $y = \bar{y} + \alpha(p - p^e)$. Burada $p=\ln P$ **oran** olarak yorumlanır. Sınavda hocanızın **seviye mi log mu** kullandığını netleştirin; mantık aynıdır: **beklenenle gerçekleşen farkı**.
:::

---

## 1.4. Uzun dönem ve LRAS

Uzun vadede beklentiler doğrulanır: $P = P^e$. Denklemden:

$$
y = \bar{y} + \alpha (P - P) = \bar{y}
$$

Bu, **uzun dönem toplam arz (LRAS)** eğrisinin **$\bar{y}$’de dikey** olmasının cebirsel özüdür: fiyat düzeyi kalıcı olarak değişse bile **çıktı doğal düzeye** döner.

---

## 1.5. Notlarınızla bağlantı (görsel ipuçları)

- **Yapışkan ücret:** $P \uparrow$ iken nominal ücret kısa vadede yapışık kalırsa $W/P$ düşer → işgücü talebi ve $L$ artabilir → $y$ yükselir; bu mikro zincir SRAS’a **pozitif eğim** kazandırır.
- **Lucas:** Firmalar genel fiyat artışını kendi ürünlerinde **nispi talep** sanır; yine özünde $P \neq P^e$ iken yanlış **reel sinyal** üretimi vardır.

---

**Sonraki:** [Matematiksel türetimler ve AD–AS kapalı çözüm →](/02-matematiksel-turetimler)
