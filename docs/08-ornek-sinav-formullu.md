# Örnek sınav: formüllü sorular ve gizli çözümler

Bu sayfa **sınav tarzı** alıştırmalar içerir. Her sorudan sonra **«Çözümü göster»** düğmesine basınca adım adım çözüm ve LaTeX açılımı görünür. Önce kendi başına dene; sonra düğmeye bas.

::: tip Çalışma önerisi
Bir soruyu çözdükten sonra çözümü açıp **ekonomik yorum** cümlesini ezberle: “Bu denklem ne diyor?” sorusuna tek cümleyle cevap verebilmek vize için kritiktir.
:::

---

## A. Kısa hesap ve tanım (SRAS / AD–AS)

### Soru A.1 — Sayısal SRAS

Kısa dönem toplam arz:

$$
y = \bar{y} + \alpha (P - P^e)
$$

Verilenler: $\bar{y} = 100$, $\alpha = 2$, $P^e = 5$, $P = 7$ (aynı birimde). **$y$ kaçtır?** Fiyat sürprizinin işaretini ve yorumunu yazın.

<ExamSolution>

#### Çözüm

**Hesap:**

$$
y = 100 + 2 \cdot (7 - 5) = 100 + 2 \cdot 2 = 104
$$

**Fiyat sürprizi:** $P - P^e = 7 - 5 = +2 > 0$ → **pozitif** sürpriz (fiyatlar beklenenden yüksek).

**Yorum:** Pozitif sürpriz, SRAS mantığında firmaları/hanehalkını “reel maliyetler beklenenden düşük / talep koşulları güçlü” gibi algılara itebilir; kısa vadede çıktı doğal düzeyin **üstüne** çıkar ($y > \bar{y}$).

</ExamSolution>

---

### Soru A.2 — Uzun dönem çıktı

Aynı modelde uzun vadede **beklentiler doğrulanıyor**: $P = P^e$. **$y$ ne olur?** Gerekçeyi bir cümleyle yazın.

<ExamSolution>

#### Çözüm

$P = P^e$ iken $P - P^e = 0$ olduğundan

$$
y = \bar{y} + \alpha \cdot 0 = \bar{y}
$$

**Yorum:** Uzun vadede çıktı **potansiyele** kilitlenir; LRAS’ın dikey olmasının cebirsel özü budur.

</ExamSolution>

---

### Soru A.3 — Kapalı form türetimi

Basit log–doğrusal dünya:

$$
\text{(SRAS)} \quad y = \beta (p - p^e), \quad \beta > 0
$$

$$
\text{(AD)} \quad y = m - p
$$

Burada $y,\,p,\,p^e,\,m$ log veya normalize birimlerde; $\bar{y}=0$ ile çalışın. **$y$’yi sadece $m$ ve $p^e$ cinsinden** bulun.

<ExamSolution>

#### Çözüm

AD’den $p = m - y$. SRAS’e koy:

$$
y = \beta \bigl( (m - y) - p^e \bigr) = \beta m - \beta y - \beta p^e
$$

$y + \beta y = \beta (m - p^e)$

$$
y = \frac{\beta}{1+\beta}\,(m - p^e)
$$

**Yorum:** Para ($m$) çıktıyı **yukarı** iter; beklenen fiyat ($p^e$) aynı katsayı ile **aşağı** iter — **zıt işaret** etkisi.

</ExamSolution>

---

### Soru A.4 — Hem $m$ hem $p^e$ artarsa

A.3’teki denge çıktısı

$$
y = \frac{\beta}{1+\beta}(m - p^e)
$$

olsun. $\Delta m > 0$ ve **aynı büyüklükte** $\Delta p^e > 0$ (yani $m$ ve $p^e$ birlikte aynı miktarda artıyor) ise $\Delta y$ **kaçtır**?

<ExamSolution>

#### Çözüm

Argüman $m - p^e$ olduğundan, ikisi de aynı miktarda artınca **fark değişmez**:

$$
\Delta (m - p^e) = \Delta m - \Delta p^e = 0 \quad\Rightarrow\quad \Delta y = 0
$$

**Yorum:** Tam senkronize “nominal yükseliş” (para ve beklenti birlikte) **reel çıktıyı** bu sade modelde hareket ettirmeyebilir; sınavda “beklenti kanalı” diye vurgula.

</ExamSolution>

---

## B. Rasyonel beklentiler ve politika

### Soru B.1 — Beklenen vs beklenmeyen para

Rasyonel beklentiler ve politika etkisizliği çerçevesinde **neden** yalnızca $M - M^e \neq 0$ (beklenmeyen para şoku) kısa vadede reel çıktıyı oynatabilir? $y = \bar{y} + \alpha(P-P^e)$ ile bağla.

