---
title: "TIMP: Sahte Geçen LLM Kodunu Oraklsız Yakalayan Diferansiyel Mutasyon Çerçevesi"
description: "HumanEval+ ve MBPP+ üzerinde 10 büyük dil modelinden üretilen 3,029 temel test geçen programın 431'i (%14.2) genişletilmiş testlerde çöker. TIMP çerçevesi ve DiffMut filtresi klasik mutasyon yanlış alarmlarını %52.6 azaltır."
seoTitle: "TIMP: Sahte Geçen LLM Kodunu Yakalama"
seoDescription: "10 LLM'den 3,029 kod üzerinde TIMP ve DiffMut analizi: klasik mutasyon yanlış alarmlarını %52.6 azaltarak sahte geçen kodları yakalar."
pubDate: 2026-11-24
lang: "tr"
ref: "timp-llm-kodu-diferansiyel-mutasyon-dogrulama"
doi: "10.20944/preprints202611.2522.v1"
scholarlyPaper:
  title: "Differential Mutant Purging and Precondition-Bounded Probes for Oracle-Free Detection of Pseudo-Passing LLM Code"
  publicationDate: "2026/11/24"
  pdfPath: "/papers/Onur_Aksoy_TIMP_Differential_Mutant_Purging_LLM_Code_2026.pdf"
  institution: "Preprints.org (MDPI AG)"
  language: "en"
featured: true
tags: ["TIMP", "DiffMut", "MutasyonTesti", "LLM", "YazilimDogrulama", "EvalPlus", "DeterministikMimari"]
thumbnail: "/images/broadcasts/timp-llm-kodu-diferansiyel-mutasyon-dogrulama.webp"
downloads:
  - name: "Preprints.org Açık Erişim Akademik Ön Baskı (PDF)"
    size: "223.1 KB"
    type: "pdf"
    driveUrl: "/papers/Onur_Aksoy_TIMP_Differential_Mutant_Purging_LLM_Code_2026.pdf"
    hash: "sha256:062c1527ef828ca05aa06c0aa7116cac81216875e5da0caf645f8e3242ced2ee"
faqs:
  - question: "Sahte geçen (pseudo-passing) LLM kodu nedir ve ne sıklıkla görülür?"
    answer: "Büyük dil modellerinin ürettiği kodun kıyaslama setindeki temel birim testlerini geçip daha sıkı ve kapsamlı testlerde başarısız olması durumudur. EvalPlus üzerindeki HumanEval+ ve MBPP+ setlerinde 10 farklı LLM'den elde edilen ve temel testleri geçen 3,029 programın 431 tanesi (%14.2) genişletilmiş testlerde hata vermiştir."
  - question: "DiffMut filtresi klasik mutasyon testi alarmlarını nasıl azaltır?"
    answer: "Klasik mutasyon testinde temel testlerden sağ çıkan pek çok mutant anlamsal olarak eşdeğerdir veya geçersiz girdi alanlarında ayrışır. DiffMut, yalnızca görev tanımından ve temel örneklerden çıkarılan ön koşul sınırları (precondition-bounded probes) içinde aday koddan farklı çıktı üreten mutantları tutarak klasik mutasyon yanlış alarmlarını %52.6 oranında azaltır (McNemar p < 0.001)."
  - question: "Eğitimsiz TIMP-Cert kapısı ile denetimli TIMP-Full sıralayıcısı arasındaki fark nedir?"
    answer: "Eğitimsiz karar kapısı TIMP-Cert herhangi bir model eğitimi veya ek LLM sorgusu gerektirmeden program başına ortalama 14.3 ms sürede çalışır (F1 = 0.337, MCC = 0.214; dal kapsamına kıyasla duyarlılığı 0.271'den 0.381'e yükseltir). Denetimli risk sıralayıcısı TIMP-Full ise LOMO doğrulamasında 0.856 ROC-AUC değerine ulaşarak hatalı programların %65.9'unu sıralamanın en üst %20'lik diliminde yakalar."
  - question: "LOMO doğrulaması ile görev-ayrık GroupKFold arasında neden 0.13 ile 0.19 puanlık fark oluşur?"
    answer: "Bir model dışarıda bırakılarak yapılan LOMO değerlendirmesinde aynı programlama görevleri hem eğitim hem de test katmanlarında yer alabildiği için ağaç tabanlı sınıflandırıcılar göreve özgü kalıpları ezberleyebilir. Görev-ayrık GroupKFold doğrulamasında tüm modellerin ROC-AUC skoru 0.13 ile 0.19 puan düşer, ancak TIMP öznitelik seti test edilen üç sınıflandırıcının tamamında en yüksek nokta tahminini (0.668 ile 0.681 ROC-AUC) korumayı sürdürür."
---

## Giriş: Temel Testlerin Gizlediği Kırılganlık

Birim testlerin tamamının yeşil yanması kodun doğruluğunu kanıtlamaz. Büyük dil modelleri (LLM), özellikle dar kapsamlı örnek testleri kolayca memnun eden yüzeysel çözümler üretmeye yatkındır. Gerçek üretim ortamında sınır değerler, boş koleksiyonlar veya uç girdi kombinasyonları geldiğinde bu çözümler sessizce kırılır.

