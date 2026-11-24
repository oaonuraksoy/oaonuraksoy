---
title: "Bulut SaaS Abonelik Tuzağına Karşı Yerel-Öncelikli Mimari: 5 Yıllık Toplam Sahip Olma Maliyeti (TCO) ve Egemen Sistem Analizi"
description: "Bulut SaaS aboneliklerinin 5 yıllık bileşik TCO maliyeti, küresel kesinti riskleri ve yerel-öncelikli (local-first) egemen sistem mimarisi karar rehberi."
seoTitle: "Bulut SaaS Kiracılığı vs. Yerel-Öncelikli TCO"
seoDescription: "Bulut SaaS aboneliklerinin 5 yıllık bileşik TCO maliyeti, küresel kesinti riskleri ve yerel-öncelikli (local-first) egemen sistem mimarisi karar rehberi."
pubDate: 2026-11-24
lang: "tr"
ref: "cloud-saas-tenancy-vs-local-first-5-year-tco"
featured: true
thumbnail: "/images/broadcasts/cloud-saas-tenancy-vs-local-first-5-year-tco.webp"
tags: ["DijitalFeodalizm", "LocalFirst", "SistemMimarisi", "BulutEkonomisi", "TCO", "VeriEgemenligi", "Hackonomist"]
faqs:
  - question: "Kullanıcı başına aylık düşük bedelli bulut SaaS abonelikleri neden 5 yıllık bilançoda öngörülen bütçenin katbekat üzerine çıkar?"
    answer: "Başlangıç teklifleri genellikle temel paket ve sabit kullanıcı sayısı üzerinden hesaplanır. Beş yıllık vadede personel artışı, zorunlu üst paket geçişleri, API istek aşım tarifeleri, veri depolama ek ücretleri ve sözleşme yenilemelerindeki yıllık yüzde 15 ila 22 arasındaki bileşik fiyat artışları devreye girer. Sonuçta işletme ilk yıl ödediği faturanın dört katına yaklaşan kümülatif bir kira öder ve dönem sonunda bilançosunda sıfır yazılım mülkiyeti kalır."
  - question: "Merkezi bulut bağımlılığı CrowdStrike veya büyük veri merkezi kesintilerinde fiziksel operasyonu neden kilitler?"
    answer: "Salt bulut tabanlı istemcilerde doğrulama kuralları, oturum anahtarları ve durum kayıtları uzaktaki tekil veri merkezlerinde tutulur. Yerel cihaz yalnızca bir görüntüleyici ekran işlevi görür. Ağ bağlantısı koptuğunda veya merkezden gönderilen hatalı bir yapılandırma dosyası istemci çekirdeğini durdurduğunda, şube içindeki donanımlar sağlam olsa bile okuma ve yazma döngüsü tamamlanamaz ve saha operasyonu anında felç olur."
  - question: "Yerel-öncelikli (local-first) mimari çok şubeli bir şirkette bulutu tamamen devre dışı bırakmak zorunda mıdır?"
    answer: "Hayır. Yerel-öncelikli tasarım bulutu silmez; bulutun rolünü birincil otoriteden pasif yedekleme ve şubeler arası şifreli eşitleme köprüsüne indirir. Günlük ticari işlemler yerel diskteki gömülü veri tabanında mikrosaniyeler içinde tamamlanır ve yerel ağda anında çoğaltılır. İnternet hattı açık olduğunda şubeler arası özet tablolar arka planda eşitlenir; internet kesildiğinde ise hiçbir şube durmaz."
  - question: "Bulut SaaS platformlarından çıkmak isteyen şirketlerin karşılaştığı veri göçü (data egress) engeli nasıl aşılır?"
    answer: "Çok kiracılı SaaS platformları veriyi içeri alırken ücret talep etmez ancak dışarı aktarırken hem bant genişliği ücreti uygular hem de ilişkisel bütünlüğü bozulmuş düz dosya dökümleri verir. Bu engeli aşmak için geçiş sürecinde gölge şema eşleştirici (shadow schema mapper) kurulur; eski sistemden çekilen ham kayıtlar deterministik doğrulama kapılarından geçirilerek şirketin kendi mülkiyetindeki ilişkisel yerel veri tabanına aşamalı olarak aktarılır."
