---
title: "Kurum İçi Yapay Zeka İçin RBAC, MCP Araç Sınırları ve Denetim Logu Mimarisi"
description: "IT yöneticileri için ERP ve veritabanına bağlanan yapay zeka ajanlarında rol tabanlı yetkilendirme (RBAC), MCP okuma/yazma izolasyonu, KVKK md. 9 uyumu ve değiştirilemez denetim logu mimarisi."
seoTitle: "Kurum İçi AI İçin RBAC ve Denetim Katmanları"
seoDescription: "IT yöneticileri için ERP ve veritabanına bağlanan yapay zeka ajanlarında rol tabanlı yetkilendirme, KVKK veri izolasyonu ve denetim logu mimarisi."
pubDate: 2026-12-30
lang: "tr"
ref: "kurum-ici-ai-rbac-ve-denetim-katmanlari"
featured: true
tags: ["KurumsalAI", "RBAC", "MCP", "KVKK", "DenetimLogu", "VeriEgemenligi", "DeterministikMimari"]
thumbnail: "/images/broadcasts/kurum-ici-ai-rbac-ve-denetim-katmanlari.webp"
faqs:
  - question: "Kurum içi yapay zeka ajanlarında neden doğrudan veritabanı hesabı verilmemelidir?"
    answer: "Geniş yetkili bir veritabanı hesabı verilen dil modeli, istem enjeksiyonu (prompt injection) veya hatalı çıkarım anında yetkisiz tablolara erişebilir ya da geri dönüşü zor silme ve güncelleme komutları çalıştırabilir. Bu nedenle ajan hiçbir zaman doğrudan SQL bağlantısı almaz; yalnızca dar yetkili ve tip doğrulamalı MCP araçları üzerinden çalışır."
  - question: "RBAC ve okuma/yazma ayrımı MCP katmanında nasıl kurulur?"
    answer: "Her istek oturum sahibinin kurumsal kimlik token'ı ile MCP ağ geçidine gelir. Ağ geçidi kullanıcının rolünü kontrol ederek salt okunur sorgular ile finansal veya operasyonel yazma araçlarını ayrı yetkilendirme listelerinde tutar; yüksek riskli yazma çağrıları insan onay kapısına düşürülür."
  - question: "KVKK md. 9 ve 7545 sayılı Siber Güvenlik Kanunu açısından veri izolasyonu ne gerektirir?"
    answer: "T.C. kimlik numarası, hasta veya müşteri iletişim bilgileri ve ticari sırlar dış LLM API'lerine ham halde gönderilmemelidir. Veri çıkışından önce maskeleme ve belirteçleştirme uygulanmalı, mümkün olan iş akışlarında kurum içi veya yurt içi barındırılan modeller tercih edilmelidir."
  - question: "Değiştirilemez denetim logu (immutable audit log) hangi alanları kaydetmelidir?"
    answer: "Her ajan kararında kullanıcı kimliği, rol, çağrılan araç adı, parametrenin maskelenmiş özeti, politika karar sonucu (izin veya ret), zaman damgası ve ilgili kayıt kimliği ekleme-yalnız (append-only) bir günlüğe yazılmalıdır. Bu yapı iç denetim ve olay incelemesini deterministik hale getirir."
---

## Giriş: Sohbet Kutusu Hızı ve Kurumsal Yetki Çöküşü

Bir yapay zeka ajanına doğrudan ERP veritabanı parolası vermek, yeni başlayan bir stajyere şirket kasasının anahtarını teslim etmekten farksızdır. Arayüz çok akıcı görünür. Yöneticiler ilk demoda saniyeler içinde özet raporlar alır. Ancak gerçek güvenlik sorusu şudur: Bu ajan kimin adına konuşuyor, hangi tabloya kadar görebiliyor ve hata yaptığında geriye hangi izi bırakıyor?

OWASP LLM Top 10 kapsamında öne çıkan aşırı yetki (*Excessive Agency*) ve istem enjeksiyonu riskleri, özellikle iç sistemlere bağlanan kurum içi otomasyonlarda teorik olmaktan çıkmıştır. [Onur Aksoy (Hackonomist)](/about/) çalışmalarında ele alınan [sentetik teknik borç ve deterministik mimari](/broadcasts/sentetik-teknik-borc-ve-deterministik-mimari/) disiplininin güvenlik katmanı olan bu rehber, [kurumsal yapay zeka otomasyonu](/ankara-yapay-zeka-otomasyonu/) ile [Ankara özel yazılım ve web yazılım](/ankara-web-yazilim/) entegrasyonlarında IT ekiplerinin arayacağı RBAC, MCP ve denetim izi standardını özetler.

```mermaid
flowchart LR
    subgraph Kullanici["1. Kimlik Katmani"]
        U1["Calisan / Yonetici Oturumu (SSO / JWT)"]
    end

    subgraph Kapi["2. Egemen AI ve MCP Ag Gecidi"]
        P1["RBAC Politika Motoru"]
        P2["PII Maskeleme (KVKK md. 9)"]
        P3["Okuma ve Yazma Arac Ayrimi"]
        P4["Insan Onay Kapisi (Yuksek Risk)"]
        U1 --> P1 --> P2 --> P3
        P3 --> P4
    end

    subgraph Sistem["3. Kurumsal Cekirdek ve Iz"]
        S1["Logo / Mikro / SAP / PostgreSQL API"]
        S2["Append-Only Denetim Logu (Audit)"]
        P3 --> S1
        P4 --> S1
        P1 --> S2
        P3 --> S2
    end
```

