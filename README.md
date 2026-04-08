# Makro İktisat · Vize Rehberi (VitePress)

Modern dokümantasyon portalı: LaTeX (MathJax3), bilgi kutuları, tablolar ve sınav taslakları.

**GitHub Wiki uyarı eşlemesi (VitePress):**

| GitHub tarzı | Bu sitede |
|--------------|-----------|
| `> [!IMPORTANT]` | `::: tip ÖNEMLİ` … `:::` |
| `> [!WARNING]` | `::: warning` … `:::` |
| `> [!NOTE]` | `::: info` … `:::` |

## Yerel çalıştırma

```bash
cd makro-rehber
npm install
npm run docs:dev
```

Tarayıcıda `http://localhost:5173` (VitePress varsayılanı) açılır.

## Statik derleme

```bash
npm run docs:build
npm run docs:preview
```

Çıktı klasörü: `docs/.vitepress/dist`

## Vercel’de yayınlama

1. Bu `makro-rehber` klasörünü bir **GitHub** deposuna gönderin (veya monorepo kullanıyorsanız alt klasör olarak).
2. [vercel.com](https://vercel.com) → **Add New Project** → repoyu seçin.
3. **Root Directory:** `makro-rehber` (veya projenizin bu klasöre giden yolu).
4. Vercel genelde `vercel.json` içindeki ayarları kullanır:
   - **Build Command:** `npm run docs:build`
   - **Output Directory:** `docs/.vitepress/dist`

> Monorepo kullanıyorsanız Vercel arayüzünde Root Directory’yi mutlaka seçin; aksi halde build bulunamaz.

## PDF alma

- `docs:preview` ile siteyi açın → istediğiniz sayfada **Yazdır → PDF olarak kaydet**.
- Uzun çıktı için tarayıcıda “Arka plan grafikleri” seçeneğini açmanız önerilir.

## Lisans / kullanım

Eğitim amaçlıdır; ders hocanızın sembol ve varsayımları önceliklidir.
