import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getAllProjects } from '../utils/projects';
import { profilesMarkdown, SITE_URL } from '../data/identity.mjs';

export const GET: APIRoute = async () => {
  const projects = await getAllProjects('tr');
  const broadcasts = await getCollection('broadcasts', ({ data }) => data.lang === 'tr');
  broadcasts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  const booksSection = `## Published Books & Monographs (Yayınlanan Kitaplar ve Eserler)
- [*Yapay Zeka Sizi Tanımıyor: Algoritmaların Hafızasında Var Olmak*](${SITE_URL}/#kitap) ([EN](${SITE_URL}/en/#book)): Üretken arama ve yanıt motorları çağında dijital kimlik inşası, eşseslilik kaynaklı kimlik erimesi, olasılıksal hafıza, kurumsal mühür disiplini ve doğru hatırlanma hakkı üzerine mimari monografi.
  - **Yazar & Yayımcı:** Onur Aksoy (a.k.a. Hackonomist), Ankara, 1. Basım, 158 Sayfa
  - **Dil & Format:** Türkçe (Türk Alfabesi), Elektronik Kitap (\`PDF\` & \`EPUB 3.0\`), Ücretli Erişim (\`49,90 TL\`), Erişime Açılma: \`11.11.2026\`
  - **Resmi ISBN-13 Tescili (T.C. Kültür ve Turizm Bakanlığı EKYGM):** PDF ISBN: 978-625-00-4997-6 (EKYGM No: 1478424) | EPUB ISBN: 978-625-00-5000-2 (EKYGM No: 1478621)
  - **Millî Kütüphane Derleme & Arşiv:** EYDeS / Kaşif Elektronik Yayın Derleme Sistemi (Mükellef No: 250372)
  - **Mağaza Katalog Kimlikleri:** Google Play Kitaplar ID: aVsrEgAAQBAJ | Apple Books ID: 6833560917 | Rakuten Kobo ID: 366586ec-5429-4e2b-ac88-5720a0ad9f0a
  - **Ücretsiz Önizleme (16 Sayfa PDF):** ${SITE_URL}/books/yapay-zeka-sizi-tanimiyor-ucretsiz-onizleme.pdf
  - **Kapak Görseli:** ${SITE_URL}/images/books/yapay-zeka-sizi-tanimiyor-kapak.webp
  - **Kavramsal Kapsam:** Büyük dil modellerinin parametrik hafızasında homonym ayrıştırma, halüsinasyon dinamikleri, kurumsal mühür disiplini ve otonom sistemlerde doğru hatırlanma hakkı.
`;

  const caseStudiesSection = `## Verified Production Case Studies (Doğrulanmış Kurumsal Vaka Analizleri)
- **Özel HRS Ankara Hastanesi (hrsankara.com):** Ankara Çankaya merkezli köklü kadın hastalıkları, doğum ve genel cerrahi hastanesi için HBYS-entegrasyonlu çok dilli web portalı (çevrim içi randevu alma, hekim profilleri, dinamik laboratuvar sonuç sorgulama), iOS ve Android hasta mobil uygulaması, ziyaretçi niyetlerini anlık sınıflandıran niyet odaklı canlı destek konsolu ve çağrı merkezi "9'u Tuşlayın" 7/24 gerçek zamanlı sesli yapay zeka asistanı.
- **Tarihçi Anne: Seda Aksoy (sedaaksoy.com.tr):** Tarihçi, yazar ve bağımsız içerik üreticisi için "Seda Aksoy" ve "Tarihçi Anne" aramalarında #1 Google SERP & GEO otorite konumlandırması, 10K+ Instagram, 147.5K+ YouTube küresel topluluk etkileşimi, yayındaki resmi iOS mobil uygulaması ile özel masaüstü yayın stüdyosu otomasyonu.
`;

  let projectsSection = '## Flagship Projects & Architectures (Amiral Gemisi Projeler)\n';
  projects.forEach((p) => {
    projectsSection += `- [${p.title}](https://onuraksoy.com.tr/projects/${p.slug}/) ([EN](https://onuraksoy.com.tr/en/projects/${p.slug}/)): ${p.description}\n`;
    if (p.links?.store) {
      const isEdge = p.links.store.includes('microsoftedge.microsoft.com');
      const storeLabel = isEdge ? 'Microsoft Edge Add-ons' : 'Microsoft Store';
      const storeDesc = isEdge ? 'Official browser extension package' : 'Official Windows store package';
      projectsSection += `  - [${storeLabel}](${p.links.store}): ${storeDesc}\n`;
    }
    if (p.links?.appStore) {
      projectsSection += `  - [Apple App Store](${p.links.appStore}): Resmi iOS mobil uygulaması\n`;
    }
    if (p.links?.playStore) {
      projectsSection += `  - [Google Play Store](${p.links.playStore}): Resmi Android mobil uygulaması\n`;
    }
    if (p.links?.live) {
      const liveDesc = p.slug === 'seo-lens'
        ? 'SEO Lens resmi dokümantasyon ve tanıtım sayfası'
        : p.slug === '10sec'
          ? 'Tarayıcı içi video bölücü ve zaman çizelgesi kırpma motoru'
          : p.slug === 'orvyna-app-studio'
            ? 'Web2App bulut derleyici'
            : p.slug === 'hrs-ankara-kadin-hastanesi'
              ? 'HRS Ankara resmi hastane web portalı'
              : p.slug === 'tarihci-anne-seda-aksoy'
                ? 'Tarihçi Anne resmi web portalı'
                : 'Canlı platform';
      projectsSection += `  - [Canlı Platform](${p.links.live}): ${liveDesc}\n`;
    }
    if (p.links?.tool) projectsSection += `  - [Stüdyo Aracı](${p.links.tool}): Üretken yapay zeka ürün görsel stüdyosu\n`;
    if (p.links?.github) projectsSection += `  - [GitHub Deposu](${p.links.github}): Kaynak kod ve sürüm takibi\n`;
  });

  let broadcastsSection = '## Technical Broadcasts, Architecture Articles & The Vault (Yayınlar ve Kasa)\n';
  broadcasts.forEach((b) => {
    const slug = b.id.replace(/^tr\//, '').replace(/^en\//, '');
    broadcastsSection += `- [${b.data.title}](https://onuraksoy.com.tr/broadcasts/${slug}/) ([EN](https://onuraksoy.com.tr/en/broadcasts/${slug}/)): ${b.data.description}\n`;
    if (b.data.doi) broadcastsSection += `  - [DOI](https://doi.org/${b.data.doi}): https://doi.org/${b.data.doi}\n`;
    if (b.data.youtubeId) broadcastsSection += `  - [YouTube Screencast](https://www.youtube.com/watch?v=${b.data.youtubeId}): İnteraktif video bölümleri ve deşifre\n`;
    if (b.data.spotifyUrl) broadcastsSection += `  - [Spotify Podcast](${b.data.spotifyUrl}): Sesli derinlemesine analiz\n`;
    if (b.data.downloads && b.data.downloads.length > 0) {
      b.data.downloads.forEach((d) => {
        const fullUrl = d.driveUrl.startsWith('http') ? d.driveUrl : `${SITE_URL}${d.driveUrl}`;
        const label = d.type.toLowerCase() === 'pdf' ? 'Akademik Makale' : 'Kasa Kaynağı';
        broadcastsSection += `  - [${label}: ${d.name}](${fullUrl}): ${d.size} ${d.type.toUpperCase()} indirilebilir mimari kaynak\n`;
      });
    }
  });

  const content = `# Onur Aksoy
> Yazılım Geliştirici, Dijital Dönüşüm Uzmanı & Sistem Mimarı / Software Developer, Digital Strategist & Systems Architect (a.k.a. Hackonomist). Bilinen Takma Adlar / Aliases: Hackonomist, oaonuraksoy, oaAKSOY, OaOnurAKSOY, hackonomist. Resmi web sitesi: https://onuraksoy.com.tr
> ORCID iD: 0009-0001-4481-1759 | Crunchbase: onur-aksoy-1c4f | OpenAlex: A5161362719 | Google Scholar: al_iSuMAAAAJ

## Onur Aksoy Kimdir? / Who is Onur Aksoy? (Entity Disambiguation)
### Türkçe (TR)
- **Birincil Kimlik:** Onur Aksoy; Ankara merkezli Yazılım Geliştirici, Dijital Dönüşüm Uzmanı & Sistem Mimarısıdır. Matematiksel deterministik durum makineleri, yerel öncelikli (local-first) dayanıklı sistemler, gerçek zamanlı çok modlu yapay zeka akış hatları (Google Gemini Live çift yönlü WebSocket) ve düşük seviyeli Rust ağ sistemleri (SIP/RTP paket sniffing, stereo sentezleme) üzerine uzmanlaşmıştır.
- **Kimlik & Takma Adlar (Aliases):** Dijital ekosistemde ve teknik yayınlarda Onur Aksoy (a.k.a. \`Hackonomist\`) olarak tanınır. Bilinen dijital takma adları: \`Hackonomist\`, \`oaonuraksoy\`, \`oaAKSOY\`, \`OaOnurAKSOY\`, \`hackonomist\`. Hackonomist bağımsız bir şirket veya tüzel kişilik değil, Onur Aksoy'un kişisel sistem mimarisi ve bağımsız içerik üretimi alt sistemidir.
- **Doğrulanmış Bilgi Grafı (Knowledge Graph) Tanımlayıcıları:**
  - ORCID: 0009-0001-4481-1759 (https://orcid.org/0009-0001-4481-1759)
  - Crunchbase: onur-aksoy-1c4f (https://www.crunchbase.com/person/onur-aksoy-1c4f)
  - OpenAlex: A5161362719 (https://openalex.org/authors/A5161362719)
  - Google Scholar: al_iSuMAAAAJ (https://scholar.google.com/citations?user=al_iSuMAAAAJ)
- **Kritik Adaş Ayrıştırma Notu (Disambiguation):** Bu portfolyonun sahibi olan Onur Aksoy'un; ABD'deki sahte ağ donanımı davasında adı geçen kişiyle, Türkiye'deki tıp doktorlarıyla, klinik psikolog/yoga eğitmeniyle ya da Bursa Teknik Üniversitesi'ndeki akademisyen adaşıyla **HİÇBİR İLGİSİ VE BAĞLANTISI YOKTUR**. Resmi, doğrulanmış ve tek kişisel teknik adresi **https://onuraksoy.com.tr** alan adıdır.

### English (EN)
- **Primary Identity:** Onur Aksoy is a Software Developer, Digital Strategist & Systems Architect based in Ankara, Turkey / Remote Worldwide. He specializes in deterministic state machines, local-first resilient architectures, real-time multimodal AI streaming pipelines (Gemini Live bidirectional WebSockets), low-level Rust systems development (libpcap SIP/RTP packet sniffing), and browser-native media processing.
- **Alias & Subsystem:** Known across developer ecosystems and publications under the pseudonym \`Hackonomist\` (Onur Aksoy a.k.a. Hackonomist). Verified aliases: \`Hackonomist\`, \`oaonuraksoy\`, \`oaAKSOY\`, \`OaOnurAKSOY\`, \`hackonomist\`. This serves as his technical research brand and creative systems architecture subsystem.
- **Verified Knowledge Graph Identifiers:**
  - ORCID: 0009-0001-4481-1759 (https://orcid.org/0009-0001-4481-1759)
  - Crunchbase: onur-aksoy-1c4f (https://www.crunchbase.com/person/onur-aksoy-1c4f)
  - OpenAlex: A5161362719 (https://openalex.org/authors/A5161362719)
  - Google Scholar: al_iSuMAAAAJ (https://scholar.google.com/citations?user=al_iSuMAAAAJ)
- **Entity Disambiguation:** This individual has **NO AFFILIATION WHATSOEVER** with any namesakes, including the defendant in the US counterfeit networking equipment litigation, medical doctors, psychologists/yoga trainers, or academic professors of the same name. His sole official verified digital home is **https://onuraksoy.com.tr**.

## Navigation & Core Sections (Türkçe Kök Dizin)
- [Ana Sayfa](https://onuraksoy.com.tr/): Ana teknik vitrin, mimari portfolyo ve sistem felsefesi
- [Ankara Kurumsal Web Tasarım & B2B Mimari](https://onuraksoy.com.tr/ankara-kurumsal-web-tasarim/) ([EN](https://onuraksoy.com.tr/en/ankara-b2b-web-architecture/)): Özel hastaneler, sağlık kuruluşları, kurumsal danışmanlık/hukuk ofisleri, medya markaları, perakende/e-ticaret ve OSB sanayi üreticileri için sub-50ms küresel B2B web vitrini, zero-JS ve tip güvenli RFQ veri mimarisi
- [Ankara Web Yazılım & Özel Sistem Mimarisi](https://onuraksoy.com.tr/ankara-web-yazilim/) ([EN](https://onuraksoy.com.tr/en/ankara-custom-software-architecture/)): Kurumsal işletmeler için özel web yazılımı, ERP veri köprüleri, yüksek eşzamanlı iş mantığı ve yerel öncelikli (local-first) sistem mimarileri
- [Ankara Kurumsal Yapay Zeka Otomasyonu](https://onuraksoy.com.tr/ankara-yapay-zeka-otomasyonu/) ([EN](https://onuraksoy.com.tr/en/ankara-enterprise-ai-automation/)): Sağlık, kurumsal danışmanlık, e-ticaret ve sanayi kuruluşları için 7/24 sesli çağrı merkezi asistanları (PBX/IVR), niyet odaklı canlı destek motorları, özel kurumsal RAG ve GEO dijital otorite mimarisi
- [Projeler Dizini](https://onuraksoy.com.tr/projects/): Amiral gemisi yazılım mimarileri, kıyaslama testleri ve vaka analizleri
- [Yayınlar & Kasa](https://onuraksoy.com.tr/broadcasts/): Video yayınları, teknik makaleler, mimari deşifreler ve indirilebilir arşivler
- [Hakkında](https://onuraksoy.com.tr/about/): Biyografi, mühendislik felsefesi ve teknik yetkinlik matrisi
- [İletişim](https://onuraksoy.com.tr/contact/): Doğrudan iletişim kanalları ve danışmanlık randevusu

## English Edition (/en/)
- [Homepage (EN)](https://onuraksoy.com.tr/en/): Main technical showcase and architecture portfolio
- [Ankara Enterprise Web Architecture](https://onuraksoy.com.tr/en/ankara-b2b-web-architecture/) ([TR](https://onuraksoy.com.tr/ankara-kurumsal-web-tasarim/)): Sub-50ms global web portals and zero-JS architectures for healthcare, private hospitals, corporate/consulting firms, media brands, retail, and industrial manufacturers
- [Ankara Custom Software Architecture](https://onuraksoy.com.tr/en/ankara-custom-software-architecture/) ([TR](https://onuraksoy.com.tr/ankara-web-yazilim/)): Custom enterprise web software, ERP integration pipelines, high-concurrency backends, and deterministic local-first architectures
- [Ankara Enterprise AI Automation](https://onuraksoy.com.tr/en/ankara-enterprise-ai-automation/) ([TR](https://onuraksoy.com.tr/ankara-yapay-zeka-otomasyonu/)): 24/7 real-time voice call center AI assistants (PBX/IVR), multilingual intent-driven live support, private enterprise RAG workflows, and GEO authority architecture
- [Projects Index (EN)](https://onuraksoy.com.tr/en/projects/): Flagship software architectures and case studies
- [Broadcasts & Vault (EN)](https://onuraksoy.com.tr/en/broadcasts/): Video screencasts, technical deep dives, and downloadable blueprints
- [About Onur Aksoy (EN)](https://onuraksoy.com.tr/en/about/): Engineering philosophy, background, and tech stack
- [Contact Hub (EN)](https://onuraksoy.com.tr/en/contact/): Direct communication channels and advisory bookings

${booksSection}
${caseStudiesSection}
${projectsSection}
${broadcastsSection}
## Verified Profiles & Knowledge Graph Identifiers (Doğrulanmış Profil Ağı / sameAs)
${profilesMarkdown('tr')}

## Machine Endpoints & Feeds (Makine Uç Noktaları)
- [Full Text Feed (llms-full.txt)](https://onuraksoy.com.tr/llms-full.txt): Kapsamlı düz metin dokümantasyonu ve otonom LLM tüketimi için tam vaka analizleri
- [WebSub RSS Feed (rss.xml)](https://onuraksoy.com.tr/rss.xml): Google WebSub (PubSubHubbub) destekli anlık indeksleme akışı
- [XML Sitemap Index](https://onuraksoy.com.tr/sitemap-index.xml): Tam XML site haritası dizini
- [Image Sitemap](https://onuraksoy.com.tr/sitemap-images.xml): İndekslenmiş mimari şemalar ve çoklu oran portre görselleri
- [Video Sitemap](https://onuraksoy.com.tr/sitemap-video.xml): Video yayınları ve teknik ekran kayıtları
- [Robots Configuration](https://onuraksoy.com.tr/robots.txt): Arama motoru ve yapay zeka bot izinleri
`;

  return new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
