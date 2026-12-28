<div align="center">

<img src="../assets/magnt-logo.png" alt="magnt: Her Şeyin Tersine Mühendisliği logosu" width="200">

# magnt: Her Şeyin Tersine Mühendisliği

**Beğendiğiniz bir özellik mi gördünüz? Nasıl çalıştığını ikili kod düzeyine kadar anlayın.**

Kodlama ajanınıza bir uygulama, oyun veya web sitesi hakkında soru sorun. magnt, ajanınızın içine bakmasını,<br />
bir özelliğin nasıl çalıştığını açıklamasını, kanıtları göstermesini ve projeniz için bir sürümünü yapmasını sağlar.

[![GitHub yıldızları](https://img.shields.io/github/stars/heldworld/rea?style=flat-square&logo=github)](https://github.com/heldworld/rea/stargazers)
[![MIT lisansı](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · **Türkçe** · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../getting-started/installation.md"><img alt="Hemen başlayın" src="https://img.shields.io/badge/Get%20started-4493F8?style=for-the-badge" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Kodlama ajanınız magnt'ya /usr/bin/true programının ne yaptığını sorar. magnt programı Hopper'da açar, 0x100000368 adresindeki giriş noktasını bulur ve iki komutu gösterir: mov w0, #0x0 ve ret. Program başarılı olduğunu bildirir ve kapanır." width="1000" />

<sub>magnt, bir ajan için gerçek bir programı Hopper'da açıyor. Yanıt, arkasındaki komutlarla birlikte gelir.</sub>

</div>

## magnt ne yapar

Bir uygulamada kendi ürününüze eklemek istediğiniz bir özellik mi gördünüz?
Ajanınızdan bunu magnt ile araştırmasını isteyin. Ajan, kaynak kodu olmadan
uygulamayı inceleyebilir, özelliğin nasıl çalıştığını açıklayabilir, kanıtları
gösterebilir ve projeniz için bir sürümünü yapabilir.

magnt, ajanınızı yerel makine kodu içeren ikili dosyaları, JavaScript ve Electron
uygulamalarını, .NET derlemelerini ve web sitelerini inceleyen araçlara bağlar.
Aynı araçları terminalden de kullanabilirsiniz. Analiz kendi bilgisayarınızda
çalışır; sonuçlar her vardığı sonucun dayandığı kanıtları ve sınırlamaları içerir.

## Başlarken

[Node.js](https://nodejs.org/) kuruluysa, bu komutu
inceleyeceğiniz projenin dışında, güvendiğiniz bir klasörde çalıştırın:

```bash
npm install --global https://github.com/heldworld/rea/releases/latest/download/magnt.tgz
magnt setup
```

Ajanınızı seçin, kurulum planını onaylayın ve ardından ajanınızı yeniden
başlatın. Kurulum önce mevcut yapılandırmanızı yedekler. Yerel kod analizi,
elinizde varsa Hopper, Ghidra, IDA veya Kuna'yı kullanabilir; kurulum size
sorduktan sonra Hopper'ı sizin için yükleyebilir. Ardından
[ilk araştırmanızı](../getting-started/mcp-prompts.md) deneyin.

Daha sonra güncellemek için `magnt update`, ardından `magnt setup` komutunu
çalıştırın ya da ajanınızdan magnt'yi güncellemesini isteyin. magnt'yi yalnızca bu
depodan edinin.

Kurulum, [desteklenen ajanlarla](../getting-started/installation.md#supported-agents)
çalışır; yerel MCP sunucularını destekleyen diğer ajanlar
[elle kaydı](../getting-started/installation.md#mcp-registry) kullanabilir.
[Kurulum rehberi](../getting-started/installation.md) güncellemeleri ve sorun
gidermeyi de anlatır.

## Örnek çalışmalar

### Dinozor oyunu: koşma hızını değiştirin

<img src="../assets/readme/dino.jpg" alt="Hız kaydırıcısı eklenmiş, yeniden yapılmış dinozor oyunu zıplarken; yanında ajanın yanıtı: hız 6'dan başlar, 13'ün altında olduğu sürece her güncellemede 0,001 artar." width="800" />

Oyunu hızlandıran kuralı bulun, ardından oyunu bir hız kaydırıcısıyla yeniden yapın.

### Notion: bir kopyalamayı sayfadan panoya kadar izleyin

<img src="../assets/readme/notion.jpg" alt="Notion'ın kopyalama işleminin yolu: sayfadan preload ve ana süreç üzerinden Electron panosuna, notion:clipboard:write kanalıyla bağlanır." width="800" />

Notion masaüstü uygulamasının metni ve HTML'yi nasıl kopyaladığını, her adımdaki
kodla birlikte adım adım izleyin.

### Aegis: bir Android uygulamasının giriş kodlarını yeniden oluşturun

<img src="../assets/readme/aegis.jpg" alt="Bir saati 30 saniyelik bir bloğa ve altı haneli bir koda dönüştüren demo; yanında ajanın yanıtı: uygulama blok numarasını hesap anahtarıyla karıştırır." width="800" />

Aegis kimlik doğrulayıcısının altı haneli giriş kodlarını nasıl ürettiğini bulun,
ardından hesaplamayı ileri geri oynatabileceğiniz bir saatle yeniden oluşturun.

### DX-Ball: bir oyunun ses yönlendirmesini geri kazanın

<img src="../assets/readme/dx-ball.jpg" alt="DX-Ball ses yönlendirme hesabı: 0x00406400 adresindeki fonksiyondan, orijinal programın 3.205 durumuyla karşılaştırılan bakımlı C koduna." width="800" />

Bir tuğlanın konumunun, çarpma sesini hangi taraftan duyacağınızı nasıl
belirlediğini ortaya çıkarın ve yeniden yazılan C kodunu orijinalle 3.205 durumda
karşılaştırın.
[Yeniden yapım deposu](https://github.com/N0zoM1z0/dx-ball)

### CTF: bir bayrak denetleyicisini çözün

<img src="../assets/readme/ctf.jpg" alt="Bayrak denetleyicisinin maskelerinden birinin tek bir konumu seçmesi; yanında ajanın yanıtı: 26 maske 26 denklem verir ve bunları çözmek bayrağı verir." width="800" />

DownUnderCTF'in masked squares görevindeki denetimleri bulun, bunları denklemlere
dönüştürün ve bayrağı orijinal programla doğrulayın.

### TH04: bir DOS oyununun mermi halkalarını geri kazanın

<img src="../assets/readme/th04.jpg" alt="16 mermiden oluşan iki halka: biri sabit, diğeri oyuncuya nişan alıyor; aralarında 16 açı birimi var." width="800" />

PC-98 oyununun bir mermi halkasını nasıl aralıkladığını ve oyuncuya nasıl
nişan aldığını bulun.
[Yeniden yapım deposu](https://github.com/N0zoM1z0/th04)

magnt'yı ilginç bir şey üzerinde mi kullandınız? Hedefi, sorunuzu ve bulduklarınızı
bir [issue](https://github.com/heldworld/rea/issues) veya
[pull request](https://github.com/heldworld/rea/pulls) ile paylaşın.

## magnt nasıl çalışır

1. **Siz sorarsınız:** Bilgisayarınızdaki bir uygulama, oyun veya web sitesi
   hakkında ajanınıza soru sorarsınız.
2. **magnt içine bakar:** Ajanınız için Hopper, Ghidra veya IDA gibi araçlarla
   hedefi inceler ve özelliğin arkasındaki kodu bulur.
3. **Ajanınız kanıtları okur:** Kodu, nerede kullanıldığını ve neyin hâlâ
   bilinmediğini görür. magnt'ya ek sorular sorabilir.
4. **Ajanınız öğrendiklerini kullanır:** Özelliği açıklar ya da projeniz için
   bir sürümünü yapıp test eder.

Ajanlar magnt'ya MCP üzerinden bağlanır; komut satırı aracı da aynı adımları
çalıştırır.

<a id="current-status"></a>

## Neleri analiz edebilirsiniz

magnt; yerel makine kodu içeren ikili dosyaları, JavaScript ve Electron
uygulamalarını, web sitelerini, .NET derlemelerini, Android uygulamalarını,
donanım yazılımlarını ve kaydedilmiş çalışma zamanı ile ağ etkinliğini kapsar.
[Desteklenen hedefler ve gereksinimler](../reference/supported-targets.md)
belgesine ve [rehberlere](../README.md) bakın.

Ajanınız bir programın içine o çalışırken de bakabilir; örneğin Frida ile ya da
Linux'ta GDB veya Rizin ile programın belleğini okuyabilir.

<a id="choosing-a-deep-analysis-provider"></a>

Yerel kodu kaynak koda çevirmek (decompile) için hedef biçiminizi ve işletim
sisteminizi destekleyen bir sağlayıcı seçin.
[Derin analiz sağlayıcısı seçimi](../reference/supported-targets.md#choosing-a-deep-analysis-provider)
belgesine bakın. Zaten Ghidra veya IDA kullanıyor musunuz? [Ghidra veya IDA'yı bir yapay zekâ ajanıyla kullanın](../providers/ida-provider.md) rehberine bakın.

## Kutudan çıkanlar

- **Bir komut satırı aracı.** Aynı analizi terminalinizden çalıştırın, örneğin
  `magnt analyze-javascript-application /path/to/app --json`.
  [CLI ve Evidence rehberine](../getting-started/cli.md) bakın.
- **Ajanlar için alıştırma ortamları.** Kaydedilmiş bir web oturumunun veya bir
  Linux masaüstü uygulamasının yerel bir kopyasını oluşturun; böylece ajan bir
  görevi deneyip sonucunu kontrol edebilir.
  [RL ortamı oluşturun](../agent-environments.md) rehberine bakın.

## Belgeler

- [Yükleme ve kurulum](../getting-started/installation.md): ajan kaydı, sağlayıcı yapılandırması, güncellemeler ve kaldırma.
- [Hazırlık durumu ve sorun giderme](../getting-started/installation.md#check-readiness-for-your-task): tek bir ajanı veya analiz motorunu teşhis edin.
- [CLI ve Evidence](../getting-started/cli.md): komutlar, sağlayıcı seçimi, anlık görüntüler, içe/dışa aktarma ve çıkış durumları.
- [MCP sözleşmeleri](../reference/mcp-contracts.md) ve [ajan istemleri](../getting-started/mcp-prompts.md): araç sonuçları, oturumlar ve rehberli araştırmalar.
- [Araç kataloğu](../reference/mcp-contracts.md#generated-catalog): araçların, sağlayıcıların ve CLI komutlarının otomatik oluşturulan listesi.

Güvenlik açıklarını [SECURITY.md](../../SECURITY.md) üzerinden bildirin.

## Katkıda bulunma

magnt için yardımınızı çok isteriz! Bir hata bildirmek veya özellik önermek için
[issue açın](https://github.com/heldworld/rea/issues); kodu veya belgeleri
geliştirmek için [pull request gönderin](https://github.com/heldworld/rea/pulls).
Geliştirme ortamı ve denetimler için [CONTRIBUTING.md](../../CONTRIBUTING.md),
doğrulama adımları için [test rehberine](../development/testing.md) bakın.

magnt'yı kullanan, hata bildiren, sürümleri test eden ve düzeltmelere katkıda
bulunan herkese teşekkürler.

## Sorumluluk reddi

Sorumlu kullanım yönergeleri için [DISCLAIMER.md](../../DISCLAIMER.md) dosyasına bakın.

Projenin yasa dışı veya yetkisiz kullanıma ilişkin tutumu tüm magnt sürümleri,
dağıtım kanalları ve platformlar için geçerlidir; her kopya geçerli lisanslarını
korur.

magnt; yasal araştırma, eğitim, birlikte çalışabilirlik, yazılımın korunması ve sahibi olduğunuz ya da inceleme yetkiniz bulunan yazılımların analizi için tasarlanmıştır.

## Lisans

[MIT](../../LICENSE)

magnt tarafından yazılan kod MIT lisansı altında lisanslanır. Üçüncü taraf
materyaller kendi lisanslarını ve telif hakkı bildirimlerini korur; bağımlılık
envanteri, korunan lisans metinleri ve harici araç koşulları için [Üçüncü taraf
bildirimleri](../../THIRD_PARTY_NOTICES.md) dosyasına bakın.

**IDA Pro / Hex-Rays decompiler'ları, Hopper ve JEB dahil olmak üzere ticari
araçları yasal olarak edinmeli ve ilgili lisanslar kapsamında kullanma
yetkiniz olmalıdır.** magnt hiçbir araç lisansı, anahtarı veya etkinleştirme hakkı
vermez. Deneme sürümleri ve demolar; kullanıcı, özellik, otomasyon ve çıktı
paylaşımı kısıtlamaları dahil olmak üzere satıcı koşullarına tabidir. Kırılmış
kopyalar, çalınmış anahtarlar, yetkisiz anahtar paylaşımı ve lisans
kısıtlamalarını aşma yetkili kullanım kapsamında değildir. Bu yönlendirme MIT
veya üçüncü taraf lisanslarını değiştirmez.
