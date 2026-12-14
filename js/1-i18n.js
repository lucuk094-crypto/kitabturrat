/* Bahasa antarmuka: Indonesia (asli), English, العربية. Menerjemahkan teks tampilan yang dikenal; isi kitab, judul, dan nama tidak disentuh.
   Angka di dalam kalimat ditulis # pada kunci. Pilihan disimpan di localStorage mt_lang. */
(function(){
'use strict';
var L='id';try{L=localStorage.getItem('mt_lang')||'id'}catch(e){}
if(L!=='en'&&L!=='ar')return;
var k=L==='en'?1:2,de=document.documentElement;de.lang=L;if(L==='ar')de.dir='rtl';
var R=`Aktif|On|مفعّل
Mati|Off|متوقف
Pilih fan ilmu|Choose a field|اختر الفن
Pilih mazhab|Choose a school|اختر المذهب
Memuat halaman…|Loading page…|جارٍ تحميل الصفحة…
Lembar # sedang diambil, mohon tunggu|Fetching sheet #, please wait|جارٍ جلب الورقة #، يرجى الانتظار
Lihat terjemahan|Show translation|عرض الترجمة
Sedang diterjemahkan…|Translating…|جارٍ الترجمة…
# saldo = # halaman|# credit = # pages|# رصيد = # صفحات
PERPUSTAKAAN DIGITAL TURATS|TURATS DIGITAL LIBRARY|مكتبة التراث الرقمية
Jelajahi warisan|Explore the legacy|استكشف تراث
ilmu ulama|of the scholars|علم العلماء
Baca dan unduh kitab dari berbagai fan ilmu, mazhab, dan pengarang.|Read and download books across sciences, schools of law, and authors.|اقرأ وحمّل الكتب من مختلف الفنون والمذاهب والمؤلفين.
Kitab|Books|الكتب
Pengarang|Authors|المؤلفون
Ibarat|Passages|العبارات
Daftar gratis untuk membuka # kitab pesantren dan Tanya AI # kali sehari selama # hari pertama|Sign up free to open # classical books and # AI questions a day for the first # days|سجّل مجانًا لفتح # كتابًا و# سؤالًا يوميًا للذكاء الاصطناعي خلال أول # أيام
Daftar gratis untuk membuka # kitab pesantren dan Tanya AI # kali sehari|Sign up free to open # classical books and # AI questions a day|سجّل مجانًا لفتح # كتابًا و# سؤالًا يوميًا للذكاء الاصطناعي
Daftar gratis untuk membuka # kitab pesantren dan # Tanya AI setiap hari|Sign up free to open # classical books and # AI questions every day|سجّل مجانًا لفتح # كتابًا و# أسئلة للذكاء الاصطناعي يوميًا
Daftar gratis untuk membuka # kitab pesantren dan # Tanya AI setiap hari.|Sign up free to open # classical books and # AI questions every day.|سجّل مجانًا لفتح # كتابًا و# أسئلة للذكاء الاصطناعي يوميًا.
GRATIS|FREE|مجاني
# kitab gratis untukmu|# free books for you|# كتب مجانية لك
Gratis|Free|مجاني
Buka semua # kitab|Unlock all # books|افتح جميع الكتب (#)
Rp# sekali bayar, selamanya|Rp# one-time payment, forever|Rp# دفعة واحدة، مدى الحياة
sekali bayar, selamanya|one-time payment, forever|دفعة واحدة، مدى الحياة
Fan ilmu|Sciences|الفنون
Fan Ilmu|Sciences|الفنون العلمية
Multi jilid|Multi-volume|متعدد المجلدات
JELAJAHI ILMU|EXPLORE KNOWLEDGE|استكشف العلوم
Fan ilmu populer|Popular sciences|الفنون الأكثر رواجًا
Lihat semua|See all|عرض الكل
# kitab|# books|# كتب
TEKS DIGITAL|DIGITAL TEXT|نص رقمي
BARU MASUK|NEW ARRIVALS|وصل حديثًا
Terbaru ditambahkan|Recently added|أضيف حديثًا
KITAB BERJILID|MULTI-VOLUME WORKS|كتب المجلدات
# jilid|# volumes|# مجلدات
PALING DIMINATI|MOST WANTED|الأكثر طلبًا
Paling banyak dibaca|Most read|الأكثر قراءة
PARA PEWARIS ILMU|HEIRS OF KNOWLEDGE|ورثة العلم
Pengarang pilihan|Featured authors|مؤلفون مختارون
BERDASARKAN MAZHAB|BY SCHOOL OF LAW|حسب المذهب
Telusuri mazhab|Browse by madhhab|تصفح المذاهب
RAK TAFSIR|TAFSIR SHELF|رف التفسير
RAK FIQIH|FIQH SHELF|رف الفقه
Kitab Tafsir|Tafsir books|كتب التفسير
Kitab Fiqih|Fiqh books|كتب الفقه
Kitab yang dicari belum ada?|Can't find the book?|لم تجد الكتاب المطلوب؟
Ajukan penambahan kitab, kami tinjau satu per satu|Request it and we will review each request|اطلب إضافته وسنراجع كل طلب
Beranda|Home|الرئيسية
Katalog|Catalogue|الفهرس
Tanya AI|Ask AI|اسأل الذكاء
Fan|Subjects|الفنون
Profil|Profile|الملف
Cari|Search|بحث
Cari judul kitab|Search book title|ابحث عن عنوان الكتاب
Cari nama pengarang|Search author name|ابحث عن اسم المؤلف
Cari kitab|Search books|ابحث في الكتب
Cari fan ilmu|Search subjects|ابحث في الفنون
Pencarian|Search|بحث
Navigasi bawah|Bottom navigation|التنقل السفلي
Per pengarang|By author|حسب المؤلف
Semua fan|All subjects|كل الفنون
Semua mazhab|All schools|كل المذاهب
Teks digital|Digital text|نص رقمي
Teks|Text|نص
Makna|Meaning|المعنى
Ketik # huruf untuk mencari|Type # letters to search|اكتب # أحرف للبحث
Mazhab|Madhhab|المذهب
Dua kolom|Two columns|عمودان
Tiga kolom|Three columns|ثلاثة أعمدة
Halaman|Pages|الصفحات
Sebelumnya|Previous|السابق
Berikutnya|Next|التالي
Kitab terbanyak|Most books|الأكثر كتبًا
A sampai Z|A to Z|أبجديًا
# pengarang|# authors|# مؤلفين
# kitab ditemukan|# books found|عدد الكتب: #
# kitab ditemukan · halaman # dari #|# books found · page # of #|عدد الكتب: # · صفحة # من #
Kitab belum ada di katalog|Book not in the catalogue yet|الكتاب غير موجود بعد
Tidak ditemukan|Not found|لا توجد نتائج
Coba kata kunci atau saringan lain.|Try another keyword or filter.|جرّب كلمة أو تصفية أخرى.
Pengarang tidak ditemukan|Author not found|لم يوجد المؤلف
Fan tidak ditemukan|Subject not found|لم يوجد الفن
Coba kata kunci lain.|Try another keyword.|جرّب كلمة أخرى.
Ajukan penambahan kitab|Request this book|اطلب إضافة الكتاب
# bidang ilmu, # kitab. Pilih satu untuk membuka raknya.|# fields, # books. Pick one to open its shelf.|# فنًّا و# كتابًا. اختر واحدًا لفتح رفّه.
FAN TERBESAR|LARGEST SUBJECT|أكبر الفنون
Buka rak|Open shelf|افتح الرف
Sebaran kitab per fan|Books per subject|توزيع الكتب على الفنون
Terbanyak|Most|الأكثر
Belum ada kitab|No books yet|لا كتب بعد
Fiqih|Fiqh|الفقه
Fiqih (#)|Fiqh (#)|الفقه (#)
Nahwu (#)|Nahw (#)|النحو (#)
Akhlak dan Adab|Ethics and Manners|الأخلاق والآداب
Akhlak dan Adab (#)|Ethics and Manners (#)|الأخلاق والآداب (#)
Tasawuf|Tasawwuf|التصوف
Tasawuf (#)|Tasawwuf (#)|التصوف (#)
Nahwu dan Sharaf|Nahw and Sarf|النحو والصرف
Nahwu dan Sharaf (#)|Nahw and Sarf (#)|النحو والصرف (#)
Hadits|Hadith|الحديث
Hadits (#)|Hadith (#)|الحديث (#)
Tauhid dan Aqidah|Creed|التوحيد والعقيدة
Tauhid dan Aqidah (#)|Creed (#)|التوحيد والعقيدة (#)
Balaghah|Rhetoric|البلاغة
Balaghah (#)|Rhetoric (#)|البلاغة (#)
Tajwid|Tajwid|التجويد
Tajwid (#)|Tajwid (#)|التجويد (#)
Ushul Fiqih|Usul al-Fiqh|أصول الفقه
Ushul Fiqih (#)|Usul al-Fiqh (#)|أصول الفقه (#)
Dakwah dan Pemikiran|Dawah and Thought|الدعوة والفكر
Dakwah dan Pemikiran (#)|Dawah and Thought (#)|الدعوة والفكر (#)
Tafsir|Tafsir|التفسير
Tafsir (#)|Tafsir (#)|التفسير (#)
Kisah dan Biografi|Stories and Biography|القصص والتراجم
Kisah dan Biografi (#)|Stories and Biography (#)|القصص والتراجم (#)
Takhrij dan ‘Ilal|Takhrij and ‘Ilal|التخريج والعلل
Takhrij dan ‘Ilal (#)|Takhrij and ‘Ilal (#)|التخريج والعلل (#)
Ilmu Hadits|Hadith Sciences|علوم الحديث
Ilmu Hadits (#)|Hadith Sciences (#)|علوم الحديث (#)
Rijal Hadits|Narrators|رجال الحديث
Rijal Hadits (#)|Narrators (#)|رجال الحديث (#)
Syafi’i|Shafi‘i|الشافعي
Hanafi|Hanafi|الحنفي
Maliki|Maliki|المالكي
Hanbali|Hanbali|الحنبلي
AKUN PEMBACA|READER ACCOUNT|حساب القارئ
Selamat datang kembali|Welcome back|مرحبًا بعودتك
Masuk untuk membuka kitab dan memakai Tanya AI.|Sign in to open books and use Ask AI.|سجّل الدخول لفتح الكتب واستعمال المساعد الذكي.
Masuk|Sign in|دخول
Buat akun|Create account|إنشاء حساب
Masuk dengan Google|Continue with Google|الدخول بحساب Google
Daftar dengan Google|Sign up with Google|التسجيل بحساب Google
atau pakai email|or use email|أو بالبريد
EMAIL|EMAIL|البريد الإلكتروني
KATA SANDI|PASSWORD|كلمة المرور
ULANGI KATA SANDI|REPEAT PASSWORD|أعد كلمة المرور
Beri harakat|Add vowel marks|شكّل النص
Memberi harakat…|Adding vowel marks…|جارٍ التشكيل…
Harakat buatan AI, bisa keliru i‘rab. Cocokkan dengan guru atau cetakan.|Vowel marks by AI, grammar may be wrong. Check with a teacher or a printed copy.|التشكيل من الذكاء الاصطناعي وقد يخطئ في الإعراب، فراجع شيخًا أو نسخة مطبوعة.
Ketik sekali lagi|Type it again|اكتبها مرة أخرى
NAMA|NAME|الاسم
Nama Anda|Your name|اسمك
Minimal # karakter|At least # characters|# أحرف على الأقل
Buat akun gratis|Create a free account|أنشئ حسابًا مجانيًا
Gratis: # kitab pesantren, terjemah bebas, dan # Tanya AI setiap hari.|Free: # classical books, translation, and # AI question(s) daily.|مجانًا: # كتابًا وترجمة و# أسئلة يوميًا.
Daftar sekarang|Sign up now|سجّل الآن
Isi email dan kata sandi (minimal 6 karakter).|Enter email and password (min. 6 characters).|أدخل البريد وكلمة المرور (6 أحرف على الأقل).
Isi nama Anda.|Enter your name.|أدخل اسمك.
Email atau kata sandi salah.|Wrong email or password.|البريد أو كلمة المرور غير صحيحة.
Email ini sudah terdaftar. Silakan masuk.|This email is already registered. Please sign in.|هذا البريد مسجّل. سجّل الدخول.
Email belum dikonfirmasi. Periksa kotak masuk Anda.|Email not confirmed yet. Check your inbox.|لم يؤكَّد البريد بعد. تحقق من بريدك.
Akun dibuat. Buka email Anda, ketuk tautan konfirmasi, lalu masuk di sini.|Account created. Open your email, tap the confirmation link, then sign in.|تم إنشاء الحساب. افتح بريدك واضغط رابط التأكيد ثم ادخل.
Batas pendaftaran lewat email sedang terlampaui. Silakan daftar menggunakan tombol Google di atas.|Email sign-up limit reached. Please sign up with the Google button above.|تم بلوغ حدّ التسجيل بالبريد. سجّل بزر Google أعلاه.
Berhasil masuk|Signed in|تم الدخول
Akun dibuat|Account created|تم إنشاء الحساب
Akun Anda sudah aktif|Your account is active|حسابك مفعّل
Anda sudah keluar|You have signed out|تم تسجيل الخروج
Masuk atau buat akun dulu untuk membuka kitab.|Sign in or create an account to open books.|سجّل الدخول أولًا لفتح الكتب.
Masuk atau buat akun dulu untuk mengajukan kitab.|Sign in or create an account to request a book.|سجّل الدخول أولًا لطلب كتاب.
Masuk atau buat akun dulu untuk berlangganan.|Sign in or create an account to subscribe.|سجّل الدخول أولًا للاشتراك.
Koleksi saya|My collection|مكتبتي
Tersimpan|Saved|المحفوظات
Simpan|Save|حفظ
# tersimpan|# saved|# محفوظ
Belum ada kitab tersimpan|No saved books yet|لا كتب محفوظة بعد
Ketuk Simpan di halaman kitab untuk menaruhnya di sini.|Tap Save on a book page to keep it here.|اضغط «حفظ» في صفحة الكتاب ليظهر هنا.
Jelajahi katalog|Browse the catalogue|تصفح الفهرس
Kembali|Back|رجوع
Riwayat|History|السجل
Obrolan baru|New chat|محادثة جديدة
dari # pertanyaan hari ini|of # questions today|من # أسئلة اليوم
Lihat Pro|See Pro|اطلع على Pro
Tanya apa saja dari kitab turats: fikih, nahwu, tafsir, hadis, tasawuf, akidah. Sebut nama kitabnya, mis. “jelaskan bab wudhu di Fathul Qarib”, dan pencarian dibatasi di kitab itu. Jawaban disertai nukilan dari # kitab teks yang bisa langsung dibuka.|Ask anything from classical books: fiqh, grammar, tafsir, hadith, Sufism, creed. Name the book, e.g. “explain the wudu chapter in Fathul Qarib”, and the search is limited to that book. Answers cite passages from # text books you can open.|اسأل عن أي شيء من كتب التراث: الفقه والنحو والتفسير والحديث والتصوف والعقيدة. اذكر اسم الكتاب مثل «اشرح باب الوضوء في فتح القريب» فيُحصر البحث فيه. تأتي الإجابات مع نصوص من # كتابًا نصيًّا يمكنك فتحها.
Apa saja yang membatalkan wudhu?|What breaks wudu?|ما نواقض الوضوء؟
Ada berapa kitab karya Imam al-Ghazali?|How many books by Imam al-Ghazali?|كم كتابًا للإمام الغزالي؟
Syarat wajib zakat emas|Conditions of zakat on gold|شروط وجوب زكاة الذهب
Siapa pengarang Fathul Muin?|Who wrote Fathul Muin?|من مؤلف فتح المعين؟
Tulis pertanyaan Anda…|Type your question…|اكتب سؤالك…
Pertanyaan|Question|السؤال
Kirim|Send|إرسال
Upgrade ke Pro|Upgrade to Pro|الترقية إلى Pro
Aktivitas baca|Reading activity|نشاط القراءة
Jumlah kitab dibuka per hari, # hari terakhir.|Books opened per day, last # days.|الكتب المفتوحة يوميًا خلال # يومًا.
Kitab dibaca|Books read|كتب مقروءة
Menit membaca|Minutes read|دقائق القراءة
Hari beruntun|Day streak|أيام متتالية
Kuota unduh|Download quota|حصة التنزيل
Ukuran huruf|Font size|حجم الخط
Harakat|Vowel marks|الحركات
Dengan harakat|With vowel marks|بالحركات
Tanpa harakat|Without vowel marks|بدون حركات
Jenis huruf|Typeface|نوع الخط
Kembalikan ke bawaan|Reset to default|استعادة الافتراضي
Hapus|Delete|حذف
Batal|Cancel|إلغاء
Keluar|Sign out|تسجيل الخروج
Mode malam|Night mode|الوضع الليلي
Kecilkan|Smaller|تصغير
Besarkan|Larger|تكبير
Hapus riwayat baca?|Clear reading history?|حذف سجل القراءة؟
Riwayat dihapus|History cleared|حُذف السجل
Daftar terakhir dibaca dan halaman terakhir tiap kitab di perangkat ini akan dihapus. Grafik aktivitas di akun tidak berubah.|Recently read books and last pages on this device will be removed. Account activity is unchanged.|سيُحذف سجل القراءة في هذا الجهاز فقط.
# hlm|# pp|# ص
Hlm #|p. #|ص #
# halaman|# pages|# صفحة
Baca teks Arab|Read Arabic text|اقرأ النص العربي
Tentang kitab|About the book|عن الكتاب
Informasi|Information|معلومات
Bahasa|Language|اللغة
Ukuran berkas|File size|حجم الملف
Hubungan karya|Related work|علاقة العمل
Sumber|Source|المصدر
Hak distribusi|Distribution rights|حقوق التوزيع
REKOMENDASI|RECOMMENDED|مقترحات
Untuk Anda|For you|لك
Karena Anda membuka|Because you opened|لأنك فتحت
Pilihan yang banyak dibaca|Popular picks|اختيارات رائجة
Banyak dibaca|Widely read|كثير القراءة
Pengarang sama|Same author|للمؤلف نفسه
Kitab ini terbuka untuk Pro|This book is available with Pro|هذا الكتاب متاح لمشتركي Pro
Akun gratis bisa membuka # kitab pilihan. Sekali bayar|Free accounts open # selected books. One payment of|الحساب المجاني يفتح # كتابًا مختارًا. بدفعة واحدة
Buka dengan Pro|Unlock with Pro|افتح بـ Pro
Perpustakaan teks Bahtsul Masail AI|Bahtsul Masail AI text library|مكتبة النصوص
Cari ibarat|Search passages|البحث عن عبارة
Tulis potongan ibarat dalam huruf Arab, # kata atau lebih. Pencarian langsung ke isi kitab, tanpa memotong jatah Tanya AI. Ibarat dari kitab Pro tampil terkunci untuk akun gratis.|Type an Arabic phrase of # words or more. It searches inside the books without using AI quota. Passages from Pro books are locked for free accounts.|اكتب عبارة عربية من كلمتين فأكثر. يبحث داخل الكتب دون خصم من حصة الذكاء. عبارات كتب Pro مقفلة للحساب المجاني.
Belum ada yang dicari|Nothing searched yet|لم تبحث بعد
Ibarat yang dicari|Passage to find|العبارة المطلوبة
Ibarat belum ditemukan|Passage not found|لم توجد العبارة
Coba potongan yang lebih pendek atau kata yang berbeda.|Try a shorter phrase or different words.|جرّب عبارة أقصر أو ألفاظًا أخرى.
Ibarat ini ada di kitab Pro|This passage is in a Pro book|هذه العبارة في كتاب Pro
Buka dengan Pro untuk membacanya|Unlock with Pro to read it|اشترك في Pro لقراءتها
Buka di kitab|Open in book|افتح في الكتاب
Unduh aplikasi Android|Download the Android app|تنزيل تطبيق أندرويد
File APK untuk HP Android|APK file for Android phones|ملف APK لهواتف أندرويد
Harakat buatan AI · samakan dengan gurumu|AI-made vowel marks · check with your teacher|تشكيل بالذكاء الاصطناعي · راجِعه مع شيخك
KHUSUS ANGGOTA PRO|PRO MEMBERS ONLY|خاص بأعضاء برو
Gabung Grup Mujadid Turats|Join the Mujadid Turats group|انضم إلى مجموعة مجدد التراث
Kitab baru & informasi|New books & updates|كتب جديدة وأخبار
Kabar penambahan kitab dan pembaruan|News about new books and updates|أخبار الكتب المضافة والتحديثات
Lapor kendala|Report a problem|الإبلاغ عن مشكلة
Sampaikan masalah langsung ke admin|Tell the admin directly|أرسل المشكلة إلى المشرف مباشرة
Usulkan kitab yang Anda butuhkan|Suggest books you need|اقترح الكتب التي تحتاجها
Gabung grup WhatsApp|Join the WhatsApp group|انضم إلى مجموعة واتساب
Grup WhatsApp Pro|Pro WhatsApp group|مجموعة واتساب للأعضاء
Pasang aplikasi di iPhone|Install the app on iPhone|ثبّت التطبيق على آيفون
Lebih praktis dibuka dari layar utama. Pasang gratis lewat Safari, tanpa App Store.|Easier to open from your home screen. Install free via Safari, no App Store needed.|أسهل فتحه من الشاشة الرئيسية. ثبّته مجانًا عبر سفاري دون متجر التطبيقات.
Lihat caranya|See how|اعرف الطريقة
Bisa dipasang kapan saja dari menu Profil.|You can install it anytime from the Profile menu.|يمكنك تثبيته في أي وقت من قائمة الملف الشخصي.
Masa coba Tanya AI gratis berakhir|Free Ask AI trial ended|انتهت التجربة المجانية لسؤال الذكاء الاصطناعي
Masa coba Tanya AI gratis sudah berakhir|The free Ask AI trial has ended|انتهت التجربة المجانية لسؤال الذكاء الاصطناعي
Masuk dulu untuk mengunduh|Sign in first to download|سجّل الدخول أولًا للتنزيل
Gratis: # kitab pesantren, terjemah halaman, serta Tanya AI # kali sehari selama # hari pertama.|Free: # classical books, page translation, and # AI questions a day for the first # days.|مجانًا: # كتابًا، وترجمة الصفحات، و# سؤالًا يوميًا للذكاء الاصطناعي خلال أول # أيام.
Gratis: # kitab pesantren, terjemah halaman, serta Tanya AI # kali sehari.|Free: # classical books, page translation, and # AI questions a day.|مجانًا: # كتابًا، وترجمة الصفحات، و# سؤالًا يوميًا للذكاء الاصطناعي.
Unduh aplikasi Mujadid|Download the Mujadid app|نزّل تطبيق مجدّد
Lebih praktis dibuka dari layar HP. Aplikasi Android, gratis.|Open it straight from your home screen. Free Android app.|افتحه مباشرة من شاشة هاتفك. تطبيق أندرويد مجاني.
Unduh aplikasi|Download app|تنزيل التطبيق
Jangan tampilkan lagi|Don't show again|لا تُظهر مرة أخرى
Bisa diunduh kapan saja dari menu Profil.|You can download it any time from the Profile menu.|يمكنك تنزيله في أي وقت من قائمة الملف الشخصي.
Ajukan kitab|Request a book|طلب كتاب
Tulis kitab yang Anda butuhkan. Tim kami meninjau setiap pengajuan.|Tell us the book you need. Our team reviews every request.|اكتب الكتاب الذي تحتاجه، وسنراجع كل طلب.
JUDUL KITAB|BOOK TITLE|عنوان الكتاب
PENGARANG (BOLEH KOSONG)|AUTHOR (OPTIONAL)|المؤلف (اختياري)
CATATAN (BOLEH KOSONG)|NOTE (OPTIONAL)|ملاحظة (اختياري)
Kirim pengajuan|Send request|أرسل الطلب
Nama pengarang|Author name|اسم المؤلف
Penerbit, jilid, atau keterangan lain|Publisher, volume, or other details|الناشر أو المجلد أو غيرها
Pengajuan terkirim. Terima kasih, kami akan meninjaunya.|Request sent. Thank you, we will review it.|أُرسل الطلب. شكرًا، سنراجعه.
Pengajuan Anda|Your requests|طلباتك
Menunggu|Waiting|قيد الانتظار
Diproses|In progress|قيد المعالجة
Sudah tersedia|Now available|متوفر
Belum bisa|Not possible yet|غير ممكن حاليًا
MUJADID PRO|MUJADID PRO|مجدد PRO
Semua kitab|All books|كل الكتب
Tanya AI #/hari|Ask AI #/day|# أسئلة يوميًا
Unduh PDF|PDF download|تنزيل PDF
NAMA LENGKAP|FULL NAME|الاسم الكامل
NOMOR HP / WHATSAPP|PHONE / WHATSAPP|رقم الهاتف / واتساب
Kitab yang bisa dibuka|Books you can open|الكتب المتاحة
Semua|All|الكل
Tanya AI per hari|AI questions per day|أسئلة يوميًا
Terjemah per halaman|Page translation|ترجمة الصفحات
kitab gratis|free books|الكتب المجانية
Pembayaran QRIS atau Virtual Account, aktif otomatis setelah lunas.|Pay by QRIS or Virtual Account; activates automatically.|الدفع عبر QRIS أو حساب افتراضي، ويُفعّل تلقائيًا.
# lembar|# sheets|# ورقة
Cari ibarat di dalam kitab ini, tanpa AI.|Search inside this book, without AI.|ابحث داخل هذا الكتاب.
Tutup|Close|إغلاق
Menu baca|Reading menu|قائمة القراءة
Perkecil|Zoom out|تصغير
Perbesar|Zoom in|تكبير
Daftar isi|Table of contents|الفهرس
Ketik ibarat (huruf Arab)|Type phrase (Arabic)|اكتب العبارة
Tutup pencarian|Close search|إغلاق البحث
Zoom halaman|Page zoom|تكبير الصفحة
Selesai|Done|تم
Pergi ke lembar|Go to sheet|انتقل إلى ورقة
Pergi ke lembar…|Go to sheet…|انتقل إلى ورقة…
Memuat…|Loading…|جارٍ التحميل…
Membuka kitab|Opening book|فتح الكتاب
Menyiapkan daftar isi|Preparing contents|إعداد الفهرس
Menyusun lembar|Arranging pages|ترتيب الأوراق
Merapikan teks Arab|Formatting Arabic text|تنسيق النص
Hampir selesai|Almost done|أوشك على الانتهاء
Kitab ini besar, atau sambungan sedang lambat. Masih kami ambil.|This book is large or the connection is slow. Still loading.|الكتاب كبير أو الاتصال بطيء. ما زلنا نحمّل.
Muat ulang|Reload|إعادة التحميل
Coba lagi|Try again|أعد المحاولة
Tidak ada sambungan internet.|No internet connection.|لا يوجد اتصال.
Akun|Account|الحساب
Aplikasi|App|التطبيق
Pustaka|Library|المكتبة
Ubah nama|Change name|تغيير الاسم
Ubah kata sandi|Change password|تغيير كلمة المرور
Tampilan baca|Reading display|إعدادات القراءة
Mode malam, ukuran huruf, kolom|Night mode, font size, columns|الوضع الليلي وحجم الخط
Bahasa / Language|Language|اللغة
Pilih bahasa|Choose language|اختر اللغة
Bahasa antarmuka aplikasi. Isi kitab tetap dalam bahasa aslinya.|App interface language. Book contents stay in their original language.|لغة واجهة التطبيق. تبقى الكتب بلغتها الأصلية.
Panel admin|Admin panel|لوحة الإدارة
NAMA TAMPILAN|DISPLAY NAME|الاسم الظاهر
KATA SANDI LAMA|CURRENT PASSWORD|كلمة المرور الحالية
KATA SANDI BARU|NEW PASSWORD|كلمة المرور الجديدة
ULANGI KATA SANDI BARU|REPEAT NEW PASSWORD|أعد كلمة المرور الجديدة
Simpan nama|Save name|حفظ الاسم
Ganti kata sandi|Change password|تغيير كلمة المرور
Nama disimpan|Name saved|حُفظ الاسم
Nama tidak boleh kosong|Name cannot be empty|الاسم مطلوب
Kata sandi minimal 6 karakter|Password needs 6+ characters|6 أحرف على الأقل
Kata sandi diganti|Password changed|تغيرت كلمة المرور
Kata sandi lama salah|Current password is wrong|كلمة المرور الحالية خاطئة
Ulangan kata sandi tidak sama|Passwords do not match|كلمتا المرور غير متطابقتين
Akun Anda masuk lewat Google. Isi kata sandi baru bila ingin bisa masuk juga dengan email.|You sign in with Google. Set a password if you also want to sign in by email.|حسابك عبر Google. ضع كلمة مرور للدخول بالبريد أيضًا.
Mode malam di pembaca|Reader night mode|الوضع الليلي للقراءة
Halaman PDF dibuka gelap|Open pages dark|فتح الصفحات داكنة
Tampilan katalog|Catalogue layout|عرض الفهرس
Jumlah kolom bawaan|Default columns|عدد الأعمدة
Tampilan teks kitab|Book text display|عرض نص الكتاب
Ukuran huruf & jenis huruf saat membaca kitab teks|Font size and typeface for text books|حجم الخط ونوعه
Hapus riwayat baca|Clear reading history|حذف سجل القراءة
Menghapus "Lanjutkan membaca" di perangkat ini|Removes "Continue reading" on this device|يحذف «تابع القراءة» من هذا الجهاز
Lanjutkan membaca|Continue reading|تابع القراءة
Pembaca|Reader|قارئ
Nomor tanpa kode negara|Number without country code|الرقم بدون رمز الدولة
+kode negara dan nomor|+country code and number|+رمز الدولة والرقم
Kode negara|Country code|رمز الدولة
Lainnya|Other|أخرى
Dari luar Indonesia: saat membayar pilih QRIS, lalu pindai dengan aplikasi bank atau e-wallet yang mendukung QR lintas negara (misalnya DuitNow).|Outside Indonesia: choose QRIS at payment and scan it with a bank or e-wallet app that supports cross-border QR (e.g. DuitNow).|من خارج إندونيسيا: اختر QRIS وامسحه بتطبيق يدعم الدفع عبر الحدود (مثل DuitNow).
Hubungi penjual bila tidak bisa|Contact the seller if it fails|راسل البائع إن تعذّر
Nomor WhatsApp belum benar. Pilih kode negara, lalu isi nomornya.|Invalid number. Pick the country code, then enter the number.|الرقم غير صحيح. اختر رمز الدولة ثم أدخل الرقم.
Isi saldo Tanya AI|Top up Ask AI|شحن رصيد المساعد
Isi saldo|Top up|شحن
Pilih paket. Data pembeli memakai akun Anda. Isi ulang memperpanjang masa berlaku seluruh saldo.|Pick a package. Your account details are used. Topping up extends the whole balance.|اختر باقة. تُستعمل بيانات حسابك. والشحن يمدّد صلاحية الرصيد كله.
Jatah dan saldo Tanya AI habis|AI quota and balance used up|نفدت حصتك ورصيدك
Jatah Tanya AI hari ini habis|Today's AI quota is used up|نفدت حصة اليوم
Isi saldo untuk bertanya lagi sekarang, atau tunggu jatah harian besok.|Top up to keep asking, or wait for tomorrow's quota.|اشحن الآن أو انتظر حصة الغد.
Buka Mujadid Pro untuk jatah lebih banyak, atau coba lagi besok.|Get Mujadid Pro for more, or try again tomorrow.|اشترك في Pro للمزيد أو حاول غدًا.
Lihat Mujadid Pro|See Mujadid Pro|اطلع على Pro
Nanti saja|Maybe later|لاحقًا
Satu hal lagi: isi nomor HP untuk bukti pembayaran, cukup sekali.|One more thing: enter your phone number for the receipt, just once.|أدخل رقم هاتفك للإيصال مرة واحدة.
Lanjut bayar|Continue to payment|متابعة الدفع
Mungkin Anda salah ketik. Maksud Anda:|Possible typo. Did you mean:|لعلّ في الكتابة خطأ. هل تقصد:
Ibarat tidak ditemukan di kitab ini. Periksa ejaannya, atau coba potongan yang lebih pendek.|Passage not found in this book. Check the spelling or try a shorter phrase.|لم توجد العبارة في هذا الكتاب. تحقق من الإملاء أو جرّب عبارة أقصر.
Jelaskan i’rab fa’il dalam Alfiyah|Explain the i‘rab of the subject (fa‘il) in Alfiyah|اشرح إعراب الفاعل في الألفية
Apa tafsir ayat Kursi menurut al-Jalalain?|What is the tafsir of Ayat al-Kursi according to al-Jalalayn?|ما تفسير آية الكرسي عند الجلالين؟
Katalog belum bisa dimuat|The catalogue could not be loaded|تعذّر تحميل الفهرس
Periksa sambungan internet Anda, lalu coba lagi.|Check your internet connection, then try again.|تحقق من اتصالك بالإنترنت ثم أعد المحاولة.
Bantuan|Help|المساعدة
Aplikasi Android, gratis. Ketuk untuk mengunduh|Android app, free. Tap to download|تطبيق أندرويد مجاني. اضغط للتنزيل
Tanya cara memakai aplikasi|Ask how to use the app|اسأل عن طريقة استخدام التطبيق
Ringkasan kitab|Book highlights|ملخص الكتب
Teks yang kamu stabilo terkumpul di sini|Text you highlight is collected here|النصوص التي تظلّلها تُجمع هنا
Kalimat yang kamu stabilo di pembaca kitab terkumpul di sini otomatis, per kitab.|Sentences you highlight in the book reader are collected here automatically, book by book.|الجمل التي تظلّلها في قارئ الكتب تُجمع هنا تلقائيًا لكل كتاب.
Belum ada ringkasan|No highlights yet|لا توجد ملخصات بعد
Buka kitab teks, ketuk ikon stabilo, lalu sorot kalimat penting. Hasilnya muncul di sini.|Open a text book, tap the highlighter icon, then highlight important sentences. They appear here.|افتح كتابًا نصيًا، واضغط أيقونة التظليل، ثم ظلّل الجمل المهمة لتظهر هنا.
Buka kitab|Open a book|افتح كتابًا
Banyak kitab teks aslinya polos. Pilih|Many text books come without vowel marks. Choose|كثير من الكتب النصية بلا تشكيل. اختر
, lalu tekan|, then press|، ثم اضغط
di bawah halaman (memakai jatah terjemah).|at the bottom of the page (uses your translation quota).|أسفل الصفحة (يستهلك حصة الترجمة).
Pilih pertanyaan umum di bawah, atau ketik sendiri. Asisten menjawab sesuai fitur Mujadid Turats yang berlaku saat ini.|Pick a common question below, or type your own. The assistant answers based on Mujadid Turats' current features.|اختر سؤالًا شائعًا أدناه أو اكتب سؤالك. يجيب المساعد وفق ميزات مجدد التراث الحالية.
Unduh dan pasang|Download and install|التنزيل والتثبيت
Bagaimana cara unduh aplikasi Android (APK)?|How do I download the Android app (APK)?|كيف أنزّل تطبيق أندرويد (APK)؟
Bagaimana cara pasang di iPhone?|How do I install it on iPhone?|كيف أثبّته على آيفون؟
Aplikasinya gratis atau berbayar?|Is the app free or paid?|هل التطبيق مجاني أم مدفوع؟
Akun dan masuk|Account and sign in|الحساب وتسجيل الدخول
Bagaimana cara daftar akun?|How do I create an account?|كيف أنشئ حسابًا؟
Saya lupa kata sandi, bagaimana?|I forgot my password. What now?|نسيت كلمة المرور، ماذا أفعل؟
Kenapa saya tidak bisa daftar lagi hari ini?|Why can't I sign up again today?|لماذا لا أستطيع التسجيل اليوم مجددًا؟
Berapa jatah Tanya AI saya?|What is my Ask AI quota?|كم حصتي من اسأل الذكاء الاصطناعي؟
Bagaimana agar Tanya AI mencari di satu kitab saja?|How do I make Ask AI search only one book?|كيف أجعل اسأل الذكاء الاصطناعي يبحث في كتاب واحد فقط؟
Jatah habis, bagaimana?|My quota ran out. What now?|انتهت الحصة، ماذا أفعل؟
Pro dan pembayaran|Pro and payment|النسخة المميزة والدفع
Apa bedanya akun Gratis dan Pro?|What is the difference between Free and Pro accounts?|ما الفرق بين الحساب المجاني والمميز؟
Berapa harga Pro dan bagaimana cara beli?|How much is Pro and how do I buy it?|كم سعر النسخة المميزة وكيف أشتريها؟
Sudah bayar tapi belum jadi Pro?|I paid but I am not Pro yet?|دفعت ولم أصبح مميزًا بعد؟
Membaca dan fitur|Reading and features|القراءة والميزات
Bagaimana memberi harakat dan menerjemah halaman?|How do I add vowel marks and translate a page?|كيف أضيف التشكيل وأترجم الصفحة؟
Bagaimana mengunduh PDF makna?|How do I download the meaning PDF?|كيف أنزّل ملف PDF للمعاني؟
Kitab yang saya cari belum ada|The book I need isn't there|الكتاب الذي أبحث عنه غير موجود
Tanya cara memakai aplikasi…|Ask how to use the app…|اسأل عن طريقة استخدام التطبيق…
Hubungi admin lewat WhatsApp|Contact the admin on WhatsApp|تواصل مع المشرف عبر واتساب
Mencari jawaban…|Looking for an answer…|جارٍ البحث عن إجابة…
Lihat semua pertanyaan umum|See all common questions|عرض كل الأسئلة الشائعة
Maaf, bantuan sedang tidak bisa dihubungi. Coba lagi sebentar lagi.|Sorry, help is unavailable right now. Please try again shortly.|عذرًا، المساعدة غير متاحة حاليًا. حاول بعد قليل.
Sambungan lambat atau terputus. Coba lagi, atau hubungi admin lewat WhatsApp.|The connection is slow or lost. Try again, or contact the admin on WhatsApp.|الاتصال بطيء أو منقطع. أعد المحاولة أو تواصل مع المشرف عبر واتساب.
Contoh: Hasyiyah I’anah|Example: Hasyiyah I‘anah|مثال: حاشية إعانة
NOMOR WHATSAPP (UNTUK KAMI KABARI)|WHATSAPP NUMBER (SO WE CAN NOTIFY YOU)|رقم واتساب (لنُعلمك)
Indonesia|Indonesia|إندونيسيا
Malaysia|Malaysia|ماليزيا
Singapura|Singapore|سنغافورة
Brunei|Brunei|بروناي
Arab Saudi|Saudi Arabia|السعودية
Mesir|Egypt|مصر
Yaman|Yemen|اليمن
Mujadid Pro|Mujadid Pro|مجدد المميز
Selamanya|Forever|مدى الحياة
Pro selamanya|Pro forever|مميز مدى الحياة
Mujadid Pro selamanya|Mujadid Pro forever|مجدد المميز مدى الحياة
Tanpa batas|Unlimited|بلا حدود
Saldo #|Balance #|الرصيد #
Hari ini|Today|اليوم
Kemarin|Yesterday|أمس
7 hari terakhir|Last 7 days|آخر 7 أيام
Lebih lama|Older|أقدم
Riwayat obrolan|Chat history|سجل المحادثات
Obrolan terhapus otomatis setelah 1 bulan tidak dipakai.|Chats are deleted automatically after 1 month of inactivity.|تُحذف المحادثات تلقائيًا بعد شهر من عدم الاستخدام.
Belum ada obrolan tersimpan.|No saved chats yet.|لا توجد محادثات محفوظة.
Hapus semua riwayat|Delete all history|حذف كل السجل
Hapus?|Delete?|حذف؟
Percakapan baru|New chat|محادثة جديدة
Hentikan|Stop|إيقاف
Tunggu jawaban selesai|Wait for the answer to finish|انتظر حتى تنتهي الإجابة
Tulis pertanyaan yang lebih lengkap|Write a fuller question|اكتب سؤالًا أكثر تفصيلًا
Memahami pertanyaan…|Understanding the question…|جارٍ فهم السؤال…
Menyiapkan sambungan…|Preparing the connection…|جارٍ تهيئة الاتصال…
Memeriksa katalog…|Checking the catalogue…|جارٍ فحص الفهرس…
Menyusun jawaban dari nukilan…|Composing the answer from the excerpts…|جارٍ صياغة الإجابة من النقول…
Dihentikan.|Stopped.|تم الإيقاف.
Tentang pengarang|About the author|عن المؤلف
Karya di Mujadid Turats|Works in Mujadid Turats|المؤلفات في مجدد التراث
Karya pengarang ini belum ditambahkan.|This author's works have not been added yet.|لم تُضف مؤلفات هذا المؤلف بعد.
Berkas belum tersedia|File not available yet|الملف غير متاح بعد
Khusus Pro|Pro only|للمميز فقط
Unduhan dimulai|Download started|بدأ التنزيل
Salin|Copy|نسخ
Bagikan ke WhatsApp|Share on WhatsApp|مشاركة عبر واتساب
Disalin|Copied|تم النسخ
Tidak bisa menyalin|Could not copy|تعذّر النسخ
Pergi ke halaman…|Go to page…|اذهب إلى صفحة…
Pergi ke halaman|Go to page|اذهب إلى صفحة
Nomor halaman tidak valid|Invalid page number|رقم صفحة غير صالح
Mengunduh…|Downloading…|جارٍ التنزيل…
Menerjemahkan…|Translating…|جارٍ الترجمة…
Terjemahkan|Translate|ترجم
Teks Arab|Arabic text|النص العربي
Terjemah|Translate|ترجمة
Terjemah halaman|Translate page|ترجمة الصفحة
Makna & Terjemah|Meaning & Translation|المعنى والترجمة
Pengaturan baca|Reading settings|إعدادات القراءة
Ukuran dan jenis huruf berlaku di semua kitab teks.|Font size and typeface apply to all text books.|حجم الخط ونوعه يسري على كل الكتب النصية.
Kitab belum bisa dimuat|The book could not be loaded|تعذّر تحميل الكتاب
Gagal memuat. Ketuk untuk mengulang.|Failed to load. Tap to retry.|فشل التحميل. اضغط للإعادة.
Kitab ini belum punya daftar bab.|This book has no chapter list yet.|ليس لهذا الكتاب فهرس أبواب بعد.
Petakan pasal|Map the sections|خريطة الفصول
✦ Petakan pasal|✦ Map the sections|✦ خريطة الفصول
Stabilo|Highlighter|التظليل
Geser|Scroll|تمرير
Urung|Undo|تراجع
Edisi Arab|Arabic edition|الطبعة العربية
Lihat edisi Arab|View Arabic edition|عرض الطبعة العربية
Buka PDF di tab baru|Open the PDF in a new tab|افتح PDF في تبويب جديد
Menyiapkan penampil…|Preparing the viewer…|جارٍ تهيئة العارض…
PDF belum tersedia|PDF not available|ملف PDF غير متاح
Ditambahkan ke Koleksi|Added to Collection|أُضيف إلى مجموعتي
Dihapus dari Koleksi|Removed from Collection|أُزيل من مجموعتي
Kitab tidak ditemukan|Book not found|الكتاب غير موجود
Mungkin sudah dihapus dari katalog.|It may have been removed from the catalogue.|ربما حُذف من الفهرس.
Pengarang favorit|Favourite authors|المؤلفون المفضلون
Sesuai kebiasaan baca Anda|Based on your reading habits|بحسب عاداتك في القراءة
Penerbit|Publisher|الناشر
Edisi|Edition|الطبعة
Baca teks|Read text|اقرأ النص
Baca|Read|اقرأ
Unduh|Download|تنزيل
Baca sekarang|Read now|اقرأ الآن
LANJUTKAN MEMBACA|CONTINUE READING|تابع القراءة
Buka kembali|Reopen|افتح مجددًا
Terakhir dibaca|Last read|آخر ما قرأت
Buka semua|Open all|افتح الكل
Lihat|View|عرض
Buka|Open|افتح
Pencarian belum berhasil|Search did not succeed|لم ينجح البحث
Tulis potongan ibarat Arab|Type an Arabic passage|اكتب مقطعًا عربيًا
Tulis dalam huruf Arab|Type in Arabic letters|اكتب بالحروف العربية
Ketik minimal 2 huruf Arab|Type at least 2 Arabic letters|اكتب حرفين عربيين على الأقل
Sesi masuk habis. Silakan masuk lagi.|Your session has expired. Please sign in again.|انتهت الجلسة. يرجى تسجيل الدخول مجددًا.
Sesi masuk habis. Masuk lagi lalu coba kembali.|Your session has expired. Sign in again and retry.|انتهت الجلسة. سجّل الدخول مجددًا ثم أعد المحاولة.
Silakan masuk dulu.|Please sign in first.|يرجى تسجيل الدخول أولًا.
Masuk atau buat akun dulu untuk memberi harakat.|Sign in or create an account to add vowel marks.|سجّل الدخول أو أنشئ حسابًا لإضافة التشكيل.
Silakan masuk dulu untuk memetakan pasal.|Please sign in first to map the sections.|سجّل الدخول أولًا لإنشاء خريطة الفصول.
Sambungan terputus. Coba lagi.|Connection lost. Try again.|انقطع الاتصال. أعد المحاولة.
Terlalu lama. Coba lagi.|Taking too long. Try again.|استغرق وقتًا طويلًا. أعد المحاولة.
Gagal memberi harakat.|Failed to add vowel marks.|فشل إضافة التشكيل.
Gagal menerjemahkan.|Translation failed.|فشلت الترجمة.
Terjemahan otomatis AI, bisa keliru. Rujuk teks Arabnya.|AI translation, may contain errors. Refer to the Arabic text.|ترجمة آلية بالذكاء الاصطناعي قد تحتوي على أخطاء. ارجع إلى النص العربي.
Layanan Tanya AI belum bisa dihubungi.|The Ask AI service cannot be reached.|تعذّر الاتصال بخدمة اسأل الذكاء الاصطناعي.
Layanan Tanya AI belum bisa dihubungi. Periksa internet, lalu coba lagi.|The Ask AI service cannot be reached. Check your internet and try again.|تعذّر الاتصال بخدمة اسأل الذكاء الاصطناعي. تحقق من الإنترنت وأعد المحاولة.
Sisa jatah|Quota left|الحصة المتبقية
Jatah gratis sudah habis|Your free quota is used up|انتهت الحصة المجانية
Jatah paket sudah habis|Your plan quota is used up|انتهت حصة الباقة
Jatah Tanya AI Anda dikembalikan.|Your Ask AI quota has been refunded.|أُعيدت إليك حصة اسأل الذكاء الاصطناعي.
Daftar|Sign up|سجّل
Kata sandi minimal 6 karakter.|Password must be at least 6 characters.|كلمة المرور 6 أحرف على الأقل.
Alamat email tidak valid. Periksa penulisannya.|Invalid email address. Check the spelling.|عنوان البريد غير صالح. تحقق من الكتابة.
Akun dibuat. Silakan masuk.|Account created. Please sign in.|أُنشئ الحساب. يرجى تسجيل الدخول.
Masuk dengan Google dibatalkan atau gagal. Coba lagi.|Google sign-in was cancelled or failed. Try again.|أُلغي الدخول عبر جوجل أو فشل. أعد المحاولة.
Masuk dengan Google belum berhasil. Coba lagi.|Google sign-in did not succeed. Try again.|لم ينجح الدخول عبر جوجل. أعد المحاولة.
Layanan belum bisa dihubungi. Coba lagi.|The service cannot be reached. Try again.|تعذّر الاتصال بالخدمة. أعد المحاولة.
Sambungan ke server terputus. Coba lagi.|The connection to the server was lost. Try again.|انقطع الاتصال بالخادم. أعد المحاولة.
Lupa kata sandi?|Forgot password?|نسيت كلمة المرور؟
Kirim ulang email konfirmasi|Resend confirmation email|إعادة إرسال بريد التأكيد
Masukkan email akun|Enter your account email|أدخل بريد حسابك
Cek email Anda|Check your email|تحقق من بريدك
Buat kata sandi baru|Create a new password|أنشئ كلمة مرور جديدة
Kirim kode|Send code|إرسال الرمز
Verifikasi kode|Verify code|تحقق من الرمز
Simpan dan masuk|Save and sign in|احفظ وادخل
Kirim ulang kode|Resend code|إعادة إرسال الرمز
Kembali ke halaman masuk|Back to sign in|العودة إلى تسجيل الدخول
Kode baru dikirim.|A new code has been sent.|أُرسل رمز جديد.
Isi email yang benar.|Enter a valid email.|أدخل بريدًا صحيحًا.
Isi 6 angka kode dari email.|Enter the 6-digit code from the email.|أدخل الرمز المكوّن من 6 أرقام من البريد.
Ulangan kata sandi tidak sama.|The passwords do not match.|كلمتا المرور غير متطابقتين.
Mohon tunggu…|Please wait…|يرجى الانتظار…
Kata sandi baru tersimpan|New password saved|تم حفظ كلمة المرور الجديدة
Kata sandi baru tersimpan. Silakan masuk.|New password saved. Please sign in.|تم حفظ كلمة المرور الجديدة. يرجى تسجيل الدخول.
KODE 6 ANGKA|6-DIGIT CODE|الرمز (6 أرقام)
Tampilkan kata sandi|Show password|إظهار كلمة المرور
Kami kirim kode 6 angka ke email itu.|We send a 6-digit code to that email.|سنرسل رمزًا من 6 أرقام إلى ذلك البريد.
Yang baru di Mujadid|What's new in Mujadid|الجديد في مجدد
Mengerti|Got it|فهمت
Versi baru tersedia|A new version is available|يتوفر إصدار جديد
Ketuk untuk memuat pembaruan|Tap to load the update|اضغط لتحميل التحديث
Perbarui sekarang|Update now|حدّث الآن
Memperbarui…|Updating…|جارٍ التحديث…
Akun gratis bisa mengunduh dari kitab gratis saja. Mujadid Pro membuka semua kitab selamanya.|Free accounts can only download free books. Mujadid Pro unlocks every book forever.|يمكن للحساب المجاني تنزيل الكتب المجانية فقط. مجدد المميز يفتح كل الكتب مدى الحياة.
Pilih cara bayar|Choose a payment method|اختر طريقة الدفع
Cara bayar|Payment method|طريقة الدفع
Total pembayaran|Total payment|إجمالي الدفع
Sisa waktu|Time left|الوقت المتبقي
Menunggu pembayaran|Waiting for payment|بانتظار الدفع
Sedang diperiksa|Under review|قيد المراجعة
Pembayaranmu sedang dicocokkan admin.|Your payment is being matched by the admin.|يجري مطابقة دفعتك من قبل المشرف.
Pembayaran sedang diperiksa|Payment is being checked|الدفع قيد التحقق
Pro aktif|Pro active|المميز مفعّل
Semua kitab sudah terbuka|All books are now unlocked|فُتحت كل الكتب
Buka katalog kitab|Open the book catalogue|افتح فهرس الكتب
Coba Tanya AI|Try Ask AI|جرّب اسأل الذكاء الاصطناعي
Hubungi penjual|Contact the seller|تواصل مع البائع
Harga|Price|السعر
Nominal|Amount|المبلغ
Kode pesanan|Order code|رمز الطلب
Pesanan|Order|الطلب
Akunmu|Your account|حسابك
Akunmu sudah Pro.|Your account is already Pro.|حسابك مميز بالفعل.
Tanpa biaya|No fee|بلا رسوم
QRIS|QRIS|QRIS
Simpan gambar QRIS|Save QRIS image|احفظ صورة QRIS
Virtual Account|Virtual Account|حساب افتراضي
Saldo|Balance|الرصيد
Bayar|Pay|ادفع
Pembayaran|Payment|الدفع
Tersimpan ✓|Saved ✓|تم الحفظ ✓
Pembelian Pro belum dibuka|Pro purchase is not open yet|شراء المميز غير متاح بعد
Kitab gratis tetap bisa dibaca seperti biasa.|Free books can still be read as usual.|لا تزال الكتب المجانية متاحة للقراءة كالمعتاد.
Periksa nomor HP Anda.|Check your phone number.|تحقق من رقم هاتفك.
Server belum bisa dihubungi. Coba lagi.|The server cannot be reached. Try again.|تعذّر الاتصال بالخادم. أعد المحاولة.
Pasang di iPhone|Install on iPhone|التثبيت على آيفون
Tambahkan ke Layar Utama|Add to Home Screen|إضافة إلى الشاشة الرئيسية
Pendaftaran dibatasi. Coba lagi besok.|Sign-ups are limited. Try again tomorrow.|التسجيل محدود. حاول غدًا.
Kitab yang Anda ajukan|The book you requested|الكتاب الذي طلبته
Pengajuan kitab Anda sudah selesai|Your book request is complete|اكتمل طلب كتابك
Kitab yang Anda ajukan sekarang sudah tersedia dan bisa dibaca.|The book you requested is now available to read.|الكتاب الذي طلبته متاح الآن للقراءة.
Kitab-kitab yang Anda ajukan sekarang sudah tersedia dan bisa dibaca.|The books you requested are now available to read.|الكتب التي طلبتها متاحة الآن للقراءة.
Isi nomor WhatsApp yang benar, supaya kami bisa mengabari.|Enter a valid WhatsApp number so we can notify you.|أدخل رقم واتساب صحيحًا لنتمكن من إبلاغك.
Isi judul kitab, minimal 3 huruf.|Enter the book title, at least 3 letters.|أدخل عنوان الكتاب، 3 أحرف على الأقل.
Paling banyak 5 pengajuan per hari. Coba lagi besok.|At most 5 requests per day. Try again tomorrow.|الحد الأقصى 5 طلبات يوميًا. حاول غدًا.
Kitab ini sudah pernah Anda ajukan.|You have already requested this book.|سبق أن طلبت هذا الكتاب.
Mungkin kitab ini sudah ada:|This book may already exist:|ربما هذا الكتاب موجود:
Pengarang tidak diisi|Author not provided|لم يُذكر المؤلف
RIWAYAT|HISTORY|السجل
Fikih Syafi’i|Shafi‘i Fiqh|الفقه الشافعي
Karya pengarang|Author's works|مؤلفات المؤلف
Seluruh jilid dalam satu berkas|All volumes in one file|كل المجلدات في ملف واحد
Edisi Arab lengkap|Complete Arabic edition|الطبعة العربية الكاملة
Daftar jilid|Volume list|قائمة المجلدات
Pengarang:|Author:|المؤلف:
Wafat pengarang|Author's death|وفاة المؤلف
Menunggu pembayaran… terdeteksi otomatis|Waiting for payment… detected automatically|بانتظار الدفع… يُكتشف تلقائيًا
Gagal membuat tagihan.|Failed to create the invoice.|فشل إنشاء الفاتورة.
Menyiapkan pembayaran…|Preparing payment…|جارٍ تجهيز الدفع…
Gagal memuat cara bayar.|Failed to load payment methods.|فشل تحميل طرق الدفع.
# kitab · #% dari katalog|# books · #% of the catalogue|# كتابًا · #% من الفهرس`;
var D=Object.create(null);R.split('\n').forEach(function(l){var p=l.split('|');if(p.length===3)D[p[0]]=p[k]});
function tr(s){var t=s.trim();if(!t||t.length>260)return null;var v=D[t];
 if(v==null){var nums=[],key=t.replace(/\d+(?:[.,]\d+)*/g,function(m){nums.push(m);return '#'});if(!nums.length)return null;v=D[key];if(v==null)return null;var i=0;v=v.replace(/#/g,function(){return i<nums.length?nums[i++]:'#'})}
 return s.replace(t,function(){return v})}
var LEWAT='.tp,.har,.tpages,.bub,.mar,.mjd,.bk b,script,style,textarea,[data-noi]';
function teks(n){var p=n.parentNode;if(!p||!p.closest||p.closest(LEWAT))return;var v=tr(n.nodeValue);if(v!=null&&v!==n.nodeValue)n.nodeValue=v}
function atr(e){if(!e.getAttribute)return;['placeholder','aria-label','title'].forEach(function(a){var s=e.getAttribute(a);if(s){var v=tr(s);if(v!=null&&v!==s)e.setAttribute(a,v)}})}
function jalan(n){if(n.nodeType===3){teks(n);return}if(n.nodeType!==1)return;atr(n);var w=document.createTreeWalker(n,5,null),x;while((x=w.nextNode()))x.nodeType===3?teks(x):atr(x)}
new MutationObserver(function(m){for(var i=0;i<m.length;i++){var r=m[i];if(r.type==='characterData')teks(r.target);else if(r.type==='attributes')atr(r.target);else for(var j=0;j<r.addedNodes.length;j++)jalan(r.addedNodes[j])}})
 .observe(de,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']});
jalan(de);
})();
