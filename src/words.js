// The curated vocabulary. Every entry is a common, neutral, everyday Urdu
// word written in Urdu script, paired with a plain ASCII Roman Urdu spelling
// so that Roman mode is a word-for-word transliteration of the same text.
//
// Format: one "urdu|roman" pair per line, grouped by the role the word plays
// when sentences are put together. Words in WORD_ROLES are single words;
// phrases (two words) only appear in POSTPOSITIONS.

const NOUNS = `
گھر|ghar
کمرہ|kamra
دروازہ|darwaza
کھڑکی|khirki
چھت|chhat
دیوار|deewar
باغ|baagh
پھول|phool
درخت|darakht
پتا|patta
شاخ|shaakh
گھاس|ghaas
پانی|paani
دریا|darya
سمندر|samandar
پہاڑ|pahaar
بادل|baadal
بارش|baarish
ہوا|hawa
دھوپ|dhoop
چاند|chaand
سورج|sooraj
ستارہ|sitara
آسمان|aasmaan
زمین|zameen
مٹی|mitti
پتھر|patthar
راستہ|raasta
سڑک|sarak
گلی|gali
شہر|shehar
گاؤں|gaaon
بازار|bazaar
دکان|dukaan
کتاب|kitaab
قلم|qalam
کاغذ|kaaghaz
کاپی|kaapi
میز|mez
کرسی|kursi
بستر|bistar
تکیہ|takiya
چادر|chaadar
کپڑا|kapra
جوتا|joota
ٹوپی|topi
گھڑی|ghari
چابی|chaabi
تھیلا|thaila
برتن|bartan
پیالہ|pyaala
چمچ|chamach
دیگچی|degchi
چولہا|choolha
روٹی|roti
چاول|chawal
دال|daal
سبزی|sabzi
پھل|phal
آم|aam
سیب|saib
کیلا|kela
انگور|angoor
تربوز|tarbooz
خربوزہ|kharbooza
مالٹا|maalta
دودھ|doodh
دہی|dahi
مکھن|makkhan
چائے|chaye
چینی|cheeni
نمک|namak
مرچ|mirch
انڈا|anda
شہد|shehad
آٹا|atta
سالن|saalan
کھانا|khaana
ناشتہ|naashta
دوپہر|dopehar
شام|shaam
رات|raat
صبح|subah
دن|din
ہفتہ|hafta
مہینہ|maheena
سال|saal
موسم|mausam
سردی|sardi
گرمی|garmi
بہار|bahaar
خزاں|khizaan
وقت|waqt
لمحہ|lamha
گھنٹہ|ghanta
دوست|dost
بچہ|bachcha
لڑکا|larka
لڑکی|larki
آدمی|aadmi
بزرگ|buzurg
استاد|ustaad
شاگرد|shaagird
پڑوسی|parosi
مہمان|mehmaan
خاندان|khaandaan
بھائی|bhai
بہن|behan
دادا|daada
نانی|naani
ماموں|mamoon
خالہ|khaala
چچا|chacha
کسان|kisaan
درزی|darzi
بڑھئی|barhai
ڈاکیا|daakiya
دکاندار|dukaandaar
مالی|maali
باورچی|bawarchi
پرندہ|parinda
چڑیا|chirya
کوا|kawwa
طوطا|tota
مور|mor
کبوتر|kabootar
بلی|billi
گھوڑا|ghora
گائے|gaaye
بکری|bakri
اونٹ|oont
ہاتھی|haathi
مچھلی|machhli
تتلی|titli
خرگوش|khargosh
کچھوا|kachhwa
کام|kaam
کھیل|khel
سفر|safar
خط|khat
کہانی|kahaani
بات|baat
سوال|sawaal
جواب|jawaab
خیال|khayaal
خواب|khwaab
یاد|yaad
خوشی|khushi
ہنسی|hansi
آواز|aawaaz
گیت|geet
رنگ|rang
تصویر|tasveer
نقشہ|naqsha
سبق|sabaq
امتحان|imtihaan
کھلونا|khilona
گیند|gaind
پتنگ|patang
ڈور|dor
کشتی|kashti
گاڑی|gaari
پل|pul
کنواں|kunwaan
نہر|nehar
جھیل|jheel
جنگل|jangal
میدان|maidaan
کھیت|khet
فصل|fasal
گندم|gandum
بیج|beej
چشمہ|chashma
ندی|nadi
ساحل|saahil
ریت|rait
لہر|lehar
کنارہ|kinaara
پگڈنڈی|pagdandi
منزل|manzil
محلہ|mohalla
مکان|makaan
صحن|sehan
برآمدہ|baramda
سیڑھی|seerhi
چراغ|charaagh
روشنی|roshni
اندھیرا|andhera
سایہ|saaya
خوشبو|khushboo
ذائقہ|zaiqa
مزہ|maza
کونا|kona
ڈبہ|dabba
صندوق|sandooq
الماری|almaari
آئینہ|aaina
کنگھی|kanghi
صابن|saabun
تولیہ|tauliya
بالٹی|baalti
رسی|rassi
چھتری|chhatri
پنکھا|pankha
دیا|diya
لالٹین|laaltain
اخبار|akhbaar
رسالہ|risaala
کہاوت|kahaawat
لفظ|lafz
جملہ|jumla
صفحہ|safha
حرف|harf
نام|naam
پتہ|pata
ملاقات|mulaqaat
دعوت|daawat
تحفہ|tohfa
میلہ|mela
سالگرہ|saalgirah
چھٹی|chhutti
دفتر|daftar
کاروبار|kaarobaar
پیسہ|paisa
حساب|hisaab
قیمت|qeemat
فائدہ|faaida
محنت|mehnat
ہمت|himmat
صبر|sabr
عادت|aadat
طریقہ|tareeqa
مشورہ|mashwara
منصوبہ|mansooba
نتیجہ|nateeja
کوشش|koshish
شوق|shauq
ہنر|hunar
علم|ilm
تجربہ|tajurba
سلیقہ|saleeqa
دل|dil
ہاتھ|haath
آنکھ|aankh
چہرہ|chehra
قدم|qadam
مسکراہٹ|muskurahat
`;

