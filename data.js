/*
 * Runia0 Asistan — bilgi bankası
 * Kaynaklar: AHA 2025 Temel Yaşam Desteği kılavuzu, Kızılay / Avrupa Resüsitasyon Konseyi ilk yardım
 * önerileri, İngiliz Kızılhaçı yanık önerileri, AFAD afete hazırlık bilgileri, Sağlık Bakanlığı UZEM (114).
 *
 * kw: aranacak kelime kökleri. Türkçe karakterler olmadan, küçük harfle yazılır
 *     (ç→c, ğ→g, ı→i, ö→o, ş→s, ü→u). Birden çok kelimeli ifadeler de olabilir.
 */
window.KB = {
  cats: [
    { id: 'ilk', name: 'İlk Yardım', icon: '➕', color: '#ff4d4d' },
    { id: 'yanik', name: 'Yanık', icon: '🔥', color: '#ff8a3d' },
    { id: 'kanama', name: 'Kanama', icon: '🩸', color: '#ff5a5a' },
    { id: 'kirik', name: 'Kırık', icon: '🦴', color: '#e8e2d6' },
    { id: 'bogulma', name: 'Boğulma', icon: '🫁', color: '#7fb2ff' },
    { id: 'bayilma', name: 'Bayılma', icon: '😵', color: '#d98bff' },
    { id: 'zehir', name: 'Zehirlenme', icon: '☠️', color: '#b8f06a' },
    { id: 'sokma', name: 'Sokma ve Isırma', icon: '🐝', color: '#ffd23f' },
    { id: 'deprem', name: 'Deprem', icon: '🏚️', color: '#ffb054' },
    { id: 'diger', name: 'Diğer Bilgiler', icon: '🛡️', color: '#5dade2' }
  ],

  topics: [
    // ---------------- İLK YARDIM ----------------
    {
      id: 'cpr', cat: 'ilk', icon: '❤️', title: 'Kalp masajı (temel yaşam desteği)', urgent: true,
      kw: ['kalp masaj', 'cpr', 'nefes almiyor', 'nefes yok', 'solumuyor', 'kalbi durdu', 'kalp durdu', 'kalp durmasi',
        'suni solunum', 'temel yasam', 'canlandirma', 'oldu mu', 'olu gibi', 'nabiz yok', 'nabzi yok', 'defibrilator', 'oed'],
      intro: 'Kişi tepki vermiyor ve normal nefes almıyorsa her saniye önemli.',
      steps: [
        'Ortam güvenli mi kontrol et.',
        'Omuzlarına hafifçe dokunup yüksek sesle "İyi misin?" diye seslen.',
        'Yanıt yoksa ve normal nefes almıyorsa (ya da sadece hırıltılı, düzensiz soluklar varsa) <b>hemen 112\'yi ara</b>, telefonu hoparlöre al.',
        'Kişiyi sert bir zemine sırtüstü yatır.',
        'Bir elinin topuğunu göğsün ortasına koy, diğer elini üstüne kenetle.',
        'Kolların düz, dakikada <b>100–120</b> hızla, yaklaşık <b>5–6 cm</b> derinliğe bastır. Her basıdan sonra göğsün tamamen geri gelmesine izin ver.',
        'Eğitimliysen 30 bası + 2 kurtarıcı soluk ver. Eğitimli değilsen sadece kesintisiz göğüs basısı yap.',
        'Yakında <b>OED</b> (otomatik defibrilatör) varsa hemen getirt, cihazın sesli komutlarına uy.',
        'Ekip gelene ya da kişi hareket edip normal nefes almaya başlayana kadar durma.'
      ],
      note: 'Bebek ve çocuklarda teknik farklıdır, 112 görevlisinin yönlendirmesini izle. Ritim için "Stayin\' Alive" şarkısının temposu yaklaşık doğru hızdır.',
      rel: ['bilinc', 'bogulma']
    },
    {
      id: 'bilinc', cat: 'ilk', icon: '🛌', title: 'Bilinç kaybı (nefes alıyor)', urgent: true,
      kw: ['bilinci kapali', 'bilinci yok', 'bilinc kaybi', 'kendinde degil', 'ayilmiyor', 'uyanmiyor', 'yanit vermiyor',
        'tepki vermiyor', 'koma', 'derlenme', 'yan yatir', 'kendine gelmiyor'],
      intro: 'Tepki vermiyor ama normal nefes alıyorsa onu yan yatırıp nefes yolunu açık tutmak gerekir.',
      steps: [
        'Seslen, omzuna dokun. Tepki yoksa başını hafif geriye, çenesini yukarı kaldırarak 10 saniye nefesini kontrol et.',
        'Normal nefes alıyorsa <b>112\'yi ara</b>.',
        'Onu <b>yan yatır</b> (derlenme pozisyonu): üstteki bacağı dizden bük, üstteki elini yanağının altına koy, başı hafif geride ve ağzı yere doğru olsun.',
        'Üşümemesi için üstünü ört.',
        'Nefesini sürekli kontrol et. Nefesi durursa sırtüstü çevir ve <b>kalp masajına</b> başla.'
      ],
      dont: ['Ağzından su, yiyecek veya ilaç verme.', 'Düşme ya da kaza sonrasıysa zorunlu olmadıkça hareket ettirme.'],
      rel: ['cpr', 'bas']
    },
    {
      id: 'kalpkrizi', cat: 'ilk', icon: '💔', title: 'Kalp krizi belirtileri', urgent: true,
      kw: ['kalp krizi', 'gogus agri', 'gogsum agri', 'gogsu agri', 'gogus sikis', 'gogsum sikis', 'sol kol', 'kalp agri',
        'enfarktus', 'kalbim', 'kalp sikis', 'carpinti', 'soguk ter'],
      intro: 'Göğüste baskı, sıkışma ya da ağrı; kola, çeneye, boyuna veya sırta yayılan ağrı; soğuk terleme, nefes darlığı ve bulantı kalp krizi belirtisi olabilir.',
      steps: [
        '<b>Hemen 112\'yi ara.</b> Belirtilerin geçmesini bekleme.',
        'Kişiyi yarı oturur, rahat bir pozisyona getir. Yürütme, hareket ettirme.',
        'Sıkan giysileri gevşet, sakinleştir.',
        'Aspirine alerjisi ya da kanama sorunu yoksa, <b>112 görevlisine danışarak</b> çiğnenebilir aspirin verilebilir.',
        'Bilinci kaybolur ve normal nefes almazsa hemen <b>kalp masajına</b> başla.'
      ],
      note: 'Kadınlarda, yaşlılarda ve şeker hastalarında belirtiler daha belirsiz olabilir: halsizlik, mide ağrısı, nefes darlığı.',
      rel: ['cpr']
    },
    {
      id: 'inme', cat: 'ilk', icon: '🧠', title: 'İnme (felç) belirtileri', urgent: true,
      kw: ['inme', 'felc', 'yuz kaydi', 'agzi kaydi', 'agiz kaydi', 'yuzu kaydi', 'kolunu kaldiramiyor', 'konusamiyor',
        'konusmasi bozuldu', 'peltek', 'beyin kanama', 'yuz dustu', 'bir tarafi tutmuyor', 'uyusma bir taraf'],
      intro: 'İnmede tedavi için zaman çok kritik. Hızlı test yap:',
      steps: [
        '<b>YÜZ:</b> Gülümsemesini iste. Yüzünün bir tarafı düşüyor mu?',
        '<b>KOL:</b> İki kolunu birden kaldırmasını iste. Biri aşağı düşüyor mu?',
        '<b>KONUŞMA:</b> Basit bir cümleyi tekrar etmesini iste. Konuşması bozuk ya da anlaşılmaz mı?',
        '<b>ZAMAN:</b> Bunlardan biri bile varsa <b>hemen 112\'yi ara</b>.',
        'Belirtilerin başladığı saati not et, ekibe söyle.',
        'Rahat bir pozisyonda tut. Bilinci bulanıklaşırsa yan yatır.'
      ],
      dont: ['Yiyecek, içecek ya da ilaç verme (yutması bozulmuş olabilir).', '"Biraz dinlensin geçer" diye bekleme.'],
      rel: ['bilinc']
    },
    {
      id: 'nobet', cat: 'ilk', icon: '⚡', title: 'Sara nöbeti / havale', urgent: false,
      kw: ['nobet', 'sara', 'epilepsi', 'havale', 'kasilma', 'kasiliyor', 'titreyerek', 'kopuk', 'agzindan kopuk', 'gozleri kaydi',
        'atesli havale', 'krize girdi'],
      intro: 'Nöbetlerin çoğu birkaç dakikada kendiliğinden geçer. Amaç kişiyi yaralanmaktan korumak.',
      steps: [
        'Sakin ol ve <b>saati tut</b>.',
        'Çevresindeki sert ve keskin eşyaları uzaklaştır.',
        'Başının altına yumuşak bir şey koy, gözlüğünü çıkar, yakasını gevşet.',
        'Nöbet bitince onu <b>yan yatır</b> ve kendine gelene kadar yanında kal.'
      ],
      dont: ['Hareketlerini tutarak durdurmaya çalışma.', 'Ağzına kaşık, parmak ya da herhangi bir şey sokma.', 'Nöbet sırasında su ya da ilaç verme.'],
      when: ['Nöbet 5 dakikadan uzun sürüyorsa', 'Arka arkaya nöbet geçiriyorsa', 'İlk nöbetiyse, hamileyse ya da yaralandıysa', 'Suda geçirdiyse', 'Nöbetten sonra kendine gelmiyor ya da nefes almakta zorlanıyorsa'],
      rel: ['bilinc']
    },
    {
      id: 'seker', cat: 'ilk', icon: '🍬', title: 'Şeker düşmesi (hipoglisemi)', urgent: false,
      kw: ['seker dus', 'sekeri dus', 'sekerim dus', 'seker dusuk', 'hipoglisemi', 'diyabet', 'seker hasta', 'insulin', 'titriyor terliyor'],
      intro: 'Titreme, terleme, açlık hissi, sersemlik, sinirlilik ya da tuhaf davranışlar şeker düşmesi belirtisi olabilir.',
      steps: [
        'Bilinci açık ve yutabiliyorsa hemen <b>hızlı şeker</b> ver: yarım bardak meyve suyu ya da şekerli içecek, 3–4 küp şeker veya 1 yemek kaşığı bal.',
        'Oturt ve dinlendir.',
        '15 dakika içinde düzelmezse şekeri tekrar ver.',
        'Düzelince ekmek, bisküvi gibi bir şey yemesini sağla.'
      ],
      dont: ['Bilinci kapalıysa ağızdan hiçbir şey verme. Yan yatır ve 112\'yi ara.'],
      when: ['Düzelmiyorsa', 'Bilinci bulanıklaşıyorsa ya da nöbet geçiriyorsa'],
      rel: ['bilinc']
    },
    {
      id: 'astim', cat: 'ilk', icon: '🌬️', title: 'Astım krizi / nefes darlığı', urgent: false,
      kw: ['astim', 'nefes darlig', 'nefesim daral', 'nefes alamiyorum', 'hiriltili', 'hirilti', 'inhaler', 'fisfis', 'bronsit'],
      intro: 'Nefes darlığı korkutucudur. Kişiyi sakinleştirmek de tedavinin parçası.',
      steps: [
        'Kişiyi <b>dik oturt</b>, hafif öne eğilmesi rahatlatır. Yatırma.',
        'Sakinleştir, yavaş ve derin nefes almasına yardım et.',
        'Kendi kurtarıcı ilacı (fısfıs) varsa doktorunun söylediği şekilde kullanmasına yardım et.',
        'Sıkan giysileri gevşet, temiz hava sağla.'
      ],
      when: ['Konuşamayacak kadar nefessiz kaldıysa', 'Dudakları ya da tırnakları morarıyorsa', 'İlacı işe yaramıyorsa ya da ilacı yoksa', 'Çok yorgun ve uykulu görünüyorsa'],
      rel: ['alerji']
    },
    {
      id: 'alerji', cat: 'ilk', icon: '🚨', title: 'Ciddi alerjik reaksiyon (anafilaksi)', urgent: true,
      kw: ['alerji', 'anafilaksi', 'alerjik sok', 'dudak sis', 'dudagi sis', 'bogaz sis', 'bogazi sis', 'yuzu sis', 'dil sis',
        'kurdesen', 'adrenalin', 'epipen', 'adrenalin kalem', 'fistik alerji', 'kasintili sislik'],
      intro: 'Yüzde, dudakta, dilde şişme; nefes darlığı, hırıltı; yaygın kaşıntı ve kızarıklık; baş dönmesi ya da bayılma anafilaksi belirtisi olabilir.',
      steps: [
        '<b>Hemen 112\'yi ara.</b>',
        'Kişinin <b>adrenalin oto-enjektörü</b> (kalem) varsa hemen kullan ya da kullanmasına yardım et: uyluğun dış yanına.',
        'Nefes darlığı varsa oturt. Baş dönmesi ya da solukluk varsa yatır, bacaklarını kaldır.',
        '5 dakikada düzelme yoksa ve ikinci kalem varsa onu da kullan.',
        'Nefesi durursa <b>kalp masajına</b> başla.'
      ],
      rel: ['ari', 'cpr']
    },

    // ---------------- BOĞULMA ----------------
    {
      id: 'bogulma', cat: 'bogulma', icon: '🫁', title: 'Boğulma: yetişkin ve çocuk (yabancı cisim)', urgent: true,
      kw: ['bogazina kac', 'bogazima kac', 'bogazinda kal', 'bogazimda kal', 'bogul', 'boguluyor', 'lokma', 'heimlich',
        'kilcik', 'yemek kacti', 'bogaz tikan', 'bogazi tikan', 'nefes alamiyor yemek', 'soluk borusu', 'yanlis bogaz', 'cekirdek kacti', 'seker kacti', 'nefes alamiyor', 'yuttu nefes', 'kacti nefes', 'oksuremiyor', 'konusamiyor nefes', 'morardi nefes'],
      intro: 'Önce şunu sor: <b>öksürebiliyor mu?</b>',
      steps: [
        'Öksürebiliyor ve konuşabiliyorsa: güçlü <b>öksürmeye teşvik et</b>, sırtına vurma, yanında kal.',
        'Konuşamıyor, öksüremiyor ya da nefes alamıyorsa: birinin <b>112\'yi aramasını</b> sağla.',
        'Kişiyi öne eğ. Elinin topuğuyla <b>kürek kemiklerinin arasına 5 sert vuruş</b> yap.',
        'Çıkmazsa arkasına geç, yumruğunu göbeğin biraz üstüne koy, diğer elinle kavra ve <b>içeri-yukarı doğru 5 karın basısı</b> uygula (Heimlich).',
        'Cisim çıkana kadar <b>5 sırt vuruşu + 5 karın basısı</b> şeklinde dönüşümlü devam et.',
        'Bilinci kaybolursa yere yatır, 112 aranmadıysa ara ve <b>kalp masajına</b> başla. Ağızda görünen cisim varsa çıkar.'
      ],
      note: 'Hamile ya da çok kilolu kişilerde karın yerine göğüs basısı yapılır. Karın basısı uygulanan herkes sonra mutlaka doktora görünmeli.',
      rel: ['bogulma-bebek', 'cpr']
    },
    {
      id: 'bogulma-bebek', cat: 'bogulma', icon: '👶', title: 'Bebekte boğulma (1 yaş altı)', urgent: true,
      kw: ['bebek bogul', 'bebegim bogul', 'bebek nefes alamiyor', 'bebegin bogaz', 'bebek kacti', 'bebegim yuttu', 'bebek yuttu',
        'bebek tikan', 'bebek morardi', 'yenidogan bogul'],
      intro: 'Bebeklerde karın basısı yapılmaz. Sırt vuruşu ve göğüs basısı dönüşümlü uygulanır.',
      steps: [
        'Bebek ağlayamıyor, öksüremiyor ya da nefes alamıyorsa <b>112\'yi aratarak</b> hemen başla.',
        'Bebeği <b>yüzüstü önkoluna</b> yatır, başı gövdesinden aşağıda olsun, çenesini elinle destekle.',
        'Elinin topuğuyla kürek kemiklerinin arasına <b>5 sırt vuruşu</b> yap.',
        'Çıkmazsa bebeği sırtüstü çevir, başı yine aşağıda olsun. Göğüs kemiğinin ortasına <b>5 göğüs basısı</b> yap.',
        'Cisim çıkana kadar dönüşümlü devam et.',
        'Bebek tepkisizleşirse 112 görevlisinin yönlendirmesiyle <b>bebek kalp masajına</b> başla.'
      ],
      dont: ['Karın basısı (Heimlich) yapma.', 'Göremediğin cismi parmakla ağzında arama.'],
      rel: ['bogulma', 'cpr']
    },
    {
      id: 'suda', cat: 'bogulma', icon: '🌊', title: 'Suda boğulma', urgent: true,
      kw: ['suda bogul', 'denizde bogul', 'havuzda bogul', 'denizde', 'havuzda', 'su yuttu', 'golde', 'nehirde', 'derede', 'suya dustu', 'bogulmak uzere'],
      intro: 'Önce kendi güvenliğin. Eğitimin yoksa suya atlama.',
      steps: [
        'Kişiye ip, simit, dal ya da havlu uzat. Suya girmeden kurtarmaya çalış.',
        'Kıyıya çıkarınca <b>112\'yi ara</b>.',
        'Nefes almıyorsa hemen <b>kalp masajına</b> başla (eğitimliysen önce 5 kurtarıcı soluk ver).',
        'Nefes alıyorsa <b>yan yatır</b>, ıslak giysilerini çıkarıp ısıt.',
        'Kendine gelse bile mutlaka hastanede kontrol edilmeli.'
      ],
      dont: ['Karnına bastırarak su çıkarmaya çalışma, vakit kaybettirir.'],
      rel: ['cpr', 'soguk']
    },

    // ---------------- KANAMA ----------------
    {
      id: 'kanama', cat: 'kanama', icon: '🩸', title: 'Ciddi kanama', urgent: true,
      kw: ['kanama', 'kaniyor', 'kanadi', 'kan durmu', 'kan fiskir', 'kesildi', 'kestim', 'kesti', 'bicak', 'derin kesik', 'yarik',
        'cam kesti', 'cok kan', 'kan kaybi', 'turnike', 'testere', 'kopmus'],
      intro: 'Kanamayı durdurmanın en etkili yolu <b>doğrudan ve sürekli baskı</b>.',
      steps: [
        'Mümkünse eldiven ya da naylon poşetle ellerini koru.',
        'Yaranın üzerine temiz bir bez ya da gazlı bez koy ve <b>sıkıca bastır</b>. En az 10 dakika bırakma.',
        'Kan bezden taşarsa bezi kaldırma, <b>üstüne yenisini ekle</b> ve bastırmaya devam et.',
        'Kanama fışkırıyor ya da durmuyorsa <b>hemen 112\'yi ara</b>.',
        'Kol ya da bacakta hayatı tehdit eden kanama baskıyla durmuyorsa ve nasıl yapıldığını biliyorsan, yaranın 5–8 cm üstüne <b>turnike</b> uygula ve saatini not et.',
        'Kişiyi yatır, üstünü ört (şoka karşı).'
      ],
      dont: ['Yaraya saplanmış cismi çıkarma, etrafından bastır.', 'Yaraya kahve, toz, salça gibi şeyler koyma.'],
      rel: ['yara', 'burun']
    },
    {
      id: 'yara', cat: 'kanama', icon: '🩹', title: 'Küçük kesik ve sıyrık', urgent: false,
      kw: ['siyrik', 'siyrildi', 'kucuk kesik', 'cizik', 'cizildi', 'kanatti', 'yara bandi', 'yara temiz', 'dizim', 'parmagimi kestim', 'elimi kestim'],
      intro: 'Küçük yaralar evde kolayca bakılır. Önemli olan temizlik.',
      steps: [
        'Kanamayı temiz bir bezle bastırarak durdur.',
        'Yarayı bol, temiz akan suyla yıka.',
        'Temiz bir bezle kurula, yara bandı ya da steril gazlı bezle kapat.',
        'Birkaç gün kızarıklık, şişlik, akıntı ya da ateş olup olmadığını izle.'
      ],
      when: [],
      note: 'Yara derin, kirli ya da paslı bir cisimle olduysa, ya da son tetanoz aşısının üzerinden 10 yıldan fazla geçtiyse doktora görün.',
      rel: ['kanama', 'kopek']
    },
    {
      id: 'burun', cat: 'kanama', icon: '👃', title: 'Burun kanaması', urgent: false,
      kw: ['burun kanam', 'burnum kan', 'burnu kan', 'burundan kan', 'burnumdan kan', 'burnundan kan'],
      intro: 'Burun kanamalarının çoğu basit önlemlerle durur.',
      steps: [
        'Oturt ve <b>başını hafifçe ÖNE eğ</b>.',
        'Burnun yumuşak kısmını iki parmakla <b>10–15 dakika</b> sıkıca sık. Bu sırada ağızdan nefes alsın.',
        'Boğazına akan kanı yutmasın, tükürsün.',
        'Kanama durunca birkaç saat sümkürmesin, eğilmesin, ağır kaldırmasın.'
      ],
      dont: ['Başını geriye yatırma (kan mideye ya da nefes yoluna kaçar).'],
      when: ['20 dakikada durmuyorsa', 'Başa darbe sonrası olduysa', 'Kan sulandırıcı ilaç kullanıyorsa', 'Çok fazla kan kaybediyorsa'],
      rel: ['kanama']
    },

    // ---------------- YANIK ----------------
    {
      id: 'yanik', cat: 'yanik', icon: '🔥', title: 'Yanık', urgent: false,
      kw: ['yanik', 'yandi', 'yandim', 'yaktim', 'yakti', 'yanmis', 'haslan', 'kaynar', 'sicak su', 'cay dok', 'cay doktu',
        'firin', 'ocak', 'ates', 'yag sicra', 'sobaya', 'utu', 'su topla', 'kabarcik', 'buhar', 'mangal'],
      intro: 'Yanıkta en önemli şey hemen ve yeterince uzun <b>serin suyla soğutmak</b>.',
      steps: [
        'Yanmayı durdur. Giysi tutuştuysa <b>DUR – YAT – YUVARLAN</b>.',
        'Yanık bölgeyi hemen <b>20 dakika serin akan suyla</b> soğut.',
        'Yüzük, saat, takı ve yanmış giysileri çıkar (deriye yapışmışsa çekme).',
        'Soğuttuktan sonra <b>streç film</b> ya da temiz, tüy bırakmayan bir bezle gevşekçe ört.',
        'Kişiyi üşütme, özellikle büyük yanıklarda ve çocuklarda.'
      ],
      dont: ['Buz ya da buzlu su kullanma.', 'Diş macunu, yoğurt, yağ, salça, tereyağı sürme.', 'Su toplamalarını patlatma.', 'Deriye yapışan giysiyi çekme.'],
      when: ['Yanık büyükse (kişinin avuç içinden büyük)', 'Yüz, el, ayak, eklem ya da genital bölgedeyse', 'Elektrik ya da kimyasal yanıksa', 'Bebek ya da çocuk yandıysa', 'Duman soluduysa ya da yüzünde is, yanmış burun kılı varsa'],
      note: 'Yanıktan sonraki 3 saat içinde yapılan soğutma bile fayda sağlar.',
      rel: ['kimyasal', 'elektrik']
    },
    {
      id: 'kimyasal', cat: 'yanik', icon: '🧪', title: 'Kimyasal yanık / göze kimyasal kaçması', urgent: false,
      kw: ['kimyasal', 'camasir suyu', 'cam suyu', 'asit', 'kirec', 'cimento', 'deterjan gozume', 'gozume deterjan', 'gozume kimyasal',
        'gozume sabun', 'gozume camasir', 'tuz ruhu', 'lavabo acici', 'kostik', 'yakti kimyasal'],
      intro: 'Kimyasal deriyle temas ettiği sürece yakmaya devam eder. Hızla ve bol suyla yıka.',
      steps: [
        'Kendini koru (eldiven). Kimyasal bulaşmış giysileri çıkar.',
        'Toz halindeki kimyasalı önce silkele.',
        'Bölgeyi <b>en az 20 dakika bol akan suyla</b> yıka.',
        '<b>Göze kaçtıysa:</b> göz kapaklarını açık tutarak, etkilenen göz alta gelecek şekilde (diğer göze akmasın) 20 dakika suyla yıka.',
        '<b>112</b>\'yi ya da <b>114 Zehir Danışma</b>\'yı ara. Ürünün kutusunu yanına al.'
      ],
      dont: ['Sirke, karbonat gibi şeylerle "nötralize" etmeye çalışma.', 'Gözü ovuşturma.'],
      rel: ['zehir', 'goz']
    },
    {
      id: 'elektrik', cat: 'yanik', icon: '🔌', title: 'Elektrik çarpması', urgent: true,
      kw: ['elektrik carp', 'cereyan', 'akim', 'akima kapil', 'priz', 'kablo', 'yildirim', 'elektrik kac', 'carpildi'],
      intro: 'Akım kesilmeden kişiye dokunursan seni de çarpar.',
      steps: [
        'Kişiye dokunmadan önce <b>elektriği sigortadan kes</b>.',
        'Kesemiyorsan, kuru bir zeminde durarak kuru tahta ya da plastik bir cisimle kabloyu ondan uzaklaştır.',
        'Yüksek gerilim hattıysa <b>yaklaşma</b>, uzakta kal ve 112\'yi ara.',
        '<b>112\'yi ara.</b> Nefes almıyorsa <b>kalp masajına</b> başla.',
        'Yanıkları serin suyla soğut, temiz bezle ört.'
      ],
      note: 'Dışarıdan iyi görünse bile her elektrik çarpması doktor kontrolü gerektirir (kalp ritmi bozulabilir).',
      rel: ['cpr', 'yanik']
    },

    // ---------------- KIRIK ----------------
    {
      id: 'kirik', cat: 'kirik', icon: '🦴', title: 'Kırık ve çıkık', urgent: false,
      kw: ['kirik', 'kirildi', 'kirdi', 'kemik', 'cikik', 'omzum cikti', 'kolum cikti', 'kolum kiril', 'bacagim kiril', 'ayagim kiril',
        'parmagim kiril', 'atel', 'catlak', 'sekli bozuk'],
      intro: 'Kırık şüphesinde amaç bölgeyi <b>hareketsiz tutmak</b>.',
      steps: [
        'Bölgeyi bulunduğu pozisyonda tut, oynatma.',
        'Karton, dergi ya da tahta parçasıyla <b>atel</b> yap. Kırığın altındaki ve üstündeki eklemleri de içine alacak şekilde bezle bağla.',
        'Kol kırığında kolu bir eşarp ya da üçgen sargıyla boyna as.',
        'Şişliği azaltmak için bezle sarılı buzu 10–20 dakika uygula.',
        'Açık kırıkta (kemik görünüyorsa) yarayı temiz bezle ört, kemiğe bastırmadan etrafından kanamayı durdur.'
      ],
      dont: ['Kemiği ya da çıkığı yerine oturtmaya çalışma.', 'Kişiyi yürütmeye zorlama.'],
      when: ['Açık kırıksa', 'Uyluk, kalça ya da leğen kemiğinde kırık şüphesi varsa', 'Kolda ya da bacakta uyuşma, morarma, soğukluk varsa', 'Boyun ya da sırt yaralanması şüphesi varsa'],
      rel: ['burkulma', 'bas']
    },
    {
      id: 'burkulma', cat: 'kirik', icon: '🦶', title: 'Burkulma ve incinme', urgent: false,
      kw: ['burkul', 'burktum', 'burkuldu', 'bilegim', 'ayak bilek', 'incin', 'zorlan', 'sislik', 'sisti', 'ezildi', 'morluk', 'morardi', 'darbe aldi'],
      intro: 'Burkulmalarda ilk 48 saat önemli: <b>dinlendir, soğutma yap, sar, yükselt</b>.',
      steps: [
        'Bölgeyi <b>dinlendir</b>, üzerine basma ya da kullanma.',
        'Bezle sarılı buzu <b>15–20 dakika</b> uygula, gün içinde birkaç kez tekrarla.',
        'Elastik bandajla sar, ama çok sıkma.',
        'Mümkünse kalp seviyesinin üstünde tut.'
      ],
      dont: ['İlk 48 saatte sıcak uygulama ve masaj yapma.'],
      when: ['Hiç basamıyorsa', 'Şiddetli ağrı ya da şekil bozukluğu varsa', '2–3 günde düzelmiyorsa'],
      rel: ['kirik']
    },
    {
      id: 'bas', cat: 'kirik', icon: '🤕', title: 'Baş ve boyun yaralanması', urgent: true,
      kw: ['basini carp', 'kafa', 'kafami vur', 'basimi vur', 'basini vur', 'kafasini vur', 'basim vur', 'basimi carp', 'kafasini carp', 'kafami carp', 'basina darbe', 'kafa travma', 'dustu basi', 'boyun', 'omurga',
        'belkemi', 'trafik kaza', 'kaza', 'yuksekten dus', 'motor kaza', 'kask', 'beyin sarsinti'],
      intro: 'Yüksekten düşme, trafik kazası ya da dalma sonrası <b>boyun ve omurga yaralanması</b> olabilir.',
      steps: [
        'Omurga yaralanması şüphesinde kişiyi <b>hareket ettirme</b>. Başı, boynu ve gövdesi aynı hizada, sabit kalsın.',
        '<b>112\'yi ara.</b>',
        'Bilincini ve nefesini sürekli izle.',
        'Kanayan baş yarasına temiz bezle hafifçe bastır.',
        'Motosiklet kazasında, nefes yolu için zorunlu değilse kaskı çıkarma.'
      ],
      when: ['Tekrarlayan kusma', 'Şiddetli ya da artan baş ağrısı', 'Aşırı uyku hali, kafa karışıklığı', 'Kulak ya da burundan kan veya sıvı gelmesi', 'Nöbet geçirme', 'Göz bebeklerinin farklı büyüklükte olması'],
      note: 'Baş darbesinden sonraki 24 saat kişiyi yalnız bırakma.',
      rel: ['bilinc', 'kirik']
    },

    // ---------------- BAYILMA ----------------
    {
      id: 'bayilma', cat: 'bayilma', icon: '😵', title: 'Bayılma', urgent: false,
      kw: ['bayil', 'bayildi', 'bayiliyor', 'bayilacak', 'bayildim', 'basim don', 'basi don', 'bas donmesi', 'gozum karar', 'gozleri karar',
        'fenalas', 'fenalik', 'sendeledi', 'yigildi', 'tansiyon dus'],
      intro: 'Bayılma, beyne giden kanın kısa süreli azalmasıdır. Genellikle 1–2 dakikada geçer.',
      steps: [
        'Bayılacak gibiyse hemen <b>oturt ya da yatır</b>, düşüp yaralanmasın.',
        'Bayıldıysa sırtüstü yatır ve <b>bacaklarını 30 cm kadar kaldır</b>.',
        'Sıkan giysileri gevşet, ortamı havalandır.',
        'Ayıldıktan sonra hemen ayağa kaldırma, birkaç dakika dinlendir.',
        '1–2 dakikada ayılmazsa <b>112\'yi ara</b> ve yan yatır.'
      ],
      dont: ['Yüzüne su çarpma, tokat atma.', 'Ayılmadan ağzına su ya da şeker verme.'],
      when: ['1–2 dakikada ayılmazsa', 'Göğüs ağrısı, çarpıntı ya da nefes darlığı varsa', 'Düşerken başını çarptıysa', 'Hamileyse ya da ilk kez bayılıyorsa', 'Egzersiz sırasında bayıldıysa'],
      rel: ['bilinc', 'seker', 'sicak']
    },

    // ---------------- ZEHİRLENME ----------------
    {
      id: 'zehir', cat: 'zehir', icon: '☠️', title: 'Zehirlenme (ilaç, deterjan vb. yutma)', urgent: false, call: '114',
      kw: ['zehir', 'zehirlen', 'ilac icti', 'ilac yuttu', 'cok ilac', 'hap yuttu', 'deterjan icti', 'camasir suyu icti', 'yuttu',
        'pil yuttu', 'dugme pil', 'mantar', 'bulasik deterjan', 'ilaclari icmis', 'tablet yuttu', 'alkol zehir', 'metanol', 'sahte icki'],
      intro: 'Zehirlenmede ilk iş uzmanına danışmak. <b>114 Ulusal Zehir Danışma Merkezi</b> 7/24 hizmet verir.',
      steps: [
        '<b>114\'ü ara.</b> Kişinin durumu kötüyse (bilinç bulanıklığı, nefes darlığı, nöbet) <b>112\'yi ara</b>.',
        'Neyi, ne zaman, ne kadar aldığını öğren. Kutu ya da şişeyi yanına al.',
        'Ağzında kalan maddeyi çıkar, ağzını su ile çalkalat (yutmadan).',
        'Bilinci kapalı ama nefes alıyorsa <b>yan yatır</b>.'
      ],
      dont: ['Kusturmaya çalışma.', '114\'e danışmadan süt, yoğurt, tuzlu su verme.'],
      note: '<b>Düğme pil</b> ya da mıknatıs yutulması çok acildir, hemen hastaneye git.',
      rel: ['kimyasal', 'karbonmonoksit', 'gida']
    },
    {
      id: 'karbonmonoksit', cat: 'zehir', icon: '🌫️', title: 'Karbonmonoksit (soba, şofben) zehirlenmesi', urgent: true,
      kw: ['karbonmonoksit', 'karbon monoksit', 'soba zehir', 'sobadan', 'sofben', 'kombi zehir', 'mangal kapali', 'jenerator',
        'evde herkes bas agri', 'kapali ortam', 'soba gazi'],
      intro: 'Kokusuz ve renksiz bir gazdır. Aynı ortamdaki birçok kişide birden baş ağrısı, baş dönmesi, bulantı ve uyku hali olması tipiktir.',
      steps: [
        'Hemen <b>kapı ve pencereleri aç</b>.',
        'Kişiyi temiz havaya çıkar. Kendini riske atma, nefesini tutarak hızlı gir çık.',
        '<b>112\'yi ara.</b>',
        'Bilinci kapalı ama nefes alıyorsa yan yatır. Nefes almıyorsa <b>kalp masajına</b> başla.'
      ],
      dont: ['Belirtiler geçti diye ortama geri dönme. Soba ya da şofben kontrol edilmeden kullanma.'],
      rel: ['cpr', 'gaz']
    },
    {
      id: 'gida', cat: 'zehir', icon: '🤢', title: 'Besin zehirlenmesi / ishal ve kusma', urgent: false,
      kw: ['besin zehir', 'gida zehir', 'bozuk yemek', 'ishal', 'kusma', 'kusuyor', 'mide bulanti', 'midem bulan', 'karin agri', 'karnim agri', 'mide agri'],
      intro: 'Çoğu besin zehirlenmesi birkaç gün içinde geçer. En büyük risk <b>sıvı kaybı</b>.',
      steps: [
        'Sık sık, az az sıvı iç (su, ağızdan sıvı tuzu varsa o).',
        'Dinlen. İştah gelince hafif yiyeceklerle başla (pirinç, muz, ekmek, yoğurt).',
        'Ellerini sık sık yıka, başkalarına bulaştırma.'
      ],
      when: ['Kanlı ishal ya da kusma', 'Yüksek ateş', 'Hiç sıvı tutamıyorsa', 'Susuzluk belirtileri: çok az idrar, ağız kuruluğu, aşırı halsizlik', 'Bebek, yaşlı ya da hamileyse', '2–3 günden uzun sürüyorsa'],
      rel: ['zehir']
    },

    // ---------------- SOKMA VE ISIRMA ----------------
    {
      id: 'ari', cat: 'sokma', icon: '🐝', title: 'Arı ve böcek sokması', urgent: false,
      kw: ['ari', 'ari sok', 'esek ari', 'sokma', 'soktu', 'bocek sok', 'bocek isir', 'sivrisinek', 'igne kaldi'],
      intro: 'Çoğu sokma sadece ağrı ve şişlik yapar. Alerji belirtilerine dikkat et.',
      steps: [
        'İğne kaldıysa banka kartı gibi sert bir kenarla <b>sıyırarak</b> çıkar.',
        'Bölgeyi sabun ve suyla yıka.',
        'Bezle sarılı buzla soğuk uygula.',
        'Kol ya da bacaktaysa yukarıda tut.'
      ],
      when: ['Nefes darlığı, yüzde/dudakta şişme, yaygın kaşıntı, baş dönmesi varsa (anafilaksi)', 'Ağız ya da boğaz içinden sokulduysa', 'Çok sayıda arı soktuysa'],
      rel: ['alerji']
    },
    {
      id: 'yilan', cat: 'sokma', icon: '🐍', title: 'Yılan ısırması', urgent: true,
      kw: ['yilan', 'yilan isir', 'yilan sok', 'engerek', 'zehirli yilan'],
      intro: 'Sakin kalmak ve hareketsiz durmak zehrin yayılmasını yavaşlatır.',
      steps: [
        'Kişiyi sakinleştir, <b>hareketsiz</b> tut.',
        '<b>112\'yi ara.</b>',
        'Şişlik olacağı için yüzük, saat, bilezik gibi şeyleri hemen çıkar.',
        'Isırılan kolu ya da bacağı sabitle, kalp seviyesinde ya da biraz altında tut.',
        'Yılanı yakalamaya çalışma. Güvenliyse uzaktan fotoğrafını çek.'
      ],
      dont: ['Yarayı kesme, emme.', 'Turnike uygulama.', 'Buz koyma, alkol verme.'],
      rel: ['akrep']
    },
    {
      id: 'akrep', cat: 'sokma', icon: '🦂', title: 'Akrep sokması', urgent: false, call: '114',
      kw: ['akrep', 'akrep sok', 'akrep soktu'],
      intro: 'Akrep sokmaları çoğunlukla ağrılıdır ama özellikle çocuklarda tehlikeli olabilir.',
      steps: [
        'Bölgeyi sabun ve suyla yıka.',
        'Bezle sarılı soğuk uygula.',
        'Sokulan bölgeyi hareketsiz tut.',
        '<b>112</b> ya da <b>114</b>\'ü arayıp danış.'
      ],
      when: ['Çocuksa', 'Terleme, kusma, kas seğirmesi, nefes darlığı gibi genel belirtiler varsa'],
      dont: ['Kesme, emme, turnike uygulama.'],
      rel: ['yilan']
    },
    {
      id: 'kopek', cat: 'sokma', icon: '🐕', title: 'Köpek / kedi ısırması (kuduz riski)', urgent: false,
      kw: ['kopek isir', 'kopek dalad', 'kedi isir', 'kedi tirmal', 'tirmaladi', 'kuduz', 'hayvan isir', 'sokak kopek', 'yarasa'],
      intro: 'Kuduz aşıyla önlenebilir ama belirtiler başlarsa neredeyse her zaman ölümcüldür. <b>Mutlaka aynı gün sağlık kuruluşuna git.</b>',
      steps: [
        'Yarayı hemen <b>bol sabunlu suyla en az 15 dakika</b> yıka.',
        'Kanamayı temiz bezle bastırarak durdur, yarayı ört.',
        'Aynı gün sağlık kuruluşuna git (kuduz ve tetanoz değerlendirmesi).',
        'Hayvanın sahipli olup olmadığını, aşılarını ve yerini öğrenmeye çalış.'
      ],
      dont: ['Küçük bir çizik bile olsa "önemsiz" deyip geçme.'],
      rel: ['yara']
    },
    {
      id: 'kene', cat: 'sokma', icon: '🕷️', title: 'Kene tutunması', urgent: false,
      kw: ['kene', 'kene yapisti', 'kene tutun', 'kkka', 'kirim kongo'],
      intro: 'Keneyi ne kadar erken ve doğru çıkarırsan risk o kadar azalır.',
      steps: [
        'Mümkünse en yakın sağlık kuruluşunda çıkarttır.',
        'Kendin çıkaracaksan eldiven giy. İnce uçlu bir cımbızla keneyi <b>deriye en yakın yerinden</b> tut ve sıkmadan, döndürmeden yavaşça <b>dik çek</b>.',
        'Bölgeyi sabunlu suyla yıka.',
        'Sonraki 10 gün boyunca kendini izle.'
      ],
      dont: ['Keneyi çıplak elle ezme.', 'Üzerine kolonya, yağ, sigara ya da ateş uygulama.'],
      when: ['Sonraki günlerde ateş, halsizlik, kas ağrısı, ishal, kusma, morarma ya da kanama olursa (Kırım-Kongo kanamalı ateşi riski)'],
      rel: []
    },

    // ---------------- DEPREM ----------------
    {
      id: 'deprem', cat: 'deprem', icon: '🏚️', title: 'Deprem anında ne yapılır?', urgent: false,
      kw: ['deprem', 'sallaniyor', 'deprem oluyor', 'deprem aninda', 'cok kapan', 'cok kapan tutun', 'zelzele', 'sarsinti', 'yer sallan', 'bina sallan'],
      intro: 'Sarsıntı sırasında yaralanmaların çoğu, hareket etmeye ya da dışarı kaçmaya çalışırken olur.',
      steps: [
        '<b>ÇÖK:</b> Sağlam bir masanın altında ya da yanında, diz üstü çök.',
        '<b>KAPAN:</b> Başını ve enseni kollarınla koru.',
        '<b>TUTUN:</b> Devrilmemek için sabit bir yere tutun. Sarsıntı bitene kadar bekle.',
        'Pencere, cam ve devrilebilecek dolaplardan uzak dur.',
        'Dışarıdaysan bina, elektrik direği ve ağaçlardan uzak, açık bir alana geç.',
        'Araçtaysan güvenli bir yerde dur. Köprü ve üst geçit altından uzak dur, araçta kal.',
        'Yataktaysan yüzüstü ya da yan dön, başını yastıkla koru.'
      ],
      dont: ['Sarsıntı sırasında merdivene, kapıya, balkona koşma.', 'Asansör kullanma.', 'Pencereden atlama.'],
      rel: ['deprem-sonra', 'enkaz', 'canta']
    },
    {
      id: 'deprem-sonra', cat: 'deprem', icon: '🚪', title: 'Deprem sonrası', urgent: false,
      kw: ['deprem sonra', 'deprem bitti', 'deprem gecti', 'artci', 'tahliye', 'toplanma alan', 'binadan cik'],
      intro: 'Sarsıntı bittiğinde sakin ve planlı hareket et. Artçılara hazırlıklı ol.',
      steps: [
        'Önce kendini, sonra çevrendekileri yaralanmaya karşı kontrol et.',
        'Mümkünse <b>elektriği, doğalgazı ve suyu kapat</b>.',
        'Ayakkabı giy (kırık camlar). Deprem çantanı al.',
        'Binadan <b>merdivenle</b> çık. Asansör kullanma.',
        'Önceden öğrendiğin <b>toplanma alanına</b> git.',
        'Hasarlı binalara girme. Artçı sarsıntılarda yine çök-kapan-tutun yap.',
        'Telefonu acil durumlar dışında kullanma, hatları meşgul etme. Mümkünse mesajla haberleş.'
      ],
      dont: ['Gaz kokusu varsa çakmak, kibrit yakma ya da elektrik düğmelerine dokunma.'],
      note: 'Toplanma alanını önceden e-Devlet ya da AFAD üzerinden öğrenmek iyi bir fikir.',
      rel: ['enkaz', 'gaz', 'canta']
    },
    {
      id: 'enkaz', cat: 'deprem', icon: '🧱', title: 'Enkaz altında kalırsan', urgent: true,
      kw: ['enkaz', 'gocuk', 'altinda kal', 'sikistim', 'sikisti', 'gomuldu', 'mahsur', 'beton alti'],
      intro: 'Sakin kalmak, enerjini ve havanı korumak en önemlisi.',
      steps: [
        'Sakin ol. Hareket alanını yavaşça kontrol et, kanayan bir yaran varsa bastırarak durdur.',
        'Ağzını ve burnunu bir bezle ört (toz).',
        'Sürekli bağırma, yorulur ve toz yutarsın. Bunun yerine <b>borulara ya da duvara aralıklarla vur</b> (3 kez vur, dinle).',
        'Düdüğün varsa kullan.',
        'Telefonun varsa şarjını koru. <b>112</b>\'yi ara ya da mesaj at, konumunu bildir.',
        'Ses duyduğunda karşılık ver.'
      ],
      dont: ['Çakmak ya da kibrit yakma (gaz kaçağı olabilir).', 'Üstündeki enkazı sarsacak ani hareketler yapma.'],
      rel: ['deprem', 'canta']
    },
    {
      id: 'canta', cat: 'deprem', icon: '🎒', title: 'Deprem / acil durum çantası', urgent: false,
      kw: ['deprem canta', 'acil durum canta', 'afet canta', 'canta', 'cantada ne', 'cantaya ne', 'hazirlik', '72 saat'],
      intro: 'Afet sonrası ilk <b>72 saat</b> yardım gelmeyebilir. Çantanı buna göre hazırla.',
      steps: [
        '<b>Su:</b> kişi başı günde en az 2 litre, 3 günlük.',
        '<b>Gıda:</b> konserve, bisküvi, kuru meyve, kuruyemiş gibi bozulmayan yiyecekler (+ konserve açacağı).',
        '<b>Sağlık:</b> ilk yardım çantası, düzenli kullandığın ilaçlar, gözlük.',
        '<b>Işık ve iletişim:</b> el feneri, yedek pil, powerbank, pilli radyo, <b>düdük</b>.',
        '<b>Isınma:</b> battaniye ya da termal örtü, mevsime uygun kıyafet, iç çamaşırı, çorap, yağmurluk.',
        '<b>Hijyen:</b> ıslak mendil, maske, tuvalet kâğıdı, kişisel hijyen ürünleri.',
        '<b>Alet:</b> çakı, ip, iş eldiveni, koli bandı.',
        '<b>Belgeler:</b> kimlik ve önemli evrakların fotokopileri, biraz nakit para, acil iletişim listesi, aile fotoğrafı.',
        'Bebek, yaşlı ya da evcil hayvan varsa onların ihtiyaçları.'
      ],
      note: 'Çantayı kapıya yakın, kolay ulaşılır bir yerde tut. Su ve gıdaları 6 ayda bir kontrol edip yenile.',
      rel: ['deprem', 'deprem-sonra']
    },

    // ---------------- DİĞER ----------------
    {
      id: 'numaralar', cat: 'diger', icon: '📞', title: 'Önemli acil numaralar', urgent: false,
      kw: ['numara', 'telefon numara', 'acil numara', 'ambulans', 'itfaiye', 'polis', 'jandarma', 'kac numara', 'kimi arayayim', '112', '114', '187', 'afad'],
      intro: 'Türkiye\'de tüm acil durumlar için tek numara: <b>112</b>.',
      steps: [
        '<b>112:</b> Acil çağrı merkezi. Ambulans, itfaiye, polis, jandarma, sahil güvenlik ve AFAD.',
        '<b>114:</b> Ulusal Zehir Danışma Merkezi (7/24).',
        '<b>187:</b> Doğalgaz acil.',
        '<b>186:</b> Elektrik arıza.',
        '<b>185:</b> Su arıza.'
      ],
      note: 'Ararken sakin ol. Önce <b>adresini</b> söyle, sonra ne olduğunu anlat. Görevli kapatana kadar telefonu kapatma.',
      rel: []
    },
    {
      id: 'gaz', cat: 'diger', icon: '💨', title: 'Gaz kaçağı (doğalgaz / tüp)', urgent: false, call: '187',
      kw: ['gaz kacag', 'gaz kokusu', 'gaz koku', 'dogalgaz kok', 'dogalgaz kacag', 'tup kacag', 'tupgaz', 'gaz kokuyor'],
      intro: 'Küçük bir kıvılcım bile patlamaya neden olabilir.',
      steps: [
        'Elektrik düğmelerine, prize, kapı ziline <b>dokunma</b>. Çakmak ya da kibrit yakma.',
        'Gaz vanasını kapat.',
        'Kapı ve pencereleri aç.',
        'Binayı terk et ve komşuları uyar.',
        '<b>Dışarıdan</b> 187\'yi (doğalgaz) ya da 112\'yi ara.'
      ],
      dont: ['Telefonu gaz kokan ortamın içinde kullanma.'],
      rel: ['karbonmonoksit', 'yangin']
    },
    {
      id: 'yangin', cat: 'diger', icon: '🧯', title: 'Yangın çıkarsa', urgent: true,
      kw: ['yangin', 'ates aldi', 'alev', 'tutustu', 'ev yaniyor', 'duman', 'yangin tupu', 'yag yangin', 'tava yandi', 'itfaiye'],
      intro: 'Can güvenliği her şeyden önce gelir. Eşyalar için geri dönme.',
      steps: [
        '<b>112\'yi ara</b> ve herkesi uyar.',
        'Küçük ve kontrol edilebilir bir yangınsa yangın tüpünü kullan: pimi çek, hortumu ateşin <b>dibine</b> tut, sık ve süpür.',
        '<b>Yağ yangınına asla su dökme.</b> Ocağı kapat, tavanın kapağını ya da ıslak bir bezi üstüne ört.',
        'Dumanlı ortamda <b>eğilerek ya da emekleyerek</b> çık, ağzını ve burnunu ıslak bezle kapat.',
        'Kapıyı açmadan önce elinin tersiyle dokun. Sıcaksa açma, başka çıkış ara.',
        'Asansör kullanma. Dışarı çıktıktan sonra geri girme.',
        'Giysin tutuşursa <b>DUR – YAT – YUVARLAN</b>.'
      ],
      rel: ['yanik', 'gaz']
    },
    {
      id: 'sicak', cat: 'diger', icon: '☀️', title: 'Sıcak çarpması', urgent: true,
      kw: ['sicak carp', 'gunes carp', 'sicaktan', 'sicakta bayil', 'bunaldi', 'gunes altinda', 'asiri sicak', 'isi carp', 'yuksek ates sicak'],
      intro: 'Sıcak çarpması hayati bir acil durumdur. Bilinç bulanıklığı ve çok yüksek vücut ısısı tehlike işaretidir.',
      steps: [
        'Kişiyi hemen <b>serin ve gölge</b> bir yere al.',
        '<b>112\'yi ara</b>, özellikle bilinci bulanıksa.',
        'Fazla giysilerini çıkar.',
        '<b>Hızla soğut:</b> soğuk ıslak bezler, su serpip yelpazele. Boyun, koltuk altı ve kasıklara soğuk uygula.',
        'Bilinci açık ve yutabiliyorsa yudum yudum serin su ver.'
      ],
      dont: ['Bilinci bulanıkken ağızdan bir şey verme.'],
      rel: ['bayilma', 'bilinc']
    },
    {
      id: 'soguk', cat: 'diger', icon: '🥶', title: 'Donma ve hipotermi', urgent: false,
      kw: ['donma', 'dondu', 'donmus', 'hipotermi', 'usudu', 'usuyor', 'soguktan', 'karda', 'kar yag', 'buz gibi', 'parmaklari morardi'],
      intro: 'Vücut ısısı düştükçe titreme, sersemlik, konuşma bozukluğu ve uyku hali başlar.',
      steps: [
        'Kişiyi <b>sıcak ve kuru</b> bir ortama al.',
        'Islak giysileri çıkar. Kuru giysi ve battaniyeyle sar, başını da ört.',
        'Bilinci açıksa ılık, şekerli bir içecek ver.',
        'Donmuş el ya da ayakları <b>ılık</b> (sıcak değil) suda yavaşça ısıt.',
        'Bilinci bulanıksa ya da titremesi durduysa <b>112\'yi ara</b>.'
      ],
      dont: ['Donmuş bölgeyi ovma.', 'Sobaya ya da ateşe doğrudan yaklaştırma.', 'Alkol verme.'],
      rel: ['suda']
    },
    {
      id: 'goz', cat: 'diger', icon: '👁️', title: 'Göze yabancı cisim', urgent: false,
      kw: ['gozume bir sey', 'gozume toz', 'gozume kac', 'gozune kac', 'goz', 'gozde', 'gozum yan', 'gozume batti', 'kirpik'],
      intro: 'Gözü ovuşturmak, cismi daha da batırabilir.',
      steps: [
        'Gözünü <b>ovuşturma</b>.',
        'Bol, temiz suyla gözü yıka.',
        'Göz kapağının altında görünen ve serbestçe hareket eden bir toz varsa temiz, ıslak bir bezin ucuyla al.',
        'Gözde <b>batmış</b> bir cisim varsa dokunma. İki gözü de hafifçe kapat (göz hareketi azalsın) ve hastaneye git.'
      ],
      rel: ['kimyasal']
    },
    {
      id: 'kayip', cat: 'diger', icon: '🧭', title: 'Doğada kaybolursan', urgent: false,
      kw: ['kayboldum', 'kayboldu', 'yolu kaybet', 'yolumu kaybet', 'ormanda', 'dagda', 'kamp', 'yon bul', 'nerede oldugumu'],
      intro: 'Kaybolduğunu fark ettiğinde ilk iş: <b>DUR</b>. Panik en büyük tehlikedir.',
      steps: [
        '<b>Dur, düşün, gözlemle, planla.</b> Rastgele yürüme.',
        'Mümkünse <b>bulunduğun yerde kal</b>. Arama ekipleri son bilinen noktadan başlar.',
        '<b>112\'yi ara.</b> Şebeke yoksa mesaj dene. Şarjı korumak için ekran parlaklığını düşür.',
        '<b>Görünür ol:</b> parlak renkli giysiyi açık alana ser. Düdükle 3 kez öttür, bekle, tekrarla.',
        'Hava kararmadan rüzgârdan korunaklı bir yer hazırla. Yerle arana dal, yaprak koy.',
        'Gece yürüme.'
      ],
      rel: ['soguk', 'su']
    },
    {
      id: 'su', cat: 'diger', icon: '💧', title: 'Suyu içilebilir hale getirme', urgent: false,
      kw: ['su arit', 'arit', 'aritil', 'aritma', 'icme suyu', 'su kaynat', 'temiz su', 'su yok', 'su icilir', 'suyu temizle'],
      intro: 'Şüpheli suyu içmeden önce mutlaka temizle.',
      steps: [
        'Su bulanıksa önce temiz bir bezden süz ya da bekletip tortusunu çöktür.',
        'En güvenli yöntem: <b>kaynatmak</b>. En az 1 dakika fokurdayarak kaynat (yüksek dağlarda 3 dakika).',
        'Kaynatamıyorsan: kokusuz, katkısız çamaşır suyundan <b>1 litre suya 2 damla</b> (bulanıksa 4 damla) ekle, karıştır, <b>30 dakika</b> bekle.',
        'Temizlenmiş suyu temiz ve kapalı kapta sakla.'
      ],
      rel: ['canta', 'kayip']
    }
  ],

  // Sohbet kalıpları
  talk: [
    { kw: ['merhaba', 'selam', 'slm', 'mrb', 'hey', 'gunaydin', 'iyi aksam', 'naber', 'nasilsin'],
      say: 'Merhaba! 👋 Ben <b>Runia0 Asistan</b>. Bir acil durumda ne yapman gerektiğini anlatabilirim. Sorununu kendi kelimelerinle yaz ya da aşağıdan bir konu seç.' },
    { kw: ['tesekkur', 'sagol', 'sag ol', 'eyvallah', 'tsk', 'tesekkurler', 'mersi'],
      say: 'Rica ederim! 💚 Umarım her şey yolundadır. Ciddi bir durumda <b>112</b>\'yi aramayı unutma.' },
    { kw: ['kimsin', 'sen kim', 'yapay zeka', 'yapay zekamisin', 'robot', 'gercek mi', 'nasil calisiyor', 'nesin'],
      say: 'Ben gerçek bir yapay zekâ değilim. 🙂 İçimde ilk yardım ve acil durum bilgilerinden oluşan bir bilgi bankası var. Yazdığın kelimeleri analiz edip en uygun konuyu buluyorum. Bu sayede <b>internet olmadan</b> da çalışıyorum. Bilgiler güvenilir ilk yardım kılavuzlarına göre hazırlandı ama profesyonel tıbbi yardımın yerini tutmaz.' },
    { kw: ['yardim', 'neler yapabilirsin', 'ne yapabilirsin', 'ne biliyorsun', 'konular', 'menu', 'kategori'],
      say: 'Şu konularda yardımcı olabilirim. Bir kategori seç ya da sorunu yaz:', cats: true }
  ],

  // Bağlamsız kelimeler (aramada yok sayılır)
  stop: ['ne', 'nasil', 'yapmali', 'yapmaliyim', 'yapayim', 'yapilir', 'yapalim', 'yapmam', 'gerek', 'gerekir', 've', 'ile', 'bir', 'mi',
    'mu', 'cok', 'icin', 'var', 'oldu', 'ben', 'benim', 'bu', 'o', 'da', 'de', 'ki', 'gibi', 'ama', 'lutfen', 'acaba', 'simdi',
    'hemen', 'olursa', 'olunca', 'durumunda', 'ise', 'eger', 'kendi', 'birisi', 'biri', 'adam', 'kadin', 'arkadasim', 'annem', 'babam',
    'kardesim', 'ya', 'yani', 'sey', 'bisey', 'birsey', 'en', 'daha', 'neden', 'niye', 'olmus', 'olur', 'oluyor', 'kisi', 'kisinin', 'birinin']
};
