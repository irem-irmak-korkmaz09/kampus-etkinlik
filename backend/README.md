# Kampüs Etkinlikleri - Express REST API (Sprint 10)

Sunucu `http://localhost:3000` adresinde çalışır ve veritabanı olarak MongoDB Atlas (Mongoose) ile JWT kimlik doğrulama kullanır.


## REST Sözleşmesi

| Method | Endpoint | Yetki | Amaç | Başarılı | Durum |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/health` | Açık | Sunucu ve veritabanı durumunu kontrol et | `200 OK` | çalışıyor |
| `POST` | `/auth/register` | Açık | Yeni kullanıcı kaydı oluştur | `201 Created` | çalışıyor |
| `POST` | `/auth/login` | Açık | Giriş yap ve JWT token al | `200 OK` | çalışıyor |
| `GET` | `/auth/me` | Bearer Token | Token sahibinin profil bilgisini getir | `200 OK` | çalışıyor |
| `GET` | `/events` | Açık | Tüm etkinlikleri tarihe göre sıralı listele | `200 OK` | çalışıyor |
| `GET` | `/events?category=...` | Açık | Kategoriye göre filtrele | `200 OK` | çalışıyor |
| `GET` | `/events?search=...` | Açık | Başlıkta büyük/küçük harf duyarsız arama yap | `200 OK` | çalışıyor |
| `GET` | `/events/upcoming` | Açık | Bugün ve sonraki tarihli yaklaşan etkinlikleri listele | `200 OK` | çalışıyor |
| `GET` | `/events/:id` | Açık | Tek etkinlik detayını getir | `200 OK` | çalışıyor |
| `POST` | `/events` | Bearer Token | Yeni etkinlik oluştur (`owner` token'dan alınır) | `201 Created` | çalışıyor |
| `PATCH` | `/events/:id` | Bearer Token (Sahip) | Etkinliği güncelle (yalnızca sahibi) | `200 OK` | çalışıyor |
| `DELETE` | `/events/:id` | Bearer Token (Sahip) | Etkinliği sil (yalnızca sahibi) | `204 No Content` | çalışıyor |

Tüm hata yanıtları şu formattadır:

```json
{
  "error": {
    "message": "Hata açıklaması"
  }
}
```