const ADJECTIVES = `
اچھا|achha
بڑا|bara
چھوٹا|chhota
نیا|naya
پرانا|puraana
خوبصورت|khoobsurat
صاف|saaf
روشن|roshan
ٹھنڈا|thanda
گرم|garam
میٹھا|meetha
کھٹا|khatta
نرم|narm
سخت|sakht
ہلکا|halka
بھاری|bhaari
لمبا|lamba
اونچا|ooncha
گہرا|gehra
چوڑا|chaura
تنگ|tang
تیز|tez
خاموش|khaamosh
پرسکون|pursukoon
سادہ|saada
رنگین|rangeen
ہرا|hara
نیلا|neela
پیلا|peela
لال|laal
سفید|safaid
کالا|kaala
سنہرا|sunehra
تازہ|taaza
خوش|khush
مصروف|masroof
آسان|aasaan
مشکل|mushkil
ضروری|zaroori
دلچسپ|dilchasp
عمدہ|umda
قریبی|qareebi
خالی|khaali
بھرا|bhara
گیلا|geela
سوکھا|sookha
پیارا|pyaara
سچا|sachcha
ہوشیار|hoshiyaar
محنتی|mehnati
مہربان|meharbaan
عقلمند|aqalmand
بہادر|bahaadur
شریف|shareef
ذہین|zaheen
مزیدار|mazedaar
اکیلا|akela
پورا|poora
آدھا|aadha
اگلا|agla
پچھلا|pichhla
پہلا|pehla
دوسرا|doosra
آخری|aakhri
خاص|khaas
مختلف|mukhtalif
مشہور|mashhoor
شاندار|shaandaar
چمکدار|chamakdaar
کشادہ|kushaada
ہموار|hamwaar
گول|gol
چوکور|chaukor
`;

// Imperfective participles (masculine singular). The plural form is made by
// swapping the final alef for bari ye (چلتا → چلتے, chalta → chaltay).
const VERBS = `
چلتا|chalta
دوڑتا|daurta
لکھتا|likhta
پڑھتا|parhta
دیکھتا|dekhta
سنتا|sunta
بولتا|bolta
سوچتا|sochta
سمجھتا|samajhta
کھیلتا|khelta
کھاتا|khaata
پیتا|peeta
سوتا|sota
جاگتا|jaagta
ہنستا|hansta
گاتا|gaata
بناتا|banaata
رکھتا|rakhta
اٹھاتا|uthaata
لاتا|laata
جاتا|jaata
آتا|aata
دیتا|deta
لیتا|leta
کرتا|karta
ملتا|milta
بیٹھتا|baithta
کھولتا|kholta
سیکھتا|seekhta
سکھاتا|sikhaata
پکاتا|pakaata
دھوتا|dhota
سجاتا|sajaata
ڈھونڈتا|dhoondta
بھیجتا|bhejta
پہنچتا|pahunchta
رکتا|rukta
بدلتا|badalta
چنتا|chunta
گنتا|ginta
تولتا|tolta
کاٹتا|kaatta
بوتا|bota
اگاتا|ugaata
چمکتا|chamakta
بہتا|behta
اڑتا|urta
تیرتا|tairta
گرتا|girta
چڑھتا|charhta
اترتا|utarta
کھلتا|khilta
مہکتا|mehakta
برستا|barasta
چلاتا|chalaata
سنبھالتا|sambhaalta
سناتا|sunaata
دکھاتا|dikhaata
بلاتا|bulaata
پوچھتا|poochhta
بتاتا|bataata
مانتا|maanta
جانتا|jaanta
چاہتا|chaahta
ٹھہرتا|theherta
گزرتا|guzarta
لوٹتا|lautta
کھینچتا|kheenchta
`;