---

## Giriş: Mülkiyetin Sessiz Tasfiyesi ve Satın Al Butonunun İllüzyonu

Yirmi birinci yüzyılın en derin iktisadi kırılması gürültülü yasalarla değil, ekranlardaki tek bir düğmenin anlam değiştirmesiyle gerçekleşti. On beş yıl önce bir yazılım paketini, bir müzik albümünü ya da endüstriyel bir makineyi satın aldığınızda mülkiyet devri kesinleşirdi. Faturayı ödediğiniz an satıcı aradan çekilir, araç sizin denetiminize geçerdi. Bugün ise tüketici elektroniğinden kurumsal kaynak planlama yazılımlarına kadar neredeyse hiçbir alanda mülkiyet devredilmiyor.

İki bin yirmi iki yılında otomotiv endüstrisinde yaşanan koltuk ısıtma vakası bu dönüşümün en çıplak simgesiydi. Aracın tüm bedelini peşin ödeyen sürücüler, koltuk süngerinin içine fabrikada zaten yerleştirilmiş rezistans tellerini çalıştırmak istediklerinde aylık on sekiz dolarlık bir abonelik duvarıyla karşılaştı. Donanım fiziksel olarak aracın içindeydi, ağırlığı her gün sürücünün yakıtıyla taşınıyordu; fakat çalıştırma izni uzaktaki bir sunucunun onayına bağlanmıştı. Benzer bir kırılma daha iki bin dokuz yılının Temmuz ayında yaşanmıştı: Amazon, yayıncıyla girdiği telif ihtilafı sonrasında kullanıcıların Kindle cihazlarına gece yarısı uzaktan bağlanarak parasını ödedikleri George Orwell'ın *Bin Dokuz Yüz Seksen Dört* romanını silmişti.

Bireysel tüketimde şaşkınlık yaratan bu pratik, kurumsal yazılım dünyasında standart iş modeline dönüştü. Şirketler kendi sunucu odalarını kapatıp bulut tabanlı hizmet yazılımlarına (SaaS) geçtiklerinde büyük bir yükten kurtulduklarını düşündü. İlk yıl bilançoları bu iyimserliği destekliyordu. Sermaye harcaması (CapEx) sıfırlanmış, her şey aylık öngörülebilir işletme giderine (OpEx) yazılmıştı. Oysa beşinci yılın sonunda yönetim kurullarının önüne gelen tablo bambaşka bir gerçeği ortaya koydu: Kurumlar teknolojiye sahip olmamış, kendi operasyonel hafızalarının kiracısına dönüşmüştü.

## 1. Teknofeodalizm ve Veri Merkezi Şatolarının Değirmen Vergisi

Orta Çağ Avrupası'ndaki malikane düzeninde köylünün kendi evinde el değirmeni bulundurması kesin olarak yasaktı. Fransız feodal hukukunda *banalité* adı verilen bu tekel uyarınca, tarlasındaki buğdayı un yapmak isteyen her üretici derebeyinin değirmenini kullanmak ve öğütülen unun belirli bir payını şatoya bırakmak zorundaydı. Derebeyi toprağı sürmez, tohum ekmez ve hasat toplamazdı; yalnızca altyapının kapısını tutar ve o kapıdan geçen her çuvaldan rant tahsil ederdi.

