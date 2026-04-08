# 6. Konjonktür ve Yayılım: Çarpan (Multiplier) ve Hızlandıran (Accelerator)

Bu bölüm, **Samuelson çoğaltan–hızlandıran** modelinin matematiğini ve iş çevrimlerindeki rolünü, notlarınızdaki kapalı ekonomi kimliği $y_t = c_t + i_t$ ile uyumlu şekilde sunar.

---

## 6.1. Konjonktürel dalgalanma — tanım (not özü)

**İş çevrimi:** Ekonominin çok sayıda değişkeninde **aynı yönde ve eşzamanlı** dalgalanma. Üç özellik:

1. Daralma–genişleme **tekrar eder**; dip, zirve, süre değişebilir.  
2. Tek değişkende değil, **yaygın** yansır.  
3. **Kalıcılık** (şoklar bir süre etkisini sürdürür).

Ayrıştırma fikri (notlarınızdan):

$$
Y_t = \text{trend (uzun dönem)} + \text{konjonktürel} + \text{mevsimsel} + \text{rastlantısal}
$$

---

## 6.2. Çarpan (multiplier) — sezgi

Otonom harcamada **$\Delta \bar{A}$** artışı, geliri artırır; gelir artışı tüketimi artırır; bu da geliri yeniden artırır. Kapalı ekonomide basit çarpan:

$$
\frac{1}{1-c}
$$

burada $0<c<1$ marjinal tüketim eğilimi (MPC).

::: tip ÖNEMLİ
Çarpan, **statik** talep yayılımını gösterir: “bir kez daha tüketimden geri besleme”.
:::

---

## 6.3. Hızlandıran (accelerator) — sezgi

Yatırım, **çıktı düzeyinden** çok, çıktının **değişimine** bağlıdır: talep büyümesi, kapasiteye yaklaşınca **yatırım patlaması** yaratır; büyüme yavaşlayınca yatırım **ani düşer**. Bu **ikinci derece dinamik** üretir.

---

## 6.4. Samuelson modeli — denklemler

Kapalı ekonomi (devre dışı):

$$
y_t = c_t + i_t
$$

**Tüketim (gecikmeli gelir):**

$$
c_t = \bar{c} + c\, y_{t-1}, \quad 0<c<1
$$

**Yatırım (hızlandıran):**

$$
i_t = \bar{\imath} + v\, (y_{t-1} - y_{t-2}), \quad v>0
$$

$v$: hızlandıran katsayısı; $(y_{t-1}-y_{t-2})$ geçmişteki **gelir değişimi**.

---

## 6.5. İkinci derece fark denklemi

Yerine koyarak:

$$
y_t = \bar{c} + \bar{\imath} + c y_{t-1} + v(y_{t-1} - y_{t-2})
$$

Düzenleyelim:

$$
y_t = (\bar{c}+\bar{\imath}) + (c+v) y_{t-1} - v\, y_{t-2}
$$

Bu **lineer fark denklemidir**. Köklerin modülü ve işareti parametrelere göre:

- **Kararlı monoton yakınsama**,  
- **Salınımlı konverjans**,  
- veya **patlayıcı / sürekli salınım** (dersiniz hangi parametre bölgesini vurguluyorsa) üretebilir.

::: warning Kararlılık
Sınavda “$c$ ve $v$ için kararlılık koşulu” istenirse, hocanızın verdiği **karakteristik denklem** $\lambda^2 - (c+v)\lambda + v = 0$ köklerinin modülü $<1$ tipi ifadeyi kullanın — kaynaklar farklılaşabilir.
:::

---

## 6.6. Uzun dönem denge çıktısı

Dengede $y_t = y_{t-1} = y_{t-2} = \bar{y}$:

$$
\bar{y} = \bar{c} + \bar{\imath} + c\bar{y} + v\bar{y} - v\bar{y} = \bar{c} + \bar{\imath} + c\bar{y}
$$

$$
\bar{y} - c\bar{y} = \bar{c} + \bar{\imath} \quad\Rightarrow\quad \bar{y} = \frac{\bar{c} + \bar{\imath}}{1-c}
$$

**Gözlem:** Hızlandıran terimi dengede **iptal olur**; çünkü $\Delta y=0$ iken “ivme” yoktur. Dalgalanma **dinamik geçişte** ortaya çıkar.

---

## 6.7. Çarpan + hızlandıran = iş çevrimi mekanizması

1. Pozitif talep şoku → $y$ artar.  
2. Tüketim **gecikmeli** büyür (**çarpan**).  
3. $y$’nin artış hızı yatırımı tetikler (**hızlandıran**).  
4. Yatırım $y$’yi daha da büyütür; aşırı hızlanınca düzeltme fazı gelir → **döngü**.

---

## 6.8. Değişken zamanlaması (not tablosu ile uyum)

| Değişken | Tipik yön | Zamanlama |
| -------- | --------- | --------- |
| Sanayi üretimi | Pro-siklik | Eşzamanlı |
| Stok / konut yatırımı | Pro-siklik | Öncü |
| İşsizlik | Karşı-siklik | Eşzamanlı |
| Enflasyon | Pro-siklik | Gecikmeli |

---

**Önceki:** [← AD–AS grafik](/05-ad-as-grafik-analizi) · **Sonraki:** [Özet & sınav →](/07-ozet-sinav-stratejisi)