const ADVERBS = `
آج|aaj
کل|kal
ابھی|abhi
اب|ab
ہمیشہ|hamesha
کبھی|kabhi
اکثر|aksar
روز|roz
جلدی|jaldi
آہستہ|aahista
یہاں|yahan
وہاں|wahan
اندر|andar
باہر|baahar
اوپر|oopar
نیچے|neeche
بہت|bohat
ذرا|zara
بالکل|bilkul
شاید|shayad
ضرور|zaroor
صرف|sirf
بھی|bhi
پہلے|pehle
دیر|der
سویرے|savere
آخرکار|aakhirkaar
اچانک|achaanak
خوب|khoob
فوراً|fauran
یقیناً|yaqeenan
دوبارہ|dobaara
`;

const DETERMINERS = `
یہ|ye
وہ|wo
ہر|har
سب|sab
کوئی|koi
کچھ|kuch
ایک|aik
دو|do
تین|teen
چار|chaar
کئی|kai
چند|chand
اپنا|apna
ہمارا|hamaara
میرا|mera
تمہارا|tumhaara
`;

const POSTPOSITIONS = `
میں|mein
پر|par
سے|se
تک|tak
کا|ka
کی|ki
کے|ke
کو|ko
کے ساتھ|ke saath
کے پاس|ke paas
کے لیے|ke liye
کے بعد|ke baad
کے بغیر|ke baghair
کی طرف|ki taraf
`;

const CONNECTIVES = `
اور|aur
لیکن|lekin
مگر|magar
پھر|phir
جب|jab
تب|tab
کیونکہ|kyunke
تاکہ|taake
اگر|agar
تو|to
یا|ya
بلکہ|balke
حالانکہ|halaanke
جبکہ|jabke
ورنہ|warna
`;

// Auxiliaries, split by number so the verb agrees with them.
const AUX_SINGULAR = `
ہے|hai
تھا|tha
ہوگا|hoga
`;

const AUX_PLURAL = `
ہیں|hain
تھے|thay
ہوں گے|hon ge
`;

function parseList(block, role) {
  return block
    .trim()
    .split('\n')
    .map((line) => {
      const [ur, roman] = line.split('|');
      return { ur: ur.trim(), roman: roman.trim(), role };
    });
}

export const nouns = parseList(NOUNS, 'noun');
export const adjectives = parseList(ADJECTIVES, 'adjective');
export const verbs = parseList(VERBS, 'verb');
export const adverbs = parseList(ADVERBS, 'adverb');
export const determiners = parseList(DETERMINERS, 'determiner');
export const postpositions = parseList(POSTPOSITIONS, 'postposition');
export const connectives = parseList(CONNECTIVES, 'connective');
export const auxSingular = parseList(AUX_SINGULAR, 'auxiliary');
export const auxPlural = parseList(AUX_PLURAL, 'auxiliary');

/** Every entry, in one list. */
export const wordList = [
  ...nouns,
  ...adjectives,
  ...verbs,
  ...adverbs,
  ...determiners,
  ...postpositions,
  ...connectives,
  ...auxSingular,
  ...auxPlural,
];

/** Single words only: the pool used for `words()`. */
export const wordPool = [...nouns, ...adjectives, ...verbs, ...adverbs].filter((w) => !w.ur.includes(' '));

/** Plural participle: چلتا → چلتے, chalta → chaltay. */
export function pluralVerb(verb) {
  return { ur: verb.ur.slice(0, -1) + 'ے', roman: verb.roman.slice(0, -1) + 'ay', role: 'verb' };
}

/** The fixed opening sentence, the Urdu answer to "Lorem ipsum dolor sit amet". */
export const CLASSIC = {
  ur: 'یہ ایک نمونے کی عبارت ہے جو صرف جگہ بھرنے کے لیے لکھی گئی ہے۔',
  roman: 'Ye aik namoonay ki ibaarat hai jo sirf jagah bharne ke liye likhi gayi hai.',
};
