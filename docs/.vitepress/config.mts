import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'tr-TR',
  title: 'Makro İktisat · Vize Rehberi',
  description:
    'Toplam talep–arz, beklentiler, Lucas & Keynesyen aksaklıklar, çarpan–hızlandıran — akademik dokümantasyon portalı.',
  cleanUrls: true,
  markdown: {
    math: true,
    theme: {
      light: 'github-light',
      dark: 'github-dark',
    },
  },
  themeConfig: {
    logo: '/favicon.svg',
    nav: [
      { text: 'Ana Sayfa', link: '/' },
      { text: 'Tüm Bölümler', link: '/01-giris-as-modeli' },
    ],
    sidebar: [
      {
        text: 'Rehber',
        items: [
          { text: 'Karşılama & İçindekiler', link: '/' },
          { text: '1. Giriş: Temel Toplam Arz (AS)', link: '/01-giris-as-modeli' },
          { text: '2. Matematiksel Türetimler', link: '/02-matematiksel-turetimler' },
          { text: '3. Rasyonel Beklentiler & Para Şokları', link: '/03-rasyonel-beklentiler-para-soklari' },
          { text: '4. Piyasa Modelleri & Aksaklıklar', link: '/04-piyasa-modelleri-aksaikliklar' },
          { text: '5. AD–AS Grafik Analizi', link: '/05-ad-as-grafik-analizi' },
          { text: '6. Konjonktür: Çarpan & Hızlandıran', link: '/06-konjonktur-carpan-hizlandiran' },
          { text: '7. Özet & Sınav Stratejisi', link: '/07-ozet-sinav-stratejisi' },
          { text: '8. Örnek sınav (formül + gizli çözüm)', link: '/08-ornek-sinav-formullu' },
        ],
      },
    ],
    socialLinks: [],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Ara',
            buttonAriaLabel: 'Dokümantasyonda ara',
          },
          modal: {
            displayDetails: 'Ayrıntıları göster',
            resetButtonTitle: 'Sıfırla',
            backButtonTitle: 'Geri',
            noResultsText: 'Sonuç yok',
            footer: {
              selectText: 'Seç',
              navigateText: 'Gezin',
              closeText: 'Kapat',
            },
          },
        },
      },
    },
    footer: {
      message: 'Eğitim amaçlı — notlarınızla uyumlu akademik özet.',
      copyright: 'Makro İktisat Vize Rehberi',
    },
    outline: { label: 'Bu sayfada', level: [2, 3] },
    docFooter: {
      prev: 'Önceki',
      next: 'Sonraki',
    },
  },
})
