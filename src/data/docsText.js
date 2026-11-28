// Dokümantasyon içeriği (TR / EN). Blok türleri: p, ul, ol, note.
export const DOCS = {
  tr: [
    { id: 'giris', title: 'Giriş', blocks: [
      ['p', 'Paws in Control, Claude Code için hazırlanmış, tamamen yerel çalışan bir 3D ajan ofisidir. Ofiste 29 karakter ve 38 oda vardır; her karakter bir ajan rolüne karşılık gelir.'],
      ['p', 'Ofiste hiyerarşi yoktur. Ünvanlar yalnızca rol içindir ve herkes eşittir. Temel metin Huzur Anayasası\'dır: önce huzur, temelde saygı.'],
      ['ul', ['Her şey senin bilgisayarında çalışır; dışarıya hiçbir şey gitmez.', 'Her işe yalnızca ofis sahibi erişir.', 'Her aksiyon iki kez onaydan geçer.', 'Sekiz güvenlik katmanı her adımı korur.']],
    ] },
    { id: 'nasil-calisir', title: 'Ofis nasıl çalışır?', blocks: [
      ['p', 'Bir iş ofise girdiğinde şu yolu izler:'],
      ['ol', ['Ofis sahibi işi söyler.', 'John Wick (yönetici) işi doğru ajana dağıtır ve sonucu toplar.', 'Ajan çalışmaya başlar; her araç çağrısından önce Kapı (Dwight) kontrol eder.', 'Silme, ağ komutu, e-posta gibi aksiyonlar çift onaya gider.', 'İnternete çıkan her şey sızıntı kalkanından geçer.', 'Her işlem zincirli loga yazılır.']],
      ['note', 'Pam e-postaları ayıklar ve üç hazır yanıt yazar ama göndermez; gönderme yetkisi yoktur.'],
    ] },
    { id: 'cift-onay', title: 'Çift onay', blocks: [
      ['p', 'Bir aksiyon, ofis sahibine iki kez toplama sorusu sorularak onaylanır. Cevap yanlışsa aksiyon reddedilir ya da taslak olarak kalır.'],
      ['p', 'Çift onay şunlar için geçerlidir:'],
      ['ul', ['Silme işlemleri', 'Ağ komutları', 'E-posta', 'Karakter dosyaları, CLAUDE.md ve ANAYASA.md']],
      ['note', 'Karakterler kendi dosyalarını değiştiremez. Onay her zaman ofis sahibinindir; ★ anahtar roller bir hiyerarşi değildir.'],
    ] },
    { id: 'sizinti-kalkani', title: 'Sızıntı kalkanı', blocks: [
      ['p', 'İnternete giden her arama ve adres taranır. İçinde aşağıdakilerden biri varsa istek internete çıkmadan durdurulur:'],
      ['ul', ['E-posta adresi', 'Telefon numarası', 'IBAN', 'Kart numarası', 'Kimlik numarası', 'Erişim anahtarı']],
      ['p', 'İnternet yalnızca iki karaktere açıktır: web araştırması yapan Dinesh (kalkanın arkasından) ve piyasa özeti çıkaran Gordon Gekko. Diğer herkes için internet kapalıdır.'],
    ] },
    { id: 'plugin-mimarisi', title: 'Skill ve karakter mimarisi', blocks: [
      ['p', 'Ofis modülerdir. Her karakter ayrı bir ajan dosyasıdır ve yeni yetenekler yeni skill olarak eklenir.'],
      ['ul', ['"Skill aranıyor" yazan 3 boş oda, yeni skill geldikçe doldurulur.', 'Buddha, sorunlu karakterleri onarır ve yeni versiyonlarını önerir.', 'Her onarım adımı loglanır ve kütüphanenin "Karakterler" bölümünde saklanır.', 'Karakter değişiklikleri çift onaya bağlıdır.']],
    ] },
    { id: 'python-cekirdek', title: 'Çekirdek', blocks: [
      ['p', 'Çekirdek, ofisin kurallarını uygulayan kısımdır: kapı kontrolü, sızıntı taraması, log zinciri ve bütünlük nöbeti buradan çalışır.'],
      ['p', 'Kod düzeyindeki ayrıntılar, kurulum ve geliştirme notları için GitHub deposuna bakabilirsin.'],
    ] },
    { id: 'alarmlar', title: 'Alarmlar', blocks: [
      ['p', 'Alarmın üç seviyesi vardır: dikkat, tehlike ve kriz.'],
      ['ul', ['Dikkat: olağandışı bir durum var, bakılması gerekiyor.', 'Tehlike: Batman, Lucius, Gilfoyle, Uatu, Dwight, John Wick ve ilgili karakter kriz odasında toplanır. Tuzak alarmında Joker de gelir.', 'Kriz: örneğin kedilerin korkuluklarına dokunuldu.']],
      ['note', 'Çözülmeyen alarm 10 dakikada bir üst seviyeye çıkar. Alarmı yalnızca ofis sahibi kapatabilir.'],
    ] },
    { id: 'kayitlar', title: 'Kayıtlar ve arşiv', blocks: [
      ['ul', ['Denetim zinciri: Lucius her işlemi bir öncekine bağlı tek satır olarak yazar (hash zinciri). Bir satır silinir ya da değişirse zincir kopar ve alarm çalar.', 'Mühürlü görüşme kaydı: Kimin kiminle görüştüğü kütüphanede mühürlüdür. Yalnızca ofis sahibi kasa şifresiyle açabilir.', 'Ar-Ge raporu: Rick Cuma günleri ofistedir; günlük rapor ArGe/ klasörüne yazılır. Alanlar: tarih, getiren, fikir, bize faydası, durum, ofis kararı.']],
    ] },
    { id: 'sss', title: 'Sık sorulan sorular', blocks: [
      ['q', 'Bir şey dışarı çıkıyor mu?', 'Hayır. Ofis tamamen yerel çalışır. İnternet yalnızca Dinesh ve Gekko için açıktır ve sızıntı kalkanının arkasındadır.'],
      ['q', 'Kayıtları kim görebilir?', 'Yalnızca ofis sahibi. Görüşme kaydı mühürlüdür ve kasa şifresiyle açılır.'],
      ['q', 'Karakterler kendi kurallarını değiştirebilir mi?', 'Hayır. Karakter dosyaları, CLAUDE.md ve ANAYASA.md çift onaya bağlıdır; karakterler kendi dosyalarına dokunamaz.'],
      ['q', 'Alarm çaldığında ne olur?', 'Seviyeye göre kriz odasında toplanılır. Alarmı yalnızca ofis sahibi kapatır; kapatılmazsa 10 dakikada bir seviye yükselir.'],
      ['q', 'Kedilerin ve köpeklerin isimleri neden yok?', 'Sitenin ilham aldığı hayvanlara ofisi sahiplenen kişi isim verir.'],
    ] },
  ],
  en: [
    { id: 'giris', title: 'Introduction', blocks: [
      ['p', 'Paws in Control is a 3D agent office for Claude Code that runs entirely on your own computer. It has 29 characters and 38 rooms, and each character maps to an agent role.'],
      ['p', 'There is no hierarchy in the office. Titles describe roles only and everyone is equal. The founding text is the Peace Constitution: peace first, respect at the core.'],
      ['ul', ['Everything runs on your computer; nothing leaves it.', 'Only the office owner can access any of the work.', 'Every action passes double approval.', 'Eight security layers protect every step.']],
    ] },
    { id: 'nasil-calisir', title: 'How the office works', blocks: [
      ['p', 'When a job enters the office, it follows this path:'],
      ['ol', ['The office owner states the job.', 'John Wick (the manager) routes it to the right agent and collects the result.', 'The agent starts working; the Door (Dwight) checks before every tool call.', 'Actions such as deleting, network commands and e-mail go to double approval.', 'Anything heading to the internet passes the leak shield.', 'Every operation is written to the chained log.']],
      ['note', 'Pam sorts e-mail and writes three ready replies but never sends them; she has no permission to send.'],
    ] },
    { id: 'cift-onay', title: 'Double approval', blocks: [
      ['p', 'An action is approved by asking the office owner a simple addition question twice. If an answer is wrong, the action is rejected or kept as a draft.'],
      ['p', 'Double approval applies to:'],
      ['ul', ['Deletions', 'Network commands', 'E-mail', 'Character files, CLAUDE.md and ANAYASA.md']],
      ['note', 'Characters cannot change their own files. Approval always belongs to the owner; ★ key roles are not a hierarchy.'],
    ] },
    { id: 'sizinti-kalkani', title: 'Leak shield', blocks: [
      ['p', 'Every outgoing search and address is scanned. If it contains any of the following, the request stops before it reaches the internet:'],
      ['ul', ['E-mail address', 'Phone number', 'IBAN', 'Card number', 'ID number', 'Access key']],
      ['p', 'The internet is open to only two characters: Dinesh, who does web research behind the shield, and Gordon Gekko, who prepares the market summary. It is closed to everyone else.'],
    ] },
    { id: 'plugin-mimarisi', title: 'Skills and character architecture', blocks: [
      ['p', 'The office is modular. Each character is a separate agent file, and new abilities arrive as new skills.'],
      ['ul', ['The 3 empty rooms marked "Skill wanted" are filled as new skills arrive.', 'Buddha repairs troubled characters and proposes new versions.', 'Every repair step is logged and kept in the library\'s "Characters" section.', 'Character changes are subject to double approval.']],
    ] },
    { id: 'python-cekirdek', title: 'Core', blocks: [
      ['p', 'The core is the part that enforces the office rules: the door check, the leak scan, the log chain and the integrity watch all run from here.'],
      ['p', 'For code-level details, setup and development notes, see the GitHub repository.'],
    ] },
    { id: 'alarmlar', title: 'Alarms', blocks: [
      ['p', 'An alarm has three levels: caution, danger and crisis.'],
      ['ul', ['Caution: something unusual needs a look.', 'Danger: Batman, Lucius, Gilfoyle, Uatu, Dwight, John Wick and the relevant character gather in the crisis room. On a trap alarm, Joker joins too.', 'Crisis: for example, the cats\' guardrails were touched.']],
      ['note', 'An unresolved alarm moves up a level every 10 minutes. Only the office owner can close an alarm.'],
    ] },
    { id: 'kayitlar', title: 'Records and archive', blocks: [
      ['ul', ['Audit chain: Lucius writes every operation as a single line linked to the one before it (a hash chain). If a line is deleted or changed, the chain breaks and the alarm rings.', 'Sealed meeting log: who met with whom is sealed in the library. Only the office owner can open it with the vault password.', 'R&D report: Rick is in the office on Fridays; the daily report is written to the ArGe/ folder. Fields: date, brought by, idea, benefit to us, status, office decision.']],
    ] },
    { id: 'sss', title: 'Frequently asked questions', blocks: [
      ['q', 'Does anything leave my computer?', 'No. The office runs entirely locally. The internet is open only to Dinesh and Gekko, behind the leak shield.'],
      ['q', 'Who can see the records?', 'Only the office owner. The meeting log is sealed and opens with the vault password.'],
      ['q', 'Can characters change their own rules?', 'No. Character files, CLAUDE.md and ANAYASA.md need double approval; characters cannot touch their own files.'],
      ['q', 'What happens when an alarm rings?', 'People gather in the crisis room according to the level. Only the owner closes an alarm; if it stays open it moves up a level every 10 minutes.'],
      ['q', 'Why do the cats and dogs have no names?', 'Whoever adopts the office names the animals that inspired the site.'],
    ] },
  ],
};