Preprints.org üzerinde [10.20944/preprints202611.2522.v1](https://doi.org/10.20944/preprints202611.2522.v1) Crossref DOI kaydıyla yayımlanan açık erişimli çalışmada, bu sahte geçme (*pseudo-passing*) olgusunu kanonik çözümlere, gizli genişletilmiş testlere veya ek LLM sorgularına başvurmadan tespit eden **TIMP** çerçevesi geliştirildi. [Onur Aksoy (Hackonomist)](/about/) teknik yayınları içinde ele alınan [sentetik teknik borç ve deterministik mimari](/broadcasts/sentetik-teknik-borc-ve-deterministik-mimari/) ile [rol-izoleli çoklu ajan doğrulama kapıları](/broadcasts/ai-native-architecture/) hatlarının test-katmanı uzantısı olan bu çalışma, 10 farklı modelden gelen binlerce program üzerinde ölçülebilir bir doğrulama kapısı sunar.

```mermaid
flowchart LR
    subgraph Girdi["1. Aday Program ve Temel Testler"]
        A1["3,029 Temel Test Gecen Program (10 LLM)"]
        A2["Gorev Dokumani ve Ornek Girdiler"]
    end

    subgraph TIMP["2. Oraklsiz TIMP Hattı"]
        B1["Dal Kapsami Izleme (Branch Tracing)"]
        B2["On Kosul Sinir Sonda (Boundary Probes)"]
        B3["Metamorfik Kontroller"]
        B4["DiffMut: Esdeger Mutant Eleme"]
        A1 --> B1
        A2 --> B2 --> B4
        A1 --> B3
        A1 --> B4
    end

    subgraph Cikti["3. Dogrulama Kapisi"]
        C1["TIMP-Cert: 14.3 ms Egitimsiz Kapi"]
        C2["TIMP-Full: Risk Siralamasi (LOMO / GroupKFold)"]
        B1 --> C1
        B3 --> C1
        B4 --> C1
        C1 --> C2
    end
```

---

## EvalPlus Üzerinde Ampirik Bulgular: %14.2 Gizli Hata Oranı

`HumanEval+` ve `MBPP+` kıyaslama setlerinde 10 farklı LLM tarafından üretilen ve temel birim testlerinin tamamını geçen `3,029` program incelendi. Bu programların `431` tanesi (`%14.2`) EvalPlus'ın genişletilmiş test paketinde başarısız oldu.

Klasik mutasyon analizi bu noktada ciddi bir gürültü sorunu yaşar. Temel testler tarafından öldürülemeyen mutantların büyük bölümü ya aday kodla anlamsal olarak eşdeğerdir ya da görev tanımının dışında kalan geçersiz girdilerde ayrışır. **DiffMut**, görev açıklamasından ve temel örneklerden otomatik çıkarılan ön koşul sınırları içinde yalnızca aday programdan farklı çıktı üreten mutantları korur. Bu filtre, klasik mutasyon sağkalımına kıyasla yanlış pozitif alarmları **`%52.6`** oranında düşürmüştür (`McNemar p < 0.001`).

| Doğrulama Yöntemi | Çalışma Modu | Temel Ölçüm | Karşılaştırma ve İstatistik |
| --- | --- | --- | --- |
| **EvalPlus Taban Oranı** | `3,029` temel geçen kod | `431` sahte geçen (`%14.2`) | 10 LLM, `HumanEval+` & `MBPP+` |
| **DiffMut Filtresi** | Ön koşul sınırlı eleme | `-%52.6` yanlış alarm | Klasik mutasyona karşı (`McNemar p < 0.001`) |
| **TIMP-Cert (Kapı)** | Eğitimsiz, `14.3 ms`/kod | `F1 = 0.337`, `MCC = 0.214` | Recall `0.271 -> 0.381`, Precision `0.341 -> 0.303` |
| **TIMP-Full (LOMO)** | Bir model dışarıda | `0.856` ROC-AUC | Hatalıların `%65.9`'u en üst `%20` dilimde |
| **TIMP-Full (GroupKFold)** | Görev-ayrık doğrulama | `0.668 - 0.681` ROC-AUC | LOMO şişmesi `0.13 - 0.19` puan ortaya çıktı |

---

## Doğrulama Tasarımında Yöntemsel Bir Uyarı: LOMO vs. GroupKFold

Çalışmanın ikinci önemli katkısı yalnızca yeni bir algoritma değil, değerlendirme protokolündeki gizli bir sızıntıyı ortaya çıkarmasıdır. Yazılım mühendisliği literatüründe modeller arası genelleme ölçülürken sıkça bir model dışarıda bırakılır (*leave-one-model-out*, LOMO).

LOMO altında `TIMP-Full` risk sıralayıcısı `0.856` ROC-AUC skoruna ulaşır. Ancak aynı programlama görevleri hem eğitim hem de test katmanlarında bulunduğunda gradyan artırmalı ağaç modelleri görev yapısını öğrenerek skoru yukarı çeker. Görevler tamamen ayrıştırılarak yapılan `GroupKFold` doğrulamasında hem statik hem de TIMP öznitelik setlerinde ROC-AUC değeri `0.13` ile `0.19` puan arasında geriler. Buna rağmen görülmemiş görevler üzerinde test edilen üç sınıflandırıcının tamamında en yüksek nokta tahminini yine TIMP öznitelik seti (`0.668` ile `0.681` ROC-AUC) üretmiştir.

---

## Mühendislik Pratiği Açısından Sonuç

Üretim boru hatlarında LLM tabanlı kod üretimi kullanırken her üretilen fonksiyonu başka bir pahalı modele tekrar inceletmek hem maliyeti hem de gecikmeyi katlar. `TIMP-Cert`, hiçbir ek model çağrısı yapmadan program başına `14.3 ms` gecikmeyle deterministik bir ilk eleme katmanı kurar. Mevcut temel testlerin yakalayamadığı sınır durumları daha erken işaretleyerek insan incelemesini ve genişletilmiş test bütçesini en riskli `%20` dilime yönlendirmek pratik ve ölçülebilir bir kazanç sağlar.

Tam metin ön baskı makalesine sayfadaki indirme kasasından veya doğrudan [Preprints.org DOI kaydı](https://doi.org/10.20944/preprints202611.2522.v1) üzerinden erişebilirsiniz.
