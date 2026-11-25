# Kampüs Etkinlikleri - Express REST API (Sprint 9)
Sunucu `http://localhost:3000` adresinde çalışır ve veritabanı olarak MongoDB Atlas (Mongoose) kullanır.

 REST Sözleşmesi
Method	  Endpoint	                Amaç	                                                              Başarılı	 Durum
GET	     /health	                  Sunucu ve veritabanı durumunu kontrol et	                          200 OK	   çalışıyor
GET	     /events	                  Tüm etkinlikleri tarihe göre sıralı listele	                        200 OK	   çalışıyor
GET	     /events?category=...	      Kategoriye göre filtrele	                                          200 OK	   çalışıyor
GET	     /events?search=...	        Başlıkta büyük/küçük harf duyarsız arama yap	                      200 OK	   çalışıyor
GET	     /events/upcoming	          Bugün ve sonraki tarihli yaklaşan etkinlikleri listele	            200 OK	   çalışıyor
GET	     /events/:id	              Tek etkinlik detayını getir	                                        200 OK	   çalışıyor
POST	   /events	                  Yeni etkinlik oluştur	                                              201 Created	çalışıyor
PATCH	   /events/:id	              Etkinlik güncelle (kısmi güncelleme)	                              200 OK	     çalışıyor
DELETE	 /events/:id	              Etkinlik sil	                                                      204 No Content	çalışıyor

 Tüm hata yanıtları şu formattadır:
 JSON
 {
  "error": {
    "message": "Hata açıklaması"
  }
}