İktisatçı Yanis Varoufakis'in *teknofeodalizm* kavramıyla tanımladığı modern bulut düzeni, dokuz asır önceki bu değirmen tekelinin silikon veri merkezlerinde yeniden kurulmuş halidir. Geleneksel cadde kirasından kurtulduk diye sevinen binlerce işletme, çok daha katı bir bulut derebeyliğinin içine yerleşti. Fiziksel bir dükkan sahibi kiracısının müşteri defterine el koyamaz veya kasadan geçen her satıştan komisyon kesemezdi. Çok kiracılı (multi-tenant) bulut platformları ise üç katmanlı bir tahsilat mekanizması işletir:

1. **Koltuk ve Kapı Kirası:** Sisteme giriş yapan her çalışan için ödenen aylık sabit abonelik bedeli.
2. **İşlem ve API Değirmen Vergisi:** Kendi ürettiğiniz veriyi kendi başka bir yazılımınıza aktarmak veya sorgulamak istediğinizde devreye giren istek kotası (rate-limit) ve aşım faturaları.
3. **Ücretsiz Bilişsel Emek Transferi:** Şirket çalışanlarının her gün sisteme girdiği stok, fiyat, tedarikçi ve müşteri davranış verilerinin merkezi platformun yapay zeka modellerini beslemesi; kiracının kendi verisiyle şatonun duvarlarını yükseltmesi.

Sözleşme yenileme günü geldiğinde işletmenin pazarlık gücü sıfıra yakındır. Çünkü on yıllık kurumsal hafıza platformun tescilli şema yapısına hapsolmuştur.

```mermaid
flowchart LR
    subgraph BulutKiraciligi ["Merkezi Bulut SaaS Kiracılığı (Kırılgan Yıldız Topolojisi)"]
        T1["Şube Terminali"] -->|"İnternet Zorunlu (150-400 ms)"| C_API["Merkezi Bulut API Şalteri"]
        T2["Üretim / Depo İstemcisi"] -->|"Her İşlemde Kira + Kota"| C_API
        C_API --> C_DB["Tescilli Çok Kiracılı Veri Tabanı"]
    end

    subgraph EgemenMimari ["Yerel-Öncelikli Egemen Mimari (Kesintisiz LAN Kafesi)"]
        L1["Terminal 01 + Gömülü SQLite WAL"] <-->|"Yerel Ağ İkili TCP / CRDT (< 2 ms)"| L2["Terminal 02 + Yerel Kopya"]
        L1 -.->|"Şifreli Asenkron Yedek (İsteğe Bağlı)"| S3["Pasif Soğuk Depo / Şube Köprüsü"]
    end
```

## 2. Küresel Şalter Kırılganlığı: 19 Temmuz 2024 CrowdStrike Otopsisi

Merkezi kiracılığın maliyeti yalnızca muhasebe defterindeki kira gideriyle ölçülemez; asıl yıkıcı fatura operasyonel süreklilik kırıldığında kesilir. On dokuz Temmuz iki bin yirmi dört sabahı saat 04:09 UTC'de yaşanan küresel kesinti, modern teknoloji tarihinin en pahalı mimari dersi oldu. Siber güvenlik sağlayıcısı CrowdStrike, Falcon Sensor ajanına 40 kilobaytlık hatalı bir yapılandırma dosyası (`Channel File 291`) gönderdi. Ne bir siber saldırı vardı ne de donanım arızası; yalnızca geçersiz bir bellek okuması çekirdek düzeyinde çökmeye yol açtı.

Birkaç dakika içinde dünya genelinde 8.5 milyon Windows makinesi mavi ekrana düştü. Beş binden fazla ticari uçuş iptal edildi, havalimanlarında biniş kartları kağıtlara tükenmez kalemle yazıldı, hastanelerde cerrahi operasyonlar ertelendi ve perakende zincirlerinde kasalar kapandı. Benzer senaryolar büyük bulut sağlayıcılarının Kuzey Virginia (`us-east-1`) veya Frankfurt bölgelerinde yaşanan her DNS ve yönlendirme tablosu arızasında tekrarlanmaktadır.

