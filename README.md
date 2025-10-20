## My First Serverless Function+

Basit bir serverless API: AWS Lambda + API Gateway ile iki endpoint sağlar:

- `/hello?name=Ali` → "Merhaba Ali, bu fonksiyon bulutta çalışıyor!"
- `/square?number=9` → `{ "input": 9, "square": 81 }`

Ayrıca CloudWatch log'ları aktiftir ve opsiyonel GitHub Actions ile CI/CD örneği eklenmiştir.

### İçerik
- Fonksiyonun yaptığı iş
- Nasıl deploy edilir (SAM CLI ile)
- Test senaryoları (curl örnekleri)
- Neden serverless, zorluk ve gerçek dünya kullanım senaryoları (Q&A)

---

### Fonksiyonun Yaptığı İş
- HTTP tetikleyicisi ile Lambda çalışır (API Gateway üzerinden).
- `/hello` endpoint'i `name` query parametresi alır ve kişisel bir selamlama döner.
- `/square` endpoint'i `number` query parametresini sayıya çevirip karesini döner.
- Tüm çağrılar CloudWatch'a anlamlı loglar yazar.

---

### Gereksinimler
- AWS hesabı ve temel IAM yetkileri
- AWS CLI (login yapılmış)
- SAM CLI (`sam --version`)
- Node.js 18+ (local geliştirme için)

---

### Kurulum ve Deploy (SAM CLI)
```bash
# 1) Bağımlılık gerektirmez; repo kökünde çalışın
cd "$(dirname "$0")"

# 2) (İsteğe bağlı) Paketleme ve deploy öncesi build
sam build

# 3) Deploy (ilk seferde guided mod kullanalım)
sam deploy --guided
# Önerilen cevaplar:
# - Stack Name: my-first-serverless-function
# - AWS Region: eu-central-1 (veya tercihiniz)
# - Confirm changes before deploy: y
# - Allow SAM CLI IAM role creation: y
# - Save arguments to configuration file: y

# Sonraki deploy'lar için:
sam deploy
```

Deploy tamamlandığında komut çıktısında `ApiUrl` gösterilecektir. Aşağıdaki testlerde bu URL'i kullanın.

---

### Test Senaryoları
```bash
# Base URL örnek: https://abc123.execute-api.eu-central-1.amazonaws.com/Prod
BASE_URL="https://<api-id>.execute-api.<region>.amazonaws.com/Prod"

# 1) Hello endpoint
curl -s "$BASE_URL/hello?name=Ali"
# Beklenen: Merhaba Ali, bu fonksiyon bulutta çalışıyor!

# 2) Hello default name
curl -s "$BASE_URL/hello"
# Beklenen: Merhaba Misafir, bu fonksiyon bulutta çalışıyor!

# 3) Square endpoint (geçerli sayı)
curl -s "$BASE_URL/square?number=9" | jq .
# Beklenen: { "input": 9, "square": 81 }

# 4) Square endpoint (hatalı input)
curl -i "$BASE_URL/square?number=abc"
# Beklenen: HTTP 400 ve message: 'number geçerli bir sayı olmalı'
```

CloudWatch Logları: AWS Console → CloudWatch → Log groups → Lambda log grubunuzda çağrı detaylarını görebilirsiniz.

---

### Opsiyonel: GitHub Actions ile CI/CD
`.github/workflows/deploy.yml` dosyası örnek bir pipeline içerir. Kullanmak için repo ayarlarında aşağıdaki Secrets değerlerini tanımlayın:
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION` (örn. eu-central-1)

Pipeline, `main` branch'e push olduğunda `sam build` ve `sam deploy` çalıştırır.

---

### Mimari ve Güvenlik
- API Gateway → Lambda proxy entegrasyonu.
- IAM yetkileri en az ayrıcalık ilkesine göre: Lambda, temel CloudWatch log yazma yetkisi ile çalışır.
- Ek AWS servislerine erişim gerekmiyorsa başka izin verilmemiştir.

---

### Q&A
- Neden serverless tercih ettin?
  - Operasyonel yük düşüktür; sunucu yönetimi yoktur.
  - Kullanım başına ödeme ile maliyet etkinlik sağlar.
  - Otomatik ölçeklenir; beklenmeyen trafik artışlarına dayanıklıdır.

- Karşılaştığın en büyük zorluk?
  - İlk kurulumda IAM ve API Gateway yapılandırmalarının öğrenme eğrisi.
  - Yerelde test/çeşitli ortam değişkenlerinin tutarlı yönetimi.

- Hangi gerçek dünya senaryolarında işe yarar?
  - Basit API uçları, webhook işleyicileri, form işlemeleri.
  - Olay güdümlü arka plan işler (S3 yüklemeleri, cron görevleri).
  - Düşük-orta trafik prototipleri ve mikroservis uçları.

---

### Proje Yapısı
```
.
├── template.yaml
├── src/
│   └── handlers/
│       └── httpHandler.js
└── .github/
    └── workflows/
        └── deploy.yml (opsiyonel)
```

---

### Ekran Görüntüleri / Demo
- Lütfen `sam deploy` sonrası API çağrılarınızın ekran görüntülerini ve/veya kısa bir videoyu bu depoya ekleyin.



