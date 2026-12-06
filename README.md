# ÇEHOT web sitesi

Çekmeköy Eğitimcileri Halk Oyunları Topluluğu için Next.js sitesi: tanıtım sayfası, ön başvuru formu ve `/admin` yönetim paneli.

## Yerel geliştirme

```bash
npm install
cp .env.example .env.local   # ADMIN_PASSWORD ve SESSION_SECRET'ı doldurun
npm run dev                  # http://localhost:3000
```

`DATABASE_URL` boşsa başvurular `data/registrations.json` dosyasına yazılır (bu klasör git'e girmez).

> Dev sunucusu açıkken `npm run build` çalıştırmayın: ikisi aynı `.next` klasörünü kullanır ve stiller bozulur.

## Vercel'de yayınlama

Vercel'de dosya sistemi kalıcı değildir; başvurular için bir Postgres veritabanı gerekir. Tablo ilk başvuruda otomatik oluşturulur.

1. **Veritabanı:** Vercel projesinde *Storage → Create Database → Neon (Postgres)* seçin ve projeye bağlayın.
   Bu, `DATABASE_URL` değişkenini otomatik ekler. (Alternatif: Supabase'te proje açıp *Connection string → Transaction pooler* adresini `DATABASE_URL` olarak girin.)
2. **Projeyi içe aktarın:** vercel.com → *Add New → Project* → `nexoraweb-it/cehot-web` deposunu seçin. Ayarlar varsayılan kalabilir.
3. **Ortam değişkenleri** (*Settings → Environment Variables*, Production):

   | Değişken | Değer |
   |---|---|
   | `ADMIN_PASSWORD` | Güçlü, yeni bir parola (yerelde kullandığınızdan farklı) |
   | `SESSION_SECRET` | `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` çıktısı |
   | `DATABASE_URL` | 1. adımda otomatik eklenir |
   | `NEXT_PUBLIC_SITE_URL` | İsteğe bağlı, ör. `https://cehot.org` |

4. **Deploy** edin, ardından formdan bir test başvurusu gönderip `/admin` panelinde göründüğünü kontrol edin.

Notlar:
- `ADMIN_PASSWORD` veya `SESSION_SECRET` tanımlı değilse canlıda admin girişi kapalı kalır.
- Form ve giriş için hız sınırı bellek içidir; sunucusuz ortamda örnek başına çalışır (temel koruma).

## Telegram bildirimleri

Yeni başvuru kaydedilince `TELEGRAM_CHAT_IDS` içindeki herkese Telegram mesajı gider. Mesaj gönderilemese bile başvuru kaydedilir.

1. `TELEGRAM_BOT_TOKEN` değişkenini Vercel'de (ve yerelde `.env.local`'da) tanımlayın. Token'ı koda yazmayın; depo herkese açıktır.
2. Webhook'u bir kez kaydedin (siteniz yayında olmalı; `ALAN_ADI` ve `TOKEN`'ı kendinizinkilerle değiştirin):
   ```
   https://api.telegram.org/botTOKEN/setWebhook?url=https://ALAN_ADI/api/telegram-webhook
   ```
   İsteğe bağlı `TELEGRAM_WEBHOOK_SECRET` kullanıyorsanız sonuna `&secret_token=DEĞER` ekleyin.
3. Bildirim alacak kişiler bota herhangi bir mesaj yazar; bot onlara **Chat ID** numaralarını yanıtlar.
4. Bu numaraları virgülle ayırıp `TELEGRAM_CHAT_IDS`'e yazın (`123456789,987654321`) ve yeniden deploy edin.

`GET /api/telegram-webhook`, son mesaj atan sohbetleri JSON olarak listeler (yalnızca admin girişi açıkken; bellek içi ve en iyi çaba, sunucusuz ortamda boş dönebilir).
