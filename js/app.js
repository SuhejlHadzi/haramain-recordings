/* Haramain Recordings — app. Data: haramain.info feed (parsed), roster from the Presidency of Religious Affairs. */
(function () {
  'use strict';

  /* ================= constants & data ================= */
  var SURAHS = [["الفاتحة","Al-Fatihah","The Opening",7],["البقرة","Al-Baqarah","The Cow",286],["آل عمران","Aal-Imran","The Family of Imran",200],["النساء","An-Nisa","The Women",176],["المائدة","Al-Ma’idah","The Table Spread",120],["الأنعام","Al-An’am","The Cattle",165],["الأعراف","Al-A’raf","The Heights",206],["الأنفال","Al-Anfal","The Spoils of War",75],["التوبة","At-Tawbah","The Repentance",129],["يونس","Yunus","Jonah",109],["هود","Hud","Hud",123],["يوسف","Yusuf","Joseph",111],["الرعد","Ar-Ra’d","The Thunder",43],["إبراهيم","Ibrahim","Abraham",52],["الحجر","Al-Hijr","The Rocky Tract",99],["النحل","An-Nahl","The Bee",128],["الإسراء","Al-Isra","The Night Journey",111],["الكهف","Al-Kahf","The Cave",110],["مريم","Maryam","Mary",98],["طه","Ta-Ha","Ta-Ha",135],["الأنبياء","Al-Anbiya","The Prophets",112],["الحج","Al-Hajj","The Pilgrimage",78],["المؤمنون","Al-Mu’minun","The Believers",118],["النور","An-Nur","The Light",64],["الفرقان","Al-Furqan","The Criterion",77],["الشعراء","Ash-Shu’ara","The Poets",227],["النمل","An-Naml","The Ant",93],["القصص","Al-Qasas","The Stories",88],["العنكبوت","Al-’Ankabut","The Spider",69],["الروم","Ar-Rum","The Romans",60],["لقمان","Luqman","Luqman",34],["السجدة","As-Sajdah","The Prostration",30],["الأحزاب","Al-Ahzab","The Combined Forces",73],["سبأ","Saba","Sheba",54],["فاطر","Fatir","Originator",45],["يس","Ya-Sin","Ya Sin",83],["الصافات","As-Saffat","Those Who Set the Ranks",182],["ص","Sad","The Letter Sad",88],["الزمر","Az-Zumar","The Troops",75],["غافر","Ghafir","The Forgiver",85],["فصلت","Fussilat","Explained in Detail",54],["الشورى","Ash-Shura","The Consultation",53],["الزخرف","Az-Zukhruf","The Ornaments of Gold",89],["الدخان","Ad-Dukhan","The Smoke",59],["الجاثية","Al-Jathiyah","The Crouching",37],["الأحقاف","Al-Ahqaf","The Wind-Curved Sandhills",35],["محمد","Muhammad","Muhammad",38],["الفتح","Al-Fath","The Victory",29],["الحجرات","Al-Hujurat","The Rooms",18],["ق","Qaf","The Letter Qaf",45],["الذاريات","Adh-Dhariyat","The Winnowing Winds",60],["الطور","At-Tur","The Mount",49],["النجم","An-Najm","The Star",62],["القمر","Al-Qamar","The Moon",55],["الرحمن","Ar-Rahman","The Most Merciful",78],["الواقعة","Al-Waqi’ah","The Inevitable",96],["الحديد","Al-Hadid","The Iron",29],["المجادلة","Al-Mujadilah","The Pleading Woman",22],["الحشر","Al-Hashr","The Exile",24],["الممتحنة","Al-Mumtahanah","She That Is to Be Examined",13],["الصف","As-Saff","The Ranks",14],["الجمعة","Al-Jumu’ah","Friday",11],["المنافقون","Al-Munafiqun","The Hypocrites",11],["التغابن","At-Taghabun","Mutual Disillusion",18],["الطلاق","At-Talaq","Divorce",12],["التحريم","At-Tahrim","The Prohibition",12],["الملك","Al-Mulk","The Sovereignty",30],["القلم","Al-Qalam","The Pen",52],["الحاقة","Al-Haqqah","The Reality",52],["المعارج","Al-Ma’arij","The Ascending Stairways",44],["نوح","Nuh","Noah",28],["الجن","Al-Jinn","The Jinn",28],["المزمل","Al-Muzzammil","The Enshrouded One",20],["المدثر","Al-Muddaththir","The Cloaked One",56],["القيامة","Al-Qiyamah","The Resurrection",40],["الإنسان","Al-Insan","Man",31],["المرسلات","Al-Mursalat","The Emissaries",50],["النبأ","An-Naba","The Tidings",40],["النازعات","An-Nazi’at","Those Who Drag Forth",46],["عبس","’Abasa","He Frowned",42],["التكوير","At-Takwir","The Overthrowing",29],["الانفطار","Al-Infitar","The Cleaving",19],["المطففين","Al-Mutaffifin","The Defrauding",36],["الانشقاق","Al-Inshiqaq","The Sundering",25],["البروج","Al-Buruj","The Mansions of the Stars",22],["الطارق","At-Tariq","The Nightcomer",17],["الأعلى","Al-A’la","The Most High",19],["الغاشية","Al-Ghashiyah","The Overwhelming",26],["الفجر","Al-Fajr","The Dawn",30],["البلد","Al-Balad","The City",20],["الشمس","Ash-Shams","The Sun",15],["الليل","Al-Layl","The Night",21],["الضحى","Ad-Duha","The Morning Hours",11],["الشرح","Ash-Sharh","The Relief",8],["التين","At-Tin","The Fig",8],["العلق","Al-’Alaq","The Clot",19],["القدر","Al-Qadr","The Power",5],["البينة","Al-Bayyinah","The Clear Proof",8],["الزلزلة","Az-Zalzalah","The Earthquake",8],["العاديات","Al-’Adiyat","The Courser",11],["القارعة","Al-Qari’ah","The Calamity",11],["التكاثر","At-Takathur","The Rivalry in World Increase",8],["العصر","Al-’Asr","The Declining Day",3],["الهمزة","Al-Humazah","The Traducer",9],["الفيل","Al-Fil","The Elephant",5],["قريش","Quraysh","Quraysh",4],["الماعون","Al-Ma’un","Small Kindnesses",7],["الكوثر","Al-Kawthar","Abundance",3],["الكافرون","Al-Kafirun","The Disbelievers",6],["النصر","An-Nasr","The Divine Support",3],["المسد","Al-Masad","The Palm Fiber",5],["الإخلاص","Al-Ikhlas","Sincerity",4],["الفلق","Al-Falaq","The Daybreak",5],["الناس","An-Nas","Mankind",6]];
  var IMAMS = [{"id":"binhumaid","c":"mk","now":true,"en":"Saleh Bin Humaid","sh":"Bin Humaid","ar":"صالح بن عبدالله بن حميد","arS":"صالح بن حميد","since":1404,"line":"Born in Buraydah in 1369 AH. Led prayers at the Grand Mosque in 1403 AH and was appointed in 1404 AH, the first holder of a doctorate to be appointed imam there.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=237&catid=84"],"lab":"شيخ حميد - Sheikh Humaid","photo":"img/imams/binhumaid.jpg","full":"img/imams/full/binhumaid.jpg"},{"id":"sudais","c":"mk","now":true,"en":"Abdul Rahman Sudais","sh":"Sudais","ar":"عبدالرحمن بن عبدالعزيز السديس","arS":"عبدالرحمن السديس","since":1404,"line":"Born in Riyadh in 1382 AH. Imam and khateeb of the Grand Mosque since 1404 AH; head of Religious Affairs at the Two Holy Mosques since 1445 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=238&catid=84"],"lab":"شيخ السديس - Sheikh Sudais","photo":"img/imams/sudais.jpg","full":"img/imams/full/sudais.jpg"},{"id":"khayyat-usama","c":"mk","now":true,"en":"Usaamah Khayaat","sh":"Khayaat","ar":"أسامة بن عبدالله خياط","arS":"أسامة خياط","since":1418,"line":"Born in Makkah, son of Sheikh Abdullah Khayyat. Imam and khateeb of the Grand Mosque since 1418 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=239&catid=84"],"lab":"شيخ خياط  - Sheikh Khayyat","photo":"img/imams/khayyat-usama.jpg","full":"img/imams/full/khayyat-usama.jpg"},{"id":"muaiqly","c":"mk","now":true,"en":"Maher Al Mu'ayqali","sh":"Al Mu'ayqali","ar":"ماهر بن حمد المعيقلي","arS":"ماهر المعيقلي","since":1428,"line":"Led Taraweeh at the Prophet’s Mosque in 1426 and 1427 AH, then Taraweeh and Tahajjud at the Grand Mosque in 1428 AH, when he was appointed imam.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=244&catid=84"],"lab":"ماهر المعيقلي - Mahir Al Mu'ayqali","photo":"img/imams/muaiqly.jpg","full":"img/imams/full/muaiqly.jpg"},{"id":"juhany","c":"mk","now":true,"en":"Abdullah Juhany","sh":"Juhany","ar":"عبدالله بن عواد الجهني","arS":"عبدالله الجهني","since":1426,"line":"Born in Madinah in 1396 AH. Led prayers at the Prophet’s Mosque and Quba Mosque, then Taraweeh at the Grand Mosque from 1426 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=245&catid=84"],"lab":"عبدالله الجهني - Sheikh Juhany","photo":"img/imams/juhany.jpg","full":"img/imams/full/juhany.jpg"},{"id":"ghazzawi","c":"mk","now":true,"en":"Faysal Ghazzawi","sh":"Ghazzawi","ar":"فيصل بن جميل غزاوي","arS":"فيصل غزاوي","since":1428,"line":"Born in 1385 AH. One of the imams of the Grand Mosque since his appointment in 1428 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=246&catid=84"],"lab":"فيصل غزاوي - Sheikh Ghazzawi","photo":"img/imams/ghazzawi.jpg","full":"img/imams/full/ghazzawi.jpg"},{"id":"baleelah","c":"mk","now":true,"en":"Bander Baleelah","sh":"Baleelah","ar":"بندر بن عبدالعزيز بليلة","arS":"بندر بليلة","since":1434,"line":"Born in Makkah in 1395 AH. Led Taraweeh in 1434 AH and became an imam of the Grand Mosque on 4 Dhul Hijjah 1434 AH; khateeb since 1441 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=240&catid=84"],"lab":"شيخ بليلة - Sheikh Baleela","photo":"img/imams/baleelah.jpg","full":"img/imams/full/baleelah.jpg"},{"id":"dosari","c":"mk","now":true,"en":"Yasir Dossary","sh":"Dossary","ar":"ياسر بن راشد الدوسري","arS":"ياسر الدوسري","since":1436,"line":"Born in al-Kharj in 1400 AH. Appointed to lead Taraweeh at the Grand Mosque in Ramadan 1436 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=247&catid=84"],"lab":"شيخ  الدوسري - Sheikh Dosary","photo":"img/imams/dosari.jpg","full":"img/imams/full/dosari.jpg"},{"id":"turki","c":"mk","now":true,"en":"Badr Al Turki","sh":"Al Turki","ar":"بدر بن محمد التركي","arS":"بدر التركي","since":1445,"line":"Born in Buraydah in 1404 AH. Led the first night of Taraweeh 1445 AH; his first Maghrib as an imam of the Grand Mosque is in this archive.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=255&catid=84"],"lab":"Sheikh Badr الشيخ بدر التركي","photo":"img/imams/turki.jpg","full":"img/imams/full/turki.jpg"},{"id":"shamsaan","c":"mk","now":true,"en":"Al Waleed Al Shamsaan","sh":"Al Shamsaan","ar":"الوليد بن خالد الشمسان","arS":"الوليد الشمسان","since":1446,"line":"Listed by the Presidency among the imams of the Grand Mosque. His first Fajr there, on 6 October 2024, is in this archive.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86"],"lab":"Sheikh Shamsaan - للشيخ الشمسان","photo":"img/imams/shamsaan.jpg","full":"img/imams/full/shamsaan.jpg"},{"id":"khulayfi","c":"mk","now":false,"en":"Abdullah Al Khulayfi","sh":"Al Khulayfi","ar":"عبدالله بن محمد الخليفي","arS":"عبدالله الخليفي","since":null,"line":"Imam and khateeb of the Grand Mosque. In 1384 AH he asked King Faisal to lead the Maghrib prayer there.","src":["Saudi Press Agency","https://www.spa.gov.sa/1378082"],"lab":"عبدالله الخليفي - Sheikh Khulaifi"},{"id":"khayyat-abdullah","c":"mk","now":false,"en":"Abdullah Khayyat","sh":"Abdullah Khayyat","ar":"عبدالله بن عبدالغني خياط","arS":"عبدالله خياط","since":null,"line":"Imam and khateeb of the Grand Mosque and a member of the Council of Senior Scholars; father of Sheikh Usama Khayyat.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=239&catid=84"],"lab":null},{"id":"subayyil-muhammad","c":"mk","now":false,"en":"Muhammad As Subayyil","sh":"As Subayyil","ar":"محمد بن عبدالله السبيل","arS":"محمد السبيل","since":null,"line":"Imam, khateeb and teacher at the Grand Mosque, member of the Council of Senior Scholars and a former head of the Presidency for the Two Holy Mosques.","src":["Saudi Press Agency","https://www.spa.gov.sa/1400014"],"lab":"شيخ السبيل  - Sheikh Subbyyil"},{"id":"subayyil-umar","c":"mk","now":false,"en":"Umar As Subayyil","sh":"Umar As Subayyil","ar":"عمر بن محمد السبيل","arS":"عمر السبيل","since":null,"line":"Imam and khateeb of the Grand Mosque, and a graduate of the Grand Mosque’s institute.","src":["Saudi Press Agency","https://sp.spa.gov.sa/viewfullstory.php?lang=ar&newsid=2224119"],"lab":"شيخ عمر السبيل - Sheikh Omer"},{"id":"jaber","c":"mk","now":false,"en":"Ali Jaber","sh":"Ali Jaber","ar":"علي بن عبدالله جابر","arS":"علي جابر","since":null,"line":"Led prayers at the Grand Mosque from 1401 to 1409 AH; his Fajr of 1401 AH is in this archive.","src":["haramain.info","http://www.haramain.info/2010/10/chapter-017-sura-al-isra.html"],"lab":"شيخ علي جابر  - Sheikh Jaber"},{"id":"shuraim","c":"mk","now":false,"en":"Saud Ash Shuraim","sh":"Ash Shuraim","ar":"سعود بن إبراهيم الشريم","arS":"سعود الشريم","since":null,"line":"Named among the imams of the Grand Mosque in 1436 AH. His recordings in this archive run from 1413 to 1440 AH.","src":["Saudi Press Agency","https://www.spa.gov.sa/1378083"],"lab":"شيخ  الشريم - Sheikh Shuraim"},{"id":"ghamdi","c":"mk","now":false,"en":"Khalid Al Ghamdi","sh":"Al Ghamdi","ar":"خالد بن علي الغامدي","arS":"خالد الغامدي","since":null,"line":"Named among the imams of the Grand Mosque in 1436 AH. His first Isha, in January 2008, is in this archive.","src":["Saudi Press Agency","https://www.spa.gov.sa/1378083"],"lab":"خالد الغامدي - Khalid Al Ghamdi"},{"id":"hudhaify","c":"md","now":true,"en":"Ali Hudhaify","sh":"Ali Hudhaify","ar":"علي بن عبدالرحمن الحذيفي","arS":"علي الحذيفي","since":1399,"line":"Born in 1366 AH. Imam and khateeb of the Prophet’s Mosque from 1399 AH, of the Grand Mosque in 1401 AH, and of the Prophet’s Mosque again since 1402 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=251&catid=84"],"lab":"شيخ الحذيفي  - Sheikh Hudaify","photo":"img/imams/hudhaify.jpg","full":"img/imams/full/hudhaify.jpg"},{"id":"thubaity","c":"md","now":true,"en":"Abdul Bari Ath Thubaity","sh":"Ath Thubaity","ar":"عبدالباري بن عواض الثبيتي","arS":"عبدالباري الثبيتي","since":1414,"line":"Born in Makkah in 1380 AH. Led Taraweeh and Qiyam at the Grand Mosque for four years from 1410 AH; imam and khateeb of the Prophet’s Mosque since 1414 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=252&catid=84"],"lab":"شيخ الثبيتي - Sheikh Thubaity","photo":"img/imams/thubaity.jpg","full":"img/imams/full/thubaity.jpg"},{"id":"alalsheikh","c":"md","now":true,"en":"Hussain Aal Sheikh","sh":"Aal Sheikh","ar":"حسين بن عبدالعزيز آل الشيخ","arS":"حسين آل الشيخ","since":1418,"line":"Born in 1384 AH. Imam of the Prophet’s Mosque since 1418 AH and a teacher there since 1419 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=250&catid=84"],"lab":"شيخ آل الشيخ - Sheikh Ale Sheikh","photo":"img/imams/alalsheikh.jpg","full":"img/imams/full/alalsheikh.jpg"},{"id":"qasim","c":"md","now":true,"en":"Abdul Muhsin Al Qasim","sh":"Al Qasim","ar":"عبدالمحسن بن محمد القاسم","arS":"عبدالمحسن القاسم","since":1418,"line":"Born in Makkah in 1388 AH. Imam and khateeb of the Prophet’s Mosque since 1418 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=253&catid=84"],"lab":"شيخ القاسم  - Sheikh Qasim","photo":"img/imams/qasim.jpg","full":"img/imams/full/qasim.jpg"},{"id":"budair","c":"md","now":true,"en":"Salaah Al Budair","sh":"Al Budair","ar":"صلاح بن محمد البدير","arS":"صلاح البدير","since":1419,"line":"Born in al-Hofuf in 1390 AH. Imam and khateeb of the Prophet’s Mosque since 1419 AH; he also led Taraweeh at the Grand Mosque in 1426 and 1427 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=249&catid=84"],"lab":"شيخ البدير - Sheikh Budair","photo":"img/imams/budair.jpg","full":"img/imams/full/budair.jpg"},{"id":"buayjan","c":"md","now":true,"en":"Abdullah Buayjaan","sh":"Buayjaan","ar":"عبدالله بن عبدالرحمن البعيجان","arS":"عبدالله البعيجان","since":1434,"line":"Appointed imam of the Prophet’s Mosque by royal order on 4 Dhul Hijjah 1434 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=248&catid=84"],"lab":"الشيخ البعيجان - Sheikh Bu'ayjaan","photo":"img/imams/buayjan.jpg","full":"img/imams/full/buayjan.jpg"},{"id":"muhanna","c":"md","now":true,"en":"Khalid Al Muhanna","sh":"Al Muhanna","ar":"خالد بن سليمان المهنا","arS":"خالد المهنا","since":1436,"line":"Added to the imams of the Prophet’s Mosque for Ramadan 1436 AH by royal approval.","src":["Saudi Press Agency","https://www.spa.gov.sa/1372864"],"lab":"الشيخ المهنا - Sheikh Muhanna","photo":"img/imams/muhanna.jpg","full":"img/imams/full/muhanna.jpg"},{"id":"hudhaify-ahmad","c":"md","now":true,"en":"Ahmad Ali Hudhaify","sh":"Ahmad Hudhaify","ar":"أحمد بن علي الحذيفي","arS":"أحمد الحذيفي","since":null,"line":"Listed by the Presidency among the imams of the Prophet’s Mosque. He led the first night of Taraweeh 1446 AH there.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86"],"lab":"شيخ أحمد الحذيفي - Sheikh Ahmad al Hudhaify","photo":"img/imams/hudhaify-ahmad.jpg","full":"img/imams/full/hudhaify-ahmad.jpg"},{"id":"barhaji","c":"md","now":true,"en":"Muhammad Barhaji","sh":"Barhaji","ar":"محمد بن أحمد برهجي","arS":"محمد برهجي","since":null,"line":"Listed by the Presidency among the imams of the Prophet’s Mosque. His first Isha, on 6 October 2024, is in this archive.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86"],"lab":"شيخ برهجي - Sheikh Barhaji","photo":"img/imams/barhaji.jpg","full":"img/imams/full/barhaji.jpg"},{"id":"quraafi","c":"md","now":true,"en":"Abdullah Quraafy","sh":"Quraafy","ar":"عبدالله بن عبدالمحسن القرافي","arS":"عبدالله القرافي","since":null,"line":"Listed by the Presidency among the imams of the Prophet’s Mosque. His first Fajr, on 6 October 2024, is in this archive.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86"],"lab":"الشيخ عبدالله القرافيSheikh Quraafi","photo":"img/imams/quraafi.jpg","full":"img/imams/full/quraafi.jpg"},{"id":"maghamsi","c":"md","now":true,"en":"Salah Al Maghamsi","sh":"Al Maghamsi","ar":"صالح بن عواد المغامسي","arS":"صالح المغامسي","since":null,"line":"Listed by the Presidency among the imams of the Prophet’s Mosque.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86"],"lab":"الشيخ المغامسي - Sheikh Maghamsi","photo":"img/imams/maghamsi.jpg","full":"img/imams/full/maghamsi.jpg"},{"id":"binsaleh","c":"md","now":false,"en":"Abdul Aziz bin Saleh","sh":"Bin Saleh","ar":"عبدالعزيز بن صالح","arS":"عبدالعزيز بن صالح","since":null,"line":"Imam and khateeb of the Prophet’s Mosque. The Presidency publishes the Mushaf of the Prophet’s Mosque in his voice and holds a forum on his work there.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D9%86%D8%AF%D9%88%D8%A7%D8%AA-%D9%88%D9%85%D9%84%D8%AA%D9%82%D9%8A%D8%A7%D8%AA/sheikh-abdulaziz-bin-saleh-forum"],"lab":null},{"id":"ayyub","c":"md","now":false,"en":"Muhammad Ayyub","sh":"Ayyub","ar":"محمد أيوب يوسف","arS":"محمد أيوب","since":null,"line":"His Taraweeh of 1410 AH at the Prophet’s Mosque is in this archive. He returned for Ramadan 1436 AH by royal approval.","src":["Saudi Press Agency","https://www.spa.gov.sa/1372864"],"lab":"محمد أيوب - Sheikh Ayub"},{"id":"akhdar","c":"md","now":false,"en":"Ibrahim Al Akhdar","sh":"Al Akhdar","ar":"إبراهيم الأخضر القيم","arS":"إبراهيم الأخضر","since":null,"line":"Born in Madinah in 1364 AH. From 1406 AH, for nine years, he led prayers at the Prophet’s Mosque; Shaykh al-Qurraʾ of the Prophet’s Mosque.","src":["King Fahd Complex audio library","https://audio.qurancomplex.gov.sa/site/reader.php?ID=4"],"lab":"الشيخ الأخضر - Sheikh Al Akhdar"},{"id":"hameed-ahmad","c":"md","now":false,"en":"Ahmad Taleb Hameed","sh":"Ahmad Hameed","ar":"أحمد طالب بن حميد","arS":"أحمد بن طالب بن حميد","since":null,"line":"Led Taraweeh at the Prophet’s Mosque in 1436 AH. His first Maghrib there, in October 2013, is in this archive.","src":["Saudi Press Agency","https://www.spa.gov.sa/1372897"],"lab":"الشيخ إبن حميد - Sheikh Hameed"}];
  var AX_IDX = {"turki": "HaramainTurki", "barhaji": "HaramainBurhaji", "dosari": "HaramainDossary", "muaiqly": "HaramainMaahir", "baleelah": "HaramainBaleelah", "thubaity": "HaramainThubaiti", "qasim": "HaramainQasim", "sudais": "HaramainSudais", "juhany": "HaramainJuhany", "khayyat-abdullah": "HaramainKhayaaat", "khulayfi": "HaramainKhulayfee", "hudhaify": "HaramainHudhayfee", "jaber": "HaramainAliJaber", "akhdar": "HaramainAkhdhar", "muhanna": "HaramainMuhanna", "ayyub": "HaramainAyub", "subayyil-muhammad": "HaramainSubbayil", "budair": "HaramainBudair", "shuraim": "HaramainShuraim", "ghamdi": "HaramainGhamdi", "alalsheikh": "HaramainSheikh", "buayjan": "HaramainBuayjaan", "hameed-ahmad": "HaramainHameed", "hudhaify-ahmad": "HaramainHudhayfeee", "quraafi": "HaramainQuraafi", "khayyat-usama": "HaramainKhayaat", "ghazzawi": "HaramainGhazzawi", "binhumaid": "HaramainHumaid"};
  var BOOT = JSON.parse(document.getElementById('boot').textContent);
  var AUDIO_BASE = 'https://mirrors.quranicaudio.com/haramain/';
  var POST_BASE = 'https://www.haramain.info/';
  var REMOTE_OK = /(^|\.)(haramain\.(info|com)|github\.io)$/.test(location.hostname); // the live site streams full recordings and embeds videos; elsewhere a probe decides
  var VID = 'vid/';
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var IM = {}; IMAMS.forEach(function (i) { IM[i.id] = i; });
  var P = { fajr: ['Fajr', 'الفجر'], maghrib: ['Maghrib', 'المغرب'], isha: ['Isha', 'العشاء'], jumuah: ['Jumuʿah', 'الجمعة'], taraweeh: ['Taraweeh', 'التراويح'], tahajjud: ['Tahajjud', 'التهجد'], eid: ['Eid prayer', 'صلاة العيد'], istisqa: ['Prayer for rain', 'الاستسقاء'], dhuhr: ['Dhuhr', 'الظهر'], asr: ['Asr', 'العصر'], adhan: ['Adhan', 'الأذان'], khutbah: ['Khutbah', 'الخطبة'], eclipse: ['Eclipse prayer', 'صلاة الكسوف'], other: ['Recording', 'تسجيل'] };
  var PORDER = { tahajjud: 0, fajr: 1, dhuhr: 2, jumuah: 2, eid: 2, istisqa: 2, asr: 3, maghrib: 4, isha: 5, taraweeh: 6 };
  var C = {
    mk: { en: 'Makkah', m: 'Masjid al-Haram', ar: 'مكة المكرمة', mar: 'المسجد الحرام', theme: '#050914' },
    md: { en: 'Madinah', m: 'The Prophet’s Mosque', ar: 'المدينة المنورة', mar: 'المسجد النبوي', theme: '#03100a' },
    x: { en: 'Haramain', m: 'The Haramain', ar: 'الحرمين', mar: 'الحرمين الشريفين', theme: '#050914' }
  };
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONF = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var WDF = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var HM = ['Muharram', 'Safar', 'Rabiʿ al-Awwal', 'Rabiʿ al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', 'Shaʿban', 'Ramadan', 'Shawwal', 'Dhul Qaʿdah', 'Dhul Hijjah'];

  var COLL = {
    ramadan: { t: 'Ramadan 1447', ar: 'رمضان', d: 'Thirty nights of Taraweeh and the last ten nights of Tahajjud, from both mosques.', f: function (r) { return (r.p === 'taraweeh' || r.p === 'tahajjud') && r.h[2] === 1447; } },
    khatm: { t: 'Duʿa of khatm', ar: 'الختم', d: 'Night 29: the completion of the Quran in Makkah and in Madinah.', f: function (r) { return r.parts.some(function (p) { return p.l === 'Duʿa of khatm'; }); } },
    jumuah: { t: 'Jumuʿah', ar: 'الجمعة', d: 'Every Friday khutbah and prayer this year.', f: function (r) { return r.p === 'jumuah'; } },
    eid: { t: 'Eid prayers', ar: 'العيد', d: 'Eid al-Fitr and Eid al-Adha 1447, both mosques.', f: function (r) { return r.p === 'eid'; } },
    istisqa: { t: 'Prayer for rain', ar: 'الاستسقاء', d: 'Salat al-Istisqa, 12 February 2026.', f: function (r) { return r.p === 'istisqa'; } }
  };

  /* ================= small helpers ================= */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function fmtT(s) { s = Math.max(0, Math.round(s || 0)); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h ? h + ':' + pad(m) + ':' + pad(x) : m + ':' + pad(x); }
  function fmtLen(s) { if (!s) return ''; var m = Math.round(s / 60); return m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60) + ' min' : m + ' min'; }
  function fmtNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function dt(iso) { var a = iso.split('-'); return new Date(Date.UTC(+a[0], +a[1] - 1, +a[2])); }
  function fmtDate(iso, o) { var d = dt(iso); o = o || {}; return (o.wd === false ? '' : (o.full ? WDF : WD)[d.getUTCDay()] + ' ') + d.getUTCDate() + ' ' + (o.full ? MONF : MON)[d.getUTCMonth()] + (o.y ? ' ' + d.getUTCFullYear() : ''); }
  function fmtH(h) { return h ? h[0] + ' ' + HM[h[1] - 1] + ' ' + h[2] : ''; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem('hr:' + k); if (v === null) localStorage.removeItem('hr:' + k); else localStorage.setItem('hr:' + k, v); } catch (e) { return null; } }
  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[ً-ٰٟـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي')
      .replace(/[’'ʿ`ʾ‘\-–_.,·]/g, '').replace(/\s+/g, ' ').trim();
  }
  function icon(id, cls) { return '<svg class="i ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function initials(en) { var w = en.split(' ').filter(function (x) { return !/^(al|ath|ash|as|aal|bin|ad|an)$/i.test(x); }); return (w[0] || '').charAt(0) + (w.length > 1 ? w[w.length - 1].charAt(0) : ''); }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  /* ================= record helpers ================= */
  function prayerName(r) {
    if (r.p === 'eid') return r.h && r.h[1] === 10 ? 'Eid al-Fitr' : r.h && r.h[1] === 12 ? 'Eid al-Adha' : 'Eid prayer';
    return (P[r.p] || P.other)[0];
  }
  var STDP = { fajr: 1, maghrib: 1, isha: 1, asr: 1, dhuhr: 1, jumuah: 1, taraweeh: 1, tahajjud: 1, eid: 1, istisqa: 1 };
  function recTitle(r) { return r.ax ? axTitle(r.ax) : r.t && !STDP[r.p] ? r.t : prayerName(r) + (r.n ? ' · Night ' + r.n : ''); }
  function imName(id, short) { var i = IM[id]; return i ? (short ? i.sh : i.en) : ''; }
  function imNames(r, short) { return r.im.map(function (id) { return imName(id, short); }).filter(Boolean).join(', '); }
  function sName(n) { return SURAHS[n - 1] ? SURAHS[n - 1][1] : ''; }
  function surahText(r, short) {
    if (!r.s || !r.s.length) return r.st || '';
    var parts = [];
    r.s.forEach(function (x) {
      var last = parts[parts.length - 1];
      if (last && last.n === x[0]) {
        var a = /^(\d+)-(\d+)$/.exec(last.r), b = /^(\d+)(?:-(\d+))?$/.exec(x[1]);
        if (a && b && +b[1] === +a[2] + 1) { last.r = a[1] + '-' + (b[2] || b[1]); return; }
        var a1 = /^(\d+)$/.exec(last.r);
        if (a1 && b && +b[1] === +a1[1] + 1) { last.r = a1[1] + '-' + (b[2] || b[1]); return; }
        if (x[1]) { last.r += (last.r ? ', ' : '') + x[1]; return; }
      }
      parts.push({ n: x[0], r: x[1] || '' });
    });
    var run = parts.length >= 3 && parts.every(function (p, i) { return !p.r && (i === 0 || p.n === parts[i - 1].n + 1); });
    if (run) return sName(parts[0].n) + ' to ' + sName(parts[parts.length - 1].n);
    var list = parts.map(function (p) { return sName(p.n) + (p.r ? ' ' + p.r.replace(/-/g, '–') : ''); });
    if (short && list.length > 2) return list.slice(0, 2).join(', ') + ' +' + (list.length - 2);
    return list.join(', ');
  }
  function totalT(r) { return r.parts.reduce(function (a, p) { return a + (p.t || 0); }, 0); }
  function isAbs(u) { return /^https?:/.test(u || ''); }
  function playable(r) { var out = []; r.parts.forEach(function (p, i) { if (p.pv || REMOTE_OK || isAbs(p.u)) out.push(i); }); return out; }
  function srcOf(p) { return isAbs(p.u) ? p.u : REMOTE_OK ? AUDIO_BASE + p.u : p.pv; }
  function postUrl(r) { return POST_BASE + r.post + '.html'; }
  function mp3Url(p) { return AUDIO_BASE + p.u; }
  function ytUrl(r) { return r.yt ? 'https://www.youtube.com/watch?v=' + r.yt : ''; }
  function labUrl(i) { return i.lab ? POST_BASE + 'search/label/' + encodeURIComponent(i.lab) : ''; }
  function isFriday(iso) { return dt(iso).getUTCDay() === 5; }
  function sortKey(r) { return r.d + PORDER[r.p] + (r.c === 'mk' ? 'a' : 'b'); }

  var QCACHE = new WeakMap();
  function qOf(r) {
    var q = QCACHE.get(r); if (q) return q;
    var d = dt(r.d), bits = [C[r.c].en, C[r.c].m, C[r.c].ar, C[r.c].mar, prayerName(r), (P[r.p] || P.other)[1], r.p, r.t || '', (r.k || []).join(' '),
      d.getUTCDate() + ' ' + MON[d.getUTCMonth()], MONF[d.getUTCMonth()], WDF[d.getUTCDay()], r.d, String(d.getUTCFullYear()),
      r.h ? HM[r.h[1] - 1] + ' ' + r.h[2] : '', r.n ? 'night ' + r.n : '', r.h && r.h[1] === 9 ? 'ramadan' : '', r.st || ''];
    r.im.forEach(function (id) { var i = IM[id]; if (i) bits.push(i.en, i.sh, i.arS, i.ar, 'sheikh'); });
    (r.s || []).forEach(function (x) { var s = SURAHS[x[0] - 1]; if (s) bits.push('surah ' + s[1], s[2], s[0], String(x[0])); });
    r.parts.forEach(function (p) { if (p.l) bits.push(p.l); if (p.u) bits.push(p.u.split('/').pop().replace(/[_\-.]+/g, ' ')); });
    q = ' ' + norm(bits.join(' ')) + ' ';
    QCACHE.set(r, q); return q;
  }

  /* ================= state ================= */
  var S = {
    city: store('city') === 'md' ? 'md' : 'mk',
    all: BOOT.recent.concat(BOOT.extra || []), byId: new Map(), loaded: false, tvOpen: false, tvId: null, tvTime: 0,
    lib: { q: '', city: 'all', prayers: [], imam: null, surah: null, month: null, coll: null, sort: 'new', shown: 0 },
    imGroup: null, queue: [], qi: -1, playing: false, heroP: 0,
    libOpen: false, sheetOpen: false, npOpen: false, palOpen: false, menuOpen: false,
    sleepAt: 0, sleepEnd: false, speed: 1, pop: null, lastFocus: null
  };
  function indexAll() { S.byId = new Map(); S.all.forEach(function (r) { S.byId.set(r.id, r); }); (AX.recs || []).forEach(function (r) { S.byId.set(r.id, r); }); applyLive(); }
  var AX = { data: null, p: null, recs: [], tab: 'taraweeh' }, LIVE = { raw: null, list: [] };
  indexAll();
  function rec(id) { return S.byId.get(id); }

  /* ================= portraits (prototype: optional local preview) ================= */
  function photoOf(id) { var i = IM[id]; return (i && i.photo) || store('ph:' + id) || ''; }
  function portrait(id, cls) {
    var i = IM[id] || { arS: '', en: '' }, ph = photoOf(id);
    return '<div class="portrait arch ' + (ph ? 'has-ph ' : '') + (cls || '') + '">' + MEDAL + '<div class="nm" lang="ar">' + esc(i.arS) + '</div>' +
      (ph ? '<div class="ph-med"><img src="' + esc(ph) + '" alt="" loading="lazy" decoding="async"></div>' : '') + '</div>';
  }
  function avatar(id) {
    var i = IM[id] || { en: '' }, ph = photoOf(id);
    return '<span class="av" aria-hidden="true">' + (ph ? '<img src="' + esc(ph) + '" alt="" loading="lazy" decoding="async">' : '<span class="ini">' + esc(initials(i.en)) + '</span>') + '</span>';
  }
  function official(id) { return !!(IM[id] && IM[id].photo); }
  var MEDAL = '<svg class="medal" viewBox="0 0 100 130" preserveAspectRatio="none" aria-hidden="true"><path class="inner" d="M14 130V64C14 42 29 25 50 14c21 11 36 28 36 50v66"/><g class="star" transform="translate(50 46)"><path d="M0-15L4.2-10.1 10.6-10.6 10.1-4.2 15 0 10.1 4.2 10.6 10.6 4.2 10.1 0 15-4.2 10.1-10.6 10.6-10.1 4.2-15 0-10.1-4.2-10.6-10.6-4.2-10.1Z"/><circle r="5.2"/></g></svg>';
  var RIM = '<svg class="rim" viewBox="0 0 100 130" preserveAspectRatio="none" aria-hidden="true"><path d="M.6 130V60C.6 33.4 20.5 13.5 50 .7c29.5 12.8 49.4 32.7 49.4 59.3V130"/></svg>';

  /* ================= city ================= */
  function buildWord() { $('#cityWord').innerHTML = Array.apply(null, Array(7)).map(function () { return '<span class="l"><span></span><span></span></span>'; }).join(''); }
  function morphWord(word, instant) {
    $$('#cityWord .l').forEach(function (sl, i) {
      var ch = word.charAt(i), a = sl.children[0], b = sl.children[1];
      clearTimeout(sl._t);
      if (instant || RM) { a.textContent = ch; b.textContent = ''; sl.classList.remove('flip'); sl.hidden = !ch; return; }
      if (a.textContent === ch && !sl.classList.contains('flip')) return;
      sl.hidden = false; b.textContent = ch;
      a.style.transitionDelay = b.style.transitionDelay = (i * 55) + 'ms';
      requestAnimationFrame(function () { sl.classList.add('flip'); });
      sl._t = setTimeout(function () {
        a.style.transition = b.style.transition = 'none';
        a.textContent = ch; b.textContent = ''; sl.classList.remove('flip'); void sl.offsetWidth;
        a.style.transition = b.style.transition = ''; a.style.transitionDelay = b.style.transitionDelay = '';
        sl.hidden = !ch;
      }, 950 + i * 55);
    });
    $('#cityWord').setAttribute('aria-label', word);
  }
  function setCity(c, instant) {
    S.city = c; store('city', c);
    document.documentElement.dataset.city = c;
    $$('[data-city-btn]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.cityBtn === c)); });
    morphWord(C[c].en, instant);
    var ma = $('#mosqueAr'), me = $('#mosqueEn');
    ma.style.opacity = me.style.opacity = 0;
    setTimeout(function () { ma.textContent = C[c].mar; me.textContent = C[c].m; ma.style.opacity = me.style.opacity = ''; }, instant ? 0 : 380);
    setThemeColor();
    setLive(c);
    if (window.HScene) HScene.setCity(c);
    renderLatest(); renderWeek(); renderWatch();
    if (S.imGroup === null || S.imGroup === 'mk' || S.imGroup === 'md') { S.imGroupAuto = true; renderArcade(c); }
  }

  /* ================= hero ================= */
  function setLive(c) {
    var a = $('#liveLink'); if (!a) return;
    a.href = c === 'md' ? 'https://www.youtube.com/watch?v=10aUPlTW8wQ' : 'https://www.youtube.com/watch?v=IsJTAdC3-Jw';
    $('#liveTxt').textContent = 'Watch live from ' + C[c].m;
    var w = $('#watchLive'); if (w) { w.href = a.href; $('b', w).textContent = C[c].en + ' live'; }
  }
  function latestFor(c) { for (var i = 0; i < S.all.length; i++) { var r = S.all[i]; if (r.c === c && playable(r).length) return r; } return null; }
  function waveBars(pk, n) {
    if (!pk) return '';
    var out = '', step = pk.length / n;
    for (var i = 0; i < n; i++) { var v = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_-'.indexOf(pk.charAt(Math.floor(i * step))); out += '<i style="height:' + Math.max(8, Math.round(v / 63 * 100)) + '%"></i>'; }
    return out;
  }
  function renderLatest() {
    var r = latestFor(S.city), el = $('#latest');
    if (!r) { el.hidden = true; return; }
    var pi = playable(r)[0], p = r.parts[pi], id0 = p.im || r.im[0];
    el.hidden = false;
    var still = r.yt ? 'https://i.ytimg.com/vi/' + r.yt + '/mqdefault.jpg' : '';
    el.innerHTML = '<div class="lt-still"' + (still && REMOTE_OK ? ' style="background-image:url(' + still + ')"' : (r.v ? ' style="' + thumbBg(r) + '"' : '')) + '>' +
      (r.yt ? '<button class="lt-w" data-watch="' + r.id + '" aria-label="Watch the video">' + icon('film') + '<span>Watch</span></button>' : '') +
      '<span class="lt-av">' + (IM[id0] && IM[id0].full ? '<img src="' + esc(IM[id0].full) + '" alt="">' : avatar(id0)) + '</span></div>' +
      '<div class="meta"><span class="lab"><span class="tag ' + r.c + '">Latest</span>' + esc(recTitle(r)) + ' · ' + esc(fmtDate(r.d)) + '</span>' +
      '<b>Sheikh ' + esc(imName(id0)) + '</b><span class="sur">' + esc(surahText(r, true)) + '</span></div>' +
      '<div class="row2"><button class="play-lg" data-play="' + r.id + '" data-pi="' + pi + '" aria-label="Play ' + esc(recTitle(r)) + ', ' + esc(imName(id0)) + '">' + icon('play', 'f') + '</button>' +
      '<div class="mini-wave" aria-hidden="true">' + waveBars(p.pk, 40) + '</div><span class="rd num">' + ((p.t || totalT(r)) ? fmtT(p.t || totalT(r)) : '') + '</span>' +
      '</div>';
  }
  function makkahISO() { try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Riyadh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function hijriToday() {
    var iso = makkahISO();
    if (BOOT.hijri[iso]) return BOOT.hijri[iso];
    try {
      var parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'Asia/Riyadh' }).formatToParts(new Date());
      var g = function (t) { var x = parts.filter(function (p) { return p.type === t; })[0]; return x ? parseInt(x.value, 10) : NaN; };
      var h = [g('day'), g('month'), g('year') || g('relatedYear')];
      return h[2] > 1400 && h[2] < 1600 ? h : null;
    } catch (e) { return null; }
  }
  function tickClock() {
    try { $('#clk').textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Riyadh', hour: '2-digit', minute: '2-digit' }).format(new Date()); } catch (e) { }
    var h = hijriToday(); $('#hij').textContent = h ? fmtH(h) : '';
  }

  /* ================= this week ================= */
  function weekDays() {
    var wk = wkRange();
    var recent = S.all.filter(function (r) { return r.d >= wk[0] && r.d <= wk[1]; });
    var days = {};
    recent.forEach(function (r) { if (r.c !== S.city) return; (days[r.d] = days[r.d] || []).push(r); });
    return Object.keys(days).sort().reverse().map(function (d) { return { d: d, recs: days[d].sort(function (a, b) { return PORDER[a.p] - PORDER[b.p]; }) }; });
  }
  function renderWeek() {
    var days = weekDays(), host = $('#days');
    if (!days.length) { host.innerHTML = ''; return; }
    var first = days[days.length - 1].d, last = days[0].d, f = dt(first), l = dt(last);
    $('#weekSub').textContent = f.getUTCDate() + (f.getUTCMonth() !== l.getUTCMonth() ? ' ' + MONF[f.getUTCMonth()] : '') + '–' + l.getUTCDate() + ' ' + MONF[l.getUTCMonth()] + ' ' + l.getUTCFullYear() + ' at ' + C[S.city].m + ', newest first. Tap a prayer to listen.';
    host.innerHTML = days.map(function (day, di) {
      var d = dt(day.d), h = day.recs[0].h;
      var slots = day.recs.map(function (r) {
        var pis = playable(r), pi = r.p === 'jumuah' ? (pis.filter(function (i) { return r.parts[i].l === 'Prayer'; })[0]) : pis[0];
        if (pi === undefined) pi = pis[0];
        var p = r.parts[pi === undefined ? 0 : pi];
        var imId = (p && p.im) || r.im[0];
        return '<button class="slot' + (r.p === 'jumuah' ? ' jum' : '') + '" data-play="' + r.id + '" data-pi="' + (pi === undefined ? '' : pi) + '" data-ctx="week" aria-label="' + esc(prayerName(r) + ', ' + fmtDate(r.d, { full: true }) + ', Sheikh ' + imName(imId)) + '">' +
          avatar(imId) + '<i class="pi">' + icon('play', 'f') + '</i><span class="p">' + esc(prayerName(r)) + '</span><b>' + esc(imName(imId, true)) + '</b><span class="s">' + esc(surahText(r, true)) + '</span></button>';
      }).join('');
      return '<div class="day' + (di === 0 ? ' today' : '') + '"><div class="day-l"><b>' + WD[d.getUTCDay()] + ' ' + d.getUTCDate() + '</b><span>' + MON[d.getUTCMonth()] + ' · ' + esc(h ? h[0] + ' ' + HM[h[1] - 1] : '') + '</span>' + (di === 0 ? '<em>Latest</em>' : '') + '</div>' +
        '<div class="slots' + (day.recs.length === 4 ? ' four' : '') + '" style="--n:' + day.recs.length + '">' + slots + '</div></div>';
    }).join('');
    markPlaying();
  }

  /* ================= imams arcade ================= */
  function imStats() {
    if (S._imStats && S._imStats.n === S.all.length) return S._imStats.v;
    var v = {};
    S.all.forEach(function (r) { r.im.forEach(function (id) { var x = v[id] || (v[id] = { n: 0, t: 0, last: null, by: {} }); x.n++; x.t += totalT(r) / r.im.length; x.by[r.p] = (x.by[r.p] || 0) + 1; if (!x.last) x.last = r; }); });
    S._imStats = { n: S.all.length, v: v }; return v;
  }
  function groupList(g) {
    return IMAMS.filter(function (i) { return g === 'former' ? !i.now : (i.now && i.c === g); })
      .sort(function (a, b) { return (a.since || 9999) - (b.since || 9999) || a.en.localeCompare(b.en); });
  }
  function renderArcade(g) {
    S.imGroup = g;
    $$('[data-im-tab]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.imTab === g)); });
    var st = S.loaded ? imStats() : null;
    var list = groupList(g);
    $('#track').innerHTML = list.map(function (i) {
      var s = st && st[i.id];
      var sub = [i.since ? 'Imam since ' + i.since + ' AH' : (i.now ? 'Imam today' : 'Earlier imam')];
      if (i.now) sub.push(st ? (s ? fmtNum(s.n) + ' prayers this year' : 'No recordings this year') : '<span class="skel"></span> prayers this year');
      return '<article class="card" data-im="' + i.id + '"><div class="frame">' + archPhoto(i.id) + RIM + '</div>' +
        '<div class="cap"><b>' + esc(i.en) + '</b><div class="sub">' + sub.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div></div>' +
        '<button class="card-hit" data-open-imam="' + i.id + '" aria-label="Sheikh ' + esc(i.en) + ', open profile"></button></article>';
    }).join('');
    $('#imNote').textContent = g === 'former' ? 'Earlier imams of both mosques. Their full recitations are in the archive.' : (g === 'mk' ? 'Masjid al-Haram' : 'The Prophet’s Mosque') + ' · in order of appointment · Presidency of Religious Affairs';
    arcSet();
  }
  /* ================= surah wheel ================= */
  function surahCounts() {
    var mk = new Array(115).fill(0), md = new Array(115).fill(0);
    S.all.forEach(function (r) { var seen = {}; (r.s || []).forEach(function (x) { if (seen[x[0]]) return; seen[x[0]] = 1; (r.c === 'mk' ? mk : md)[x[0]]++; }); });
    return { mk: mk, md: md };
  }
  function renderWheel() {
    var cnt = surahCounts(), max = 0, n;
    for (n = 1; n <= 114; n++) max = Math.max(max, cnt.mk[n] + cnt.md[n]);
    var R0 = 196, L = 268, cx = 500, cy = 500, step = Math.PI * 2 / 114, w = step * .64;
    function pt(r, a) { return (cx + r * Math.cos(a)).toFixed(2) + ' ' + (cy + r * Math.sin(a)).toFixed(2); }
    function sector(r1, r2, a1, a2) { return 'M' + pt(r1, a1) + 'L' + pt(r2, a1) + 'A' + r2 + ' ' + r2 + ' 0 0 1 ' + pt(r2, a2) + 'L' + pt(r1, a2) + 'A' + r1 + ' ' + r1 + ' 0 0 0 ' + pt(r1, a1) + 'Z'; }
    var bars = '', ticks = '';
    for (n = 1; n <= 114; n++) {
      var tot = cnt.mk[n] + cnt.md[n], len = tot ? 10 + (L - 10) * Math.sqrt(tot / max) : 3;
      var a = -Math.PI / 2 + (n - 1) * step, a1 = a - w / 2, a2 = a + w / 2, rm = R0 + len * (tot ? cnt.mk[n] / tot : 1);
      bars += '<g class="bar" data-s="' + n + '" style="transition-delay:' + (RM ? 0 : n * 6) + 'ms"><path class="hit" d="' + sector(R0 - 14, R0 + L + 18, a - step / 2, a + step / 2) + '"/>' +
        (cnt.mk[n] ? '<path class="seg-m" d="' + sector(R0, rm, a1, a2) + '"/>' : '') + (cnt.md[n] ? '<path class="seg-d" d="' + sector(rm, R0 + len, a1, a2) + '"/>' : '') +
        '<title>' + esc(sName(n) + ': ' + tot + ' prayers') + '</title></g>';
      if (n === 1 || n % 10 === 0) { var tp = pt(R0 + L + 34, a).split(' '); ticks += '<text class="tick" x="' + tp[0] + '" y="' + tp[1] + '" text-anchor="middle" dominant-baseline="middle">' + n + '</text>'; }
    }
    var svg = '<svg viewBox="0 0 1000 1000" role="img" aria-label="Wheel of the 114 surahs and how many prayers included each this year"><circle class="ring" cx="500" cy="500" r="' + (R0 - 8) + '"/>' + bars + ticks + '</svg>';
    $('#wheelSvg').innerHTML = svg;
    S.wc = cnt;
    wheelCenter(null);
    // top list
    var top = []; for (n = 1; n <= 114; n++) top.push([n, cnt.mk[n] + cnt.md[n]]);
    top.sort(function (a, b) { return b[1] - a[1]; });
    var tmax = top[0][1];
    $('#toplist').innerHTML = top.slice(0, 7).map(function (t, i) {
      var s = SURAHS[t[0] - 1];
      return '<li data-surah="' + t[0] + '" tabindex="0" role="button" aria-label="' + esc(s[1] + ', ' + t[1] + ' prayers. Open in the library') + '"><span class="rk">' + (i + 1) + '</span><span><b>' + esc(s[1]) + '</b><span class="nk" lang="ar">' + esc(s[0]) + '</span></span><span class="c num">' + t[1] + '</span><span class="bar2"><i style="width:' + (t[1] / tmax * 100).toFixed(1) + '%"></i></span></li>';
    }).join('');
    var fig = $('#wheel');
    if (fig.classList.contains('in')) fig.classList.add('grown');
  }
  function wheelCenter(n) {
    var c = $('#wc'), cnt = S.wc;
    $$('#wheelSvg .bar').forEach(function (b) { b.classList.toggle('dim', !!n && +b.dataset.s !== n); });
    if (!n) {
      c.innerHTML = '<div class="big num">114</div><div class="t">surahs recited</div><div class="s">in ' + fmtNum(S.all.length) + ' recorded prayers this year</div>';
      $('#wsel').innerHTML = '<span>Tap a surah on the wheel.</span>'; return;
    }
    var s = SURAHS[n - 1], mk = cnt.mk[n], md = cnt.md[n];
    c.innerHTML = '<div class="ar" lang="ar">' + esc(s[0]) + '</div><div class="t">' + esc(s[1]) + '</div><div class="s">' + n + ' · ' + esc(s[2]) + ' · ' + s[3] + ' ayat</div>';
    $('#wsel').innerHTML = '<span><b>' + esc(s[1]) + '</b> · ' + (mk + md) + ' prayers: ' + mk + ' in Makkah, ' + md + ' in Madinah</span><button class="btn gold sm" data-surah="' + n + '">Listen ' + icon('arrow') + '</button>';
  }
  function bindWheel() {
    var host = $('#wheelSvg'), sel = 0;
    host.addEventListener('pointerover', function (e) { if (e.pointerType !== 'mouse') return; var b = e.target.closest('.bar'); if (b) wheelCenter(+b.dataset.s); });
    host.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') wheelCenter(sel || null); });
    host.addEventListener('click', function (e) { var b = e.target.closest('.bar'); if (!b) return; var n = +b.dataset.s; sel = sel === n && e.pointerType === 'mouse' ? 0 : n; if (e.detail === 2 || (e.pointerType === 'mouse' && sel === 0)) { openLibrary({ surah: n }); return; } wheelCenter(sel || null); });
  }

  /* ================= collections ================= */
  function stars(n, seed, w, h, col) { var s = '', r = seed; for (var i = 0; i < n; i++) { r = (r * 9301 + 49297) % 233280; var x = r / 233280 * w; r = (r * 9301 + 49297) % 233280; var y = r / 233280 * h; s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (i % 5 ? .9 : 1.6) + '" fill="' + col + '" opacity="' + (i % 3 ? .4 : .85) + '"/>'; } return s; }
  var ART = {
    ramadan: '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gr1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1533"/><stop offset="1" stop-color="#132a52"/></linearGradient></defs><rect width="400" height="300" fill="url(#gr1)"/>' + stars(40, 7, 400, 160, '#f3d08a') + '<path d="M84 30a44 44 0 1 0 33 75 36 36 0 1 1-33-75z" fill="#f3d08a"/><g fill="#050914" opacity=".85">' + (function () { var s = ''; for (var i = 0; i < 9; i++) { var x = i * 48 - 8; s += '<path d="M' + x + ' 300V252c0-12 11-22 22-28 11 6 22 16 22 28v48z"/>'; } return s; })() + '</g></svg>',
    khatm: '<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice"><rect width="300" height="300" fill="#0d1c2c"/><g fill="none" stroke="#e3b65a">' + [16, 32, 48, 64, 80, 96, 112].map(function (r, i) { return '<circle cx="64" cy="62" r="' + r + '" opacity="' + (.7 - i * .085).toFixed(2) + '" stroke-width="' + (i ? .7 : 1.4) + '"/>'; }).join('') + '</g><circle cx="64" cy="62" r="5" fill="#f3d08a"/></svg>',
    jumuah: '<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice"><rect width="300" height="300" fill="#13260f"/><g fill="none" stroke="#e3b65a" stroke-width="1.2" opacity=".85"><path d="M22 140h30v-16h16v-16h16v-16h16v-16h16v64"/><path d="M116 76v-22a15 15 0 0 1 30 0v22"/><path d="M131 40V30"/></g><circle cx="131" cy="26" r="3.5" fill="#f3d08a"/></svg>',
    eid: '<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice"><rect width="300" height="300" fill="#2a1a0a"/><g stroke="#e3b65a" stroke-linecap="round">' + (function () { var s = ''; for (var i = 0; i < 32; i++) { var a = i / 32 * Math.PI * 2, r1 = 18 + (i % 2) * 6, r2 = 46 + (i % 3) * 14; s += '<line x1="' + (66 + Math.cos(a) * r1).toFixed(1) + '" y1="' + (64 + Math.sin(a) * r1).toFixed(1) + '" x2="' + (66 + Math.cos(a) * r2).toFixed(1) + '" y2="' + (64 + Math.sin(a) * r2).toFixed(1) + '" stroke-width="' + (i % 2 ? .7 : 1.3) + '" opacity="' + (i % 2 ? .45 : .85) + '"/>'; } return s; })() + '</g><circle cx="66" cy="64" r="9" fill="#f3d08a"/></svg>',
    istisqa: '<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice"><rect width="300" height="300" fill="#0a1f26"/><g stroke="#9fd3e6" stroke-linecap="round" opacity=".5">' + (function () { var s = ''; for (var i = 0; i < 26; i++) { var x = 14 + (i * 37) % 150, y = 70 + (i * 23) % 70; s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x - 5) + '" y2="' + (y + 20) + '" stroke-width=".9"/>'; } return s; })() + '</g><path d="M30 62a26 26 0 0 1 49-11 20 20 0 0 1 35 11 17 17 0 0 1-3 34H39a17 17 0 0 1-9-34z" fill="#e3b65a" opacity=".9"/></svg>'
  };
  /* ================= stats & teaser ================= */
  function renderStats() {
    var st = BOOT.stats, now = IMAMS.filter(function (i) { return i.now; }).length;
    var items = [[st.records, 'recordings in this edition'], [st.hours, 'hours of prayer'], [now, 'imams leading today'], [st.archive, 'prayers in the full archive', '+']];
    $('#stats').innerHTML = items.map(function (x) { return '<div><b class="num" data-count="' + x[0] + '" data-suffix="' + (x[2] || '') + '">0</b><span>' + x[1] + '</span></div>'; }).join('');
    var quick = [['Surah Al-Kahf', { surah: 18 }], ['Sheikh Sudais', { imam: 'sudais' }], ['Night 27', { q: 'night 27' }], ['Jumuʿah', { prayers: ['jumuah'] }], ['Surah Yusuf', { surah: 12 }], ['Ramadan 1447', { coll: 'ramadan' }]];
    $('#quick').innerHTML = quick.map(function (q, i) { return '<button class="chip" data-quick="' + i + '">' + esc(q[0]) + '</button>'; }).join('');
    S.quick = quick;
  }
  function countUp(el) {
    var to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), D = RM ? 1 : 1600;
    (function f(now) { var p = clamp((now - t0) / D, 0, 1), v = Math.round(to * ease(p)); el.textContent = fmtNum(v) + (p === 1 ? suf : ''); if (p < 1) requestAnimationFrame(f); })(t0);
  }

  /* ================= library ================= */
  function libSource() {
    var sc = S.lib.scope || 'latest';
    if (sc === 'latest') return S.all;
    if (sc === 'all') return histAll();
    return S.all.filter(function (r) { return r.d.slice(0, 4) === sc; }).concat(HIST.y[sc] || []);
  }
  function catMatch(r, cat) {
    var nav = NAVI[cat]; if (!nav) return true;
    if (nav.p && nav.p.indexOf(r.p) >= 0) return true;
    return !!nav.k && (r.k || []).some(function (k) { return nav.k.some(function (x) { return k === x || (x.slice(-1) === '*' && k.indexOf(x.slice(0, -1)) === 0); }); });
  }
  function libResults() {
    var L = S.lib, toks = norm(L.q).split(' ').filter(Boolean);
    var out = libSource().filter(function (r) {
      if (L.cat && !catMatch(r, L.cat)) return false;
      if (L.city !== 'all' && r.c !== L.city) return false;
      if (L.prayers.length && L.prayers.indexOf(r.p) < 0) return false;
      if (L.imam && r.im.indexOf(L.imam) < 0) return false;
      if (L.surah && !(r.s || []).some(function (x) { return x[0] === L.surah; })) return false;
      if (L.month && r.d.slice(0, 7) !== L.month) return false;
      if (L.coll && !COLL[L.coll].f(r)) return false;
      if (toks.length) { var q = qOf(r); for (var i = 0; i < toks.length; i++) if (q.indexOf(toks[i]) < 0) return false; }
      return true;
    });
    if (L.sort === 'old') out.reverse();
    else if (L.sort === 'long') out.sort(function (a, b) { return totalT(b) - totalT(a); });
    else if (L.sort === 'short') out.sort(function (a, b) { return totalT(a) - totalT(b); });
    return out;
  }
  function rowHtml(r, ctx) {
    if (!r.parts.length) {
      var pic = r.img && r.img.length;
      return '<article class="rowx" data-row="' + r.id + '"><button class="rth" ' + (pic ? 'data-pics="' + r.id + '"' : 'data-watch="' + r.id + '"') + ' style="' + (pic ? 'background-image:url(' + esc(r.img[0]) + ');background-size:cover;background-position:center' : thumbBg(r)) + '" aria-label="' + (pic ? 'Open the pictures' : 'Watch the video') + '"><span class="rp">' + icon(pic ? 'grid' : 'film') + '</span></button>' +
        '<div class="rm"><div class="t1"><span class="tag ' + r.c + '">' + C[r.c].en + '</span><b>' + esc(recTitle(r)) + '</b><span>' + esc(fmtDate(r.d, { y: true })) + '</span></div><div class="t2">' + (pic ? r.img.length + ' pictures' : 'Video') + (r.im.length ? ' · ' + esc(imNames(r)) : '') + '</div></div><span class="rd"></span><span></span><span></span></article>';
    }
    var pis = playable(r), multi = r.parts.length > 1, can = pis.length > 0;
    var len = totalT(r);
    return '<article class="rowx" data-row="' + r.id + '"><button class="rth" data-play="' + r.id + '" data-ctx="' + (ctx || 'lib') + '" style="' + thumbBg(r) + '" aria-label="' + (can ? 'Play ' : 'Open ') + esc(recTitle(r) + ', ' + C[r.c].en + ', ' + fmtDate(r.d, { full: true, y: true })) + '"><span class="rp' + (can ? '' : ' ext') + '">' + icon(can ? 'play' : 'play-o', can ? 'f' : '') + '</span></button>' +
      '<div class="rm"><div class="t1"><span class="tag ' + r.c + '">' + C[r.c].en + '</span><b>' + esc(recTitle(r)) + '</b>' + (ctx === 'imam' || ctx === 'flat' ? '<span>' + esc(fmtDate(r.d, { y: true })) + '</span>' : '') + (multi ? '<span>' + r.parts.length + ' parts</span>' : '') + '</div>' +
      '<div class="t2">' + esc(imNames(r)) + '</div><div class="t3">' + esc(surahText(r)) + '</div></div>' +
      '<span class="rd">' + (len ? fmtT(len) : '') + '</span>' + (r.yt ? '<button class="vbtn" data-watch="' + r.id + '" aria-label="Watch the video">' + icon('film') + '</button>' : '<span></span>') + '<button class="more" data-more="' + r.id + '" aria-label="More for this recording">' + icon('more', 'f') + '</button>' +
      (multi ? '<div class="parts" hidden>' + r.parts.map(function (p, i) { var ok = !!(p.pv || REMOTE_OK || isAbs(p.u)); return '<button class="part" data-play="' + r.id + '" data-pi="' + i + '" data-ctx="' + (ctx || 'lib') + '"><span class="rp' + (ok ? '' : ' ext') + '">' + icon(ok ? 'play' : 'play-o', ok ? 'f' : '') + '</span><b>' + esc(p.l || 'Part ' + (i + 1)) + '</b> · ' + esc(imName(p.im)) + '<span class="num">' + (p.t ? fmtT(p.t) : '') + '</span></button>'; }).join('') + '</div>' : '') +
      '</article>';
  }
  function renderLib(reset) {
    var res = S.libRes = reset || !S.libRes ? libResults() : S.libRes;
    if (reset) S.lib.shown = 0;
    var host = $('#libList'), L = S.lib, add = 60;
    var from = S.lib.shown, to = Math.min(res.length, from + add);
    var hours = res.reduce(function (a, r) { return a + totalT(r); }, 0) / 3600;
    var busy = HIST.busy ? ' · opening ' + HIST.busy : '';
    $('#libCount').textContent = S.loaded ? fmtNum(res.length) + ' recordings' + (hours > 1 ? ' · ' + fmtNum(Math.round(hours)) + ' h' : '') + busy : 'Loading the library…';
    renderActive();
    if (reset) host.innerHTML = '';
    if (!res.length) { host.innerHTML = '<div class="empty"><b>Nothing matches yet</b>Try fewer words, or clear a filter.<div style="margin-top:18px"><button class="btn ghost sm" data-act="lib-clear">Clear filters</button></div></div>'; $('#libMore').innerHTML = ''; return; }
    var grouped = L.sort === 'new' || L.sort === 'old', html = '', lastD = from > 0 ? res[from - 1].d : null;
    for (var i = from; i < to; i++) {
      var r = res[i];
      if (grouped && r.d !== lastD) {
        if (lastD !== null && i !== from) html += '</div>';
        else if (lastD !== null && i === from && from > 0) html += '';
        html += '<h3 class="day-h">' + esc(fmtDate(r.d, { full: true, y: true })) + '<span>' + esc(fmtH(r.h)) + '</span></h3><div class="rows">';
        lastD = r.d;
      } else if (!grouped && i === from) html += '<div class="rows">';
      html += rowHtml(r, grouped ? 'lib' : 'flat');
    }
    html += '</div>';
    var tmp = document.createElement('div'); tmp.innerHTML = html;
    // continue a day group that was split by paging
    if (from > 0 && grouped && res[from - 1].d === res[from].d) {
      var lastRows = host.querySelectorAll('.rows'), tgt = lastRows[lastRows.length - 1], firstRows = tmp.querySelector('.rows');
      if (tgt && firstRows && !firstRows.previousElementSibling) { while (firstRows.firstChild) tgt.appendChild(firstRows.firstChild); firstRows.remove(); }
    }
    while (tmp.firstChild) host.appendChild(tmp.firstChild);
    S.lib.shown = to;
    $('#libMore').innerHTML = to < res.length ? '<button class="btn ghost sm" data-act="lib-more">Show more · ' + fmtNum(res.length - to) + ' left</button>' : (res.length > 12 ? '<span class="src">End of the list</span>' : '');
    markPlaying();
    var top = $('#libTop'); if (top) $('#lib').style.setProperty('--libtop', top.offsetHeight + 'px');
  }
  function renderFilters() {
    var L = S.lib, ch = function (attr, val, label, on, n) { return '<button class="chip" ' + attr + '="' + val + '" aria-pressed="' + on + '">' + label + (n != null ? ' <span class="n">' + n + '</span>' : '') + '</button>'; };
    var html = ch('data-fcity', 'all', 'Both', L.city === 'all') + ch('data-fcity', 'mk', 'Makkah', L.city === 'mk') + ch('data-fcity', 'md', 'Madinah', L.city === 'md') + '<span class="sep"></span>';
    ['fajr', 'maghrib', 'isha', 'jumuah', 'taraweeh', 'tahajjud', 'eid', 'istisqa'].forEach(function (p) { html += ch('data-fp', p, p === 'istisqa' ? 'Rain' : p === 'eid' ? 'Eid' : P[p][0], L.prayers.indexOf(p) >= 0); });
    html += '<span class="sep"></span>';
    html += '<button class="chip" data-dd="imam" aria-haspopup="menu" aria-pressed="' + !!L.imam + '">' + (L.imam ? esc(imName(L.imam, true)) : 'Imam') + icon('caret', 'caret') + '</button>';
    html += '<button class="chip" data-dd="surah" aria-haspopup="menu" aria-pressed="' + !!L.surah + '">' + (L.surah ? esc(sName(L.surah)) : 'Surah') + icon('caret', 'caret') + '</button>';
    html += '<button class="chip" data-dd="month" aria-haspopup="menu" aria-pressed="' + !!L.month + '">' + (L.month ? esc(MONF[+L.month.slice(5) - 1] + ' ' + L.month.slice(0, 4)) : 'Month') + icon('caret', 'caret') + '</button>';
    html += '<button class="chip" data-dd="sort" aria-haspopup="menu" aria-pressed="false">' + { new: 'Newest first', old: 'Oldest first', long: 'Longest first', short: 'Shortest first' }[L.sort] + icon('caret', 'caret') + '</button>';
    $('#libF').innerHTML = html;
  }
  function renderActive() {
    var L = S.lib, a = [];
    if (L.coll) a.push(['coll', COLL[L.coll].t]);
    if (L.cat && NAVI[L.cat]) a.push(['cat', NAVI[L.cat].t]);
    if (L.scope && L.scope !== 'latest') a.push(['scope', L.scope === 'all' ? 'All years' : L.scope]);
    if (L.q) a.push(['q', '“' + L.q + '”']);
    $('#libActive').innerHTML = a.map(function (x) { return '<span class="pill">' + esc(x[1]) + '<button data-unset="' + x[0] + '" aria-label="Remove ' + esc(x[1]) + '">' + icon('x') + '</button></span>'; }).join('') +
      (L.coll || L.cat || L.q || L.imam || L.surah || L.month || L.prayers.length || L.city !== 'all' || (L.scope && L.scope !== 'latest') ? '<button class="chip" data-act="lib-clear">Clear all</button>' : '');
  }
  function openLibrary(f) {
    if (f) {
      S.lib = { q: f.q || '', city: f.city || 'all', prayers: f.prayers || [], imam: f.imam || null, surah: f.surah || null, month: f.month || null, coll: f.coll || null, cat: f.cat || null, scope: f.scope || 'latest', sort: 'new', shown: 0 };
      if (S.lib.scope !== 'latest') ensureScope();
      $('#libQ').value = S.lib.q;
    }
    renderFilters(); renderLib(true); renderNav();
    if (location.hash !== '#library') go('#library'); else showLib(true);
  }
  function showLib(on) {
    var v = $('#lib');
    if (on === S.libOpen) return;
    S.libOpen = on;
    if (on) {
      if (!S.libRes) { renderFilters(); renderLib(true); }
      renderNav(); histIndex();
      v.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { v.classList.add('on'); }); });
      document.body.classList.add('locked');
      setTimeout(function () { if (S.libOpen && !S.sheetOpen && !S.npOpen && window.innerWidth > 700) $('#libQ').focus({ preventScroll: true }); }, 500);
    } else {
      v.classList.remove('on'); setTimeout(function () { if (!S.libOpen) v.hidden = true; }, 760);
      if (!S.sheetOpen && !S.npOpen) document.body.classList.remove('locked');
    }
    sceneCheck(); updateTabs();
  }
  function bindLibrary() {
    var qt = 0;
    $('#libQ').addEventListener('input', function (e) { clearTimeout(qt); qt = setTimeout(function () { S.lib.q = e.target.value.trim(); renderLib(true); $('#lib').scrollTop = 0; }, 140); });
    $('#libF').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.fcity) { S.lib.city = b.dataset.fcity; }
      else if (b.dataset.fp) { var i = S.lib.prayers.indexOf(b.dataset.fp); if (i >= 0) S.lib.prayers.splice(i, 1); else S.lib.prayers.push(b.dataset.fp); }
      else if (b.dataset.dd) { return openDD(b.dataset.dd, b); }
      renderFilters(); renderLib(true); $('#lib').scrollTop = 0;
    });
    $('#libActive').addEventListener('click', function (e) {
      var b = e.target.closest('[data-unset]'); if (!b) return;
      if (b.dataset.unset === 'q') { S.lib.q = ''; $('#libQ').value = ''; } else if (b.dataset.unset === 'scope') S.lib.scope = 'latest'; else S.lib[b.dataset.unset] = null;
      renderFilters(); renderLib(true); renderNav();
    });
    var more = $('#libMore');
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting && S.libOpen && S.libRes && S.lib.shown < S.libRes.length) renderLib(false); }); }, { root: $('#lib'), rootMargin: '600px' }).observe(more);
  }
  function openDD(kind, anchor) {
    var L = S.lib, html = '';
    if (kind === 'imam') {
      var st = imStats();
      ['mk', 'md'].forEach(function (c) {
        html += '<h5>' + C[c].m + '</h5>';
        groupList(c).forEach(function (i) { html += '<button class="o' + (L.imam === i.id ? ' sel' : '') + '" data-v="' + i.id + '">' + esc(i.en) + '<span class="n">' + ((st[i.id] || {}).n || 0) + '</span></button>'; });
      });
      if (L.imam) html = '<button class="o" data-v="">Any imam</button>' + html;
    } else if (kind === 'surah') {
      var cnt = S.wc || surahCounts();
      html = '<div class="ps"><input type="search" placeholder="Find a surah" aria-label="Find a surah" data-filter></div>' + (L.surah ? '<button class="o" data-v="">Any surah</button>' : '') +
        SURAHS.map(function (s, i) { var n = i + 1, c = cnt.mk[n] + cnt.md[n]; return '<button class="o' + (L.surah === n ? ' sel' : '') + '" data-v="' + n + '" data-k="' + esc(norm(n + ' ' + s[1] + ' ' + s[2] + ' ' + s[0])) + '"><span class="num" style="color:var(--ink3);width:2.2em">' + n + '</span>' + esc(s[1]) + ' <span class="nk" lang="ar">' + esc(s[0]) + '</span><span class="n">' + c + '</span></button>'; }).join('');
    } else if (kind === 'month') {
      var months = {}; libSource().forEach(function (r) { var k = r.d.slice(0, 7); months[k] = (months[k] || 0) + 1; });
      html = (L.month ? '<button class="o" data-v="">Any month</button>' : '') + Object.keys(months).sort().reverse().map(function (k) { return '<button class="o' + (L.month === k ? ' sel' : '') + '" data-v="' + k + '">' + MONF[+k.slice(5) - 1] + ' ' + k.slice(0, 4) + '<span class="n">' + months[k] + '</span></button>'; }).join('');
    } else if (kind === 'sort') {
      html = [['new', 'Newest first'], ['old', 'Oldest first'], ['long', 'Longest first'], ['short', 'Shortest first']].map(function (o) { return '<button class="o' + (L.sort === o[0] ? ' sel' : '') + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('');
    }
    openPop(anchor, html, function (v) {
      if (kind === 'imam') L.imam = v || null;
      else if (kind === 'surah') L.surah = v ? +v : null;
      else if (kind === 'month') L.month = v || null;
      else L.sort = v;
      closePop(); renderFilters(); renderLib(true); $('#lib').scrollTop = 0;
    });
  }

  /* ================= popover / dialog / toast ================= */
  function openPop(anchor, html, onPick) {
    closePop();
    var p = document.createElement('div'); p.className = 'pop'; p.setAttribute('role', 'menu'); p.innerHTML = html;
    document.body.appendChild(p);
    var r = anchor.getBoundingClientRect(), w = p.offsetWidth, h = p.offsetHeight;
    var left = clamp(r.left, 12, window.innerWidth - w - 12), top = r.bottom + 8;
    if (top + h > window.innerHeight - 12) top = Math.max(12, r.top - h - 8);
    p.style.left = left + 'px'; p.style.top = top + 'px';
    requestAnimationFrame(function () { p.classList.add('on'); });
    p.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) onPick(b.dataset.v, b); });
    var f = $('[data-filter]', p);
    if (f) { f.addEventListener('input', function () { var q = norm(f.value); $$('[data-k]', p).forEach(function (b) { b.hidden = q && b.dataset.k.indexOf(q) < 0; }); }); if (window.innerWidth > 700) setTimeout(function () { f.focus(); }, 50); }
    S.pop = { el: p, anchor: anchor };
    setTimeout(function () { document.addEventListener('pointerdown', popOutside, true); }, 0);
  }
  function popOutside(e) { if (S.pop && !S.pop.el.contains(e.target) && !S.pop.anchor.contains(e.target)) closePop(); }
  function closePop() { if (!S.pop) return; var el = S.pop.el; S.pop = null; el.classList.remove('on'); setTimeout(function () { el.remove(); }, 220); document.removeEventListener('pointerdown', popOutside, true); }
  function dialog(title, text, acts) {
    var d = $('#dlg');
    d.innerHTML = '<h4>' + esc(title) + '</h4><p>' + esc(text) + '</p><div class="acts">' + acts.map(function (a, i) { return a.href ? '<a class="btn ' + (i ? 'ghost' : 'gold') + ' sm" href="' + esc(a.href) + '" target="_blank" rel="noopener">' + esc(a.label) + ' ' + icon('ext') + '</a>' : '<button class="btn ' + (i ? 'ghost' : 'gold') + ' sm" data-dlg="' + i + '">' + esc(a.label) + '</button>'; }).join('') + '<button class="btn ghost sm" data-dlg="x">Close</button></div>';
    d.hidden = false; $('#scrim').hidden = false;
    requestAnimationFrame(function () { d.classList.add('on'); $('#scrim').classList.add('on'); });
    d.onclick = function (e) { var b = e.target.closest('[data-dlg]'), a = e.target.closest('a'); if (a) { closeDialog(); return; } if (!b) return; var i = b.dataset.dlg; closeDialog(); if (i !== 'x' && acts[+i] && acts[+i].fn) acts[+i].fn(); };
    setTimeout(function () { var f = $('.btn', d); if (f) f.focus(); }, 60);
  }
  function closeDialog() { var d = $('#dlg'); if (d.hidden) return; d.classList.remove('on'); if (!S.sheetOpen) $('#scrim').classList.remove('on'); setTimeout(function () { d.hidden = true; if (!S.sheetOpen) $('#scrim').hidden = true; }, 300); }
  var toastT = 0;
  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('on'); }, 2600); }

  /* ================= imam sheet ================= */
  function openImam(id) {
    var i = IM[id]; if (!i) return;
    var st = S.loaded ? imStats()[id] : null;
    var recs = S.all.filter(function (r) { return r.im.indexOf(id) >= 0; });
    var sc = {}; recs.forEach(function (r) { var seen = {}; (r.s || []).forEach(function (x) { if (seen[x[0]]) return; seen[x[0]] = 1; sc[x[0]] = (sc[x[0]] || 0) + 1; }); });
    var topS = Object.keys(sc).sort(function (a, b) { return sc[b] - sc[a]; }).slice(0, 8);
    var src = i.src ? '<p class="src">Source: <a href="' + esc(i.src[1]) + '" target="_blank" rel="noopener">' + esc(i.src[0]) + ' ' + icon('ext') + '</a></p>' : '';
    var role = i.now ? (i.since ? 'Imam of ' + C[i.c].m + ' since ' + i.since + ' AH' : 'Imam of ' + C[i.c].m) : 'Earlier imam of ' + C[i.c].m;
    var kp = st ? '<div class="kpis"><div><b class="num">' + fmtNum(st.n) + '</b><span>prayers this year</span></div><div><b class="num">' + Math.round(st.t / 3600) + '</b><span>hours of recitation</span></div><div><b>' + esc(st.last ? fmtDate(st.last.d, { wd: false }) : '—') + '</b><span>latest recording</span></div></div>' : (i.now && !S.loaded ? '<p class="src">Loading this year’s recordings…</p>' : '');
    var ph = !!store('ph:' + id);
    $('#sheetIn').innerHTML = '<div class="sheet-close"><button class="icon-btn" data-act="sheet-close" aria-label="Close">' + icon('x') + '</button></div>' +
      '<div class="prof-hero"><div class="frame">' + archPhoto(id) + RIM + '</div><div><span class="tag ' + i.c + '">' + C[i.c].m + '</span><h3 id="sheetH">Sheikh ' + esc(i.en) + '</h3><span class="nk" lang="ar">' + esc(i.ar) + '</span><div class="role">' + esc(role) + '</div></div></div>' +
      '<p class="prof-line">' + esc(i.line) + '</p>' + src + kp +
      (topS.length ? '<div class="sh">Most recited this year</div><div class="chips">' + topS.map(function (n) { return '<button class="chip" data-libimsurah="' + id + ':' + n + '">' + esc(sName(+n)) + ' <span class="n">' + sc[n] + '</span></button>'; }).join('') + '</div>' : '') +
      (recs.length ? '<div class="sh">Latest recordings</div><div class="rows">' + recs.slice(0, 6).map(function (r) { return rowHtml(r, 'imam'); }).join('') + '</div>' : '') +
      '<div class="prof-actions">' + (recs.length ? '<button class="btn gold sm" data-libimam="' + id + '">All ' + fmtNum(recs.length) + ' recordings ' + icon('arrow') + '</button>' : '') +
      (labUrl(i) ? '<a class="btn ghost sm" href="' + esc(labUrl(i)) + '" target="_blank" rel="noopener">On haramain.info ' + icon('ext') + '</a>' : '') +
      (axFor(id) ? '<a class="btn ghost sm" href="#album-' + axFor(id) + '">' + icon('queue') + 'Complete Quran in the archive</a>' : '') + '</div>';
    showSheet(true);
    markPlaying();
  }
  function showSheet(on) {
    var sh = $('#sheet'), sc = $('#scrim');
    if (on) {
      if (!S.sheetOpen) S.lastFocus = document.activeElement;
      S.sheetOpen = true; sh.hidden = false; sc.hidden = false; sh.scrollTop = 0; document.body.classList.add('sheet-open');
      requestAnimationFrame(function () { requestAnimationFrame(function () { sh.classList.add('on'); sc.classList.add('on'); }); });
      document.body.classList.add('locked');
      setTimeout(function () { var b = $('[data-act=sheet-close]', sh); if (b) b.focus({ preventScroll: true }); }, 80);
    } else if (S.sheetOpen) {
      S.sheetOpen = false; sh.classList.remove('on'); sc.classList.remove('on'); document.body.classList.remove('sheet-open');
      setTimeout(function () { if (!S.sheetOpen) { sh.hidden = true; sc.hidden = true; } }, 620);
      if (!S.libOpen && !S.npOpen) document.body.classList.remove('locked');
      if (S.lastFocus && S.lastFocus.focus) try { S.lastFocus.focus({ preventScroll: true }); } catch (e) { }
    }
  }

  /* ================= portraits: local preview ================= */
  var phTarget = null;
  function pickPhoto(id) { phTarget = id; $('#phFile').value = ''; $('#phFile').click(); }
  function onPhoto(e) {
    var f = e.target.files && e.target.files[0]; if (!f || !phTarget) return;
    var id = phTarget, img = new Image(), url = URL.createObjectURL(f);
    img.onload = function () {
      var W = 600, H = 780, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var s = Math.max(W / img.width, H / img.height), w = img.width * s, h = img.height * s;
      cv.getContext('2d').drawImage(img, (W - w) / 2, Math.min(0, (H - h) * .3), w, h);
      var data = cv.toDataURL('image/jpeg', .82);
      URL.revokeObjectURL(url);
      if (store('ph:' + id, data) === null && !store('ph:' + id)) toast('This browser would not keep the portrait');
      refreshPortraits(id);
      toast('Portrait added on this device only');
    };
    img.src = url;
  }
  function refreshPortraits(id) {
    renderArcade(S.imGroup || S.city); renderLatest(); renderWeek();
    if (S.sheetOpen && location.hash === '#imam-' + id) openImam(id);
    updatePlayerUI(true);
  }

  /* ================= player ================= */
  var audio = new Audio(); audio.preload = 'none';
  var ART_CACHE = {};
  function cur() { var q = S.queue[S.qi]; if (!q) return null; var r = rec(q.id); return r ? { r: r, p: r.parts[q.pi], pi: q.pi } : null; }
  function playRecord(id, pi, ctx) {
    var r = rec(id); if (!r) return;
    var pis = playable(r);
    if (!pis.length) { unavailable(r); return; }
    if (pi === undefined || pi === '' || pis.indexOf(+pi) < 0) pi = pis[0]; else pi = +pi;
    var c = cur();
    if (c && c.r.id === id && c.pi === pi) { toggle(); return; }
    var q = [];
    pis.forEach(function (i) { if (i >= pi) q.push({ id: id, pi: i }); });
    var list = ctxList(ctx, r);
    var idx = list.indexOf(r);
    if (idx >= 0) list.slice(idx + 1).forEach(function (x) { playable(x).forEach(function (i) { q.push({ id: x.id, pi: i }); }); });
    S.queue = q.slice(0, 200); load(0, true);
  }
  function ctxList(ctx, r) {
    if (ctx === 'ax') return [];
    if (ctx === 'week') { var w = []; weekDays().forEach(function (d) { d.recs.slice().reverse().forEach(function (x) { w.push(x); }); }); return w; }
    if (ctx === 'lib' || ctx === 'flat') return S.libRes || [];
    if (ctx === 'imam') return S.all.filter(function (x) { return r.im.some(function (i) { return x.im.indexOf(i) >= 0; }); });
    return S.all.filter(function (x) { return x.c === r.c; });
  }
  function load(i, autoplay) {
    S.qi = i; var c = cur(); if (!c) return;
    audio.src = srcOf(c.p); audio.playbackRate = S.speed;
    if (autoplay) {
      var pr = audio.play(); if (pr && pr.catch) pr.catch(function (err) { if (err && err.name !== 'AbortError') toast('Tap play to start listening'); });
    }
    updatePlayerUI(true); mediaSession(c);
    $('#mini').hidden = false; requestAnimationFrame(function () { $('#mini').classList.add('on'); });
  }
  function toggle() { if (!cur()) return; if (audio.paused) { var pr = audio.play(); if (pr && pr.catch) pr.catch(function () { }); } else audio.pause(); }
  function next() { if (S.qi < S.queue.length - 1) load(S.qi + 1, true); else { audio.pause(); toast('End of the queue'); } }
  function prev() { if (audio.currentTime > 4 || S.qi === 0) { audio.currentTime = 0; return; } load(S.qi - 1, true); }
  function seek(d) { if (!isFinite(audio.duration)) return; audio.currentTime = clamp(audio.currentTime + d, 0, audio.duration - .2); }
  function unavailable(r) {
    var p = r.parts[0];
    dialog('Full recording on haramain.info', 'This preview carries two-minute excerpts of ' + BOOT.stats.previews + ' recent and featured prayers. On the live site every recording streams in full, like this one (' + fmtT(totalT(r)) + ').', [
      { label: 'Open the recording', href: mp3Url(p) },
      { label: 'Play the latest preview', fn: function () { var l = latestFor(r.c); if (l) playRecord(l.id); } }
    ]);
  }
  function mediaSession(c) {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = c.r.ax ? new MediaMetadata({ title: axTrack(c.p), artist: axWho(c.r.ax, c.p), album: axTitle(c.r.ax) + ' · Haramain Info', artwork: [{ src: artwork(c), sizes: '512x512', type: 'image/png' }] })
        : new MediaMetadata({ title: recTitle(c.r) + ' · ' + C[c.r.c].m, artist: 'Sheikh ' + imName(c.p.im || c.r.im[0]), album: 'Haramain Info · ' + fmtDate(c.r.d, { y: true }), artwork: [{ src: artwork(c), sizes: '512x512', type: 'image/png' }] });
      var ms = navigator.mediaSession;
      ms.setActionHandler('play', function () { audio.play(); });
      ms.setActionHandler('pause', function () { audio.pause(); });
      ms.setActionHandler('previoustrack', prev);
      ms.setActionHandler('nexttrack', next);
      ms.setActionHandler('seekbackward', function () { seek(-15); });
      ms.setActionHandler('seekforward', function () { seek(15); });
      try { ms.setActionHandler('seekto', function (d) { if (d.seekTime != null) audio.currentTime = d.seekTime; }); } catch (e) { }
    } catch (e) { }
  }
  function artwork(c) {
    var imId = c.p.im || c.r.im[0], key = c.r.c + imId;
    if (ART_CACHE[key]) return ART_CACHE[key];
    var cv = document.createElement('canvas'); cv.width = cv.height = 512; var x = cv.getContext('2d'); if (c.r.ax && !IM[imId]) key = 'ax' + c.r.ax.id;
    if (ART_CACHE[key]) return ART_CACHE[key];
    var g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, c.r.c === 'mk' ? '#14214a' : '#0e3524'); g.addColorStop(1, c.r.c === 'mk' ? '#050914' : '#03100a');
    x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    x.strokeStyle = '#e3b65a'; x.lineWidth = 3; x.beginPath();
    var L = 136, T = 66, W = 240, H = 380; x.moveTo(L, T + H); x.lineTo(L, T + H * .46); x.bezierCurveTo(L, T + H * .25, L + W * .2, T + H * .1, L + W / 2, T); x.bezierCurveTo(L + W * .8, T + H * .1, L + W, T + H * .25, L + W, T + H * .46); x.lineTo(L + W, T + H); x.stroke();
    x.fillStyle = '#f3d08a'; x.textAlign = 'center'; x.font = '700 40px Alexandria, "Noto Naskh Arabic", sans-serif';
    try { x.direction = 'rtl'; } catch (e) { }
    x.fillText((IM[imId] || {}).arS || (c.r.ax ? axAr(c.r.ax) : ''), 256, 330);
    x.direction = 'ltr'; x.fillStyle = 'rgba(244,239,230,.75)'; x.font = '800 26px "Host Grotesk", sans-serif'; x.fillText('Haramain Info', 256, 486);
    return (ART_CACHE[key] = cv.toDataURL('image/png'));
  }
  function updatePlayerUI(full) {
    var c = cur(); if (!c) return;
    var r = c.r, p = c.p, imId = p.im || r.im[0];
    var dur = isFinite(audio.duration) && audio.duration ? audio.duration : (p.pt || p.t || 0), t = audio.currentTime || 0;
    $('#miniP').style.width = (dur ? t / dur * 100 : 0) + '%';
    $('#npCur').textContent = fmtT(t); $('#npDur').textContent = fmtT(dur);
    var playing = !audio.paused;
    $$('[data-act=toggle]').forEach(function (b) { b.innerHTML = icon(playing ? 'pause' : 'play', 'f'); b.setAttribute('aria-label', playing ? 'Pause' : 'Play'); });
    drawWave();
    if (!full) return;
    if (r.ax) { axPlayerUI(r, p); return; }
    $('#miniArt').innerHTML = portrait(imId);
    $('#miniT').textContent = recTitle(r) + ' · ' + C[r.c].en;
    $('#miniS').textContent = 'Sheikh ' + imName(imId) + (p.l ? ' · ' + p.l : '');
    $('#npArt').innerHTML = '<div class="frame" style="position:absolute;inset:0">' + archPhoto(imId) + RIM + '</div>';
    $('#npT').textContent = recTitle(r);
    $('#npWho').innerHTML = 'Sheikh ' + esc(imName(imId)) + (p.l ? ' · ' + esc(p.l) : '') + '<span class="nk" lang="ar">' + esc((IM[imId] || {}).ar || '') + '</span>';
    $('#npWhen').textContent = C[r.c].m + ' · ' + fmtDate(r.d, { full: true, y: true }) + (r.n ? ', evening · Night ' + r.n + ' of Ramadan ' + r.h[2] : ' · ' + fmtH(r.h));
    var chips = (r.s || []).length ? surahText(r).split(', ').slice(0, 8).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') : (r.st ? '<span class="chip">' + esc(r.st) + '</span>' : '');
    $('#npSur').innerHTML = chips;
    var ext = '';
    if (r.yt) ext += '<button class="chip" data-watch="' + r.id + '">' + icon('film') + 'Watch the video</button>';
    ext += '<a class="chip" href="' + esc(mp3Url(p)) + '" target="_blank" rel="noopener">' + icon('down') + 'Full MP3 ' + icon('ext') + '</a>';
    ext += '<a class="chip" href="' + esc(postUrl(r)) + '" target="_blank" rel="noopener">Post ' + icon('ext') + '</a>';
    $('#npLinks').innerHTML = ext;
    $('#npNote').textContent = REMOTE_OK ? '' : 'Preview: the first two minutes' + (p.t ? ' of ' + fmtT(p.t) : '') + '. The live site streams the full recording.';
    $('#npSpeed').textContent = S.speed + '×';
    renderQueue();
    markPlaying();
    S.peaks = p.pk ? p.pk.split('').map(function (ch) { return '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_-'.indexOf(ch) / 63; }) : null;
    drawWave();
  }
  function renderQueue() {
    var q = $('#npQueue');
    q.innerHTML = '<div class="sh" style="margin:6px 0 6px">Up next</div>' + S.queue.slice(S.qi, S.qi + 24).map(function (it, k) {
      var r = rec(it.id), p = r.parts[it.pi];
      var l1 = r.ax ? axTrack(p) : recTitle(r) + ' · ' + C[r.c].en, l2 = r.ax ? axTitle(r.ax) + ' · ' + C[r.c].en : imName(p.im || r.im[0]) + ' · ' + fmtDate(r.d);
      return '<button class="q' + (k === 0 ? ' cur' : '') + '" data-qi="' + (S.qi + k) + '"><span class="qa">' + (k === 0 ? icon('eqi') : k) + '</span><span><b>' + esc(l1) + '</b><br><span>' + esc(l2) + '</span></span><span class="num">' + fmtT(p.pt || p.t) + '</span></button>';
    }).join('');
  }
  function markPlaying() {
    var c = cur(), id = c && c.r.id, pi = c && c.pi;
    $$('[data-play]').forEach(function (b) {
      var on = b.dataset.play === id && (b.dataset.pi === undefined || b.dataset.pi === '' || +b.dataset.pi === pi);
      var host = b.closest('.slot,.rowx,.part,.axt') || b;
      host.classList.toggle('playing', !!on);
    });
  }
  function drawWave() {
    var cv = $('#npWave canvas'); if (!cv || !S.npOpen) return;
    var w = cv.clientWidth, h = cv.clientHeight, pr = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(w * pr)) { cv.width = Math.round(w * pr); cv.height = Math.round(h * pr); }
    var x = cv.getContext('2d'); x.setTransform(pr, 0, 0, pr, 0, 0); x.clearRect(0, 0, w, h);
    var dur = isFinite(audio.duration) && audio.duration ? audio.duration : 1, f = (audio.currentTime || 0) / dur;
    var csn = getComputedStyle($('#np')), gold = csn.getPropertyValue('--goldbg').trim() || '#e3b65a', dim = csn.getPropertyValue('--wave').trim() || 'rgba(244,239,230,.26)';
    if (!S.peaks) { x.fillStyle = dim; x.fillRect(0, h / 2 - 1, w, 2); x.fillStyle = gold; x.fillRect(0, h / 2 - 1, w * f, 2); return; }
    var n = Math.min(S.peaks.length, Math.floor(w / 4)), bw = w / n;
    for (var i = 0; i < n; i++) {
      var v = S.peaks[Math.floor(i / n * S.peaks.length)], bh = Math.max(2, v * (h - 6));
      x.fillStyle = (i + .5) / n <= f ? gold : dim;
      var y = (h - bh) / 2; x.beginPath(); if (x.roundRect) x.roundRect(i * bw + 1, y, Math.max(1.5, bw - 2), bh, 1.5); else x.rect(i * bw + 1, y, Math.max(1.5, bw - 2), bh); x.fill();
    }
  }
  function bindWave() {
    var wv = $('#npWave'), down = false;
    function at(e) { var r = wv.getBoundingClientRect(); var f = clamp((e.clientX - r.left) / r.width, 0, 1); if (isFinite(audio.duration)) { audio.currentTime = f * audio.duration; drawWave(); } }
    wv.addEventListener('pointerdown', function (e) { down = true; wv.setPointerCapture(e.pointerId); at(e); });
    wv.addEventListener('pointermove', function (e) { if (down) at(e); });
    wv.addEventListener('pointerup', function () { down = false; });
    wv.setAttribute('role', 'slider'); wv.setAttribute('tabindex', '0'); wv.setAttribute('aria-label', 'Seek');
    wv.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') seek(5); if (e.key === 'ArrowLeft') seek(-5); });
  }
  var lvlRaf = 0;
  function levelLoop() {
    lvlRaf = 0;
    if (audio.paused || !window.HScene) { if (window.HScene) HScene.setLevel(0); return; }
    var lv = 0;
    if (S.peaks && isFinite(audio.duration) && audio.duration) {
      var f = audio.currentTime / audio.duration, k = f * (S.peaks.length - 1), i = Math.floor(k), t = k - i;
      lv = (S.peaks[i] || 0) * (1 - t) + (S.peaks[i + 1] || 0) * t;
    } else lv = .45 + .25 * Math.sin(performance.now() / 380);
    HScene.setLevel(lv * .95);
    if (S.npOpen) drawWave();
    lvlRaf = requestAnimationFrame(levelLoop);
  }
  function bindAudio() {
    audio.addEventListener('play', function () { S.playing = true; updatePlayerUI(false); markPlaying(); document.body.classList.remove('paused'); if (!lvlRaf) lvlRaf = requestAnimationFrame(levelLoop); if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing'; });
    audio.addEventListener('pause', function () { S.playing = false; updatePlayerUI(false); document.body.classList.add('paused'); if (window.HScene) HScene.setLevel(0); if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused'; });
    audio.addEventListener('timeupdate', function () { updatePlayerUI(false); if (S.sleepAt && Date.now() > S.sleepAt) { audio.pause(); S.sleepAt = 0; toast('Sleep timer: paused'); } });
    audio.addEventListener('loadedmetadata', function () { updatePlayerUI(false); });
    audio.addEventListener('ended', function () { if (S.sleepEnd) { S.sleepEnd = false; toast('Sleep timer: stopped after this recording'); return; } next(); });
    audio.addEventListener('error', function () {
      if (!audio.src) return; var c = cur();
      if (c && c.p.pv && audio.src.indexOf(c.p.pv) < 0) { audio.src = c.p.pv; var pr = audio.play(); if (pr && pr.catch) pr.catch(function () { }); toast('Playing the two-minute preview'); return; }
      toast('This recording could not be played');
    });
    audio.addEventListener('loadedmetadata', function () { if (S.pendingSeek) { try { audio.currentTime = Math.min(S.pendingSeek, (audio.duration || 1e9) - 1); } catch (e) { } S.pendingSeek = 0; } });
  }
  function showNP(on) {
    var np = $('#np');
    if (on === S.npOpen) return;
    S.npOpen = on;
    if (on) {
      S.lastFocusNP = document.activeElement;
      np.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { np.classList.add('on'); drawWave(); }); });
      document.body.classList.add('locked', 'np-open'); updatePlayerUI(true);
      setTimeout(function () { var b = $('[data-act=np-close]'); if (b) b.focus({ preventScroll: true }); }, 80);
    } else {
      np.classList.remove('on'); document.body.classList.remove('np-open'); setTimeout(function () { if (!S.npOpen) np.hidden = true; }, 600);
      if (!S.libOpen && !S.sheetOpen) document.body.classList.remove('locked');
      if (S.lastFocusNP && S.lastFocusNP.focus) try { S.lastFocusNP.focus({ preventScroll: true }); } catch (e) { }
    }
    sceneCheck();
  }

  /* ================= video: the cinema and the theater ================= */
  var SBN = 30, SBC = 6, SBR = 5, W = { sel: null, startAt: 0, scrubT: 0 };
  function vidDur(r) { return (r.v && r.v[0]) || totalT(r); }
  function posterUrl(r, hd) {
    if (r.v) return VID + r.yt + (hd && r.v[2] ? '-hd' : '') + '.jpg';
    if (REMOTE_OK && r.yt) return 'https://i.ytimg.com/vi/' + r.yt + (hd ? '/maxresdefault.jpg' : '/mqdefault.jpg');
    if (r.yt && !r.v) return 'https://i.ytimg.com/vi/' + r.yt + '/mqdefault.jpg';
    return '';
  }
  function spriteUrl(r) { return r.v && r.v[1] ? VID + r.yt + '-sb.jpg' : ''; }
  function frameBg(k) { var x = k % SBC, y = Math.floor(k / SBC); return (x / (SBC - 1) * 100).toFixed(3) + '% ' + (y / (SBR - 1) * 100).toFixed(3) + '%'; }
  function thumbBg(r) {
    if (REMOTE_OK && r.yt) return 'background-image:url(https://i.ytimg.com/vi/' + r.yt + '/mqdefault.jpg);background-size:cover;background-position:center';
    if (r.tb == null) return '';
    var a = Math.floor(r.tb / 100), k = r.tb % 100;
    return 'background-image:url(' + VID + 'at' + a + '.jpg);background-size:1000% 1000%;background-position:' + ((k % 10) / 9 * 100).toFixed(3) + '% ' + (Math.floor(k / 10) / 9 * 100).toFixed(3) + '%';
  }
  function ytAt(r, t) { return 'https://www.youtube.com/watch?v=' + r.yt + (t ? '&t=' + Math.floor(t) + 's' : ''); }
  function embedUrl(r, t) { return 'https://www.youtube-nocookie.com/embed/' + r.yt + '?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1' + (t ? '&start=' + Math.floor(t) : '') + '&origin=' + encodeURIComponent(location.origin); }
  function firstIm(r) { return (r.parts[0] && r.parts[0].im) || r.im[0]; }
  function vidList(c) {
    var out = [], seen = {}, wk = wkRange();
    function add(r) { if (!r || !r.yt || r.c !== c || seen[r.yt] || !(r.v || REMOTE_OK)) return; seen[r.yt] = 1; out.push(r); }
    var fresh = LIVE.list.filter(function (r) { return r.c === c; });
    S.all.forEach(function (r) { if (r.yt && r.c === c && r.d >= wk[0]) fresh.push(r); });
    fresh.sort(function (a, b) { if (a.d !== b.d) return a.d < b.d ? 1 : -1; if (a.pub && b.pub) return a.pub < b.pub ? 1 : -1; return (PORDER[b.p] || 0) - (PORDER[a.p] || 0); });
    fresh.forEach(add);
    (BOOT.vids || []).forEach(function (id) { add(rec(id)); });
    return out;
  }
  function whoOf(r) { var n = imName(firstIm(r)); return n ? 'Sheikh ' + n : r.who ? 'Sheikh ' + r.who : C[r.c].m; }
  function vcHtml(r) {
    var imId = firstIm(r), wk = wkRange(), old = r.d < wk[0];
    return '<button class="vc" role="listitem" data-vsel="' + r.id + '" aria-label="' + esc(recTitle(r) + ', ' + C[r.c].en + ', ' + fmtDate(r.d, { full: true, y: true }) + ', Sheikh ' + imName(imId) + ', video ' + fmtT(vidDur(r))) + '">' +
      '<span class="th" style="background-image:url(' + esc(posterUrl(r)) + ')"' + (spriteUrl(r) ? ' data-sb="' + spriteUrl(r) + '"' : '') + '><span class="sp"></span><span class="bar"></span>' + (vidDur(r) ? '<span class="dur">' + fmtT(vidDur(r)) + '</span>' : (r === LIVE.list[0] ? '<span class="dur new">New</span>' : '')) + '</span>' +
      '<span class="tx"><b>' + esc(recTitle(r)) + ' · ' + esc(fmtDate(r.d, { wd: !old, y: old })) + '</b><span class="im">' + esc(whoOf(r)) + '</span><span>' + esc(surahText(r, true) || C[r.c].m) + '</span></span></button>';
  }
  function renderWatch() {
    var list = vidList(S.city), host = $('#reel'), scr = $('#screen');
    if (!host) return;
    W.list = list;
    if (!list.length) { scr.innerHTML = ''; host.innerHTML = ''; return; }
    var cand = W.user && W.sel && rec(W.sel), sel = cand && cand.c === S.city && list.indexOf(cand) >= 0 ? cand : list[0];
    setScreen(sel, true);
    renderVGrid();
  }
  function renderReel(sel) {
    var list = W.list || [], host = $('#reel'); if (!host) return;
    host.innerHTML = list.filter(function (r) { return r !== sel; }).slice(0, 4).map(vcHtml).join('');
    var n = $('#reelN'); if (n) n.textContent = list.length + ' videos';
  }
  function renderVGrid() {
    var g = $('#vgrid'), w = $('#vgridWrap'); if (!g || w.hidden) return;
    var l = W.list || []; W.vn = W.vn || 12;
    g.innerHTML = l.slice(0, W.vn).map(vcHtml).join('');
    $('#vgMore').hidden = W.vn >= l.length;
    $$('#vgrid .vc').forEach(function (b) { b.classList.toggle('sel', b.dataset.vsel === W.sel); });
  }
  function toggleVGrid() {
    var w = $('#vgridWrap'), b = $('[data-act=vmore]'), on = w.hidden;
    w.hidden = !on; b.setAttribute('aria-expanded', String(on)); $('span', b).textContent = on ? 'Hide the list' : 'All videos';
    if (on) { W.vn = 12; renderVGrid(); w.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }
  }
  function setScreen(r, instant) {
    if (!r) return;
    W.sel = r.id;
    var el = $('#screen'), imId = firstIm(r), sb = spriteUrl(r), isLatest = vidList(r.c)[0] === r;
    el.innerHTML = '<img class="poster" src="' + esc(posterUrl(r, true)) + '" alt="" decoding="async" onload="if(this.naturalWidth<200&&!this.dataset.f){this.dataset.f=1;this.src=this.src.replace(\'maxresdefault\',\'hqdefault\')}">' +
      '<div class="scr-info"><div class="k"><span class="tag ' + r.c + '">' + (isLatest ? 'Latest' : esc(C[r.c].en)) + '</span>' + esc(fmtDate(r.d, { full: true, y: true })) + (r.h ? ' · ' + esc(fmtH(r.h)) : '') + '</div><div class="t">' + esc(recTitle(r)) + ' <span class="at">at ' + esc(C[r.c].m) + '</span></div>' +
      '<div class="scr-who">' + avatar(imId) + '<span>' + esc(whoOf(r)) + '</span></div><div class="s">' + esc(surahText(r, true)) + '</div></div>' +
      '<button class="scr-play" data-watch="' + r.id + '" aria-label="' + esc('Watch ' + recTitle(r) + ', ' + C[r.c].en + ', ' + fmtDate(r.d, { full: true })) + '"><span class="c">' + icon('play', 'f') + '</span><span><b>Watch</b>' + (vidDur(r) ? '<small class="num">' + fmtT(vidDur(r)) + '</small>' : '') + '</span></button>' +
      (sb ? '<div class="peek" aria-hidden="true" style="background-image:url(' + sb + ')"><b>0:00</b></div><div class="scrub" aria-hidden="true"><i></i></div><span class="hint" aria-hidden="true">Move across to look through the prayer</span>' : '');
    el.dataset.id = r.id;
    el.classList.remove('scrubbing');
    if (!instant && !RM) { el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap'); }
    renderReel(r); $$('#vgrid .vc').forEach(function (b) { b.classList.toggle('sel', b.dataset.vsel === r.id); });
  }
  function bindWatch() {
    var sc = $('#screen'), reel = $('#reel'), drag = null;
    if (!sc) return;
    function scrubAt(e) {
      var r = rec(sc.dataset.id), pk = $('.peek', sc); if (!r || !pk) return;
      var b = sc.getBoundingClientRect(), f = clamp((e.clientX - b.left) / b.width, 0, .999);
      pk.style.backgroundPosition = frameBg(Math.floor(f * SBN));
      var pw = pk.offsetWidth || 220;
      pk.style.left = clamp(e.clientX - b.left, pw / 2 + 12, b.width - pw / 2 - 12) + 'px';
      W.scrubT = f * vidDur(r);
      pk.querySelector('b').textContent = fmtT(W.scrubT);
      $('.scrub i', sc).style.width = (f * 100).toFixed(2) + '%';
      sc.classList.add('scrubbing');
    }
    sc.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'mouse') { if (!e.target.closest('.scr-play')) scrubAt(e); else sc.classList.remove('scrubbing'); return; }
      if (drag) { if (Math.abs(e.clientX - drag.x) > 8) drag.moved = true; if (drag.moved) scrubAt(e); }
    });
    sc.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') sc.classList.remove('scrubbing'); });
    sc.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') drag = { x: e.clientX, moved: false }; });
    function endDrag() { if (!drag) return; var moved = drag.moved; drag = null; if (moved) { sc._skip = true; setTimeout(function () { sc.classList.remove('scrubbing'); }, 1400); } }
    sc.addEventListener('pointerup', endDrag);
    sc.addEventListener('pointercancel', function () { drag = null; sc.classList.remove('scrubbing'); });
    sc.addEventListener('click', function (e) {
      if (sc._skip) { sc._skip = false; return; }
      if (e.target.closest('[data-watch]') || !sc.dataset.id) return;
      var b = sc.getBoundingClientRect();
      W.startAt = sc.classList.contains('scrubbing') && e.clientY > b.bottom - b.height * .2 ? W.scrubT : 0;
      go('#watch-' + sc.dataset.id);
    });
    function thumbScrub(host) {
      host.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var th = e.target.closest('.th');
        $$('.th.scr', host).forEach(function (x) { if (x !== th) x.classList.remove('scr'); });
        if (!th || !th.dataset.sb) return;
        var b = th.getBoundingClientRect(), f = clamp((e.clientX - b.left) / b.width, 0, .999), sp = th.querySelector('.sp');
        if (!sp.style.backgroundImage) sp.style.backgroundImage = 'url(' + th.dataset.sb + ')';
        sp.style.backgroundPosition = frameBg(Math.floor(f * SBN));
        th.querySelector('.bar').style.width = (f * 100).toFixed(2) + '%';
        th.classList.add('scr');
      });
      host.addEventListener('pointerleave', function () { $$('.th.scr', host).forEach(function (x) { x.classList.remove('scr'); }); });
    }
    thumbScrub(reel); thumbScrub($('#tvMore')); if ($('#vgrid')) thumbScrub($('#vgrid'));
    window.addEventListener('message', function (e) {
      var o = String(e.origin || '').replace(/^https?:\/\//, '').replace(/^www\./, '');
      if (!/^youtube(-nocookie)?\.com$/.test(o)) return;
      var d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
      if (d && d.event === 'infoDelivery' && d.info) {
        if (typeof d.info.currentTime === 'number') S.tvTime = d.info.currentTime;
        if (d.info.playerState === 1 && !audio.paused) audio.pause();
      }
    });
  }
  function ytCmd(func, args) { var f = $('#tvScreen iframe'); if (f && f.contentWindow) try { f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), '*'); } catch (e) { } }
  function openWatch(id, keep) {
    var r = rec(id); if (!r || !r.yt) return;
    var same = S.tvOpen && S.tvId === id;
    S.tvId = id; S.tvTime = 0;
    var imId = firstIm(r), sb = spriteUrl(r), dur = vidDur(r), t0 = W.startAt || 0; W.startAt = 0;
    var scr = $('#tvScreen'), poster = posterUrl(r, true);
    if (!(same && keep)) {
      if (REMOTE_OK) {
        scr.classList.add('live');
        scr.innerHTML = '<iframe src="' + esc(embedUrl(r, t0)) + '" title="' + esc(recTitle(r) + ', ' + C[r.c].m + ', ' + fmtDate(r.d, { full: true, y: true })) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
        var fr = $('iframe', scr);
        fr.addEventListener('load', function () { try { fr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*'); } catch (x) { } });
        if (!audio.paused) audio.pause();
      } else {
        scr.classList.remove('live');
        scr.innerHTML = (poster ? '<img class="poster" src="' + esc(poster) + '" alt="">' : '') +
          '<a class="tv-cta" href="' + esc(ytAt(r, t0)) + '" target="_blank" rel="noopener"><span class="big">' + icon('play', 'f') + '</span><b>Play on YouTube' + (t0 ? ' from ' + fmtT(t0) : '') + '</b><span>On haramain.info the video plays right here. This preview can’t embed YouTube, so it opens in a new tab.</span></a>';
      }
    }
    $('#tvMom').innerHTML = sb ? '<div class="mh">Moments from this prayer<span>' + (REMOTE_OK ? 'Tap one to jump there' : 'Tap one to watch from there') + '</span></div><div class="moments">' + [1, 4, 7, 10, 13, 16, 19, 22, 25, 28].map(function (k) {
      var t = (k + .5) / SBN * dur;
      return '<a class="mo" href="' + esc(ytAt(r, t)) + '" target="_blank" rel="noopener" data-seek="' + Math.floor(t) + '" style="background-image:url(' + sb + ');background-position:' + frameBg(k) + '" aria-label="Watch from ' + fmtT(t) + '"><span>' + fmtT(t) + '</span></a>';
    }).join('') + '</div>' : '';
    var chips = (r.s || []).length ? surahText(r).split(', ').slice(0, 8).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') : (r.st ? '<span class="chip">' + esc(r.st) + '</span>' : '');
    $('#tvInfo').innerHTML = '<span class="tag ' + r.c + '">' + esc(C[r.c].m) + '</span><h3>' + esc(recTitle(r)) + '</h3>' +
      '<div class="who">' + avatar(imId) + '<span><b>' + esc(whoOf(r)) + '</b><span class="nk" lang="ar">' + esc((IM[imId] || {}).ar || '') + '</span></span></div>' +
      '<div class="when">' + esc(fmtDate(r.d, { full: true, y: true })) + (r.n ? ' · Night ' + r.n + ' of Ramadan ' + r.h[2] : (r.h ? ' · ' + esc(fmtH(r.h)) : '')) + (dur ? ' · <span class="num">' + fmtT(dur) + '</span>' : '') + '</div>' +
      '<div class="np-sur">' + chips + '</div>';
    var pis = playable(r);
    $('#tvActs').innerHTML = (pis.length ? '<button class="btn gold sm" data-tvlisten="' + r.id + '">' + icon('ears') + (REMOTE_OK ? 'Listen instead' : 'Listen to the preview') + '</button>' : '') +
      '<a class="btn ghost sm" href="' + esc(ytAt(r)) + '" target="_blank" rel="noopener">' + icon('yt') + 'YouTube ' + icon('ext') + '</a>' +
      '<button class="btn ghost sm" data-act="tv-link">' + icon('link') + 'Copy link</button>';
    $('#tvNote').textContent = REMOTE_OK ? '' : 'The stills and moments come from the video itself.';
    var more = vidList(r.c).filter(function (x) { return x.id !== r.id; });
    if (more.length < 6) more = more.concat(vidList(r.c === 'mk' ? 'md' : 'mk').slice(0, 6 - more.length));
    $('#tvMore').innerHTML = more.slice(0, 10).map(vcHtml).join('');
    $('#tv').setAttribute('aria-label', 'Watch: ' + recTitle(r) + ', ' + C[r.c].m);
    showTV(true);
    if (!same) $('#tv').scrollTop = 0;
  }
  function showTV(on) {
    var tv = $('#tv');
    if (on === S.tvOpen) return;
    S.tvOpen = on;
    if (on) {
      S.lastFocusTV = document.activeElement;
      tv.hidden = false; tv.scrollTop = 0;
      requestAnimationFrame(function () { requestAnimationFrame(function () { tv.classList.add('on'); }); });
      document.body.classList.add('locked', 'tv-open');
      setTimeout(function () { var b = $('[data-act=tv-close]'); if (b) b.focus({ preventScroll: true }); }, 80);
    } else {
      tv.classList.remove('on'); document.body.classList.remove('tv-open');
      setTimeout(function () { if (!S.tvOpen) { tv.hidden = true; $('#tvScreen').innerHTML = ''; } }, 520);
      if (!S.libOpen && !S.sheetOpen && !S.npOpen) document.body.classList.remove('locked');
      if (S.lastFocusTV && S.lastFocusTV.focus) try { S.lastFocusTV.focus({ preventScroll: true }); } catch (e) { }
    }
    sceneCheck();
  }
  function tvListen(id) {
    var t = REMOTE_OK ? S.tvTime : 0;
    try { history.replaceState(null, '', '#now'); } catch (e) { }
    showTV(false);
    var c = cur();
    if (!(c && c.r.id === id)) playRecord(id, undefined, 'video'); else if (audio.paused) toggle();
    if (t > 3) { if (isFinite(audio.duration) && audio.duration) audio.currentTime = Math.min(t, audio.duration - 1); else S.pendingSeek = t; }
    route();
  }

  /* ================= light and dark ================= */
  function curMode() { return document.documentElement.dataset.mode === 'light' ? 'light' : 'dark'; }
  function applyMode(m) {
    var d = document.documentElement;
    d.classList.add('no-tt'); d.dataset.mode = m;
    if (window.HScene && HScene.setMode) HScene.setMode(m);
    setThemeColor(); updateModeLabels(); drawWave();
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.remove('no-tt'); }); });
  }
  function setMode(m, ev) {
    store('mode', m);
    if (document.startViewTransition && !RM) {
      var x = ev && ev.clientX ? ev.clientX : window.innerWidth - 60, y = ev && ev.clientY ? ev.clientY : 34;
      var rad = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      try {
        var t = document.startViewTransition(function () { applyMode(m); });
        t.ready.then(function () {
          document.documentElement.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + rad + 'px at ' + x + 'px ' + y + 'px)'] }, { duration: 820, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' });
        }).catch(function () { });
        return;
      } catch (e) { }
    }
    applyMode(m);
  }
  function setThemeColor() { var tc = $('meta[name=theme-color]'); if (tc) tc.content = curMode() === 'light' ? (S.city === 'md' ? '#f1f4ee' : '#f4f1ea') : C[S.city].theme; }
  function updateModeLabels() {
    var l = curMode() === 'light';
    $$('[data-act=mode]').forEach(function (b) { b.setAttribute('aria-label', l ? 'Switch to dark mode' : 'Switch to light mode'); var s = $('.mode-lbl', b); if (s) s.textContent = l ? 'Dark mode' : 'Light mode'; });
  }
  function followHostTheme() {
    var d = document.documentElement;
    function fromHost() {
      if (store('mode')) return;
      var t = d.getAttribute('data-theme'), m = t === 'light' || t === 'dark' ? t : (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
      if (m !== curMode()) applyMode(m);
    }
    if ('MutationObserver' in window) new MutationObserver(fromHost).observe(d, { attributes: true, attributeFilter: ['data-theme'] });
    if (window.matchMedia) { var mq = matchMedia('(prefers-color-scheme: light)'); if (mq.addEventListener) mq.addEventListener('change', fromHost); }
  }

  /* ================= remote media: the live site embeds video and streams full audio ================= */
  function probeRemote() {
    if (REMOTE_OK) return;
    var y = (BOOT.recent[0] || {}).yt; if (!y) return;
    var im = new Image();
    im.onload = function () { if (im.naturalWidth > 10 && !REMOTE_OK) { REMOTE_OK = true; renderLatest(); renderWeek(); renderWatch(); S.libRes = null; if (S.libOpen) renderLib(true); if (S.tvOpen && S.tvId) openWatch(S.tvId); updatePlayerUI(true); } };
    im.src = 'https://i.ytimg.com/vi/' + y + '/default.jpg';
  }

  /* ================= search palette ================= */
  var palSel = 0, palItems = [];
  function openPalette() {
    if (S.palOpen) return; S.palOpen = true; S.lastFocusPal = document.activeElement;
    var p = $('#pal'); p.hidden = false; requestAnimationFrame(function () { p.classList.add('on'); });
    $('#palQ').value = ''; palRender('');
    setTimeout(function () { $('#palQ').focus(); }, 30);
  }
  function closePalette() { if (!S.palOpen) return; S.palOpen = false; var p = $('#pal'); p.classList.remove('on'); setTimeout(function () { if (!S.palOpen) p.hidden = true; }, 260); if (S.lastFocusPal && S.lastFocusPal.focus) try { S.lastFocusPal.focus({ preventScroll: true }); } catch (e) { } }
  function palRender(q) {
    var nq = norm(q), out = [], html = '';
    function sec(title, items) { if (!items.length) return; html += '<h5>' + title + '</h5>'; items.forEach(function (it) { it.i = out.length; out.push(it); html += '<button class="o" data-pi="' + it.i + '"><span class="ic">' + it.ic + '</span><span><b>' + esc(it.t) + '</b><small>' + esc(it.s) + '</small></span><span class="end">' + esc(it.e || '') + '</span></button>'; }); }
    if (!nq) {
      var l1 = latestFor('mk'), l2 = latestFor('md');
      sec('Latest', [l1, l2].filter(Boolean).map(function (r) { return { ic: icon('play', 'f'), t: recTitle(r) + ' · ' + C[r.c].en, s: 'Sheikh ' + imNames(r) + ' · ' + fmtDate(r.d), fn: function () { playRecord(r.id); } }; }));
      sec('Go to', [['Watch the prayers', '#watch'], ['This week', '#week'], ['The imams', '#imams'], ['The year in recitation', '#surahs'], ['Occasions', '#collections'], ['The library', '#library']].map(function (g) { return { ic: icon('arrow'), t: g[0], s: '', fn: function () { if (g[1] === '#library') openLibrary(); else go(g[1]); } }; }));
    } else {
      var st = S.loaded ? imStats() : {};
      sec('Imams', IMAMS.filter(function (i) { return norm(i.en + ' ' + i.sh + ' ' + i.ar + ' ' + i.arS).indexOf(nq) >= 0; }).slice(0, 5).map(function (i) { return { ic: esc(initials(i.en)), t: 'Sheikh ' + i.en, s: (i.now ? '' : 'Earlier imam · ') + C[i.c].m, e: st[i.id] ? fmtNum(st[i.id].n) : '', fn: function () { go('#imam-' + i.id); } }; }));
      var sm = [];
      SURAHS.forEach(function (s, k) { var key = norm((k + 1) + ' ' + s[1] + ' ' + s[2] + ' ' + s[0] + ' surah ' + s[1]); if (key.indexOf(nq) >= 0 || (+nq === k + 1)) sm.push(k + 1); });
      sec('Surahs', sm.slice(0, 5).map(function (n) { var s = SURAHS[n - 1], c = S.wc ? S.wc.mk[n] + S.wc.md[n] : ''; return { ic: n, t: s[1] + ' · ' + s[2], s: s[0], e: c ? c + ' prayers' : '', fn: function () { openLibrary({ surah: n }); } }; }));
      var toks = nq.split(' ').filter(Boolean);
      var rs = S.all.filter(function (r) { var qq = qOf(r); return toks.every(function (t) { return qq.indexOf(t) >= 0; }); });
      sec('Recordings', rs.slice(0, 7).map(function (r) { return { ic: icon(playable(r).length ? 'play' : 'play-o', playable(r).length ? 'f' : ''), t: recTitle(r) + ' · ' + C[r.c].en + ' · ' + fmtDate(r.d, { y: true }), s: 'Sheikh ' + imNames(r) + (surahText(r, true) ? ' · ' + surahText(r, true) : ''), e: fmtT(totalT(r)), fn: function () { playRecord(r.id, undefined, 'search'); } }; }));
      sec('Library', [{ ic: icon('search'), t: 'All results for “' + q + '”', s: fmtNum(rs.length) + ' recordings', fn: function () { openLibrary({ q: q }); } }]);
    }
    palItems = out; palSel = 0;
    $('#palR').innerHTML = html || '<p class="src" style="padding:14px">No matches.</p>';
    palMark();
  }
  function palMark() { $$('#palR .o').forEach(function (b, i) { b.classList.toggle('sel', i === palSel); if (i === palSel) b.scrollIntoView({ block: 'nearest' }); }); }
  function palPick(i) { var it = palItems[i]; if (!it) return; closePalette(); setTimeout(it.fn, 40); }

  /* ================= router ================= */
  function go(h) {
    if (location.hash === h) { route(); return; }
    try { history.pushState({ hr: 1 }, '', h); } catch (e) { location.hash = h; return; }
    route();
  }
  function back() {
    if (history.state && history.state.hr) history.back();
    else { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { } route(); }
  }
  function closeTop() {
    if (S.palOpen) return closePalette();
    if (!$('#dlg').hidden) return closeDialog();
    if (S.pop) return closePop();
    if (S.menuOpen) return showMenu(false);
    if (S.tvOpen) { if (/^#watch-/.test(location.hash)) back(); else showTV(false); return; }
    if (S.npOpen) { if (location.hash === '#now' || /^#rec-/.test(location.hash)) back(); else showNP(false); return; }
    if (S.sheetOpen) { if (/^#imam-/.test(location.hash)) back(); else showSheet(false); return; }
    if (S.libOpen) { if (location.hash === '#library') back(); else showLib(false); }
  }
  function route() {
    var h = location.hash;
    if (/^#watch-/.test(h)) { var wr = rec(h.slice(7)); if (wr && wr.yt) { openWatch(wr.id); showNP(false); showSheet(false); } else { try { history.replaceState(null, '', '#watch'); } catch (e) { } showTV(false); } updateTabs(); return; }
    showTV(false);
    if (h === '#library') { showLib(true); showSheet(false); showNP(false); }
    else if (/^#album-/.test(h)) { openAlbum(h.slice(7)); showNP(false); }
    else if (/^#imam-/.test(h)) { if (IM[h.slice(6)]) openImam(h.slice(6)); showNP(false); }
    else if (h === '#now') { if (cur()) showNP(true); else { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { } } }
    else if (/^#rec-/.test(h)) { var r = rec(h.slice(5)); if (r) { if (!cur() || cur().r.id !== r.id) { var pis = playable(r); if (pis.length) { S.queue = pis.map(function (i) { return { id: r.id, pi: i }; }); load(0, false); } } showNP(!!cur()); } }
    else { showNP(false); showSheet(false); showLib(false); }
    updateTabs();
  }

  /* ================= menu ================= */
  function showMenu(on) {
    var m = $('#menu'); S.menuOpen = on;
    if (on) { m.hidden = false; requestAnimationFrame(function () { m.classList.add('on'); }); document.body.classList.add('locked'); setTimeout(function () { $('[data-act=menu-close]').focus(); }, 60); }
    else { m.classList.remove('on'); setTimeout(function () { if (!S.menuOpen) m.hidden = true; }, 360); if (!S.libOpen && !S.sheetOpen && !S.npOpen) document.body.classList.remove('locked'); }
  }

  /* ================= scroll, reveal, scene ================= */
  var lastY = 0, scrollRaf = 0;
  function onScroll() {
    scrollRaf = 0;
    var y = window.scrollY, hero = $('#listen'), hh = hero.offsetHeight || window.innerHeight;
    S.heroP = clamp(y / (hh * .9), 0, 1.2);
    var top = $('#top');
    top.classList.toggle('solid', y > 30);
    top.classList.toggle('away', y > hh * .7 && y > lastY + 2 && !S.menuOpen);
    if (y < lastY - 2) top.classList.remove('away');
    lastY = y;
    if (window.HScene) HScene.setScroll(S.heroP);
    var hc = $('.hero-copy'), hs = $('.hero-side');
    if (!RM) { var tY = (S.heroP * -70).toFixed(1); hc.style.transform = hs.style.transform = 'translate3d(0,' + tY + 'px,0)'; hc.style.opacity = hs.style.opacity = (1 - clamp((S.heroP - .35) / .5, 0, 1)).toFixed(3); }
    sceneCheck();
    var secs = ['week', 'imams', 'surahs', 'collections'], curSec = '';
    secs.forEach(function (s) { var el = document.getElementById(s); if (el && el.getBoundingClientRect().top < window.innerHeight * .4) curSec = s; });
    $$('.nav a').forEach(function (a) { a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + curSec)); });
    updateTabs();
  }
  function updateTabs() {
    var tab = 'listen';
    if (S.libOpen) tab = 'library';
    else {
      var w = document.getElementById('watch'), im = document.getElementById('imams'), wh = document.getElementById('surahs'), lim = window.innerHeight * .45;
      if (w && w.getBoundingClientRect().top < lim) tab = 'watch';
      if ($('#week').getBoundingClientRect().top < lim) tab = 'listen';
      if (im && im.getBoundingClientRect().top < lim) tab = 'imams';
      if (wh && wh.getBoundingClientRect().top < lim) tab = 'listen';
    }
    $$('#tabbar [data-tab]').forEach(function (a) { if (a.dataset.tab === 'search') return; a.setAttribute('aria-current', String(a.dataset.tab === tab)); });
  }
  function sceneCheck() {
    if (!window.HScene || !HScene.ok) return;
    var cv = $('#gl');
    var heroVis = S.heroP < 1.02 && !S.libOpen && !S.tvOpen;
    cv.classList.toggle('npm', S.npOpen);
    cv.style.opacity = S.npOpen ? 1 : heroVis ? (1 - clamp((S.heroP - .45) / .55, 0, 1)).toFixed(3) : 0;
    if (S.npOpen || heroVis) HScene.start(); else HScene.stop();
  }
  var revIO = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) { $$('.rv,.split,[data-count],#wheel').forEach(function (e) { e.classList.add('in'); }); return; }
    if (!revIO) revIO = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        var t = x.target; t.classList.add('in'); revIO.unobserve(t);
        if (t.dataset.count) countUp(t);
        if (t.id === 'wheel') setTimeout(function () { t.classList.add('grown'); }, 60);
      });
    }, { threshold: .18, rootMargin: '0px 0px -6% 0px' });
    $$('.rv:not(.in),.split:not(.in),[data-count]:not(.in),#wheel:not(.in)').forEach(function (e) { revIO.observe(e); });
  }
  function splitHeads() {
    $$('.split').forEach(function (h) {
      if (h.dataset.done) return; h.dataset.done = 1;
      var words = h.textContent.trim().split(/\s+/);
      h.setAttribute('aria-label', h.textContent.trim());
      h.innerHTML = words.map(function (w, i) { return '<span class="w" aria-hidden="true"><span style="transition-delay:' + (i * 60) + 'ms">' + esc(w) + '</span></span>'; }).join(' ');
    });
  }

  /* ================= the week window ================= */
  function isoAdd(iso, n) { var d = dt(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function wkRange() {
    if (S.wk) return S.wk;
    if (S.loaded && S.all.length) { var top = S.all.reduce(function (m, r) { return r.d > m ? r.d : m; }, ''); return (S.wk = [isoAdd(top, -6), top]); }
    return BOOT.week || [BOOT.recent[BOOT.recent.length - 1].d, BOOT.recent[0].d];
  }

  /* ================= new videos from the channel (data/live.json, refreshed by the updater) ================= */
  function loadLive() {
    fetch('data/live.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.videos) return;
      LIVE.raw = j; applyLive(); renderWatch(); liveStamp();
    }).catch(function () { });
  }
  function applyLive() {
    var j = LIVE.raw; if (!j) return;
    LIVE.list = [];
    j.videos.forEach(function (v) {
      if (v.adhan || !v.yt || !C[v.c] || !P[v.p] || !v.d) return;
      var r = v.rec && S.byId.get(v.rec);
      if (r) { if (!r.yt) r.yt = v.yt; }
      else {
        r = { id: 'yt-' + v.yt, c: v.c, p: v.p, d: v.d, h: null, im: v.im && IM[v.im] ? [v.im] : [], s: [], parts: [], yt: v.yt, who: v.who };
        S.byId.set(r.id, r);
      }
      r.pub = v.pub; LIVE.list.push(r);
    });
  }
  function liveStamp() {
    var el = $('#liveAt'); if (!el || !LIVE.raw || !LIVE.raw.updated) return;
    var t = new Date(LIVE.raw.updated), mins = Math.round((Date.now() - t) / 60000), txt;
    if (!isFinite(mins)) return;
    txt = mins < 2 ? 'just now' : mins < 60 ? mins + ' minutes ago' : mins < 1440 ? Math.round(mins / 60) + (Math.round(mins / 60) === 1 ? ' hour ago' : ' hours ago') : fmtDate(t.toISOString().slice(0, 10), { wd: false });
    el.textContent = 'New prayers appear here automatically. Last checked ' + txt + '.';
  }

  /* ================= the archive: Taraweeh by year, complete recitations, adhan ================= */
  var AXK = { taraweeh: 'Taraweeh by year', imam: 'The complete Quran', adhan: 'The adhan' };
  function axLoad() {
    if (AX.p) return AX.p;
    AX.p = fetch('data/archive.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (a) {
      AX.data = a; AX.recs = [];
      a.cols = a.cols.filter(function (col) { return col.f.length >= 3; });
      a.cols.forEach(function (col) {
        var r = { id: 'ax-' + col.id, c: col.c, p: 'archive', ax: col, d: '', h: null, im: col.im && IM[col.im] ? [col.im] : [], s: [],
          parts: col.f.map(function (f) { return { u: a.base + col.id + '/' + f[0].split('/').map(encodeURIComponent).join('/'), t: f[2], n: f[1], l: f[1] ? sName(f[1]) : (f[4] || 'Adhan'), who: f[3] || '', im: col.im && IM[col.im] ? col.im : null }; }) };
        AX.recs.push(r); S.byId.set(r.id, r);
      });
      return a;
    });
    AX.p.catch(function () { AX.p = null; });
    return AX.p;
  }
  function axName(col) { return col.im && IM[col.im] ? IM[col.im].en : col.nm; }
  function axTitle(col) { return col.k === 'taraweeh' ? 'Taraweeh ' + col.y + ' AH' : col.k === 'adhan' ? 'The adhan' : 'Sheikh ' + axName(col) + (/new mushaf/i.test(col.t || '') ? ' · second recitation' : ''); }
  function axSub(col) { return col.k === 'taraweeh' ? C[col.c].m + ' · Ramadan ' + col.g : col.k === 'adhan' ? 'The muadhins of ' + C[col.c].m : 'The complete Quran · ' + C[col.c].m; }
  function axAr(col) { return col.k === 'taraweeh' ? 'تراويح ' + col.y : col.k === 'adhan' ? 'الأذان' : (IM[col.im] || {}).arS || ''; }
  function axTrack(p) { return p.n ? p.n + ' · ' + p.l : p.who; }
  function axWho(col, p) { return col.k === 'imam' ? 'Sheikh ' + axName(col) : col.k === 'adhan' ? p.who : C[col.c].m; }
  function axArt(r) {
    var im = r.im[0];
    if (im) return portrait(im);
    return '<div class="portrait arch ax-art ' + r.c + '">' + MEDAL + '<div class="nm" lang="ar">' + esc(axAr(r.ax)) + '</div></div>';
  }
  function axPlayerUI(r, p) {
    var col = r.ax, ar = p.n && SURAHS[p.n - 1] ? SURAHS[p.n - 1][0] : '';
    $('#miniArt').innerHTML = axArt(r);
    $('#miniT').textContent = axTrack(p) + ' · ' + C[r.c].en;
    $('#miniS').textContent = axTitle(col);
    $('#npArt').innerHTML = '<div class="frame" style="position:absolute;inset:0">' + (r.im[0] ? archPhoto(r.im[0]) : axArt(r)) + RIM + '</div>';
    $('#npT').textContent = p.n ? p.l : p.who;
    $('#npWho').innerHTML = esc(col.k === 'adhan' ? p.l : axTitle(col)) + (ar ? '<span class="nk" lang="ar">' + esc(ar) + '</span>' : '');
    $('#npWhen').textContent = axSub(col) + ' · from the archive';
    $('#npSur').innerHTML = p.n ? '<span class="chip">Surah ' + p.n + ' of 114</span>' : '';
    $('#npLinks').innerHTML = '<button class="chip" data-album="' + esc(col.id) + '">' + icon('queue') + 'Open the album</button>';
    $('#npNote').textContent = '';
    $('#npSpeed').textContent = S.speed + '×';
    renderQueue(); markPlaying(); S.peaks = null; drawWave();
  }
  function axYears() {
    var by = {};
    AX.data.cols.forEach(function (c) { if (c.k !== 'taraweeh') return; (by[c.y] = by[c.y] || { y: c.y, g: c.g })[c.c] = c; });
    return Object.keys(by).sort(function (a, b) { return b - a; }).map(function (k) { return by[k]; });
  }
  function axBtn(col, label) {
    if (!col) return '<span class="axc off"><span>' + label + '</span><small>—</small></span>';
    var cur0 = cur(), on = cur0 && cur0.r.ax && cur0.r.ax.id === col.id;
    return '<a class="axc ' + col.c + (on ? ' playing' : '') + '" href="#album-' + esc(col.id) + '" aria-label="' + esc(axTitle(col) + ', ' + C[col.c].m + ', ' + Math.round(col.h) + ' hours') + '"><span>' + label + '</span><small class="num">' + Math.round(col.h) + ' h</small></a>';
  }
  function renderArchive() {
    var host = $('#arBody'); if (!host) return;
    $$('[data-ax-tab]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.axTab === AX.tab)); });
    if (!AX.data) {
      host.innerHTML = '<div class="ax-years">' + Array.apply(null, Array(12)).map(function () { return '<div class="axy sk"><span class="skel" style="width:3ch;height:1.4em"></span><span class="skel" style="width:7ch"></span></div>'; }).join('') + '</div>';
      axLoad().then(renderArchive, function () { host.innerHTML = '<p class="ax-err">The archive could not load right now. <button class="btn ghost sm" data-act="ax-retry">Try again</button></p>'; });
      return;
    }
    var cols = AX.data.cols, html = '';
    if (AX.tab === 'taraweeh') {
      var ys = axYears();
      html = '<div class="ax-years">' + ys.map(function (y) {
        return '<div class="axy"><div class="axy-t"><b class="num">' + y.y + '</b><small>Ramadan ' + y.g + '</small></div><div class="axy-b">' + axBtn(y.mk, 'Makkah') + axBtn(y.md, 'Madinah') + '</div></div>';
      }).join('') + '</div>';
    } else if (AX.tab === 'imam') {
      html = ['mk', 'md'].map(function (c) {
        var list = cols.filter(function (x) { return x.k === 'imam' && x.c === c; }).sort(function (a, b) { return axName(a).localeCompare(axName(b)); });
        return '<div class="ax-group"><h3 class="ax-gh"><span>' + C[c].m + '</span><span class="nk" lang="ar">' + C[c].mar + '</span></h3><div class="ax-imams">' + list.map(function (col) {
          var full = col.f.length >= 114;
          return '<a class="axi" href="#album-' + esc(col.id) + '">' + (col.im && IM[col.im] ? avatar(col.im) : '<span class="av" aria-hidden="true"><span class="ini">' + esc(initials(col.nm)) + '</span></span>') +
            '<span class="axi-t"><b>' + esc(axName(col)) + (/new mushaf/i.test(col.t || '') ? ' <em>II</em>' : '') + '</b><small>' + (full ? 'All 114 surahs' : col.f.length + ' surahs') + ' · ' + Math.round(col.h) + ' h</small></span>' + icon('arrow') + '</a>';
        }).join('') + '</div></div>';
      }).join('');
    } else if (AX.tab === 'years') {
      var yl = histYears().filter(function (y) { return y >= '2006'; });
      if (!yl.length) { histIndex().then(renderArchive); }
      html = '<div class="ax-every">' + yl.map(function (y) { var n = yearCount(y); return '<button class="axe" data-yr-open="' + y + '"' + (n ? '' : ' disabled') + '><b class="num">' + y + '</b><small class="num">' + fmtNum(n) + ' recordings</small>' + icon('arrow') + '</button>'; }).join('') + '</div>' +
        '<div class="ax-cats">' + NAV.map(function (g) { return g[1].filter(function (x) { return HIST.idx && navCount(x[0]); }).map(function (x) { return '<button class="chip" data-cat-open="' + x[0] + '">' + esc(x[1]) + ' <span class="n">' + fmtNum(navCount(x[0])) + '</span></button>'; }).join(''); }).join('') + '</div>';
    } else {
      html = '<div class="ax-adhan">' + cols.filter(function (x) { return x.k === 'adhan'; }).map(function (col) {
        var who = {}; col.f.forEach(function (f) { who[f[3]] = 1; });
        return '<a class="axa ' + col.c + '" href="#album-' + esc(col.id) + '"><span class="tag ' + col.c + '">' + C[col.c].m + '</span><b lang="ar">الأذان</b><span>' + Object.keys(who).length + ' muadhins · ' + col.f.length + ' recordings</span><span class="go">' + icon('play', 'f') + 'Listen</span></a>';
      }).join('') + '</div>';
    }
    host.innerHTML = html;
  }
  function openAlbum(id) {
    axLoad().then(function () {
      var r = rec('ax-' + id); if (!r) { toast('That album is not in the archive'); return; }
      var col = r.ax, cnt = r.parts.length, groups = col.k === 'adhan';
      var head = '<div class="sheet-close"><button class="icon-btn" data-act="sheet-close" aria-label="Close">' + icon('x') + '</button></div>' +
        '<div class="prof-hero"><div class="frame">' + (r.im[0] ? archPhoto(r.im[0]) : axArt(r)) + RIM + '</div><div><span class="tag ' + r.c + '">' + C[r.c].m + '</span><h3 id="sheetH">' + esc(axTitle(col)) + '</h3><span class="nk" lang="ar">' + esc(axAr(col)) + '</span><div class="role">' + esc(axSub(col)) + '</div></div></div>' +
        '<div class="kpis"><div><b class="num">' + cnt + '</b><span>' + (groups ? 'recordings' : 'surahs') + '</span></div><div><b class="num">' + Math.round(col.h) + '</b><span>hours</span></div><div><b>' + (col.k === 'taraweeh' ? col.g : col.k === 'imam' ? 'Hafs' : 'Both') + '</b><span>' + (col.k === 'taraweeh' ? 'Gregorian year' : col.k === 'imam' ? 'riwayah' : 'adhan and iqamah') + '</span></div></div>' +
        '<div class="prof-actions"><button class="btn gold sm" data-play="' + r.id + '" data-pi="0" data-ctx="ax">' + icon('play', 'f') + 'Play from the start</button>' +
        (cnt > 10 ? '<label class="ax-find">' + icon('search') + '<input id="axQ" type="search" placeholder="' + (groups ? 'Find a muadhin' : 'Find a surah') + '" autocomplete="off" aria-label="Filter this album"></label>' : '') + '</div>';
      var last = '', rows = r.parts.map(function (p, i) {
        var s = p.n ? SURAHS[p.n - 1] : null, gh = '';
        if (groups && p.who !== last) { last = p.who; gh = '<div class="sh ax-sh">' + esc(p.who) + '</div>'; }
        var key = norm(groups ? p.who + ' ' + p.l : p.n + ' ' + (s ? s[1] + ' ' + s[2] + ' ' + s[0] : ''));
        return gh + '<button class="axt" data-play="' + r.id + '" data-pi="' + i + '" data-ctx="ax" data-k="' + esc(key) + '"><span class="ax-n num">' + (p.n || (i + 1)) + '</span><span class="ax-l"><b>' + esc(groups ? p.l : p.l) + '</b>' + (s ? '<small>' + esc(s[2]) + '</small>' : groups ? '<small>' + esc(p.who) + '</small>' : '') + '</span>' + (s ? '<span class="nk" lang="ar">' + esc(s[0]) + '</span>' : '') + '<span class="num ax-d">' + fmtT(p.t) + '</span></button>';
      }).join('');
      $('#sheetIn').innerHTML = head + '<div class="ax-list" id="axList">' + rows + '</div>';
      var q = $('#axQ');
      if (q) q.addEventListener('input', function () { var v = norm(q.value); $$('#axList .axt').forEach(function (b) { b.hidden = !!v && b.dataset.k.indexOf(v) < 0; }); $$('#axList .ax-sh').forEach(function (h) { var n = h.nextElementSibling, any = false; while (n && !n.classList.contains('ax-sh')) { if (!n.hidden) any = true; n = n.nextElementSibling; } h.hidden = !any; }); });
      showSheet(true); markPlaying();
    }, function () { toast('The archive could not load right now'); });
  }

  /* ================= imams: a spring-driven coverflow ================= */
  var ARC = { pos: 0, target: 0, vel: 0, raf: 0, last: 0, w: 280, cur: -1, cards: [], drag: null };
  function arcSpacing() { return ARC.w * (window.innerWidth < 700 ? .64 : .8); }
  function arcSet() {
    var keep = ARC.g === S.imGroup && ARC.cards.length === $$('#track .card').length;
    ARC.cards = $$('#track .card'); ARC.g = S.imGroup; ARC.cur = -1;
    if (!keep) { ARC.pos = ARC.target = 0; ARC.vel = 0; }
    arcMeasure(); arcPaint();
  }
  function arcMeasure() { var c = ARC.cards[0]; ARC.w = c ? c.offsetWidth : 280; }
  function arcGo(i) { var n = ARC.cards.length; if (!n) return; ARC.target = clamp(Math.round(i), 0, n - 1); if (RM) { ARC.pos = ARC.target; ARC.vel = 0; arcPaint(); return; } arcKick(); }
  function arcKick() { if (!ARC.raf) { ARC.last = performance.now(); ARC.raf = requestAnimationFrame(arcTick); } }
  function arcTick(now) {
    var dt = Math.min(.05, Math.max(0, (now - ARC.last) / 1000)); ARC.last = now;
    if (!ARC.drag) {
      var k = 120, d = 2 * Math.sqrt(k) * .92, a = (ARC.target - ARC.pos) * k - ARC.vel * d;
      ARC.vel += a * dt; ARC.pos += ARC.vel * dt;
      if (Math.abs(ARC.target - ARC.pos) < .0008 && Math.abs(ARC.vel) < .004) { ARC.pos = ARC.target; ARC.vel = 0; }
    }
    arcPaint();
    ARC.raf = (ARC.drag || ARC.pos !== ARC.target) ? requestAnimationFrame(arcTick) : 0;
  }
  function arcPaint() {
    var cards = ARC.cards, sp = arcSpacing();
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i], o = i - ARC.pos, a = Math.abs(o);
      if (a > 4.6) { if (c._v !== 0) { c.style.visibility = 'hidden'; c._v = 0; } continue; }
      if (c._v !== 1) { c.style.visibility = ''; c._v = 1; }
      var x = (o < 0 ? -1 : 1) * (a < 1 ? a * sp : sp + (a - 1) * sp * .58);
      var sc = 1 - Math.min(a, 4) * .075, ry = clamp(-o * 24, -40, 40);
      c.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + (a * 10).toFixed(1) + 'px,0) perspective(1100px) rotateY(' + ry.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
      c.style.opacity = (a < 1 ? 1 : Math.max(0, 1 - (a - 1) * .26)).toFixed(3);
      c.style.zIndex = String(100 - Math.round(a * 10));
    }
    var k = clamp(Math.round(ARC.pos), 0, cards.length - 1);
    if (k !== ARC.cur) {
      ARC.cur = k;
      cards.forEach(function (c, i) { c.classList.toggle('on', i === k); var h = $('.card-hit', c); if (h) h.tabIndex = i === k ? 0 : -1; });
      var n = $('#arcCount'); if (n) n.textContent = (k + 1) + ' / ' + cards.length;
      var pv = $('#arcPrev'), nx = $('#arcNext'); if (pv) pv.disabled = k === 0; if (nx) nx.disabled = k === cards.length - 1;
    }
  }
  function bindArcade() {
    var tr = $('#track');
    window.addEventListener('resize', function () { arcMeasure(); arcPaint(); }, { passive: true });
    $('#arcPrev').onclick = function () { arcGo(ARC.target - 1); };
    $('#arcNext').onclick = function () { arcGo(ARC.target + 1); };
    tr.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { arcGo(ARC.target + 1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { arcGo(ARC.target - 1); e.preventDefault(); }
      else if (e.key === 'Home') { arcGo(0); e.preventDefault(); } else if (e.key === 'End') { arcGo(ARC.cards.length - 1); e.preventDefault(); }
    });
    tr.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      ARC.drag = { x: e.clientX, y: e.clientY, p: ARC.pos, lx: e.clientX, lt: performance.now(), v: 0, moved: false, id: e.pointerId };
    });
    window.addEventListener('pointermove', function (e) {
      var d = ARC.drag; if (!d) return;
      var dx = e.clientX - d.x;
      if (!d.moved) {
        if (Math.abs(dx) < 7) return;
        if (Math.abs(e.clientY - d.y) > Math.abs(dx)) { ARC.drag = null; return; }
        d.moved = true; tr.classList.add('dragging'); try { tr.setPointerCapture(d.id); } catch (x) { }
        arcKick();
      }
      var sp = arcSpacing(), n = ARC.cards.length, p = d.p - dx / sp;
      if (p < 0) p = p * .35; else if (p > n - 1) p = n - 1 + (p - n + 1) * .35;
      ARC.pos = p;
      var now = performance.now(), t = now - d.lt;
      if (t > 0) { var v = -(e.clientX - d.lx) / sp / t * 1000; d.v = d.v * .3 + v * .7; }
      d.lx = e.clientX; d.lt = now;
    });
    function end() {
      var d = ARC.drag; if (!d) return; ARC.drag = null; tr.classList.remove('dragging');
      if (!d.moved) return;
      if (performance.now() - d.lt > 90) d.v = 0;
      ARC.vel = clamp(d.v, -14, 14) * .6;
      arcGo(ARC.pos + clamp(d.v * .16, -2.5, 2.5));
      tr.addEventListener('click', function k(ev) { ev.stopPropagation(); ev.preventDefault(); tr.removeEventListener('click', k, true); }, true);
      setTimeout(function () { tr.dispatchEvent(new Event('arcclean')); }, 0);
    }
    window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
    var wt = 0;
    tr.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || !ARC.cards.length) return;
      e.preventDefault();
      ARC.target = clamp(ARC.target + e.deltaX / (arcSpacing() * 1.6), 0, ARC.cards.length - 1); arcKick();
      clearTimeout(wt); wt = setTimeout(function () { arcGo(ARC.target); }, 110);
    }, { passive: false });
    tr.addEventListener('click', function (e) {
      var c = e.target.closest('.card'); if (!c) return;
      var i = ARC.cards.indexOf(c);
      if (i >= 0 && i !== ARC.cur) { e.preventDefault(); e.stopPropagation(); arcGo(i); }
    }, true);
    tr.addEventListener('focusin', function (e) { var c = e.target.closest('.card'), i = ARC.cards.indexOf(c); if (i >= 0 && i !== ARC.cur) arcGo(i); });
  }
  function axFor(id) { var m = { muaiqly: 'HaramainMaher' }; if (m[id]) return m[id]; var a = AX_IDX[id]; return a || ''; }
  function archPhoto(id) {
    var i = IM[id];
    if (i && i.full) return '<div class="arch-ph"><img src="' + esc(i.full) + '" alt="" loading="lazy" decoding="async"></div><div class="arch-nm" lang="ar">' + esc(i.arS) + '</div>';
    return portrait(id);
  }

  /* ================= this year: the year in one line ================= */
  function collEvents() {
    if (!S.loaded || !S.all.length) return null;
    var e = { from: null, to: null, fri: {}, ram: [], khatm: null, fitr: null, adha: null, rain: null, hm: {} };
    S.all.forEach(function (r) {
      if (!e.from || r.d < e.from) e.from = r.d; if (!e.to || r.d > e.to) e.to = r.d;
      if (r.p === 'jumuah') e.fri[r.d] = 1;
      if (r.p === 'taraweeh' && r.h && r.h[2] === 1447 && r.n) e.ram[r.n] = e.ram[r.n] && e.ram[r.n] < r.d ? e.ram[r.n] : r.d;
      if (COLL.khatm.f(r) && (!e.khatm || r.d < e.khatm)) e.khatm = r.d;
      if (r.p === 'eid' && r.h) { if (r.h[1] === 10) e.fitr = r.d; if (r.h[1] === 12) e.adha = r.d; }
      if (r.p === 'istisqa') e.rain = r.d;
      if (r.h) { var k = r.h[2] * 100 + r.h[1]; if (!e.hm[k] || r.d < e.hm[k]) e.hm[k] = r.d; }
    });
    var nights = e.ram.filter(Boolean).sort(); e.ramFrom = nights[0]; e.ramTo = nights[nights.length - 1]; e.nights = nights.length;
    return e;
  }
  function dayN(iso) { return dt(iso).getTime() / 864e5; }
  function ribbon(e) {
    var W = 1200, P = 28, H = 210, BY = 138;
    if (!e) return '<svg class="yr-svg" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><line x1="' + P + '" x2="' + (W - P) + '" y1="' + BY + '" y2="' + BY + '" class="yr-base"/></svg>';
    var a = dayN(e.from), b = dayN(e.to), X = function (iso) { return (P + (dayN(iso) - a) / (b - a) * (W - 2 * P)).toFixed(1); };
    var s = '<svg class="yr-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The year from ' + esc(fmtDate(e.from, { wd: false, y: true })) + ' to ' + esc(fmtDate(e.to, { wd: false, y: true })) + '">';
    // hijri months
    var hk = Object.keys(e.hm).sort();
    hk.forEach(function (k, i) {
      var x0 = +X(e.hm[k]), x1 = i < hk.length - 1 ? +X(e.hm[hk[i + 1]]) : W - P, m = k % 100;
      if (x1 - x0 < 40 || (i === hk.length - 1 && x1 - x0 < 120)) return;
      s += '<line class="yr-mt" x1="' + x0 + '" x2="' + x0 + '" y1="' + (BY + 14) + '" y2="' + (BY + 30) + '"/><text class="yr-hm" x="' + (x0 + 6) + '" y="' + (BY + 27) + '">' + esc(HM[m - 1]) + '</text>';
    });
    // gregorian months
    var d = dt(e.from); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + 1);
    while (d.toISOString().slice(0, 10) <= e.to) {
      var iso = d.toISOString().slice(0, 10), x = X(iso);
      s += '<text class="yr-gm" x="' + x + '" y="' + (BY + 52) + '" text-anchor="middle">' + MON[d.getUTCMonth()] + (d.getUTCMonth() === 0 ? ' ' + d.getUTCFullYear() : '') + '</text>';
      d.setUTCMonth(d.getUTCMonth() + 1);
    }
    s += '<line x1="' + P + '" x2="' + (W - P) + '" y1="' + BY + '" y2="' + BY + '" class="yr-base"/>';
    // ramadan band
    if (e.ramFrom) {
      var r0 = +X(e.ramFrom), r1 = +X(e.ramTo) + 3;
      s += '<g class="yr-ram" data-coll="ramadan" tabindex="0" role="button" aria-label="Ramadan 1447, ' + e.nights + ' nights"><rect x="' + (r0 - 4) + '" y="' + (BY - 34) + '" width="' + (r1 - r0 + 8) + '" height="44" rx="10"/>';
      e.ram.forEach(function (iso, n) { if (!iso) return; var cx = X(iso); s += '<circle cx="' + cx + '" cy="' + (BY - 12) + '" r="' + (n === 27 ? 3.4 : 1.9) + '"' + (n === 27 ? ' class="q"' : '') + '/>'; });
      s += '<text x="' + ((r0 + r1) / 2).toFixed(1) + '" y="' + (BY - 44) + '" text-anchor="middle" class="yr-lab">Ramadan</text></g>';
    }
    // fridays
    Object.keys(e.fri).forEach(function (iso) { s += '<line class="yr-fri" x1="' + X(iso) + '" x2="' + X(iso) + '" y1="' + (BY - 6) + '" y2="' + (BY + 6) + '"/>'; });
    function pin(iso, k, en, ar, anchor, row) {
      if (!iso) return '';
      var x = +X(iso), ty = row ? 34 : 62, dx = anchor === 'end' ? -8 : anchor === 'start' ? 8 : 0;
      return '<g class="yr-pin" data-coll="' + k + '" tabindex="0" role="button" aria-label="' + esc(en + ', ' + fmtDate(iso, { wd: false, y: true })) + '"><line x1="' + x + '" x2="' + x + '" y1="' + (ty + 8) + '" y2="' + (BY - 4) + '"/><circle cx="' + x + '" cy="' + BY + '" r="5.5"/>' +
        '<text x="' + (x + dx) + '" y="' + ty + '" text-anchor="' + anchor + '" class="yr-lab">' + esc(en) + '</text><text x="' + (x + dx) + '" y="' + (ty - 18) + '" text-anchor="' + anchor + '" class="yr-ar">' + ar + '</text></g>';
    }
    s += pin(e.rain, 'istisqa', 'Prayer for rain', 'الاستسقاء', 'end', 0);
    s += pin(e.khatm, 'khatm', 'Khatm', 'الختم', 'end', 1);
    s += pin(e.fitr, 'eid', 'Eid al-Fitr', 'عيد الفطر', 'start', 1);
    s += pin(e.adha, 'eid', 'Eid al-Adha', 'عيد الأضحى', 'middle', 1);
    s += '<g class="yr-now"><circle cx="' + (W - P) + '" cy="' + BY + '" r="4"/><text x="' + (W - P) + '" y="' + (BY - 14) + '" text-anchor="end">' + esc(fmtDate(e.to, { wd: false })) + '</text></g>';
    return s + '</svg>';
  }
  function ocViz(k, e) {
    if (k === 'ramadan') { var s = '<svg viewBox="0 0 150 24" aria-hidden="true">'; for (var i = 0; i < 30; i++) { var x = 3 + (i % 15) * 10, y = i < 15 ? 6 : 18; s += '<circle cx="' + x + '" cy="' + y + '" r="' + (i === 26 ? 3.2 : 2.2) + '"' + (i === 26 ? ' class="q"' : '') + '/>'; } return s + '</svg>'; }
    if (k === 'jumuah') { var n = e ? Object.keys(e.fri).length : 0, t = '<svg viewBox="0 0 150 24" aria-hidden="true">'; for (var j = 0; j < 52; j++) { t += '<rect x="' + ((j % 26) * 5.8) + '" y="' + (j < 26 ? 2 : 14) + '" width="3.4" height="8" rx="1"' + (j < n ? ' class="on"' : '') + '/>'; } return t + '</svg>'; }
    if (k === 'khatm') return '<svg viewBox="0 0 150 24" aria-hidden="true"><g fill="none">' + [3, 6, 9, 12, 15, 18, 21].map(function (r, i) { return '<circle cx="12" cy="12" r="' + r * .55 + '" opacity="' + (1 - i * .12) + '"/>'; }).join('') + '</g></svg>';
    if (k === 'eid') return '<svg viewBox="0 0 150 24" aria-hidden="true"><path d="M14 2a10 10 0 1 0 8 16A8 8 0 1 1 14 2z"/><path d="M44 2a10 10 0 1 0 8 16A8 8 0 1 1 44 2z"/></svg>';
    return '<svg viewBox="0 0 150 24" aria-hidden="true"><g class="rain">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<line x1="' + (4 + i * 8) + '" y1="' + (2 + (i % 2) * 5) + '" x2="' + (1 + i * 8) + '" y2="' + (14 + (i % 2) * 5) + '"/>'; }).join('') + '</g></svg>';
  }
  function renderColl() {
    var e = collEvents(), order = ['ramadan', 'khatm', 'jumuah', 'eid', 'istisqa'];
    var when = {
      ramadan: e && e.ramFrom ? fmtDate(e.ramFrom, { wd: false }) + ' – ' + fmtDate(e.ramTo, { wd: false, y: true }) : '',
      khatm: e && e.khatm ? 'Night 29 · ' + fmtDate(e.khatm, { wd: false, y: true }) : '',
      jumuah: e ? Object.keys(e.fri).length + ' Fridays this year' : '',
      eid: e && e.fitr ? fmtDate(e.fitr, { wd: false }) + (e.adha ? ' and ' + fmtDate(e.adha, { wd: false }) : '') : '',
      istisqa: e && e.rain ? fmtDate(e.rain, { wd: false, y: true }) : ''
    };
    var cards = order.map(function (k) {
      var c = COLL[k], list = S.loaded ? S.all.filter(c.f) : null;
      var meta = list ? list.length + ' ' + (list.length === 1 ? 'recording' : 'recordings') + ' · ' + fmtLen(list.reduce(function (a, r) { return a + totalT(r); }, 0)) : '<span class="skel"></span>';
      return '<button class="oc oc-' + k + '" data-coll="' + k + '"><span class="oc-ar" lang="ar" aria-hidden="true">' + c.ar + '</span><span class="oc-viz">' + ocViz(k, e) + '</span><b>' + esc(c.t) + '</b><span class="oc-w">' + esc(when[k] || '') + '</span><span class="oc-m">' + meta + '</span><span class="oc-go" aria-hidden="true">' + icon('arrow') + '</span></button>';
    }).join('');
    $('#coll').innerHTML = '<div class="yr rv"><div class="yr-in">' + ribbon(e) + '</div><div class="yr-key"><span><i class="k-fri"></i>Jumuʿah</span><span><i class="k-ram"></i>Ramadan nights</span><span><i class="k-q"></i>Night 27</span></div></div><div class="oc-grid rv">' + cards + '</div>';
    observeReveals();
  }

  /* ================= haramain services: an index with a stage ================= */
  var SV = [
    { k: 'Haramain Move', t: 'Private transport', d: 'Airport pickups, trips between Makkah, Madinah and Jeddah, and group travel for Umrah and Hajj.', u: 'https://move.haramain.com', l: 'move.haramain.com', a: 'Book a ride' },
    { k: 'Haramain Assist', t: 'Electric wheelchairs', d: 'Premium electric wheelchairs delivered to your hotel in Makkah or Madinah.', u: 'https://assist.haramain.com', l: 'assist.haramain.com', a: 'Rent a wheelchair' },
    { k: 'Umrah Badal', t: 'Umrah on someone’s behalf', d: 'Qualified people perform Umrah for those who cannot travel to perform it themselves.', u: 'https://umrah.haramain.com', l: 'umrah.haramain.com', a: 'Arrange an Umrah' },
    { k: 'Haramain Gifts', t: 'Give to pilgrims', d: 'Foldable chairs, umbrellas, prayer mats and Qurans, handed out to pilgrims in the Haramain.', u: 'https://haramain.gifts', l: 'haramain.gifts', a: 'Choose a gift' },
    { k: 'Qurbani', t: 'Zabiha in Makkah', d: 'Hajj, Eid al-Adha, Dum and Sadaqah, arranged online from anywhere, with photos when it is done.', u: 'https://qurbani.haramain.com/products/goat-sheep-and-camel-qurbani-sadaqah-jariyah', l: 'qurbani.haramain.com', a: 'Arrange a Qurbani' },
    { k: 'The Haramain app', t: 'Your guide in your pocket', d: 'The Haramain app for your journey, and the 3D Umrah guide at guide.haramain.com.', u: 'https://www.haramain.com/app', l: 'haramain.com/app', a: 'Get the app', x: ['3D Umrah guide', 'https://guide.haramain.com/'] }
  ];
  var SVART = [
    '<path d="M60 230h300M90 230c20-40 60-62 120-62s100 22 120 62"/><path d="M118 205l18-34c4-8 12-12 20-12h108c8 0 16 4 20 12l18 34"/><path d="M96 205h228v24H96z"/><circle cx="140" cy="232" r="17"/><circle cx="280" cy="232" r="17"/><path d="M150 186h120"/><path d="M300 80v88M290 168V96h20v72M296 96l4-24 4 24M300 72v-16"/><circle cx="300" cy="104" r="5"/><path d="M40 168h60M330 168h50"/>',
    '<circle cx="180" cy="210" r="56"/><circle cx="180" cy="210" r="6"/><circle cx="292" cy="250" r="16"/><path d="M180 154V98h70v56M250 154h40l14 80M196 210h96"/><path d="M150 98h100M236 74h24v24"/><path d="M180 98c-14 0-24-10-24-24"/><path d="M124 210h-30M180 266v20"/>',
    '<path d="M160 120l60-26 60 26v86l-60 26-60-26z"/><path d="M160 120l60 26 60-26M220 146v86"/><path d="M160 150l60 26 60-26" class="belt"/><ellipse cx="220" cy="210" rx="140" ry="40"/><ellipse cx="220" cy="214" rx="176" ry="54" opacity=".55"/><ellipse cx="220" cy="218" rx="210" ry="68" opacity=".3"/>',
    '<path d="M110 250V130c0-40 30-70 60-80 30 10 60 40 60 80v120z"/><path d="M130 250V140c0-28 20-50 40-58 20 8 40 30 40 58v110"/><path d="M100 250h140"/><path d="M270 110c0-36 30-62 62-62s62 26 62 62z" transform="translate(-30 20)"/><path d="M302 130v110c0 10 8 16 16 16"/>',
    '<path d="M110 180c-20 0-30-14-30-28s12-26 26-26c4-18 20-28 36-28 14-14 40-14 54 0 18-4 36 6 40 24 18 2 30 16 30 32s-14 26-30 26z"/><path d="M266 150c14-4 30 2 36 16 4 12-2 24-14 28l-22 2"/><circle cx="286" cy="166" r="2.5"/><path d="M120 180v52M150 180v52M206 180v52M236 180v52"/><path d="M60 92a34 34 0 1 0 26 56 28 28 0 1 1-26-56z"/>',
    '<rect x="150" y="50" width="120" height="216" rx="22"/><path d="M196 66h28"/><path d="M180 200v-50c0-22 14-36 30-44 16 8 30 22 30 44v50z"/><path d="M168 230h84"/><path d="M290 120l40-18 40 18v46l-40 18-40-18z" opacity=".7"/><path d="M290 120l40 18 40-18M330 138v46" opacity=".7"/>'
  ];
  var SVS = { i: 0, t: 0, paused: false, seen: false };
  function renderServices() {
    var list = $('#svList'), stage = $('#svStage'); if (!list) return;
    list.innerHTML = SV.map(function (x, i) {
      return '<button class="sv-i" role="tab" id="svt' + i + '" aria-controls="svPanel" aria-selected="' + (i === SVS.i) + '" data-sv="' + i + '"><span class="n num">' + pad(i + 1) + '</span><span class="tt"><b>' + esc(x.t) + '</b><small>' + esc(x.k) + '</small></span><span class="bar"><i></i></span></button>';
    }).join('');
    svShow(SVS.i, true);
  }
  function svShow(i, instant) {
    SVS.i = (i + SV.length) % SV.length; var x = SV[SVS.i], p = $('#svPanel');
    $$('#svList .sv-i').forEach(function (b, k) { b.setAttribute('aria-selected', String(k === SVS.i)); b.classList.remove('run'); });
    p.setAttribute('aria-labelledby', 'svt' + SVS.i);
    p.innerHTML = '<div class="sv-art" aria-hidden="true"><span class="sv-num num">' + pad(SVS.i + 1) + '</span><svg viewBox="0 0 420 300">' + SVART[SVS.i] + '</svg></div>' +
      '<div class="sv-copy"><span class="sv-k">' + esc(x.k) + '</span><h3>' + esc(x.t) + '</h3><p>' + esc(x.d) + '</p><div class="sv-acts"><a class="btn gold" href="' + esc(x.u) + '" target="_blank" rel="noopener">' + esc(x.a) + ' ' + icon('ext') + '</a>' +
      (x.x ? '<a class="btn ghost" href="' + esc(x.x[1]) + '" target="_blank" rel="noopener">' + esc(x.x[0]) + ' ' + icon('ext') + '</a>' : '<span class="sv-url">' + esc(x.l) + '</span>') + '</div></div>';
    if (!instant && !RM) { p.classList.remove('swap'); void p.offsetWidth; p.classList.add('swap'); }
    svTimer();
  }
  function svTimer() {
    clearTimeout(SVS.t);
    var b = $$('#svList .sv-i')[SVS.i]; if (!b) return;
    if (RM || SVS.paused || !SVS.seen) return;
    void b.offsetWidth; b.classList.add('run');
    SVS.t = setTimeout(function () { svShow(SVS.i + 1); }, 7000);
  }
  function bindServices() {
    document.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('g[data-coll]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openLibrary({ coll: g.dataset.coll }); } });
    var sec = $('#services'), list = $('#svList'); if (!sec) return;
    renderServices();
    list.addEventListener('click', function (e) { var b = e.target.closest('[data-sv]'); if (b) { SVS.paused = true; svShow(+b.dataset.sv); } });
    list.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      e.preventDefault(); SVS.paused = true; svShow(SVS.i + d); $$('#svList .sv-i')[SVS.i].focus();
    });
    sec.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { SVS.hover = true; clearTimeout(SVS.t); $$('#svList .sv-i').forEach(function (b) { b.classList.remove('run'); }); } });
    sec.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { SVS.hover = false; svTimer(); } });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { en.forEach(function (x) { SVS.seen = x.isIntersecting; if (SVS.seen && !SVS.hover) svTimer(); else clearTimeout(SVS.t); }); }, { threshold: .35 }).observe(sec);
  }

  /* ================= the whole archive, 2006–2026, one year at a time ================= */
  var HIST = { idx: null, y: {}, p: {}, busy: '', _all: null };
  function histIndex() {
    if (HIST.ip) return HIST.ip;
    HIST.ip = fetch('data/y/index.json').then(function (r) { return r.json(); }).then(function (j) { HIST.idx = j; renderNav(); return j; });
    HIST.ip.catch(function () { HIST.ip = null; });
    return HIST.ip;
  }
  function histNorm(r) {
    r.c = C[r.c] ? r.c : 'x'; r.im = r.im || []; r.s = r.s || []; r.p = r.p || 'other'; r.parts = r.parts || [];
    if (!r.h) r.h = null;
    return r;
  }
  function histLoad(y) {
    if (HIST.y[y]) return Promise.resolve(HIST.y[y]);
    if (HIST.p[y]) return HIST.p[y];
    HIST.p[y] = fetch('data/y/' + y + '.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (a) {
      a.forEach(function (r) { histNorm(r); S.byId.set(r.id, r); });
      HIST.y[y] = a; HIST._all = null; return a;
    });
    HIST.p[y].catch(function () { HIST.p[y] = null; });
    return HIST.p[y];
  }
  function histYears() { return HIST.idx ? Object.keys(HIST.idx.years).sort().reverse() : []; }
  function histAll() {
    if (HIST._all) return HIST._all;
    var a = S.all.slice();
    Object.keys(HIST.y).sort().reverse().forEach(function (y) { a = a.concat(HIST.y[y]); });
    return (HIST._all = a);
  }
  function ensureScope() {
    var sc = S.lib.scope;
    if (!sc || sc === 'latest') return;
    histIndex().then(function () {
      var ys = sc === 'all' ? histYears() : [sc].filter(function (y) { return HIST.idx.years[y]; });
      var todo = ys.filter(function (y) { return !HIST.y[y]; });
      if (!todo.length) { HIST.busy = ''; return; }
      var i = 0, t = 0;
      function next() {
        if (i >= todo.length) return Promise.resolve();
        var y = todo[i++]; HIST.busy = y;
        return histLoad(y).then(function () {
          clearTimeout(t); t = setTimeout(function () { if (S.libOpen) { var keep = S.lib.shown; renderLib(true); } }, 120);
        }, function () { }).then(next);
      }
      Promise.all([next(), next(), next()]).then(function () { HIST.busy = ''; if (S.libOpen) renderLib(true); renderNav(); });
    });
  }
  function rebuildLib() { S.libRes = null; renderFilters(); renderLib(true); renderNav(); var l = $('#lib'); if (l) l.scrollTop = 0; }

  /* the old site's sections, every one of them */
  var NAV = [
    ['Daily prayers', [['fajr', 'Fajr', { p: ['fajr'] }], ['maghrib', 'Maghrib', { p: ['maghrib'] }], ['isha', 'Isha', { p: ['isha'] }], ['asr', 'Asr', { p: ['asr'] }], ['first', 'An imam’s first prayer', { k: ['first'] }]]],
    ['Friday', [['jumuah', 'Jumuʿah prayer', { p: ['jumuah'] }], ['khutbah-friday', 'Friday khutbah', { k: ['khutbah-friday'] }], ['khutbah-en', 'Khutbah in English', { k: ['khutbah-en'] }]]],
    ['Ramadan', [['taraweeh', 'Taraweeh', { p: ['taraweeh'], k: ['tr-*'] }], ['tahajjud', 'Tahajjud', { p: ['tahajjud'], k: ['th-*'] }], ['qunoot', 'Duʿa al-Qunoot', { k: ['qunoot'] }], ['khatm', 'Duʿa of khatm', { k: ['khatm'] }]]],
    ['Eid and occasions', [['eid', 'Eid prayers', { p: ['eid'] }], ['khutbah-eid', 'Eid khutbah', { k: ['khutbah-eid'] }], ['istisqa', 'Prayer for rain', { p: ['istisqa'], k: ['istisqa'] }], ['eclipse', 'Eclipse prayers', { p: ['eclipse'], k: ['eclipse-*'] }], ['hajj', 'Hajj', { k: ['hajj'] }]]],
    ['Adhan', [['adhan-mk', 'Adhan in Makkah', { k: ['adhan-mk'] }], ['adhan-md', 'Adhan in Madinah', { k: ['adhan-md'] }], ['adhan-tahajjud', 'Adhan for Tahajjud', { k: ['adhan-tahajjud'] }], ['adhan-other', 'Other adhans', { k: ['adhan-other'] }]]],
    ['Audios', [['aud-emotional', 'Emotional recitations', { k: ['aud-emotional'] }], ['aud-amazing', 'Amazing recitations', { k: ['aud-amazing'] }], ['aud-live', 'Live recordings', { k: ['aud-live'] }], ['aud-cd', 'CD quality', { k: ['aud-cd'] }], ['aud-exclusive', 'Exclusive', { k: ['aud-exclusive'] }], ['aud-world', 'From around the world', { k: ['aud-world'] }]]],
    ['More', [['reciters', 'Other reciters', { k: ['reciters', 'uni'] }], ['visits', 'Imams’ visits', { k: ['visits'] }], ['videos', 'Videos', { k: ['videos'] }], ['pics-haramain', 'Haramain pictures', { k: ['pics-haramain'] }], ['pics-imams', 'Imams’ pictures', { k: ['pics-imams'] }], ['bios', 'Biographies and interviews', { k: ['bios'] }]]]
  ];
  var NAVI = {}; NAV.forEach(function (g) { g[1].forEach(function (x) { NAVI[x[0]] = { t: x[1], p: x[2].p, k: x[2].k }; }); });
  function navCount(key) {
    var nav = NAVI[key], ix = HIST.idx, n = 0; if (!nav) return 0;
    if (ix) {
      if (nav.p) nav.p.forEach(function (p) { n += ix.kinds[p] || 0; });
      if (nav.k && !nav.p) nav.k.forEach(function (k) { Object.keys(ix.cats).forEach(function (c) { if (c === k || (k.slice(-1) === '*' && c.indexOf(k.slice(0, -1)) === 0)) n += ix.cats[c]; }); });
    }
    if (nav.p) S.all.forEach(function (r) { if (nav.p.indexOf(r.p) >= 0) n++; });
    return n;
  }
  function yearCount(y) { var n = (HIST.idx && HIST.idx.years[y]) || 0; S.all.forEach(function (r) { if (r.d.slice(0, 4) === y) n++; }); return n; }
  function imTotal(id) {
    var n = 0, ix = HIST.idx; if (ix && ix.imams[id]) Object.keys(ix.imams[id]).forEach(function (y) { n += ix.imams[id][y]; });
    S.all.forEach(function (r) { if (r.im.indexOf(id) >= 0) n++; }); return n;
  }
  function renderNav() {
    var host = $('#libNav'); if (!host) return;
    var L = S.lib, sc = L.scope || 'latest', ys = histYears();
    if (!ys.length) { histIndex(); ys = ['2026', '2025']; }
    var yh = '<div class="ln-sec"><h4>Years</h4><div class="ln-years">' +
      '<button class="lny wide" data-scope="latest" aria-pressed="' + (sc === 'latest') + '"><b>Latest</b><small>12 months</small></button>' +
      '<button class="lny wide" data-scope="all" aria-pressed="' + (sc === 'all') + '"><b>All years</b><small>2006–2026</small></button>' +
      ys.filter(function (y) { return y >= '2006'; }).map(function (y) { var n = yearCount(y); return '<button class="lny" data-scope="' + y + '" aria-pressed="' + (sc === y) + '"' + (n ? '' : ' disabled') + '><b class="num">' + y + '</b><small class="num">' + fmtNum(n) + '</small></button>'; }).join('') + '</div></div>';
    var bh = NAV.map(function (g) {
      return '<div class="ln-sec"><h4>' + esc(g[0]) + '</h4>' + g[1].map(function (x) {
        var n = navCount(x[0]); if (!n && HIST.idx) return '';
        return '<button class="lnc" data-cat="' + x[0] + '" aria-pressed="' + (L.cat === x[0]) + '"><span>' + esc(x[1]) + '</span><small class="num">' + (n ? fmtNum(n) : '') + '</small></button>';
      }).join('') + '</div>';
    }).join('');
    var ih = '<div class="ln-sec"><h4>Imams</h4>' + ['mk', 'md', 'former'].map(function (g) {
      var list = groupList(g);
      return '<div class="ln-g">' + (g === 'former' ? 'Earlier imams' : C[g].m) + '</div>' + list.map(function (i) {
        var n = imTotal(i.id);
        return '<button class="lni" data-limam="' + i.id + '" aria-pressed="' + (L.imam === i.id) + '">' + avatar(i.id) + '<span>' + esc(i.en) + '</span><small class="num">' + (n ? fmtNum(n) : '') + '</small></button>';
      }).join('');
    }).join('') + '</div>';
    host.innerHTML = yh + bh + ih;
  }
  function bindNav() {
    var host = $('#libNav'); if (!host) return;
    host.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var L = S.lib;
      if (b.dataset.scope) { L.scope = b.dataset.scope; ensureScope(); }
      else if (b.dataset.cat) { L.cat = L.cat === b.dataset.cat ? null : b.dataset.cat; L.coll = null; L.prayers = []; if (L.cat && (!L.scope || L.scope === 'latest') && !(NAVI[L.cat].p && /fajr|maghrib|isha|jumuah/.test(NAVI[L.cat].p.join()))) { L.scope = 'all'; ensureScope(); } }
      else if (b.dataset.limam) { L.imam = L.imam === b.dataset.limam ? null : b.dataset.limam; if (L.imam && (!L.scope || L.scope === 'latest')) { L.scope = 'all'; ensureScope(); } }
      $('#libNavWrap').classList.remove('open');
      rebuildLib();
    });
    $('#libNavBtn').addEventListener('click', function () { $('#libNavWrap').classList.toggle('open'); });
    $('#libNavWrap').addEventListener('click', function (e) { if (e.target.id === 'libNavWrap') e.target.classList.remove('open'); });
  }

  /* pictures from the old posts */
  function openPics(id) {
    var r = rec(id); if (!r || !r.img) return;
    $('#sheetIn').innerHTML = '<div class="sheet-close"><button class="icon-btn" data-act="sheet-close" aria-label="Close">' + icon('x') + '</button></div><h3 id="sheetH" class="pics-h">' + esc(recTitle(r)) + '</h3><p class="pics-d">' + esc(fmtDate(r.d, { full: true, y: true })) + '</p><div class="pics">' +
      r.img.map(function (u) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img src="' + esc(u) + '" alt="" loading="lazy" decoding="async"></a>'; }).join('') + '</div>';
    showSheet(true);
  }

  /* ================= muadhins ================= */
  var MUADHINS = [{"id": "ali-ahmed-mulla","en": "Ali Ahmed Mulla","ar": "علي بن أحمد ملا","n": 1,"c": "mk"},{"id": "isam-khan","en": "Isam Khan","ar": "عصام خان","n": 2,"c": "mk"},{"id": "nayif-fidah","en": "Nayif Fidah","ar": "نايف بن صالح فيده","n": 3,"c": "mk"},{"id": "muhammad-muazzin","en": "Muhammad Muazzin","ar": "محمد مؤذن","n": 4,"c": "mk"},{"id": "muhammad-shakir","en": "Muhammad Shakir","ar": "محمد شاكر","n": 5,"c": "mk"},{"id": "ahmad-basnawi","en": "Ahmad Basnawi","ar": "أحمد بصنوي","n": 6,"c": "mk"},{"id": "tawfiq-khoj","en": "Tawfiq Khoj","ar": "توفيق خوج","n": 7,"c": "mk"},{"id": "majid-al-abbas","en": "Majid Al-Abbas","ar": "ماجد العباس","n": 8,"c": "mk"},{"id": "ahmad-nahhas","en": "Ahmad Nahhas","ar": "أحمد نحاس","n": 9,"c": "mk"},{"id": "ahmad-khoja","en": "Ahmad Khoja","ar": "أحمد خوجة","n": 10,"c": "mk"},{"id": "muhammad-maghribi","en": "Muhammad Maghribi","ar": "محمد مغربي","n": 11,"c": "mk"},{"id": "saeed-fallatah","en": "Saeed Fallatah","ar": "سعيد فلاته","n": 12,"c": "mk"},{"id": "hamad-daghriri","en": "Hamad Daghriri","ar": "حمد دغريري","n": 13,"c": "mk"},{"id": "imad-baqri","en": "Imad Baqri","ar": "عماد بقري","n": 14,"c": "mk"},{"id": "hussain-shahhat","en": "Hussain Shahhat","ar": "حسين شحات","n": 15,"c": "mk"},{"id": "hashim-al-saqqaf","en": "Hashim Al-Saqqaf","ar": "هاشم السقاف","n": 16,"c": "mk"},{"id": "sami-rayyis","en": "Sami Rayyis","ar": "سامي ريس","n": 17,"c": "mk"},{"id": "suhail-hafiz","en": "Suhail Hafiz","ar": "سهيل حافظ","n": 18,"c": "mk"},{"id": "muhammad-basaad","en": "Muhammad Basaad","ar": "محمد باسعد","n": 19,"c": "mk"},{"id": "ibrahim-al-madani","en": "Ibrahim Al-Madani","ar": "إبراهيم المدني","n": 20,"c": "mk"},{"id": "turki-al-hasani","en": "Turki Al-Hasani","ar": "تركي الحسني","n": 21,"c": "mk"},{"id": "abdullah-baafif","en": "Abdullah Baafif","ar": "عبدالله باعفيف","n": 22,"c": "mk"},{"id": "muhammad-al-amri","en": "Muhammad Al-Amri","ar": "محمد العمري","n": 23,"c": "mk"}];
  var MU_KEY = { 'ali-ahmed-mulla': 'mullah', 'isam-khan': 'esam ali khan', 'nayif-fidah': 'faydah', 'muhammad-muazzin': 'muadhin', 'muhammad-shakir': 'shaker', 'ahmad-basnawi': 'basnawi', 'majid-al-abbas': 'abbas', 'ahmad-nahhas': 'nuhas',
    'ahmad-khoja': 'khoja', 'muhammad-maghribi': 'maghribi', 'saeed-fallatah': 'fullatah', 'hamad-daghriri': 'daghreeree', 'imad-baqri': 'baqree', 'hussain-shahhat': 'shah', 'hashim-al-saqqaf': 'saqa', 'sami-rayyis': 'raheem', 'suhail-hafiz': 'suhail', 'muhammad-basaad': 'basad' };
  var MU_MD = ['Abdul Majeed Surayhi|surahyhi', 'Abdul Rahman Kashukji|kashukji', 'Abdullah Hunaini|hunaini', 'Adil Katib|katib', 'Ahmad Afifi|ahmad muhammad afifi', 'Anas Sharif|sharif', 'Ashraf Afifi|ashraf', 'Esam Bukhari|esam hassan', 'Faysal Noman|noman', 'Iyad Shukri|shukri', 'Mahdi Bara|bara', 'Muhammad Hakeem|hakeem', 'Sami Dewali|dewali', 'Saud Bukhari|saud', 'Umar Sunbul|sunbul', 'Umar Kamaal|kamaal', 'Usaamah Akhdhar|akhdhar'];
  function renderMuadhins() {
    var host = $('#muList'); if (!host) return;
    var mk = MUADHINS.map(function (m) {
      var k = MU_KEY[m.id];
      return '<' + (k ? 'button class="mu" data-mu-album="MuadhinsMakkah" data-mu-q="' + esc(k) + '"' : 'div class="mu"') + '><span class="mu-ph"><img src="img/muadhins/' + m.id + '.jpg" alt="" loading="lazy" decoding="async"></span><b>' + esc(m.en) + '</b><span class="nk" lang="ar">' + esc(m.ar) + '</span>' + (k ? '<span class="mu-go">' + icon('play', 'f') + 'Adhan</span>' : '') + '</' + (k ? 'button' : 'div') + '>';
    }).join('');
    var md = MU_MD.map(function (x) {
      var p = x.split('|');
      return '<button class="mu-n" data-mu-album="HaramainMuadhins" data-mu-q="' + esc(p[1]) + '"><span class="av"><span class="ini">' + esc(initials(p[0])) + '</span></span><b>' + esc(p[0]) + '</b>' + icon('play', 'f') + '</button>';
    }).join('');
    host.innerHTML = '<h3 class="mu-h">Masjid al-Haram <span class="nk" lang="ar">المسجد الحرام</span></h3><div class="mu-row">' + mk + '</div><h3 class="mu-h">The Prophet’s Mosque <span class="nk" lang="ar">المسجد النبوي</span></h3><div class="mu-md">' + md + '</div>';
  }
  function openMuadhin(album, q) {
    openAlbum(album);
    var n = 0, iv = setInterval(function () { var i = $('#axQ'); if (i || ++n > 40) { clearInterval(iv); if (i) { i.value = q; i.dispatchEvent(new Event('input')); } } }, 100);
  }

  /* ================= live posts straight from haramain.info (JSONP), so a new prayer shows within minutes ================= */
  function blogLive() {
    if (!REMOTE_OK || S.blogBusy) return;
    S.blogBusy = true;
    var cb = '__hrFeed' + Date.now(), sc = document.createElement('script');
    window[cb] = function (j) {
      S.blogBusy = false; delete window[cb]; sc.remove();
      try { blogMerge((j.feed && j.feed.entry) || []); } catch (e) { }
    };
    sc.src = 'https://www.blogger.com/feeds/2770201362269837489/posts/default?alt=json-in-script&max-results=24&callback=' + cb;
    sc.onerror = function () { S.blogBusy = false; delete window[cb]; };
    document.head.appendChild(sc);
  }
  var IMPAT = [['hudhaify-ahmad', /ahm[ae]d\s*(?:al[\s-]*)?hu?dh?a[iy]f[iy]/], ['binhumaid', /humaid/], ['sudais', /sudais/], ['khayyat-usama', /khay+a+t/], ['muaiqly', /mu'?a[iy]q(?:a)?l[iy]|maa?hi?r|muaiqly/],
    ['juhany', /juhan[iy]/], ['ghazzawi', /ghaz+awi/], ['baleelah', /bal[ei]+lah?|band[ae]r/], ['dosari', /daw?s+ar[iy]|dos+ar[iy]|yas+i?e?r/], ['turki', /turki|badr/], ['shamsaan', /shams+a+n|waleed/],
    ['hudhaify', /hu?dh?a[iy]f[iy]|hudaify/], ['thubaity', /thu?b[ae]?a?[iy]ty/], ['alalsheikh', /a[al]e?\s*(?:ash[\s-]*)?sheikh/], ['qasim', /qa+sim/], ['budair', /buda[iy]e?r/], ['buayjan', /bu'?ayja+n/],
    ['muhanna', /muhanna/], ['barhaji', /b[au]rhaji/], ['quraafi', /qu?ra+f[iy]/], ['maghamsi', /maghamsi/]];
  function findIm(t) { t = (t || '').toLowerCase(); for (var i = 0; i < IMPAT.length; i++) if (IMPAT[i][1].test(t)) return IMPAT[i][0]; return null; }
  function blogMerge(entries) {
    var added = 0, MO = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
    entries.forEach(function (e) {
      var t = e.title.$t, tl = t.toLowerCase(), c = /^makkah/.test(tl) ? 'mk' : /^mad/.test(tl) ? 'md' : null;
      var p = null; ['taraweeh', 'tahajjud', 'jumuah', 'fajr', 'maghrib', 'isha', 'asr', 'eid', 'istisqa'].some(function (k) { if (tl.indexOf(k) >= 0) { p = k; return true; } });
      var m = t.match(/(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3})[a-z]*\.?,?\s+(\d{4})/); if (!c || !p || !m || !MO[m[2].toLowerCase()]) return;
      var d = m[3] + '-' + ('0' + MO[m[2].toLowerCase()]).slice(-2) + '-' + ('0' + m[1]).slice(-2), id = c + '-' + d + '-' + p;
      if (S.byId.get(id)) return;
      var html = (e.content && e.content.$t) || '', parts = [], re = /href=["']([^"']+\.mp3)["']/g, x;
      while ((x = re.exec(html))) { var u = x[1].replace('http://', 'https://'); if (!parts.some(function (q) { return q.u === u; })) parts.push({ u: u, im: findIm(u.split('/').pop()) || findIm(html.replace(/<[^>]+>/g, ' ')), l: '' }); }
      if (!parts.length) return;
      var yt = (html.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{6,})/) || [])[1];
      var r = { id: id, c: c, p: p, d: d, h: null, im: [], s: [], parts: parts, post: (e.link.filter(function (l) { return l.rel === 'alternate'; })[0] || {}).href, live: 1 };
      parts.forEach(function (q) { if (q.im && r.im.indexOf(q.im) < 0) r.im.push(q.im); });
      if (yt) r.yt = yt;
      try { var hp = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' }).formatToParts(dt(d)); var g = function (k) { var z = hp.filter(function (q) { return q.type === k; })[0]; return z ? parseInt(z.value, 10) : 0; }; r.h = [g('day'), g('month'), g('year') || g('relatedYear')]; } catch (er) { }
      if (!r.h || !r.h[2]) r.h = null;
      S.all.unshift(r); S.byId.set(r.id, r); added++;
    });
    if (!added) return;
    S.all.sort(function (a, b) { return a.d !== b.d ? (a.d < b.d ? 1 : -1) : (PORDER[b.p] || 0) - (PORDER[a.p] || 0); });
    S.wk = null; S._imStats = null; S.libRes = null; HIST._all = null;
    applyLive(); renderLatest(); renderWeek(); renderWatch();
  }

  /* ================= data load ================= */
  function loadAll() {
    fetch('data/recordings.json').then(function (res) {
      if (!res.ok) throw new Error(res.status);
      var total = +res.headers.get('content-length') || 0;
      if (!res.body || !res.body.getReader) return res.text();
      var reader = res.body.getReader(), chunks = [], got = 0;
      function pump() {
        return reader.read().then(function (x) {
          if (x.done) { var all = new Uint8Array(got), o = 0; chunks.forEach(function (c) { all.set(c, o); o += c.length; }); return new TextDecoder().decode(all); }
          chunks.push(x.value); got += x.value.length;
          if (S.libOpen) $('#libCount').textContent = 'Loading ' + Math.round(got / 1024) + (total ? ' of ' + Math.round(total / 1024) : '') + ' KB…';
          return pump();
        });
      }
      return pump();
    }).then(function (txt) {
      var arr = JSON.parse(txt);
      S.all = arr; S.wk = null; indexAll(); S.loaded = true; S._imStats = null; S.libRes = null; renderLatest();
      // keep the playing item pointing at the same objects
      renderWheel(); renderColl(); renderArcade(S.imGroup || S.city); renderWeek(); renderWatch();
      if (S.tvOpen && S.tvId) openWatch(S.tvId, true);
      if (S.libOpen) { renderFilters(); renderLib(true); }
      if (S.sheetOpen && /^#imam-/.test(location.hash)) openImam(location.hash.slice(6));
      if (/^#rec-/.test(location.hash)) route();
    }).catch(function (e) { console.warn(e); toast('The full library could not load'); });
  }

  /* ================= events ================= */
  function bind() {
    document.addEventListener('click', function (e) {
      var t = e.target, b;
      if ((b = t.closest('[data-city-btn]'))) { setCity(b.dataset.cityBtn); return; }
      if ((b = t.closest('[data-watch]'))) { e.preventDefault(); if (S.pop) closePop(); go('#watch-' + b.dataset.watch); return; }
      if ((b = t.closest('[data-vsel]'))) {
        if (b.closest('#tvMore')) { try { history.replaceState(history.state, '', '#watch-' + b.dataset.vsel); } catch (er) { } route(); return; }
        W.user = true; setScreen(rec(b.dataset.vsel));
        var scr = $('#screen'), sr = scr.getBoundingClientRect();
        if (sr.top < 60 || sr.top > window.innerHeight * .5) scr.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' });
        return;
      }
      if ((b = t.closest('[data-tvlisten]'))) { tvListen(b.dataset.tvlisten); return; }
      if ((b = t.closest('.mo')) && REMOTE_OK && S.tvOpen) { e.preventDefault(); ytCmd('seekTo', [+b.dataset.seek, true]); ytCmd('playVideo'); return; }
      if ((b = t.closest('[data-play]'))) {
        e.preventDefault();
        var row = b.closest('.rowx');
        if (row && b.classList.contains('rth') && rec(b.dataset.play).parts.length > 1 && !playable(rec(b.dataset.play)).length) { row.querySelector('.parts').hidden = false; }
        playRecord(b.dataset.play, b.dataset.pi, b.dataset.ctx); return;
      }
      if ((b = t.closest('.rowx')) && !t.closest('button,a')) {
        var parts = b.querySelector('.parts');
        if (parts) parts.hidden = !parts.hidden; else playRecord(b.dataset.row, undefined, 'lib');
        return;
      }
      if ((b = t.closest('[data-more]'))) { moreMenu(b); return; }
      if ((b = t.closest('[data-open-imam]'))) { go('#imam-' + b.dataset.openImam); return; }
      if ((b = t.closest('[data-ph]'))) { pickPhoto(b.dataset.ph); return; }
      if ((b = t.closest('[data-phx]'))) { store('ph:' + b.dataset.phx, null); refreshPortraits(b.dataset.phx); toast('Portrait removed'); return; }
      if ((b = t.closest('[data-cat-open]'))) { openLibrary({ cat: b.dataset.catOpen, scope: 'all' }); return; }
      if ((b = t.closest('[data-yr-open]'))) { openLibrary({ scope: b.dataset.yrOpen }); return; }
      if ((b = t.closest('[data-pics]'))) { openPics(b.dataset.pics); return; }
      if ((b = t.closest('[data-mu-album]'))) { openMuadhin(b.dataset.muAlbum, b.dataset.muQ); return; }
      if ((b = t.closest('[data-act=vmore]'))) { toggleVGrid(); return; }
      if ((b = t.closest('[data-act=vgmore]'))) { W.vn = (W.vn || 12) + 12; renderVGrid(); return; }
      if ((b = t.closest('[data-ax-tab]'))) { AX.tab = b.dataset.axTab; renderArchive(); return; }
      if ((b = t.closest('[data-act=ax-retry]'))) { renderArchive(); return; }
      if ((b = t.closest('[data-album]'))) { e.preventDefault(); go('#album-' + b.dataset.album); return; }
      if ((b = t.closest('[data-im-tab]'))) { S.imGroupAuto = false; renderArcade(b.dataset.imTab); return; }
      if ((b = t.closest('[data-coll]'))) { openLibrary({ coll: b.dataset.coll }); return; }
      if ((b = t.closest('[data-surah]'))) { openLibrary({ surah: +b.dataset.surah }); return; }
      if ((b = t.closest('[data-libimam]'))) { openLibrary({ imam: b.dataset.libimam }); return; }
      if ((b = t.closest('[data-libimsurah]'))) { var a = b.dataset.libimsurah.split(':'); openLibrary({ imam: a[0], surah: +a[1] }); return; }
      if ((b = t.closest('[data-quick]'))) { openLibrary(S.quick[+b.dataset.quick][1]); return; }
      if ((b = t.closest('[data-qi]'))) { load(+b.dataset.qi, true); return; }
      if ((b = t.closest('[data-pi]')) && b.closest('#palR')) { palPick(+b.dataset.pi); return; }
      if ((b = t.closest('#mini')) && !t.closest('button')) { go('#now'); return; }
      if ((b = t.closest('a[href^="#"]'))) {
        var h = b.getAttribute('href');
        if (h === '#library') { e.preventDefault(); if (S.menuOpen) showMenu(false); openLibrary(); return; }
        if (S.menuOpen) showMenu(false);
        if (S.libOpen || S.sheetOpen || S.npOpen) { e.preventDefault(); try { history.replaceState(null, '', h); } catch (er) { } route(); var el = $(h); if (el) setTimeout(function () { el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); }, 400); }
        return;
      }
      if (!(b = t.closest('[data-act]'))) return;
      var act = b.dataset.act;
      if (act === 'search') openPalette();
      else if (act === 'mode') setMode(curMode() === 'light' ? 'dark' : 'light', e);
      else if (act === 'tv-close') closeTop();
      else if (act === 'tv-link') { var u = location.href.split('#')[0] + '#watch-' + S.tvId; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(function () { toast('Link copied'); }, function () { toast(u); }); else toast(u); }
      else if (act === 'menu') showMenu(true);
      else if (act === 'menu-close') showMenu(false);
      else if (act === 'close-lib') closeTop();
      else if (act === 'sheet-close') closeTop();
      else if (act === 'np-close') closeTop();
      else if (act === 'pal-close') closePalette();
      else if (act === 'toggle') toggle();
      else if (act === 'next') next();
      else if (act === 'prev') prev();
      else if (act === 'back15') seek(-15);
      else if (act === 'fwd15') seek(15);
      else if (act === 'expand') go('#now');
      else if (act === 'speed') { var sp = [1, 1.25, 1.5, .75], k = (sp.indexOf(S.speed) + 1) % sp.length; S.speed = sp[k]; audio.playbackRate = S.speed; b.textContent = S.speed + '×'; }
      else if (act === 'queue') { var q = $('#npQueue'); q.hidden = !q.hidden; b.setAttribute('aria-pressed', String(!q.hidden)); }
      else if (act === 'sleep') sleepMenu(b);
      else if (act === 'lib-more') renderLib(false);
      else if (act === 'lib-clear') { S.lib = { q: '', city: 'all', prayers: [], imam: null, surah: null, month: null, coll: null, sort: 'new', shown: 0 }; $('#libQ').value = ''; renderFilters(); renderLib(true); }
      else if (act === 'np-more') { var c = cur(); if (c) moreMenu(b, c.r); }
    });
    document.addEventListener('keydown', function (e) {
      var typing = /input|textarea|select/i.test((e.target.tagName || '')) || e.target.isContentEditable;
      if (S.palOpen) {
        if (e.key === 'ArrowDown') { palSel = Math.min(palItems.length - 1, palSel + 1); palMark(); e.preventDefault(); }
        else if (e.key === 'ArrowUp') { palSel = Math.max(0, palSel - 1); palMark(); e.preventDefault(); }
        else if (e.key === 'Enter') { palPick(palSel); e.preventDefault(); }
        else if (e.key === 'Escape') { closePalette(); e.preventDefault(); }
        return;
      }
      if (e.key === 'Escape') { closeTop(); return; }
      if (typing) return;
      if (e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); openPalette(); }
      else if (e.key === ' ' && cur() && !e.target.closest('button,a,[role=slider]')) { e.preventDefault(); toggle(); }
      else if (e.key === 'ArrowRight' && cur() && S.npOpen) seek(10);
      else if (e.key === 'ArrowLeft' && cur() && S.npOpen) seek(-10);
    });
    $('#palQ').addEventListener('input', function (e) { palRender(e.target.value); });
    $('#pal').addEventListener('pointerdown', function (e) { if (e.target.id === 'pal') closePalette(); });
    $('#scrim').addEventListener('click', function () { if (!$('#dlg').hidden) closeDialog(); else closeTop(); });
    $('#phFile').addEventListener('change', onPhoto);
    window.addEventListener('hashchange', route);
    window.addEventListener('popstate', route);
    window.addEventListener('scroll', function () { if (!scrollRaf) scrollRaf = requestAnimationFrame(onScroll); }, { passive: true });
    window.addEventListener('resize', function () { drawWave(); }, { passive: true });
  }
  function moreMenu(btn, r) {
    r = r || rec(btn.dataset.more); if (!r) return;
    var p0 = r.parts[0];
    var html = '<button class="o" data-v="next">' + icon('next') + 'Play next</button><button class="o" data-v="queue">' + icon('queue') + 'Add to queue</button>' +
      (r.yt ? '<button class="o" data-v="watch">' + icon('film') + 'Watch the video</button><button class="o" data-v="yt">' + icon('yt') + 'Open on YouTube</button>' : '') +
      '<button class="o" data-v="mp3">' + icon('down') + 'Full MP3' + (p0.t ? ' · ' + fmtT(totalT(r)) : '') + '</button><button class="o" data-v="post">' + icon('ext') + 'The original post</button><button class="o" data-v="link">' + icon('link') + 'Copy link</button>';
    openPop(btn, html, function (v) {
      closePop();
      var pis = playable(r);
      if (v === 'next' || v === 'queue') {
        if (!pis.length) { unavailable(r); return; }
        var items = pis.map(function (i) { return { id: r.id, pi: i }; });
        if (!cur()) { S.queue = items; load(0, true); return; }
        if (v === 'next') S.queue.splice.apply(S.queue, [S.qi + 1, 0].concat(items)); else S.queue = S.queue.concat(items);
        renderQueue(); toast(v === 'next' ? 'Plays next' : 'Added to the queue');
      } else if (v === 'watch') go('#watch-' + r.id);
      else if (v === 'yt') window.open(ytUrl(r), '_blank', 'noopener');
      else if (v === 'mp3') window.open(mp3Url(p0), '_blank', 'noopener');
      else if (v === 'post') window.open(postUrl(r), '_blank', 'noopener');
      else if (v === 'link') {
        var url = location.href.split('#')[0] + '#rec-' + r.id;
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast('Link copied'); }, function () { toast(url); }); else toast(url);
      }
    });
    // links that cannot open via window.open in some frames: swap buttons for anchors
    var pop = S.pop && S.pop.el; if (!pop) return;
    [['yt', ytUrl(r)], ['mp3', mp3Url(p0)], ['post', postUrl(r)]].forEach(function (x) {
      var b = $('[data-v=' + x[0] + ']', pop); if (!b || !x[1]) return;
      var a = document.createElement('a'); a.className = 'o'; a.href = x[1]; a.target = '_blank'; a.rel = 'noopener'; a.innerHTML = b.innerHTML + ' ' + icon('ext'); a.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px;border-radius:12px;text-decoration:none;font-weight:600;font-size:14.5px';
      a.addEventListener('click', function () { closePop(); });
      b.replaceWith(a);
    });
  }
  function sleepMenu(btn) {
    var html = [['0', 'Off'], ['15', 'In 15 minutes'], ['30', 'In 30 minutes'], ['60', 'In 1 hour'], ['end', 'At the end of this recording']].map(function (o) { return '<button class="o" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('');
    openPop(btn, html, function (v) {
      closePop();
      if (v === 'end') { S.sleepEnd = true; S.sleepAt = 0; toast('Stops after this recording'); }
      else if (v === '0') { S.sleepEnd = false; S.sleepAt = 0; toast('Sleep timer off'); }
      else { S.sleepEnd = false; S.sleepAt = Date.now() + (+v) * 60000; toast('Pauses in ' + v + ' minutes'); }
    });
  }

  /* ================= start ================= */
  function start() {
    splitHeads();
    buildWord();
    document.documentElement.dataset.city = S.city;
    morphWord(C[S.city].en, true);
    $('#mosqueAr').textContent = C[S.city].mar; $('#mosqueEn').textContent = C[S.city].m; setLive(S.city);
    $$('[data-city-btn]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.cityBtn === S.city)); });
    updateModeLabels(); setThemeColor(); followHostTheme();
    renderLatest(); renderWeek(); renderWatch(); renderArcade(S.city); renderColl(); renderStats();
    bind(); bindArcade(); bindServices(); bindNav(); renderMuadhins(); bindWheel(); bindLibrary(); bindWave(); bindAudio(); bindWatch();
    tickClock(); setInterval(tickClock, 15000);
    if (window.HScene && HScene.init($('#gl'), { city: S.city, still: RM, mode: curMode() })) { sceneCheck(); }
    else { $('#gl').style.display = 'none'; }
    observeReveals();
    onScroll();
    route();
    loadAll(); loadLive(); setInterval(function () { if (!document.hidden) { loadLive(); blogLive(); } }, 5 * 60000);
    probeRemote(); setTimeout(blogLive, 2500);
    var axs = $('#archive');
    if (axs && 'IntersectionObserver' in window) { var io = new IntersectionObserver(function (en) { if (en.some(function (x) { return x.isIntersecting; })) { io.disconnect(); renderArchive(); } }, { rootMargin: '900px 0px' }); io.observe(axs); } else renderArchive();
  }
  start();
})();