<ExamSolution>

#### Çözüm

**Mantık:** Tam öngörülen parasal genişleme, ajanların $P^e$’sini aynı yönde güncellemesine yol açar. Eğer gerçekleşen $P$ ile birlikte **tam uyum** sağlanırsa $P - P^e = 0$ olur ve

$$
y = \bar{y}
$$

**Beklenmeyen** kısım ise beklentileri geciktirdiği veya sözleşmeleri kilitlediği için kısa vadede $P \neq P^e$ yaratır → $y$ sapar.

**Sınav cümlesi:** *Beklenen para nötrdür (reel açıdan); reel etki **fiyat sürprizi** üzerinden gelir.*

</ExamSolution>

---

### Soru B.2 — Lucas uyarısı

Lucas eleştirisi bağlamında, politika yapıcı **sistematik** ve **şeffaf** bir kural izlerse (herkes bilir), SRAS dünyasında reel stabilizasyon hedefi neden zayıflar?

<ExamSolution>

#### Çözüm

Sistematik politika, rasyonel ajanlar tarafından **öngörülür**; $P^e$ buna göre ayarlanır. Öngörülebilir para–maliye hareketleri **sürpriz üretmezse** $P-P^e$ sıfıra yaklaşır ve reel çıktı etkisi kaybolur.

**Not:** Yapışkan ücret/fiyat modellerinde öngörülebilir politika **yine de** kısa vadede reel etki yaratabilir — hocanız hangi modeli istiyorsa onu yaz.

</ExamSolution>

---

## C. Çarpan ve Samuelson (dinamik)

### Soru C.1 — Denge çıktısı

Kapalı ekonomi:

$$
y_t = c_t + i_t,\quad c_t = \bar{c} + c\,y_{t-1},\quad i_t = \bar{\imath} + v(y_{t-1}-y_{t-2})
$$

$0<c<1$, $v>0$. **Uzun dönem denge**de $y_t=y_{t-1}=y_{t-2}=\bar{y}$ olsun. $\bar{y}$’yi $\bar{c},\bar{\imath},c$ cinsinden bulun.

<ExamSolution>

#### Çözüm

Dengede $y_{t-1}-y_{t-2}=0$ olduğundan hızlandıran terimi **yok** olur:

$$
\bar{y} = \bar{c} + c\bar{y} + \bar{\imath}
\quad\Rightarrow\quad
\bar{y}(1-c) = \bar{c}+\bar{\imath}
$$

$$
\bar{y} = \frac{\bar{c}+\bar{\imath}}{1-c}
$$

**Yorum:** Bu, basit **Keynes çarpanı** $1/(1-c)$ ile otonom harcamanın çarpılmasıdır; hızlandıran **sadece geçişte** dalgalanma üretir.

</ExamSolution>

---

### Soru C.2 — Fark denklemi

Aynı modelde $y_t$’yi sadece gecikmeli $y$ terimleri ve sabitler cinsinden yazın.

<ExamSolution>

#### Çözüm

$$
y_t = (\bar{c}+\bar{\imath}) + (c+v)y_{t-1} - v\,y_{t-2}
$$

**Yorum:** İkinci derece fark denklemi; $(c,v)$ bölgesine göre monoton yakınsama veya salınım (dersinizin kararlılık bölgesi notlarına bak).

</ExamSolution>

---

### Soru C.3 — Sadece çarpan (statik)

$$
Y = C + I,\quad C = \bar{C} + cY,\quad I=\bar{I}
$$

**$Y$’yi** otonom bileşenler ve $c$ ile ifade edin; çarpanı gösterin.

<ExamSolution>

#### Çözüm

$$
Y = \bar{C} + cY + \bar{I}
\quad\Rightarrow\quad
Y(1-c) = \bar{C}+\bar{I}
\quad\Rightarrow\quad
Y = \frac{1}{1-c}(\bar{C}+\bar{I})
$$

Çarpan: $\displaystyle \frac{1}{1-c}$.

</ExamSolution>

---

## D. Kavram ve grafik (açık uçlu)

### Soru D.1 — AD’nin negatif eğimi

IS–LM çerçevesinde, nominal para $M$ sabitken **$P$ artınca** neden denge $Y$ (veya $y$) düşer? Zinciri yazın.

<ExamSolution>

#### Çözüm

Kısa zincir:

$$
P \uparrow \;\Rightarrow\; \frac{M}{P} \downarrow \;\Rightarrow\; LM \text{ sola kayar} \;\Rightarrow\; i \uparrow \;\Rightarrow\; I \downarrow \;\Rightarrow\; Y \downarrow
$$

**Özet:** Reel para daralınca faiz yükselir; yatırım ve talep baskılanır — $(P,Y)$ uzayında **aşağı eğimli AD**.