Buradaki yapısal çelişki açıktır. İnternetin atası olan ARPANET, bir merkez devre dışı kaldığında uçtaki düğümler kendi aralarında haberleşmeye devam edebilsin diye dağıtık tasarlanmıştı. Son on beş yılın bulut dogması ise bu dağıtık ağı alıp birkaç dev veri merkezinin tekil hata noktasına (*Single Point of Failure*) bağladı. Masanın üzerindeki bilgisayarla otuz santimetre yanındaki termal fiş yazıcısının konuşabilmesi için verinin üç bin kilometre uzaktaki bir sunucudan icazet almasını gerektiren tasarım, modern mühendislik değil mimari tembelliktir.

## 3. Beş Yıllık Toplam Sahip Olma Maliyeti (TCO): 60 Kullanıcılı Kurumsal Bilanço

Bulut yazılım satıcıları yönetim kurullarının karşısına her zaman ilk ayın faturasıyla çıkar. Kullanıcı başına aylık 35 dolarlık bir kurumsal abonelik, 60 çalışanlı ve 6 şubeli orta ölçekli bir işletme için ayda 2.100 dolar, yılda 25.200 dolar gibi son derece makul bir rakam görünümü verir. Buna karşılık kendi yerel-öncelikli egemen altyapısını kurmak ilk yıl daha yüksek bir mühendislik ve donanım yatırımı gerektirir.

Ancak finansal projeksiyon bir yıldan beş yıla uzatıldığında bileşik eskalasyon mekanizması devreye girer. Daha önce [WordPress eklenti borcu vs. özel yazılım maliyeti](/broadcasts/wordpress-eklenti-borcu-vs-ozel-yazilim-maliyeti/) incelememizde de belgelediğimiz gibi, ilk yılda düşük görünen kiralama modelleri orta vadede katlanarak bilanço yüküne dönüşür. Gerçek saha verilerine dayanan beş yıllık karşılaştırma tablosu iki model arasındaki bilanço uçurumunu net biçimde ortaya koymaktadır:

| Maliyet ve Mülkiyet Kalemi (60 Kullanıcı / 6 Şube Ölçeği) | Merkezi Bulut SaaS Kiracılığı (5 Yıllık) | Yerel-Öncelikli Egemen Mimari (5 Yıllık) | Yapısal Fark ve Bilanço Etkisi |
|---|---|---|---|
| **1. Yıl Kurulum, Lisans ve Temel Donanım** | $25.200 (Koltuk kirası + temel kurulum) | $48.000 (Mimari kurulum + uç sunucu düğümleri) | İlk yıl SaaS nakit akışı açısından daha ucuz görünür |
| **2-5. Yıl Bileşik Abonelik ve Koltuk Artışı (%18 Yıllık Zam + %10 Büyüme)** | $158.400 (Üst paket zorunluluğu dahil) | $16.000 (Yalnızca planlı bakım ve güvenlik yamaları) | SaaS faturası 3. yıldan itibaren eksponansiyel tırmanır |
| **API Çağrı Kotaları, Ek Depolama ve Bağlayıcı Ücretleri** | $34.500 (Webhook, raporlama ve entegrasyon ekleri) | $0 (Yerel ağda sınırsız ikili TCP ve gömülü SQLite) | Kendi verinizi okumak için ödenen değirmen vergisi sıfırlanır |
| **Şifreli Bulut Yedekleme (Pasif Soğuk Depo)** | Paket içi (Fakat tescilli şemada kilitli) | $3.600 (Ayda $60 uçtan uca şifreli nesne depolama) | Bulut efendi olmaktan çıkar, ucuz yedek katmanına iner |
| **İnternet / Bulut Kesintisi İş Kaybı (Yılda Ort. 14 Saat Saha Durması)** | $42.000 (Kilitlenen kasa, depo ve mesai kaybı) | $0 (Dış internet kopsa dahi LAN üzerinde `< 2 ms` çalışma) | CERN/Zenodo [10.5281/zenodo.24114159](https://doi.org/10.5281/zenodo.24114159) saha dayanıklılığı |
| **5. Yıl Sonu Veri Çıkış (Egress) ve Göç Maliyeti** | $28.000 (Şema çözümleme ve taşıma danışmanlığı) | $0 (Açık standartlı yerel SQLite / PostgreSQL mülkiyeti) | Kiracıyı içeride tutan çıkış duvarı ortadan kalkar |
| **5 Yıllık Toplam Nakit Çıkışı (5-Year TCO)** | **$288.100** | **$67.600** | **%76,5 doğrudan beş yıllık sermaye tasarrufu** |
| **5. Yıl Sonunda Bilançoda Kalan Kurumsal Varlık** | **$0 (Ödeme durduğu gün erişim kapanır)** | **%100 Kurumsal Mülkiyet (Süresiz çalışan altyapı)** | Gider kaleminden kalıcı şirket sermayesine dönüşüm |

Tablodaki en kritik satır toplam maliyetten ziyade son satırdır. Bulut kiracılığında 288 bin dolar ödeyen işletme, altıncı yılın ilk sabahı faturayı ödemeyi durdurduğunda elinde sıfır çalışan sistem bulur. Egemen mimaride ise 22. ayda başabaş noktası (*break-even*) geçilir ve sonraki her ay doğrudan şirketin özsermayesine net kar olarak yazılır.

## 4. Yerel-Öncelikli (Local-First) Egemen Mimarinin Teknik Çekirdeği

Martin Kleppmann ve çalışma arkadaşlarının ACM Onward! konferansında ([10.1145/3359591.3359737](https://doi.org/10.1145/3359591.3359737)) kuramsal çerçevesini çizdiği, bizim de [yerel-öncelikli yazılım mimarisi](/broadcasts/local-first-software/) ile CERN/Zenodo ([10.5281/zenodo.24114159](https://doi.org/10.5281/zenodo.24114159)) araştırmamızda yüksek hacimli ticari terminaller üzerinde doğruladığımız yerel-öncelikli mimari, eski usul izole masaüstü yazılımlarına dönüş değildir. Bu yapı modern dağıtık sistem matematiğini kurumun kendi sınırları içine indirir:

1. **Birincil Hakikat Kaynağı Olarak Gömülü Disk:** Verinin asıl kopyası uzaktaki sunucuda değil, uçtaki makinenin NVMe diskinde çalışan gömülü SQLite (`Write-Ahead Logging` - WAL modu) motorundadır. Okuyucular yazıcıları kilitlemez; sorgular ağ gecikmesine (`150-400 ms`) takılmadan `0.2 ms` altında tamamlanır.
2. **Yerel Ağda (LAN) Deterministik Durum Çoğaltma:** Aynı tesis veya mağaza içindeki terminaller, dış internete çıkmadan yerel Ethernet üzerinden çerçevelenmiş ikili TCP soketleriyle haberleşir. İnternet hattı fiziksel olarak kesilse dahi içerideki tüm ekranlar, yazıcılar ve el terminalleri tam senkronizasyonla çalışmayı sürdürür.
3. **Çatışmasız Uzlaşma (CRDT ve Monotonik Sıra Defteri):** Marc Shapiro ve ekibinin formüle ettiği Çatışmasız Çoğaltılmış Veri Tipleri (*Conflict-Free Replicated Data Types*, [10.1007/978-3-642-24550-3_29](https://doi.org/10.1007/978-3-642-24550-3_29)) ile yalnızca eklenebilir işlem günlükleri (*append-only ledgers*) sayesinde, geçici ağ bölünmeleri yaşansa bile hat geri geldiğinde düğümler merkezi bir hakeme ihtiyaç duymadan matematiksel kesinlikle birleşir.
4. **Şifreli Asenkron Köprü Olarak Bulut:** Uzak sunucu yalnızca uçta şifrelenmiş günlük özetleri saklayan kör bir depodur (*zero-knowledge relay*). Bulut sağlayıcısı ne ticari sırları okuyabilir ne de şirketin günlük şalterini indirebilir.

## 5. Mühendislik Ödünleşimleri: Yerel-Öncelikli Mimari Ne Zaman Zorlaşır?

Ciddi hiçbir mimari karar tek taraflı övgüyle alınamaz; her tasarım belirli mühendislik ödünleşimleri (*trade-offs*) içerir. Seth Gilbert ve Nancy Lynch'in kanıtladığı CAP Teoremi ([10.1145/564585.564601](https://doi.org/10.1145/564585.564601)) ile Pat Helland'ın dağıtık işlemler ötesi analizi ([10.1145/3012426.3025012](https://doi.org/10.1145/3012426.3025012)) uyarınca, yerel-öncelikli sistemlerin dikkatle yönetilmesi gereken üç yapısal sınırı vardır:

- **Şema Evrimi ve İstemci Sürüm Dağılımı:** Merkezi bir web uygulamasında veri tabanı tablosunu değiştirdiğinizde tüm kullanıcılar aynı saniyede yeni sürümü görür. Yerel-öncelikli mimaride ise sahadaki bazı terminaller günlerce çevrim dışı kalıp eski şema sürümünde işlem üretebilir. Bu nedenle tüm veri modelleri geriye ve ileriye dönük uyumlu (*upcasting / downcasting*) tasarlanmak zorundadır.
- **Küresel Tekil Kilit Gerektiren Envanter Senaryoları:** Aynı saniyede binlerce kişinin tek bir koltuğu (örneğin havayolu biletlemesi veya merkezi borsa emir defteri) satın almaya çalıştığı senaryolarda çevrim dışı iyimser yazma (*optimistic local write*) çifte rezervasyon doğurur. Bu tür dar boğazlarda hibrit bir model uygulanır: Saha operasyonları yerel-öncelikli çalışırken, küresel tekil tahsis gerektiren işlemler deterministik rezervasyon kotalarıyla ayrıştırılır.
- **Fiziksel Uç Güvenliği ve Disk Şifreleme Disiplini:** Veri uçtaki makinelerde durduğu için fiziksel hırsızlık veya donanım yanması riskine karşı işletim sistemi düzeyinde tam disk şifrelemesi ve dakikalık asenkron soğuk yedekleme zorunludur; bu disiplin ihmal edilirse yerel özgürlük veri kaybına dönüşebilir.

## Sonuç: Yönetim Kurulları İçin Pazartesi Sabahı Kablo Testi

Teknolojik egemenlik soyut bir kavram değil, ölçülebilir bir mühendislik ve bilanço parametresidir. Bir kurumun kendi dijital altyapısına gerçekten sahip olup olmadığını anlamak için yüz sayfalık danışmanlık raporlarına gerek yoktur. Pazartesi sabahı uygulanacak tek bir düşünce deneyi gerçeği tüm çıplaklığıyla gösterir: Binanızın dış internet kablosu yirmi dört saat boyunca kesildiğinde ve kiraladığınız bulut sağlayıcısı erişilemez olduğunda içerideki üretiminiz, satışınız ve kurumsal hafızanız çalışmaya devam ediyor mu?

Yanıtınız hayır ise bilançonuzdaki yazılım kalemleri birer teknoloji yatırımı değil, vadesi hiç bitmeyecek bir feodal kira sözleşmesidir. [Onur Aksoy (Hackonomist)](/about/) olarak [Yapay Zeka Sizi Tanımıyor](/#kitap) monografisinde de altını çizdiğim üzere, bulutu efendi koltuğundan indirip yeniden kendi toprağınızda inşa etmek yalnızca sermaye verimliliği değil, kurumun dijital hafızasını ve bağımsızlığını korumanın temel koşuludur.
