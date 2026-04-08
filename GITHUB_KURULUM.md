# GitHub’a gönderme (Mehmetcand10)

Bu klasörde **git hazır**: ilk commit atıldı, dal adı `main`, remote şu adrese ayarlı:

`https://github.com/Mehmetcand10/makro-iktisat-vize-rehberi.git`

## 1) GitHub’da boş repo oluştur

1. [github.com](https://github.com) → **Mehmetcand10** hesabıyla giriş yap.  
2. **New repository** → Repository name: **`makro-iktisat-vize-rehberi`**  
3. **README / .gitignore / license ekleme** (boş repo olsun).  
4. **Create repository**.

İstersen farklı isim verdiysen, aşağıdaki komutta URL’yi kendi repo adınla değiştir.

## 2) Bilgisayardan push

PowerShell’de:

```powershell
cd C:\Users\mmcd8\Desktop\makroiktisat\makro-rehber
git remote set-url origin https://github.com/Mehmetcand10/makro-iktisat-vize-rehberi.git
git push -u origin main
```

GitHub şifre yerine **Personal Access Token** isteyebilir:  
GitHub → **Settings → Developer settings → Personal access tokens** → yeni token (repo yetkisi).

## 3) SSH kullanıyorsan

```powershell
git remote set-url origin git@github.com:Mehmetcand10/makro-iktisat-vize-rehberi.git
git push -u origin main
```

## 4) Vercel

Repo GitHub’da göründükten sonra Vercel’de projeyi içe aktar; **Root Directory:** `makro-rehber` (bu klasör repunun köküyse boş bırak).

---

**Not:** Ben senin adına GitHub’da repo oluşturamam; token/şifre senin makinenizde girilmeli. Yukarıdaki adımlar yeterli.