---

## Kontrolsüz Sarmalayıcı vs. RBAC Destekli MCP Ağ Geçidi

Piyasadaki hızlı prototipler çoğu zaman tek bir servis anahtarıyla tüm şirketi temsil eder. Satış temsilcisinin sorduğu soruda muhasebe verisinin veya IK kaydının modele sızması kaçınılmaz olur. Aşağıdaki karşılaştırma, iki yaklaşımın IT denetimi ve mevzuat açısından yarattığı yapısal farkı gösterir.

| Denetim Boyutu | Kontrolsüz Sohbet Sarmalayıcısı | RBAC / MCP Egemen Ajan Ağ Geçidi |
| --- | --- | --- |
| **Kimlik Taşınımı** | Tekil paylaşılan servis anahtarı | İstek bazlı SSO / JWT kullanıcı rolü |
| **Veri Erişim Sınırı** | Geniş SQL / API okuma yetkisi | Göreve özel izinli şema ve satır filtresi |
| **Yazma ve Güncelleme** | Modelin serbest karar çağrısı | Ayrı yazma aracı ve insan onay eşiği |
| **Kişisel Veri Koruması** | Ham metin dış API çıkışına açık | Çıkış öncesi deterministik PII maskeleme |
| **Olay İnceleme (Audit)** | Yalnızca sohbet metni kaydı | Araç, parametre, rol ve karar imzalı günlük |

---

## Mevzuat ve Veri Egemenliği: KVKK md. 9 ve 7545 Sayılı Kanun

Türkiye'de kurumsal yapay zeka projeleri artık yalnızca performans meselesi değildir; doğrudan hukuki ve siber güvenlik sorumluluğudur. **6698 sayılı KVKK'nın 9. maddesi** yurt dışına kişisel veri aktarımını açık güvence ve denetim koşullarına bağlar. Benzer şekilde **7545 sayılı Siber Güvenlik Kanunu**, kritik bilişim sistemlerinde erişim kontrolü ve olay izleme kayıtlarının düzenli tutulmasını zorunlu kılar.

Bu çerçevede IT yöneticisinin kabul edeceği asgari kural nettir. Müşteri adı, T.C. kimlik numarası, telefon veya sözleşme bedeli gibi hassas alanlar, ağ geçidi düzeyinde takma adlaştırılmadan dış dil modeline gönderilemez. Daha yüksek gizlilik gerektiren süreçlerde kurum içi sunucularda veya yurt içi veri merkezlerinde çalışan modeller kullanılmalıdır.

---

## Uygulama İçin 4 Temel Mimari İlke

1. **Sıfır Doğrudan Veritabanı Erişimi:** Dil modeli hiçbir zaman ham SQL sorgusu yazıp üretim veritabanına göndermez. Tüm etkileşim, giriş ve çıkış şeması Zod veya benzeri katı doğrulayıcılarla denetlenen küçük araç uç noktalarıyla sınırlandırılır.
2. **Okuma ve Yazma Araçlarının Fiziksel Ayrımı:** Stok sorgulama veya sipariş durumu listeleme gibi salt okunur işlemler hızlı yanıt verebilir. Fatura kesme, bakiye güncelleme veya kayıt silme gibi durum değiştiren çağrılar farklı bir araç kümesinde tutulur ve zorunlu insan onayı ister.
3. **Rol Tabanlı Veri Maskeleme (Row & Column Level):** Aynı soruyu soran depo sorumlusu ile finans müdürü aynı araç yanıtını almamalıdır. Yetki filtresi istem metninde (*system prompt*) değil, doğrudan arka uç API katmanında zorlanır.
4. **Ekleme-Yalnız Denetim Günlüğü:** "İzin verildi" veya "reddedildi" şeklindeki her karar; zaman damgası, kullanıcı kimliği, rol, çağrılan araç ve maskelenmiş parametre özetiyle değiştirilemez bir günlüğe aktarılır.

---

## Sonuç: Güven Olmadan Otomasyon Ölçeklenmez

Bir yapay zeka otomasyonunun başarısı ilk haftaki hızıyla değil, altıncı ayda iç denetimden ne kadar temiz geçtiğiyle ölçülür. RBAC sınırları, maskeleme katmanı ve deterministik denetim izi baştan kurulduğunda, IT ekipleri projeyi engellemek yerine güvenle ölçeklendirir.

Kurumsal mimarinizi ERP, CRM ve iç veritabanlarıyla güvenli biçimde bağlamak için [Ankara özel yazılım ve web yazılım](/ankara-web-yazilim/) ile [Ankara kurumsal yapay zeka otomasyonu](/ankara-yapay-zeka-otomasyonu/) sayfalarındaki mühendislik standartlarını inceleyebilirsiniz.