</ExamSolution>

---

### Soru D.2 — Dışlama (crowding out)

Genişletici maliye politikası IS’i sağa kaydırır. **Neden** basit Keynes çarpanından daha küçük bir çıktı artışı gözlenebilir?

<ExamSolution>

#### Çözüm

IS sağa kayınca gelir ve **faiz** birlikte yükselir. Yüksek faiz, özel sektör **yatırımını** kısar. Kamu talebinin bir kısmı özel harcamayı **dışlar** → $\Delta Y$ küçülür.

**Sınav cümlesi:** *Dışlama, faiz–yatırım kanalıyla özel talebin kısmen geri çekilmesidir.*

</ExamSolution>

---

### Soru D.3 — Negatif arz şoku ve stagflasyon

Negatif **geçici** toplam arz şokunu AD–AS ile anlatın: $Y$ ve $P$ için kısa vadede ne olur? Bu tabloya ne ad verilir?

<ExamSolution>

#### Çözüm

SRAS (veya kısa dönem maliyet eğrisi) **yukarı** kayar. Aynı AD ile kısa vadede tipik sonuç:

- Çıktı $Y$ **düşer** (resesyon baskısı)
- Fiyat düzeyi $P$ **yükselir** (enflasyon baskısı)

Buna **stagflasyon** denir: durgunluk / işsizlik ile enflasyonun bir arada görülmesi.

</ExamSolution>

---

### Soru D.4 — Yapışkan ücret zinciri

Nominal ücret $W$ kısa vadede yapışkınsa, $P$ yükseldiğinde çıktıyı artıran **dört adımlık** mekanizmayı yazın.

<ExamSolution>

#### Çözüm

$$
P \uparrow \;\Rightarrow\; \frac{W}{P} \downarrow \;\Rightarrow\; L^d \uparrow \;\Rightarrow\; L \uparrow \;\Rightarrow\; Y \uparrow
$$

($Y=F(K,L)$ üretim fonksiyonu ile.)

</ExamSolution>

---

## E. Çoktan seçmeli (mantık + formül)

### Soru E.1

Aşağıdakilerden hangisi **doğrudur**?

1. LRAS, uzun vadede $y$’nin fiyat düzeyinden bağımsız olduğu potansiyel çıktı düzeyini gösterir.  
2. AD eğrisi her zaman yataydır.  
3. $\alpha>0$ iken $P>P^e$ olması $y<\bar{y}$ anlamına gelir.  
4. Negatif arz şoku hiçbir zaman fiyat düzeyini yükseltmez.

<ExamSolution>

#### Çözüm

**Doğru cevap: 1.** LRAS dikeydir; uzun vadede reel çıktı potansiyele kilitlenir.

**Diğerleri:** (2) AD tipik olarak **aşağı eğimlidir**. (3) $P>P^e$ ve $\alpha>0$ iken $y>\bar{y}$. (4) Negatif arz şoku genelde $P$'yi **artırır**.

</ExamSolution>

---

### Soru E.2

$\displaystyle y = \frac{\beta}{1+\beta}(m - p^e)$ ifadesinde $\beta$ artarsa, $m$ ve $p^e$'nin çıktı üzerindeki etkisinin mutlak katsayısı $\dfrac{\beta}{1+\beta}$ nasıl değişir?

<ExamSolution>

#### Çözüm

$$
\frac{d}{d\beta}\left(\frac{\beta}{1+\beta}\right) = \frac{1}{(1+\beta)^2} > 0
$$

Katsayı $\beta$ ile **birlikte artar** (üst sınır 1'e yaklaşır): hem paranın pozitif etkisi hem beklentinin negatif etkisi **güçlenir**.

</ExamSolution>

---

### Soru E.3 — Lucas / sinyal

Lucas eksik bilgi fikrini **bir cümlede** özetleyin: firmalar hangi iki kavramı karıştırır?

<ExamSolution>

#### Çözüm

Firmalar **genel fiyat düzeyindeki** artışı, kendi ürünlerindeki **nispi fiyat / talep** artışı sanabilir; bu yüzden üretimi geçici olarak artırırlar.

</ExamSolution>

---

## Son kontrol listesi

| Konu | Kendi kendine sor |
| ---- | ----------------- |
| SRAS | $P-P^e$ işaretini okuyabiliyor muyum? |
| AD–AS kapalı form | $p=m-y$ yerine koyup $y$'yi çözebiliyor muyum? |
| Politika | "Beklenen" ile "sürpriz" ayrımını cümleyle kuruyor muyum? |
| Samuelson | Dengede neden $v$ terimi yok? |

**Önceki bölüm:** [Özet & sınav stratejisi](/07-ozet-sinav-stratejisi)
