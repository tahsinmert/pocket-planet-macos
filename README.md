# Pocket Planet — Kurulum Ekranlı macOS DMG Paketi

Bu paket, **Pocket Planet** web uygulamasını (`https://pocket-planet-luma-7c96.tahsinmert-mutlu.chatgpt.site/`) donanım hızlandırmalı **WebGL 2 (Metal/ANGLE)** ve kalıcı yerel kayıt (`persist:pocket-planet`) desteğiyle çalıştıran masaüstü Electron projesini içerir.

Özel kurulum ekranı (`assets/dmg-background.png`), `Pocket Planet.app` simgesini ve `Applications` kısayolunu yan yana gösteren 540×380 pencereli bir sürükle-bırak DMG oluşturacak şekilde yapılandırılmıştır.

## Yöntem 1: Herkesin Tek Tıkla İndirmesi İçin Otomatik Cloud Build (GitHub Actions)

1. Bu klasörü yeni bir GitHub deposuna yükleyin (`.github/workflows/build-dmg.yml` dahil).
2. GitHub'da **Actions → Build macOS DMG → Run workflow** butonuna tıklayın (veya `v1.0.0` gibi bir tag ekleyin).
3. Build tamamlandığında oluşan **`Pocket-Planet.dmg`** dosyasını **Artifacts** veya **Releases** üzerinden paylaşın. Kullanıcılar hiçbir kod çalıştırmadan doğrudan DMG'yi açıp uygulamayı `Applications` klasörüne sürükleyebilir.

## Yöntem 2: Kendi Mac'inizde Build Etme

```bash
chmod +x build-dmg.sh && ./build-dmg.sh
```

Oluşan kurulum dosyası: `dist/Pocket-Planet.dmg`

## Gatekeeper Notu (İlk Açılışta Uyarı Almamak İçin)

Apple Developer ID sertifikası ($99/yıl) ile imzalanmayan ve notarize edilmeyen DMG dosyalarında macOS ilk açılışta güvenlik uyarısı gösterebilir. Kullanıcılar uygulamaya **sağ tıklayıp → Aç** diyerek çalıştırabilir. Tamamen uyarısız kurulum için `CSC_LINK` ve `CSC_KEY_PASSWORD` ortam değişkenleriyle kod imzalama/notarization eklenmelidir.
