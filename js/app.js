/* Haramain Recordings — app. Data: haramain.info feed (parsed), roster from the Presidency of Religious Affairs. */
(function () {
  'use strict';

  /* ================= constants & data ================= */
  var SURAHS = [["الفاتحة","Al-Fatihah","The Opening",7],["البقرة","Al-Baqarah","The Cow",286],["آل عمران","Aal-Imran","The Family of Imran",200],["النساء","An-Nisa","The Women",176],["المائدة","Al-Ma’idah","The Table Spread",120],["الأنعام","Al-An’am","The Cattle",165],["الأعراف","Al-A’raf","The Heights",206],["الأنفال","Al-Anfal","The Spoils of War",75],["التوبة","At-Tawbah","The Repentance",129],["يونس","Yunus","Jonah",109],["هود","Hud","Hud",123],["يوسف","Yusuf","Joseph",111],["الرعد","Ar-Ra’d","The Thunder",43],["إبراهيم","Ibrahim","Abraham",52],["الحجر","Al-Hijr","The Rocky Tract",99],["النحل","An-Nahl","The Bee",128],["الإسراء","Al-Isra","The Night Journey",111],["الكهف","Al-Kahf","The Cave",110],["مريم","Maryam","Mary",98],["طه","Ta-Ha","Ta-Ha",135],["الأنبياء","Al-Anbiya","The Prophets",112],["الحج","Al-Hajj","The Pilgrimage",78],["المؤمنون","Al-Mu’minun","The Believers",118],["النور","An-Nur","The Light",64],["الفرقان","Al-Furqan","The Criterion",77],["الشعراء","Ash-Shu’ara","The Poets",227],["النمل","An-Naml","The Ant",93],["القصص","Al-Qasas","The Stories",88],["العنكبوت","Al-’Ankabut","The Spider",69],["الروم","Ar-Rum","The Romans",60],["لقمان","Luqman","Luqman",34],["السجدة","As-Sajdah","The Prostration",30],["الأحزاب","Al-Ahzab","The Combined Forces",73],["سبأ","Saba","Sheba",54],["فاطر","Fatir","Originator",45],["يس","Ya-Sin","Ya Sin",83],["الصافات","As-Saffat","Those Who Set the Ranks",182],["ص","Sad","The Letter Sad",88],["الزمر","Az-Zumar","The Troops",75],["غافر","Ghafir","The Forgiver",85],["فصلت","Fussilat","Explained in Detail",54],["الشورى","Ash-Shura","The Consultation",53],["الزخرف","Az-Zukhruf","The Ornaments of Gold",89],["الدخان","Ad-Dukhan","The Smoke",59],["الجاثية","Al-Jathiyah","The Crouching",37],["الأحقاف","Al-Ahqaf","The Wind-Curved Sandhills",35],["محمد","Muhammad","Muhammad",38],["الفتح","Al-Fath","The Victory",29],["الحجرات","Al-Hujurat","The Rooms",18],["ق","Qaf","The Letter Qaf",45],["الذاريات","Adh-Dhariyat","The Winnowing Winds",60],["الطور","At-Tur","The Mount",49],["النجم","An-Najm","The Star",62],["القمر","Al-Qamar","The Moon",55],["الرحمن","Ar-Rahman","The Most Merciful",78],["الواقعة","Al-Waqi’ah","The Inevitable",96],["الحديد","Al-Hadid","The Iron",29],["المجادلة","Al-Mujadilah","The Pleading Woman",22],["الحشر","Al-Hashr","The Exile",24],["الممتحنة","Al-Mumtahanah","She That Is to Be Examined",13],["الصف","As-Saff","The Ranks",14],["الجمعة","Al-Jumu’ah","Friday",11],["المنافقون","Al-Munafiqun","The Hypocrites",11],["التغابن","At-Taghabun","Mutual Disillusion",18],["الطلاق","At-Talaq","Divorce",12],["التحريم","At-Tahrim","The Prohibition",12],["الملك","Al-Mulk","The Sovereignty",30],["القلم","Al-Qalam","The Pen",52],["الحاقة","Al-Haqqah","The Reality",52],["المعارج","Al-Ma’arij","The Ascending Stairways",44],["نوح","Nuh","Noah",28],["الجن","Al-Jinn","The Jinn",28],["المزمل","Al-Muzzammil","The Enshrouded One",20],["المدثر","Al-Muddaththir","The Cloaked One",56],["القيامة","Al-Qiyamah","The Resurrection",40],["الإنسان","Al-Insan","Man",31],["المرسلات","Al-Mursalat","The Emissaries",50],["النبأ","An-Naba","The Tidings",40],["النازعات","An-Nazi’at","Those Who Drag Forth",46],["عبس","’Abasa","He Frowned",42],["التكوير","At-Takwir","The Overthrowing",29],["الانفطار","Al-Infitar","The Cleaving",19],["المطففين","Al-Mutaffifin","The Defrauding",36],["الانشقاق","Al-Inshiqaq","The Sundering",25],["البروج","Al-Buruj","The Mansions of the Stars",22],["الطارق","At-Tariq","The Nightcomer",17],["الأعلى","Al-A’la","The Most High",19],["الغاشية","Al-Ghashiyah","The Overwhelming",26],["الفجر","Al-Fajr","The Dawn",30],["البلد","Al-Balad","The City",20],["الشمس","Ash-Shams","The Sun",15],["الليل","Al-Layl","The Night",21],["الضحى","Ad-Duha","The Morning Hours",11],["الشرح","Ash-Sharh","The Relief",8],["التين","At-Tin","The Fig",8],["العلق","Al-’Alaq","The Clot",19],["القدر","Al-Qadr","The Power",5],["البينة","Al-Bayyinah","The Clear Proof",8],["الزلزلة","Az-Zalzalah","The Earthquake",8],["العاديات","Al-’Adiyat","The Courser",11],["القارعة","Al-Qari’ah","The Calamity",11],["التكاثر","At-Takathur","The Rivalry in World Increase",8],["العصر","Al-’Asr","The Declining Day",3],["الهمزة","Al-Humazah","The Traducer",9],["الفيل","Al-Fil","The Elephant",5],["قريش","Quraysh","Quraysh",4],["الماعون","Al-Ma’un","Small Kindnesses",7],["الكوثر","Al-Kawthar","Abundance",3],["الكافرون","Al-Kafirun","The Disbelievers",6],["النصر","An-Nasr","The Divine Support",3],["المسد","Al-Masad","The Palm Fiber",5],["الإخلاص","Al-Ikhlas","Sincerity",4],["الفلق","Al-Falaq","The Daybreak",5],["الناس","An-Nas","Mankind",6]];
  var IMAMS = [{"id":"binhumaid","c":"mk","now":true,"en":"Saleh Bin Humaid","sh":"Bin Humaid","ar":"صالح بن عبدالله بن حميد","arS":"صالح بن حميد","since":1404,"line":"Born in Buraydah in 1369 AH. Led prayers at the Grand Mosque in 1403 AH and was appointed in 1404 AH, the first holder of a doctorate to be appointed imam there.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=237&catid=84"],"lab":"شيخ حميد - Sheikh Humaid","photo":"img/imams/binhumaid.jpg","full":"img/imams/full/binhumaid.jpg"},{"id":"sudais","c":"mk","now":true,"en":"Abdul Rahman Sudais","sh":"Sudais","ar":"عبدالرحمن بن عبدالعزيز السديس","arS":"عبدالرحمن السديس","since":1404,"line":"Born in Riyadh in 1382 AH. Imam and khateeb of the Grand Mosque since 1404 AH; head of Religious Affairs at the Two Holy Mosques since 1445 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=238&catid=84"],"lab":"شيخ السديس - Sheikh Sudais","photo":"img/imams/sudais.jpg","full":"img/imams/full/sudais.jpg"},{"id":"khayyat-usama","c":"mk","now":true,"en":"Usaamah Khayaat","sh":"Khayaat","ar":"أسامة بن عبدالله خياط","arS":"أسامة خياط","since":1418,"line":"Born in Makkah, son of Sheikh Abdullah Khayyat. Imam and khateeb of the Grand Mosque since 1418 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=239&catid=84"],"lab":"شيخ خياط  - Sheikh Khayyat","photo":"img/imams/khayyat-usama.jpg","full":"img/imams/full/khayyat-usama.jpg"},{"id":"muaiqly","c":"mk","now":true,"en":"Maher Al Mu'ayqali","sh":"Al Mu'ayqali","ar":"ماهر بن حمد المعيقلي","arS":"ماهر المعيقلي","since":1428,"line":"Led Taraweeh at the Prophet’s Mosque in 1426 and 1427 AH, then Taraweeh and Tahajjud at the Grand Mosque in 1428 AH, when he was appointed imam.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=244&catid=84"],"lab":"ماهر المعيقلي - Mahir Al Mu'ayqali","photo":"img/imams/muaiqly.jpg","full":"img/imams/full/muaiqly.jpg"},{"id":"juhany","c":"mk","now":true,"en":"Abdullah Juhany","sh":"Juhany","ar":"عبدالله بن عواد الجهني","arS":"عبدالله الجهني","since":1426,"line":"Born in Madinah in 1396 AH. Led prayers at the Prophet’s Mosque and Quba Mosque, then Taraweeh at the Grand Mosque from 1426 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=245&catid=84"],"lab":"عبدالله الجهني - Sheikh Juhany","photo":"img/imams/juhany.jpg","full":"img/imams/full/juhany.jpg"},{"id":"ghazzawi","c":"mk","now":true,"en":"Faysal Ghazzawi","sh":"Ghazzawi","ar":"فيصل بن جميل غزاوي","arS":"فيصل غزاوي","since":1428,"line":"Born in 1385 AH. One of the imams of the Grand Mosque since his appointment in 1428 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=246&catid=84"],"lab":"فيصل غزاوي - Sheikh Ghazzawi","photo":"img/imams/ghazzawi.jpg","full":"img/imams/full/ghazzawi.jpg"},{"id":"baleelah","c":"mk","now":true,"en":"Bander Baleelah","sh":"Baleelah","ar":"بندر بن عبدالعزيز بليلة","arS":"بندر بليلة","since":1434,"line":"Born in Makkah in 1395 AH. Led Taraweeh in 1434 AH and became an imam of the Grand Mosque on 4 Dhul Hijjah 1434 AH; khateeb since 1441 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=240&catid=84"],"lab":"شيخ بليلة - Sheikh Baleela","photo":"img/imams/baleelah.jpg","full":"img/imams/full/baleelah.jpg"},{"id":"dosari","c":"mk","now":true,"en":"Yasir Dossary","sh":"Dossary","ar":"ياسر بن راشد الدوسري","arS":"ياسر الدوسري","since":1436,"line":"Born in al-Kharj in 1400 AH. Appointed to lead Taraweeh at the Grand Mosque in Ramadan 1436 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=247&catid=84"],"lab":"شيخ  الدوسري - Sheikh Dosary","photo":"img/imams/dosari.jpg","full":"img/imams/full/dosari.jpg"},{"id":"turki","c":"mk","now":true,"en":"Badr Al Turki","sh":"Al Turki","ar":"بدر بن محمد التركي","arS":"بدر التركي","since":1445,"line":"Born in Buraydah in 1404 AH. Led the first night of Taraweeh 1445 AH; his first Maghrib as an imam of the Grand Mosque is in this archive.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=255&catid=84"],"lab":"Sheikh Badr الشيخ بدر التركي","photo":"img/imams/turki.jpg","full":"img/imams/full/turki.jpg"},{"id":"shamsaan","c":"mk","now":true,"en":"Al Waleed Al Shamsaan","sh":"Al Shamsaan","ar":"الوليد بن خالد الشمسان","arS":"الوليد الشمسان","since":1446,"line":"Listed by the Presidency among the imams of the Grand Mosque. His first Fajr there, on 6 October 2024, is in this archive.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86"],"lab":"Sheikh Shamsaan - للشيخ الشمسان","photo":"img/imams/shamsaan.jpg","full":"img/imams/full/shamsaan.jpg"},{"id":"khulayfi","c":"mk","now":false,"en":"Abdullah Al Khulayfi","sh":"Al Khulayfi","ar":"عبدالله بن محمد الخليفي","arS":"عبدالله الخليفي","since":null,"line":"Imam and khateeb of the Grand Mosque. In 1384 AH he asked King Faisal to lead the Maghrib prayer there.","src":["Saudi Press Agency","https://www.spa.gov.sa/1378082"],"lab":"عبدالله الخليفي - Sheikh Khulaifi"},{"id":"khayyat-abdullah","c":"mk","now":false,"en":"Abdullah Khayyat","sh":"Abdullah Khayyat","ar":"عبدالله بن عبدالغني خياط","arS":"عبدالله خياط","since":null,"line":"Imam and khateeb of the Grand Mosque and a member of the Council of Senior Scholars; father of Sheikh Usama Khayyat.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=239&catid=84"],"lab":null},{"id":"subayyil-muhammad","c":"mk","now":false,"en":"Muhammad As Subayyil","sh":"As Subayyil","ar":"محمد بن عبدالله السبيل","arS":"محمد السبيل","since":null,"line":"Imam, khateeb and teacher at the Grand Mosque, member of the Council of Senior Scholars and a former head of the Presidency for the Two Holy Mosques.","src":["Saudi Press Agency","https://www.spa.gov.sa/1400014"],"lab":"شيخ السبيل  - Sheikh Subbyyil"},{"id":"subayyil-umar","c":"mk","now":false,"en":"Umar As Subayyil","sh":"Umar As Subayyil","ar":"عمر بن محمد السبيل","arS":"عمر السبيل","since":null,"line":"Imam and khateeb of the Grand Mosque, and a graduate of the Grand Mosque’s institute.","src":["Saudi Press Agency","https://sp.spa.gov.sa/viewfullstory.php?lang=ar&newsid=2224119"],"lab":"شيخ عمر السبيل - Sheikh Omer"},{"id":"jaber","c":"mk","now":false,"en":"Ali Jaber","sh":"Ali Jaber","ar":"علي بن عبدالله جابر","arS":"علي جابر","since":null,"line":"Led prayers at the Grand Mosque from 1401 to 1409 AH; his Fajr of 1401 AH is in this archive.","src":["haramain.info","http://www.haramain.info/2010/10/chapter-017-sura-al-isra.html"],"lab":"شيخ علي جابر  - Sheikh Jaber"},{"id":"shuraim","c":"mk","now":false,"en":"Saud Ash Shuraim","sh":"Ash Shuraim","ar":"سعود بن إبراهيم الشريم","arS":"سعود الشريم","since":null,"line":"Named among the imams of the Grand Mosque in 1436 AH. His recordings in this archive run from 1413 to 1440 AH.","src":["Saudi Press Agency","https://www.spa.gov.sa/1378083"],"lab":"شيخ  الشريم - Sheikh Shuraim"},{"id":"ghamdi","c":"mk","now":false,"en":"Khalid Al Ghamdi","sh":"Al Ghamdi","ar":"خالد بن علي الغامدي","arS":"خالد الغامدي","since":null,"line":"Named among the imams of the Grand Mosque in 1436 AH. His first Isha, in January 2008, is in this archive.","src":["Saudi Press Agency","https://www.spa.gov.sa/1378083"],"lab":"خالد الغامدي - Khalid Al Ghamdi"},{"id":"hudhaify","c":"md","now":true,"en":"Ali Hudhaify","sh":"Ali Hudhaify","ar":"علي بن عبدالرحمن الحذيفي","arS":"علي الحذيفي","since":1399,"line":"Born in 1366 AH. Imam and khateeb of the Prophet’s Mosque from 1399 AH, of the Grand Mosque in 1401 AH, and of the Prophet’s Mosque again since 1402 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=251&catid=84"],"lab":"شيخ الحذيفي  - Sheikh Hudaify","photo":"img/imams/hudhaify.jpg","full":"img/imams/full/hudhaify.jpg"},{"id":"thubaity","c":"md","now":true,"en":"Abdul Bari Ath Thubaity","sh":"Ath Thubaity","ar":"عبدالباري بن عواض الثبيتي","arS":"عبدالباري الثبيتي","since":1414,"line":"Born in Makkah in 1380 AH. Led Taraweeh and Qiyam at the Grand Mosque for four years from 1410 AH; imam and khateeb of the Prophet’s Mosque since 1414 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=252&catid=84"],"lab":"شيخ الثبيتي - Sheikh Thubaity","photo":"img/imams/thubaity.jpg","full":"img/imams/full/thubaity.jpg"},{"id":"alalsheikh","c":"md","now":true,"en":"Hussain Aal Sheikh","sh":"Aal Sheikh","ar":"حسين بن عبدالعزيز آل الشيخ","arS":"حسين آل الشيخ","since":1418,"line":"Born in 1384 AH. Imam of the Prophet’s Mosque since 1418 AH and a teacher there since 1419 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=250&catid=84"],"lab":"شيخ آل الشيخ - Sheikh Ale Sheikh","photo":"img/imams/alalsheikh.jpg","full":"img/imams/full/alalsheikh.jpg"},{"id":"qasim","c":"md","now":true,"en":"Abdul Muhsin Al Qasim","sh":"Al Qasim","ar":"عبدالمحسن بن محمد القاسم","arS":"عبدالمحسن القاسم","since":1418,"line":"Born in Makkah in 1388 AH. Imam and khateeb of the Prophet’s Mosque since 1418 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=253&catid=84"],"lab":"شيخ القاسم  - Sheikh Qasim","photo":"img/imams/qasim.jpg","full":"img/imams/full/qasim.jpg"},{"id":"budair","c":"md","now":true,"en":"Salaah Al Budair","sh":"Al Budair","ar":"صلاح بن محمد البدير","arS":"صلاح البدير","since":1419,"line":"Born in al-Hofuf in 1390 AH. Imam and khateeb of the Prophet’s Mosque since 1419 AH; he also led Taraweeh at the Grand Mosque in 1426 and 1427 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=249&catid=84"],"lab":"شيخ البدير - Sheikh Budair","photo":"img/imams/budair.jpg","full":"img/imams/full/budair.jpg"},{"id":"buayjan","c":"md","now":true,"en":"Abdullah Buayjaan","sh":"Buayjaan","ar":"عبدالله بن عبدالرحمن البعيجان","arS":"عبدالله البعيجان","since":1434,"line":"Appointed imam of the Prophet’s Mosque by royal order on 4 Dhul Hijjah 1434 AH.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86?view=article&id=248&catid=84"],"lab":"الشيخ البعيجان - Sheikh Bu'ayjaan","photo":"img/imams/buayjan.jpg","full":"img/imams/full/buayjan.jpg"},{"id":"muhanna","c":"md","now":true,"en":"Khalid Al Muhanna","sh":"Al Muhanna","ar":"خالد بن سليمان المهنا","arS":"خالد المهنا","since":1436,"line":"Added to the imams of the Prophet’s Mosque for Ramadan 1436 AH by royal approval.","src":["Saudi Press Agency","https://www.spa.gov.sa/1372864"],"lab":"الشيخ المهنا - Sheikh Muhanna","photo":"img/imams/muhanna.jpg","full":"img/imams/full/muhanna.jpg"},{"id":"hudhaify-ahmad","c":"md","now":true,"en":"Ahmad Ali Hudhaify","sh":"Ahmad Hudhaify","ar":"أحمد بن علي الحذيفي","arS":"أحمد الحذيفي","since":null,"line":"Listed by the Presidency among the imams of the Prophet’s Mosque. He led the first night of Taraweeh 1446 AH there.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86"],"lab":"شيخ أحمد الحذيفي - Sheikh Ahmad al Hudhaify","photo":"img/imams/hudhaify-ahmad.jpg","full":"img/imams/full/hudhaify-ahmad.jpg"},{"id":"barhaji","c":"md","now":true,"en":"Muhammad Barhaji","sh":"Barhaji","ar":"محمد بن أحمد برهجي","arS":"محمد برهجي","since":null,"line":"Listed by the Presidency among the imams of the Prophet’s Mosque. His first Isha, on 6 October 2024, is in this archive.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86"],"lab":"شيخ برهجي - Sheikh Barhaji","photo":"img/imams/barhaji.jpg","full":"img/imams/full/barhaji.jpg"},{"id":"quraafi","c":"md","now":true,"en":"Abdullah Quraafy","sh":"Quraafy","ar":"عبدالله بن عبدالمحسن القرافي","arS":"عبدالله القرافي","since":null,"line":"Listed by the Presidency among the imams of the Prophet’s Mosque. His first Fajr, on 6 October 2024, is in this archive.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86"],"lab":"الشيخ عبدالله القرافيSheikh Quraafi","photo":"img/imams/quraafi.jpg","full":"img/imams/full/quraafi.jpg"},{"id":"maghamsi","c":"md","now":true,"en":"Saleh Al Maghamsi","sh":"Al Maghamsi","ar":"صالح بن عواد المغامسي","arS":"صالح المغامسي","since":null,"line":"Listed by the Presidency among the imams of the Prophet’s Mosque.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D8%B9%D9%84%D9%85%D8%A7%D8%A1-%D9%88%D9%85%D8%B4%D8%A7%D8%A6%D8%AE-%D8%A7%D9%84%D8%AD%D8%B1%D9%85%D9%8A%D9%86"],"lab":"الشيخ المغامسي - Sheikh Maghamsi","photo":"img/imams/maghamsi.jpg","full":"img/imams/full/maghamsi.jpg"},{"id":"binsaleh","c":"md","now":false,"en":"Abdul Aziz bin Saleh","sh":"Bin Saleh","ar":"عبدالعزيز بن صالح","arS":"عبدالعزيز بن صالح","since":null,"line":"Imam and khateeb of the Prophet’s Mosque. The Presidency publishes the Mushaf of the Prophet’s Mosque in his voice and holds a forum on his work there.","src":["Presidency of Religious Affairs","https://prh.gov.sa/ar/%D9%86%D8%AF%D9%88%D8%A7%D8%AA-%D9%88%D9%85%D9%84%D8%AA%D9%82%D9%8A%D8%A7%D8%AA/sheikh-abdulaziz-bin-saleh-forum"],"lab":null},{"id":"ayyub","c":"md","now":false,"en":"Muhammad Ayyub","sh":"Ayyub","ar":"محمد أيوب يوسف","arS":"محمد أيوب","since":null,"line":"His Taraweeh of 1410 AH at the Prophet’s Mosque is in this archive. He returned for Ramadan 1436 AH by royal approval.","src":["Saudi Press Agency","https://www.spa.gov.sa/1372864"],"lab":"محمد أيوب - Sheikh Ayub"},{"id":"akhdar","c":"md","now":false,"en":"Ibrahim Al Akhdar","sh":"Al Akhdar","ar":"إبراهيم الأخضر القيم","arS":"إبراهيم الأخضر","since":null,"line":"Born in Madinah in 1364 AH. From 1406 AH, for nine years, he led prayers at the Prophet’s Mosque; Shaykh al-Qurraʾ of the Prophet’s Mosque.","src":["King Fahd Complex audio library","https://audio.qurancomplex.gov.sa/site/reader.php?ID=4"],"lab":"الشيخ الأخضر - Sheikh Al Akhdar"},{"id":"hameed-ahmad","c":"md","now":false,"en":"Ahmad Taleb Hameed","sh":"Ahmad Hameed","ar":"أحمد طالب بن حميد","arS":"أحمد بن طالب بن حميد","since":null,"line":"Led Taraweeh at the Prophet’s Mosque in 1436 AH. His first Maghrib there, in October 2013, is in this archive.","src":["Saudi Press Agency","https://www.spa.gov.sa/1372897"],"lab":"الشيخ إبن حميد - Sheikh Hameed","photo":"img/imams/hameed-ahmad.jpg","full":"img/imams/full/hameed-ahmad.jpg"}];
  var AX_IDX = {"turki": "HaramainTurki", "barhaji": "HaramainBurhaji", "dosari": "HaramainDossary", "muaiqly": "HaramainMaahir", "baleelah": "HaramainBaleelah", "thubaity": "HaramainThubaiti", "qasim": "HaramainQasim", "sudais": "HaramainSudais", "juhany": "HaramainJuhany", "khayyat-abdullah": "HaramainKhayaaat", "khulayfi": "HaramainKhulayfee", "hudhaify": "HaramainHudhayfee", "jaber": "HaramainAliJaber", "akhdar": "HaramainAkhdhar", "muhanna": "HaramainMuhanna", "ayyub": "HaramainAyub", "subayyil-muhammad": "HaramainSubbayil", "budair": "HaramainBudair", "shuraim": "HaramainShuraim", "ghamdi": "HaramainGhamdi", "alalsheikh": "HaramainSheikh", "buayjan": "HaramainBuayjaan", "hameed-ahmad": "HaramainHameed", "hudhaify-ahmad": "HaramainHudhayfeee", "quraafi": "HaramainQuraafi", "khayyat-usama": "HaramainKhayaat", "ghazzawi": "HaramainGhazzawi", "binhumaid": "HaramainHumaid"};
  var PAGE = {}; // page renderers, keyed by route name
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
    if (r.live) return 'Live';
    if (r.p === 'adhan' && r.pa) return (r.first ? 'First ' : '') + (P[r.pa] || P.other)[0] + (r.iq ? ' iqamah' : ' adhan');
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

  /* ================= portraits: every imam and muadhin in a rounded square ================= */
  function photoOf(id) { var i = IM[id]; return (i && i.photo) || store('ph:' + id) || ''; }
  function sqSrc(id, big) { var i = IM[id]; return i && i.full ? 'img/imams/sq/' + (big ? '' : 's/') + id + '.jpg' : ''; }
  // a calligraphic tile for anyone without a photo: Arabic name, or initials
  function mono(ar, en, c) {
    return '<span class="sq-mono ' + (c || '') + '" aria-hidden="true">' + (ar ? '<span class="sq-ar" lang="ar">' + esc(ar) + '</span>' : '<span class="sq-ini">' + esc(initials(en || '')) + '</span>') + '</span>';
  }
  var LOWRES = { juhany: 1, shamsaan: 1, maghamsi: 1 }; // only the small schedule pictures exist for these; shown large all the same, as asked
  function face(id, cls, sizes, big) {
    var i = IM[id] || { arS: '', en: '', c: '' }, s = LOWRES[id] && /sq-(xl|l)\b/.test(cls || '') ? '' : sqSrc(id); // the player shows every photo; only the largest frames keep the name for the three small portraits
    return '<span class="sq ' + (cls || '') + '">' + (s ? '<img src="' + s + '" srcset="' + s + ' 320w, ' + sqSrc(id, true) + ' 720w" sizes="' + (sizes || '160px') + '" alt="" loading="lazy" decoding="async">' : mono(i.arS, i.en, i.c)) + '</span>';
  }
  function portrait(id, cls) { return face(id, cls, '64px'); }
  function avatar(id) {
    var i = IM[id] || { en: '' }, ph = photoOf(id);
    return '<span class="av" aria-hidden="true">' + (ph ? '<img src="' + esc(ph) + '" alt="" loading="lazy" decoding="async">' : '<span class="ini">' + esc(initials(i.en)) + '</span>') + '</span>';
  }
  function official(id) { return !!(IM[id] && IM[id].photo); }

  /* ================= prayer times: Umm al-Qura (Fajr 18.5°, Isha 90 min after Maghrib, 120 in Ramadan), set to IslamicFinder's minutes =================
     Calibrated on IslamicFinder's November 2026 tables: the same minute on 147 of 150 times in each city, one minute out on the rest.
     A month copied from IslamicFinder into data/times.json ({"2026-12-01": {"mk": ["05:22", ...], "md": [...]}}) is used exactly. */
  var PT = { ok: true, loc: { mk: [21.4225, 39.8262], md: [24.4672, 39.6111] }, off: { mk: [0.3, 1.0, -0.15, 1.0, 0], md: [0.3, 0.9, -0.15, 0.95, -0.05] }, fix: {}, cache: {} };
  var PTN = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'], PTL = { fajr: 'Fajr', sunrise: 'Sunrise', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha', jumuah: 'Jumuʿah' };
  var PTA = { fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء', jumuah: 'الجمعة' };
  function ptRad(d) { return d * Math.PI / 180; }
  function ptDeg(r) { return r * 180 / Math.PI; }
  function ptFixA(a) { return a - 360 * Math.floor(a / 360); }
  function ptFixH(h) { return h - 24 * Math.floor(h / 24); }
  function ptSun(jd) {
    var D = jd - 2451545, g = ptFixA(357.529 + 0.98560028 * D), q = ptFixA(280.459 + 0.98564736 * D), L = ptFixA(q + 1.915 * Math.sin(ptRad(g)) + 0.020 * Math.sin(ptRad(2 * g))), e = 23.439 - 0.00000036 * D;
    var RA = ptDeg(Math.atan2(Math.cos(ptRad(e)) * Math.sin(ptRad(L)), Math.cos(ptRad(L)))) / 15;
    return [ptDeg(Math.asin(Math.sin(ptRad(e)) * Math.sin(ptRad(L)))), q / 15 - ptFixH(RA)];
  }
  function ptRaw(iso, c) { // minutes after midnight, Saudi time, unrounded
    var a = iso.split('-'), y = +a[0], m = +a[1], d = +a[2], lat = PT.loc[c][0], lng = PT.loc[c][1];
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4), jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5 - lng / 360;
    function mid(t) { return ptFixH(12 - ptSun(jd + t)[1]); }
    function ang(an, t, ccw) {
      var dec = ptSun(jd + t)[0], T = ptDeg(Math.acos(clamp((-Math.sin(ptRad(an)) - Math.sin(ptRad(dec)) * Math.sin(ptRad(lat))) / (Math.cos(ptRad(dec)) * Math.cos(ptRad(lat))), -1, 1))) / 15;
      return mid(t) + (ccw ? -T : T);
    }
    function asr(t) { var dec = ptSun(jd + t)[0]; return ang(-ptDeg(Math.atan(1 / (1 + Math.tan(ptRad(Math.abs(lat - dec)))))), t); }
    var tt = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, sunset: 18 };
    for (var k = 0; k < 2; k++) tt = { fajr: ang(18.5, tt.fajr / 24, true), sunrise: ang(0.833, tt.sunrise / 24, true), dhuhr: mid(tt.dhuhr / 24), asr: asr(tt.asr / 24), sunset: ang(0.833, tt.sunset / 24) };
    var adj = 3 - lng / 15, o = {};
    Object.keys(tt).forEach(function (x) { o[x] = (tt[x] + adj) * 60; });
    return o;
  }
  function ptHijriMonth(iso) {
    try { var parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { month: 'numeric', timeZone: 'UTC' }).formatToParts(dt(iso)); var m = parts.filter(function (x) { return x.type === 'month'; })[0]; return m ? +m.value : 0; } catch (e) { return 0; }
  }
  function ptDay(iso, c) { // {fajr, sunrise, dhuhr, asr, maghrib, isha}: whole minutes after midnight, Saudi time
    var key = c + iso; if (PT.cache[key]) return PT.cache[key];
    var f = PT.fix[iso] && PT.fix[iso][c], o = {};
    if (f) { PTN.forEach(function (n, i) { var a = f[i].split(':'); o[n] = +a[0] * 60 + +a[1]; }); }
    else {
      var r = ptRaw(iso, c), of = PT.off[c];
      o = { fajr: Math.ceil(r.fajr + of[0]), dhuhr: Math.ceil(r.dhuhr + of[1]), asr: Math.ceil(r.asr + of[2]), maghrib: Math.ceil(r.sunset + of[3]), isha: Math.ceil(r.sunset + (ptHijriMonth(iso) === 9 ? 120 : 90) + of[4]) };
    }
    o.sunrise = Math.floor(ptRaw(iso, c).sunrise);
    return (PT.cache[key] = o);
  }
  function ptClock(m) { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
  function ptNowMin() { var d = new Date(Date.now() + 3 * 3600000); return d.getUTCHours() * 60 + d.getUTCMinutes() + d.getUTCSeconds() / 60; }
  function ptAddDays(iso, n) { var d = dt(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function ptNext(c) { // the next prayer in that city: name, time, minutes to go, and whether it falls tomorrow
    var iso = makkahISO(), now = ptNowMin(), t = ptDay(iso, c), fri = dt(iso).getUTCDay() === 5;
    for (var i = 0; i < PTN.length; i++) if (t[PTN[i]] > now) return { n: PTN[i] === 'dhuhr' && fri ? 'jumuah' : PTN[i], t: t[PTN[i]], left: t[PTN[i]] - now, iso: iso };
    var tm = ptAddDays(iso, 1), t2 = ptDay(tm, c);
    return { n: 'fajr', t: t2.fajr, left: t2.fajr + 1440 - now, iso: tm, tomorrow: true };
  }
  function ptLeft(m) { m = Math.max(0, Math.round(m)); var h = Math.floor(m / 60), x = m % 60; return h ? h + ' h ' + x + ' min' : x + ' min'; }
  function ptNextText(c) { var n = ptNext(c); return 'Next: ' + PTL[n.n] + ' at ' + ptClock(n.t) + ', in ' + ptLeft(n.left); }
  function ptLoadFix() {
    fetch('data/times.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j) { PT.fix = j; PT.cache = {}; renderToday(); } }, function () { });
  }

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
    renderLatest(); renderWeek(); renderWatch(); renderToday();
    if (S.imGroup === null || S.imGroup === 'mk' || S.imGroup === 'md') { S.imGroupAuto = true; renderArcade(c); }
  }

  /* ================= hero ================= */
  function setLive(c) {
    var a = $('#liveLink'); if (!a) return;
    a.href = '#watch-live-' + c; a.removeAttribute('target');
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
  function latestPrayer(c) { // the newest prayer for this mosque: its audio post, or its video when that came first
    var a = latestFor(c), v = vidList(c)[0];
    if (!v) return a; if (!a || v === a) return v;
    if (v.d !== a.d) return v.d > a.d ? v : a;
    return (PORDER[v.p] || 0) > (PORDER[a.p] || 0) ? v : a;
  }
  function renderLatest() {
    var r = latestPrayer(S.city), el = $('#latest');
    if (!r) { el.hidden = true; return; }
    var pl = playable(r), pi = pl.length ? pl[0] : -1, p = pi >= 0 ? r.parts[pi] : null, id0 = (p && p.im) || firstIm(r), vid = !p;
    el.hidden = false;
    var mq = r.yt ? (REMOTE_OK ? 'https://i.ytimg.com/vi/' + r.yt + '/mqdefault.jpg' : '') : '', hq = r.yt ? posterUrl(r, true) : '';
    var who = IM[id0] ? 'Sheikh ' + imName(id0) : whoOf(r), sur = surahText(r, true), dur = vid ? vidDur(r) : (p.t || totalT(r));
    el.classList.toggle('lt-vid', vid);
    el.innerHTML = '<div class="lt-still"' + (mq ? ' style="background-image:url(' + mq + ')"' : (r.v ? ' style="' + thumbBg(r) + '"' : '')) + '>' +
      (hq && (REMOTE_OK || r.v) ? '<img class="lt-hq" src="' + esc(hq) + '" alt="" decoding="async" onload="if(this.naturalWidth<200)this.remove()" onerror="this.remove()">' : '') +
      (r.yt && !vid ? '<button class="lt-w" data-watch="' + r.id + '" aria-label="Watch the video">' + icon('film') + '<span>Watch</span></button>' : '') +
      (IM[id0] ? '<span class="lt-av" data-imam="' + id0 + '" title="Sheikh ' + esc(imName(id0)) + '">' + face(id0, '', '80px') + '</span>' : '') + '</div>' +
      '<div class="meta"><span class="lab"><span class="tag ' + r.c + '">Latest</span>' + esc(recTitle(r)) + ' · ' + esc(fmtDate(r.d)) + '</span>' +
      '<b>' + esc(who) + '</b><span class="sur">' + esc(sur || C[r.c].m) + '</span></div>' +
      '<div class="row2">' + (vid
        ? '<button class="play-lg" data-watch="' + r.id + '" aria-label="' + esc('Watch ' + recTitle(r) + ', ' + who) + '">' + icon('play', 'f') + '</button><span class="lt-note"><b>Watch the video</b><span>Haramain Recordings on YouTube</span></span>'
        : '<button class="play-lg" data-play="' + r.id + '" data-pi="' + pi + '" aria-label="Play ' + esc(recTitle(r)) + ', ' + esc(who) + '">' + icon('play', 'f') + '</button><div class="mini-wave" aria-hidden="true">' + waveBars(p.pk, 40) + '</div>') +
      '<span class="rd num">' + (dur ? fmtT(dur) : '') + '</span></div>';
    if (S.imGroup) renderArcade(S.imGroup); // the imams follow the newest prayer too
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
    var pn = $('#ptNext'); if (pn) { var n = ptNext(S.city); pn.innerHTML = '<i aria-hidden="true"></i>' + esc(PTL[n.n]) + ' <b class="num">' + ptClock(n.t) + '</b><span class="pt-in">in ' + esc(ptLeft(n.left)) + '</span>'; }
    var m = Math.floor(ptNowMin()); if (m !== S.ptMin) { S.ptMin = m; renderToday(); }
  }

  /* ================= today: prayer times, who led and who is scheduled, the live broadcast and this week's imams ================= */
  var SCHED = null;
  function schedLoad() {
    fetch('data/schedule.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { SCHED = j; renderToday(); }, function () { });
  }
  function schedFor(iso) { return SCHED && SCHED.from && iso >= SCHED.from && iso <= SCHED.to ? SCHED : null; }
  function schedFresh() { var t = makkahISO(); return SCHED && SCHED.to && t <= ptAddDays(SCHED.to, 1) ? SCHED : null; } // shown until the day after its last day
  function todayLed(c, iso, p) { // the recording or video of a prayer prayed today
    var hit = null;
    S.all.forEach(function (r) { if (!hit && r.c === c && r.d === iso && r.p === p) hit = r; });
    if (!hit) LIVE.list.concat(CV.recs).forEach(function (r) { if (!hit && r.c === c && r.d === iso && r.p === p) hit = r; });
    return hit;
  }
  function renderToday() {
    var host = $('#tdTimes'); if (!host) return;
    var c = S.city, iso = makkahISO(), t = ptDay(iso, c), now = ptNowMin(), fri = dt(iso).getUTCDay() === 5, nx = ptNext(c), sc = schedFor(iso);
    var rows = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].map(function (n) {
      var name = n === 'dhuhr' && fri ? 'jumuah' : n, tm = t[n], past = tm <= now, isNext = !nx.tomorrow && nx.n === name;
      var who = '', act = '';
      if (n !== 'sunrise') {
        var r = past ? todayLed(c, iso, name) : null, id = r && firstIm(r);
        if (r && IM[id]) { who = '<span class="td-who" data-imam="' + id + '">' + avatar(id) + '<span><small>Led by</small><span><i class="shk">Sheikh </i>' + esc(imName(id)) + '</span></span></span>'; act = r.yt || playable(r).length ? (playable(r).length ? ' data-play="' + r.id + '"' : ' data-watch="' + r.id + '"') : ''; }
        else if (sc && sc[c] && sc[c][n] && IM[sc[c][n][0]]) { var a = sc[c][n][0], b = sc[c][n][1]; who = '<span class="td-who" data-imam="' + a + '">' + avatar(a) + '<span><small>' + 'Scheduled' + (b && IM[b] ? ' · reserve ' + esc(imName(b, true)) : '') + '</small><span><i class="shk">Sheikh </i>' + esc(imName(a)) + '</span></span></span>'; }
      }
      var tag = act ? 'button' : 'div';
      return '<' + tag + ' class="td-r' + (past ? ' past' : '') + (isNext ? ' next' : '') + (n === 'sunrise' ? ' sun' : '') + '"' + act + (act ? ' aria-label="' + esc(PTL[name] + ' ' + ptClock(tm) + ', play the recording') + '"' : '') + '>' +
        '<span class="td-n"><b>' + esc(PTL[name]) + '</b><span lang="ar">' + PTA[name] + '</span></span><span class="td-t num">' + ptClock(tm) + '</span>' +
        (isNext ? '<span class="td-in"><i aria-hidden="true"></i>in ' + esc(ptLeft(nx.left)) + '</span>' : '') + who + (act ? '<span class="td-go" aria-hidden="true">' + (act.indexOf('play') > 0 ? icon('play', 'f') : icon('film')) + '</span>' : '') + '</' + tag + '>';
    }).join('');
    var h = hijriToday();
    host.innerHTML = '<div class="td-head"><span>' + esc(C[c].m) + '</span><span class="num"><span class="lg">' + esc(fmtDate(iso, { full: true })) + '</span><span class="sm">' + esc(fmtDate(iso)) + '</span>' + (h ? ' · ' + esc(h[0] + ' ' + HM[h[1] - 1]) : '') + '</span></div>' + rows +
      (nx.tomorrow ? '<div class="td-r next tm"><span class="td-n"><b>Fajr</b><span>tomorrow</span></span><span class="td-t num">' + ptClock(nx.t) + '</span><span class="td-in"><i aria-hidden="true"></i>in ' + esc(ptLeft(nx.left)) + '</span></div>' : '') +
      '<p class="td-note">Umm al-Qura times, as on IslamicFinder.</p>';
    var lv = $('#tdLive');
    if (lv) {
      var v = latestVid(c), img = v ? posterUrl(v, true) : '';
      lv.href = '#watch-live-' + c;
      lv.innerHTML = '<span class="td-th"' + (img ? ' style="background-image:url(' + esc(v ? posterUrl(v) : '') + ')"' : '') + '>' + (img ? '<img src="' + esc(img) + '" alt="" loading="lazy" decoding="async" onload="if(this.naturalWidth<200)this.remove()" onerror="this.remove()">' : '') +
        '<span class="td-badge"><i class="live-dot" aria-hidden="true"></i>Live</span><span class="td-pl" aria-hidden="true">' + icon('play', 'f') + '</span></span>' +
        '<span class="td-lt"><b>Live from ' + esc(C[c].m) + '</b><span>' + esc(LIVE_NAME[c]) + ', the official broadcast, around the clock</span></span>';
    }
    var sh = $('#tdSched'), f = schedFresh();
    if (sh) {
      sh.hidden = !f;
      if (f) {
        var fd = dt(f.from), td = dt(f.to);
        sh.innerHTML = '<button class="td-sc" data-sched="' + c + '" aria-label="Open this week’s imams schedule for ' + esc(C[c].m) + '"><img src="' + esc(f.img[c].replace('.jpg', '-s.jpg')) + '" alt="" loading="lazy" decoding="async"></button>' +
          '<div class="td-sct"><span class="kick">This week’s imams</span><b>' + esc(f.hijri) + '</b><span class="num">' + fd.getUTCDate() + '–' + td.getUTCDate() + ' ' + MONF[td.getUTCMonth()] + (iso < f.from ? ' · from ' + WDF[fd.getUTCDay()] : '') + '</span>' +
          '<div class="td-sca"><button class="btn ghost sm" data-sched="' + c + '">' + icon('grid') + 'View</button><a class="btn ghost sm" href="' + esc(f.img[c]) + '" download>' + icon('down') + 'Save</a></div></div>';
      }
    }
  }
  function openSched(c) {
    var f = SCHED; if (!f) return;
    $('#sheetIn').innerHTML = '<div class="sheet-close"><button class="icon-btn" data-act="sheet-close" aria-label="Close">' + icon('x') + '</button></div><h3 id="sheetH" class="pics-h">This week’s imams · ' + esc(C[c].m) + '</h3><p class="pics-d">' + esc(f.hijri) + '</p>' +
      '<div class="sched-pair">' + ['mk', 'md'].map(function (k) { return '<a href="' + esc(f.img[k]) + '" target="_blank" rel="noopener" class="' + (k === c ? 'on' : '') + '"><img src="' + esc(f.img[k]) + '" alt="Imams schedule, ' + esc(C[k].m) + ', ' + esc(f.hijri) + '" loading="lazy" decoding="async"></a>'; }).join('') + '</div>';
    showSheet(true);
  }

  /* ================= this week ================= */
  function weekDays() {
    var wk = wkRange();
    var recent = S.all.filter(function (r) { return r.d >= wk[0] && r.d <= wk[1]; });
    var days = {};
    recent.forEach(function (r) { if (r.c !== S.city) return; (days[r.d] = days[r.d] || []).push(r); });
    // Dhuhr and Asr are posted only as videos: they join their day, so every daily prayer is on the board
    LIVE.list.concat(CV.recs).forEach(function (r) {
      if (r.c !== S.city || r.p === 'adhan' || !STDP[r.p] || r.d < wk[0] || r.d > wk[1]) return;
      var L = days[r.d] = days[r.d] || []; if (L.indexOf(r) >= 0 || L.some(function (x) { return x.p === r.p; })) return; L.push(r);
    });
    return Object.keys(days).sort().reverse().map(function (d) { return { d: d, recs: days[d].sort(function (a, b) { return PORDER[a.p] - PORDER[b.p]; }) }; });
  }
  function renderWeek() {
    var days = weekDays(), host = $('#days');
    var wkm = $('#wkMore'); if (wkm) wkm.hidden = days.length <= 3;
    if (!days.length) { host.innerHTML = ''; return; }
    var first = days[days.length - 1].d, last = days[0].d, f = dt(first), l = dt(last);
    $('#weekSub').textContent = f.getUTCDate() + (f.getUTCMonth() !== l.getUTCMonth() ? ' ' + MONF[f.getUTCMonth()] : '') + '–' + l.getUTCDate() + ' ' + MONF[l.getUTCMonth()] + ' ' + l.getUTCFullYear() + ' at ' + C[S.city].m + ', newest first. Tap a prayer to listen.';
    host.innerHTML = days.map(function (day, di) {
      var d = dt(day.d), h = day.recs[0].h;
      var slots = day.recs.map(function (r) {
        var pis = playable(r), pi = r.p === 'jumuah' ? (pis.filter(function (i) { return r.parts[i].l === 'Prayer'; })[0]) : pis[0];
        if (pi === undefined) pi = pis[0];
        var p = r.parts[pi === undefined ? 0 : pi];
        var imId = (p && p.im) || r.im[0], vo = !pis.length && r.yt; // only on video: the slot opens it
        return '<button class="slot' + (r.p === 'jumuah' ? ' jum' : '') + (vo ? ' vo' : '') + '" ' + (vo ? 'data-watch="' + r.id + '"' : 'data-play="' + r.id + '" data-pi="' + (pi === undefined ? '' : pi) + '" data-ctx="week"') + ' aria-label="' + esc(prayerName(r) + ', ' + fmtDate(r.d, { full: true }) + ', Sheikh ' + imName(imId) + (vo ? ', watch the video' : '')) + '">' +
          (IM[imId] ? '<span class="fx" data-imam="' + imId + '" title="Sheikh ' + esc(imName(imId)) + '">' + avatar(imId) + '</span>' : avatar(imId)) + '<i class="pi">' + icon(vo ? 'film' : 'play', vo ? '' : 'f') + '</i><span class="p">' + esc(prayerName(r)) + '</span><b>' + esc(imName(imId, true)) + '</b><span class="s">' + esc(surahText(r, true)) + '</span></button>';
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
  /* the imams on the home page: one imam in full, the others of his mosque beside him */
  function imLead(g) { // whoever led the newest prayer of this mosque, video or audio
    if (g === 'former') return null;
    var r = latestPrayer(g), id = r && firstIm(r);
    return id && IM[id] && IM[id].now && IM[id].c === g ? { id: id, r: r } : null;
  }
  function imTopSurah(id) {
    var sc = {}, best = 0, n = 0;
    S.all.forEach(function (r) { if (r.im.indexOf(id) < 0) return; var seen = {}; (r.s || []).forEach(function (x) { if (seen[x[0]]) return; seen[x[0]] = 1; sc[x[0]] = (sc[x[0]] || 0) + 1; if (sc[x[0]] > best) { best = sc[x[0]]; n = x[0]; } }); });
    return best > 1 ? n : 0;
  }
  // the chosen imam's card: photo (name on it on phones), then his role, line, numbers and actions
  function imxCard(id) {
    var i = IM[id], st = S.loaded ? imStats()[id] : null, ax = axFor(id), kp = [], play = '';
    var lead = S.imLeadNow && S.imLeadNow.id === id ? S.imLeadNow.r : null;
    var role = i.now ? C[i.c].m + (i.since ? ' · imam since ' + i.since + ' AH' : '') : 'Earlier imam · ' + C[i.c].m;
    if (i.now) {
      kp.push(S.loaded ? [fmtNum(st ? st.n : 0), 'prayers this year'] : ['<span class="skel" style="width:2ch"></span>', 'prayers this year']);
      if (st && st.last) kp.push([esc(prayerName(st.last)), 'latest, ' + fmtDate(st.last.d)]);
      var ts = S.loaded ? imTopSurah(id) : 0; if (ts) kp.push([esc(sName(ts)), 'recited most']);
      if (st && st.last) play = '<button class="btn gold" data-play="' + st.last.id + '" data-ctx="imam">' + icon('play', 'f') + 'Play his latest</button>';
    } else {
      var tot = imTotal(id); if (tot) kp.push([fmtNum(tot), 'recordings in the archive']);
    }
    if (!play && ax) play = '<a class="btn gold" href="#/album/' + esc(ax) + '">' + icon('play', 'f') + 'His complete Quran</a>';
    return '<a class="imx-photo" href="#/imam/' + id + '" aria-label="Sheikh ' + esc(i.en) + ', his page">' + face(id, 'sq-xl', '(min-width: 1100px) 480px, (min-width: 700px) 38vw, 92vw', true) +
      (lead ? '<span class="imx-badge"><i aria-hidden="true"></i>Led ' + esc(prayerName(lead)) + ' · ' + esc(fmtDate(lead.d)) + '</span>' : '') +
      '<span class="imx-cap" aria-hidden="true"><b>Sheikh ' + esc(i.en) + '</b><span lang="ar">' + esc(i.ar) + '</span></span></a>' +
      '<div class="imx-info"><p class="imx-k">' + esc(role) + '</p><h3 class="imx-n">Sheikh ' + esc(i.en) + '</h3><p class="imx-ar" lang="ar">' + esc(i.ar) + '</p>' +
      (i.line ? '<p class="imx-line">' + esc(i.line) + '</p>' : '') +
      (kp.length ? '<div class="imx-stats">' + kp.map(function (k) { return '<div><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('') + '</div>' : '') +
      '<div class="imx-acts">' + play + '<a class="btn ghost" href="#/imam/' + id + '">His page ' + icon('arrow') + '</a></div></div>';
  }
  function renderArcade(g) {
    S.imGroup = g;
    $$('[data-im-tab]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.imTab === g)); });
    var host = $('#imx'), list = groupList(g); if (!host || !list.length) return;
    S.imLeadNow = imLead(g); S.imSel = S.imSel || {};
    var sel = S.imSel[g] && IM[S.imSel[g]] ? S.imSel[g] : (S.imLeadNow ? S.imLeadNow.id : list[0].id);
    var sig = [g, sel, S.imLeadNow ? S.imLeadNow.r.id : '', S.loaded ? S.all.length : 0, HIST.idx ? 1 : 0].join('|');
    if (host.dataset.sig === sig) return; host.dataset.sig = sig;
    host.innerHTML = '<div class="imx-strip" role="tablist" aria-label="Choose an imam">' + list.map(function (i) {
        var on = i.id === sel;
        return '<button class="imx-c" role="tab" id="imxT-' + i.id + '" aria-selected="' + on + '" aria-controls="imxCard" tabindex="' + (on ? 0 : -1) + '" data-imx="' + i.id + '">' + face(i.id, 'sq-s', '(min-width: 700px) 120px, 72px') +
          '<span class="imx-cn">' + esc(i.sh || i.en) + '</span>' + (S.imLeadNow && S.imLeadNow.id === i.id ? '<i class="imx-live" title="Led the newest prayer"></i>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="imx-card" id="imxCard" role="tabpanel" aria-labelledby="imxT-' + sel + '" aria-live="polite">' + imxCard(sel) + '</div>';
    $('#imNote').textContent = g === 'former' ? 'Earlier imams of both mosques. Their recitations are in the archive.' : (g === 'mk' ? 'Masjid al-Haram' : 'The Prophet’s Mosque') + ' · in order of appointment · Presidency of Religious Affairs';
    imxStrip(false); imxNotch();
  }
  // on phones the row of imams scrolls: keep the chosen one in view, centred
  function imxStrip(smooth) {
    var on = $('#imx .imx-c[aria-selected=true]'), strip = on && on.parentNode; if (!strip || strip.scrollWidth <= strip.clientWidth + 2) return;
    var r = on.getBoundingClientRect(), sr = strip.getBoundingClientRect();
    var x = Math.max(0, Math.min(strip.scrollWidth - strip.clientWidth, strip.scrollLeft + (r.left - sr.left) - (sr.width - r.width) / 2));
    if (Math.abs(x - strip.scrollLeft) < 2) return;
    if (smooth && strip.scrollTo) strip.scrollTo({ left: x, behavior: 'smooth' }); else strip.scrollLeft = x;
  }
  // arrow keys move along the row, like any set of tabs
  document.addEventListener('keydown', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.imx-c'); if (!b) return;
    var all = $$('#imx .imx-c'), k = all.indexOf(b), n = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (k + 1) % all.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (k - 1 + all.length) % all.length;
    else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = all.length - 1;
    if (n < 0) return; e.preventDefault(); imxPick(all[n].dataset.imx, true);
  });
  // the little pointer on the card sits under the chosen imam (tablets and computers)
  function imxNotch() {
    var card = $('#imxCard'), on = $('#imx .imx-c[aria-selected=true]'); if (!card || !on) return;
    var cr = card.getBoundingClientRect(), r = on.getBoundingClientRect(), x = r.left + r.width / 2 - cr.left;
    card.style.setProperty('--nx', Math.max(28, Math.min(cr.width - 28, x)) + 'px');
  }
  window.addEventListener('resize', function () { clearTimeout(imxNotch.t); imxNotch.t = setTimeout(imxNotch, 120); }, { passive: true });
  function imxPick(id, focus) {
    var g = S.imGroup, card = $('#imxCard'); if (!IM[id] || !card) return;
    S.imSel = S.imSel || {}; S.imSel[g] = id;
    $$('#imx .imx-c').forEach(function (b) { var on = b.dataset.imx === id; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus({ preventScroll: true }); });
    card.setAttribute('aria-labelledby', 'imxT-' + id);
    imxStrip(true); imxNotch();
    var done = false;
    function swap() {
      if (done) return; done = true;
      card.innerHTML = imxCard(id);
      var h = $('#imx'); if (h) h.dataset.sig = '';
      requestAnimationFrame(function () {
        card.classList.remove('swap');
        // on a phone, bring the whole card into view if part of it sits below the screen
        if (innerWidth < 700) {
          var r = card.getBoundingClientRect(), floor = innerHeight; // the lowest point not covered by the tab bar or the mini player
          ['#tabbar', '#mini'].forEach(function (q) { var e = $(q); if (e && !e.hidden && e.offsetHeight) { var t = e.getBoundingClientRect().top; if (t > 0 && t < floor) floor = t; } });
          var strip = $('#imx .imx-strip'), hd = $('header'), top = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 64;
          var over = r.bottom - (floor - 12), room = (strip ? strip.getBoundingClientRect().top : r.top) - top - 6; // keep the row of imams in sight
          if (over > 0 && room > 0) window.scrollBy({ top: Math.min(over, room), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        }
      });
    }
    card.classList.add('swap');
    var big = sqSrc(id, true);
    if (big && !LOWRES[id]) { var im = new Image(); im.onload = im.onerror = function () { setTimeout(swap, 90); }; im.src = big; setTimeout(swap, 420); } else setTimeout(swap, 140);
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
  function countUp(el) {
    var to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), D = RM ? 1 : 1600;
    (function f(now) { var p = clamp((now - t0) / D, 0, 1), v = Math.round(to * ease(p)); el.textContent = fmtNum(v) + (p === 1 ? suf : ''); if (p < 1) requestAnimationFrame(f); })(t0);
  }

  /* ================= the library: browse every prayer since 2006 ================= */
  var LIB = { st: null, n: 60, res: [], F: null, t: 0, loading: false, llg: 'mk' }, LIBF = { open: false };
  var LPR = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'jumuah', 'taraweeh', 'tahajjud', 'eid', 'istisqa', 'eclipse'];
  function prLabel(p) { return p === 'istisqa' ? 'Prayer for rain' : p === 'other' ? 'Other recordings' : p === 'eid' ? 'Eid prayer' : (P[p] || P.other)[0]; }
  function libFromQ(q) {
    q = q || {};
    return { q: q.q || '', y: /^\d{4}$/.test(q.y || '') ? q.y : '', m: /^\d\d$/.test(q.m || '') ? q.m : '', c: C[q.c] && q.c !== 'x' ? q.c : '',
      p: q.p ? q.p.split(',').filter(function (x) { return P[x]; }) : [], im: IM[q.im] ? q.im : '', s: +q.s > 0 && +q.s < 115 ? +q.s : 0,
      k: NAVI[q.k] ? q.k : '', coll: COLL[q.coll] ? q.coll : '', sort: q.sort === 'old' ? 'old' : 'new' };
  }
  function libToQ(L) { return { q: L.q, y: L.y, m: L.y ? L.m : '', c: L.c, p: L.p.join(','), im: L.im, s: L.s || '', k: L.k, coll: L.coll, sort: L.sort === 'old' ? 'old' : '' }; }
  function libActive(L) { return !!(L && (L.q || L.y || L.c || L.p.length || L.im || L.s || L.k || L.coll)); }
  function openLibrary(f) {
    f = f || {};
    var L = libFromQ({});
    if (f.q) L.q = f.q;
    if (f.city && f.city !== 'all') L.c = f.city;
    if (f.prayers) L.p = f.prayers.slice();
    if (f.imam) L.im = f.imam;
    if (f.surah) L.s = +f.surah;
    if (f.month) { L.y = f.month.slice(0, 4); L.m = f.month.slice(5, 7); }
    if (f.coll) L.coll = f.coll;
    if (f.cat && NAVI[f.cat]) L.k = f.cat;
    if (f.scope && /^\d{4}$/.test(f.scope)) L.y = f.scope;
    if (S.menuOpen) showMenu(false);
    go(pageHash('library', '', libToQ(L)));
  }
  PAGE.library = function (arg, q) {
    LIB.st = libFromQ(q); LIB.n = 60;
    var inp = $('#libQ'); if (inp && document.activeElement !== inp) inp.value = LIB.st.q;
    histIndex().then(function () { if (PG.cur === 'library') libRender(); }, function () { });
    libRender();
  };
  function libSet(patch, push) {
    var L = LIB.st, was = libActive(L);
    Object.keys(patch).forEach(function (k) { L[k] = patch[k]; });
    if ('y' in patch && !('m' in patch)) L.m = '';
    LIB.n = 60;
    var h = pageHash('library', '', libToQ(L));
    try { if (push || was !== libActive(L)) history.pushState({ hr: 1 }, '', h); else history.replaceState(history.state, '', h); } catch (e) { }
    PG.q = libToQ(L); PG.key = 'library/' + qs(PG.q);
    libRender(true);
  }
  function libTotal() { var n = S.all.length; if (HIST.idx) Object.keys(HIST.idx.years).forEach(function (y) { n += HIST.idx.years[y]; }); return n; }
  function prCount(p) { var n = HIST.idx ? (HIST.idx.kinds[p] || 0) : 0; S.all.forEach(function (r) { if (r.p === p) n++; }); return n; }
  function libAllLoaded() { var ys = histYears(); return ys.length > 0 && ys.every(function (y) { return HIST.y[y]; }); }
  function libRender(toTop) {
    var L = LIB.st; if (!L) return;
    var act = libActive(L);
    $('#libLanding').hidden = act; $('#libResults').hidden = !act;
    $('#pg-library').classList.toggle('lib-on', act);
    var qx = $('.lib-qx'); if (qx) qx.hidden = !L.q;
    libHead(L);
    if (!act) { libLanding(); return; }
    libEnsure(L); libCompute(L); libFacets(L); libBar(L); libList();
    if (toTop) { var el = $('#libResults'), y = el.getBoundingClientRect().top + window.scrollY - 150; if (window.scrollY > y) window.scrollTo(0, Math.max(0, y)); }
  }
  function libEnsure(L) {
    if (!HIST.idx) return;
    var need = L.coll ? [] : (L.y ? [L.y] : histYears()).filter(function (y) { return HIST.idx.years[y] && !HIST.y[y]; });
    var bar = $('#lrProg');
    if (!need.length) { if (!LIB.loading) bar.hidden = true; return; }
    if (LIB.loading) return;
    LIB.loading = true; bar.hidden = false;
    var tot = histYears().length, i = 0;
    function prog() { var got = histYears().filter(function (x) { return HIST.y[x]; }).length; $('i', bar).style.width = Math.max(6, Math.round(got / tot * 100)) + '%'; }
    prog();
    function next() {
      if (i >= need.length) return Promise.resolve();
      var y = need[i++];
      return histLoad(y).then(function () { prog(); clearTimeout(LIB.t); LIB.t = setTimeout(function () { if (PG.cur === 'library') libRender(); }, 180); }, function () { }).then(next);
    }
    Promise.all([next(), next(), next()]).then(function () { LIB.loading = false; bar.hidden = true; if (PG.cur === 'library') libRender(); });
  }
  function hasSurah(r, n) { var s = r.s; if (!s) return false; for (var i = 0; i < s.length; i++) if (s[i][0] === n) return true; return false; }
  function catMatch(r, cat) {
    var nav = NAVI[cat]; if (!nav) return true;
    if (nav.p && nav.p.indexOf(r.p) >= 0) return true;
    return !!nav.k && (r.k || []).some(function (k) { return nav.k.some(function (x) { return k === x || (x.slice(-1) === '*' && k.indexOf(x.slice(0, -1)) === 0); }); });
  }
  var NAVKEYS = null;
  function navKeys(r) {
    if (r._nk) return r._nk;
    if (!NAVKEYS) NAVKEYS = Object.keys(NAVI);
    var o = []; for (var i = 0; i < NAVKEYS.length; i++) if (catMatch(r, NAVKEYS[i])) o.push(NAVKEYS[i]);
    return (r._nk = o);
  }
  function libCompute(L) {
    var toks = norm(L.q).split(' ').filter(Boolean), src = L.coll ? S.all : histAll();
    var F = { y: {}, m: {}, c: {}, p: {}, im: {}, s: {}, k: {} }, out = [];
    for (var i = 0; i < src.length; i++) {
      var r = src[i];
      if (L.coll && !COLL[L.coll].f(r)) continue;
      if (toks.length) { var q = qOf(r), ok = true; for (var j = 0; j < toks.length; j++) if (q.indexOf(toks[j]) < 0) { ok = false; break; } if (!ok) continue; }
      var yr = r.d.slice(0, 4), mo = r.d.slice(5, 7), nk = navKeys(r);
      var fy = !L.y || yr === L.y, fm = !L.m || mo === L.m, fc = !L.c || r.c === L.c, fp = !L.p.length || L.p.indexOf(r.p) >= 0,
        fi = !L.im || r.im.indexOf(L.im) >= 0, fs = !L.s || hasSurah(r, L.s), fk = !L.k || nk.indexOf(L.k) >= 0;
      if (fm && fc && fp && fi && fs && fk) F.y[yr] = (F.y[yr] || 0) + 1;
      if (fy && fc && fp && fi && fs && fk) F.m[mo] = (F.m[mo] || 0) + 1;
      if (fy && fm && fp && fi && fs && fk) F.c[r.c] = (F.c[r.c] || 0) + 1;
      if (fy && fm && fc && fi && fs && fk) F.p[r.p] = (F.p[r.p] || 0) + 1;
      if (fy && fm && fc && fp && fs && fk) for (var a = 0; a < r.im.length; a++) F.im[r.im[a]] = (F.im[r.im[a]] || 0) + 1;
      if (fy && fm && fc && fp && fi && fk && r.s) { var seen = {}; for (var b2 = 0; b2 < r.s.length; b2++) { var n = r.s[b2][0]; if (!seen[n]) { seen[n] = 1; F.s[n] = (F.s[n] || 0) + 1; } } }
      if (fy && fm && fc && fp && fi && fs) for (var c2 = 0; c2 < nk.length; c2++) F.k[nk[c2]] = (F.k[nk[c2]] || 0) + 1;
      if (fy && fm && fc && fp && fi && fs && fk) out.push(r);
    }
    if (L.sort === 'old') out.reverse();
    LIB.res = out; LIB.F = F; S.libRes = out;
  }
  function libHead(L) {
    var t = 'Every prayer since 2006', bits = [];
    if (libActive(L)) {
      if (L.im) bits.push('Sheikh ' + IM[L.im].en);
      if (L.p.length) bits.push(L.p.map(prLabel).join(', '));
      if (L.k) bits.push(NAVI[L.k].t);
      if (L.coll) bits.push(COLL[L.coll].t);
      if (L.s) bits.push('Surah ' + sName(L.s));
      if (L.c) bits.push(C[L.c].en);
      if (L.y) bits.push((L.m ? MONF[+L.m - 1] + ' ' : '') + L.y);
      t = bits.length ? bits.join(' · ') : 'Results for “' + L.q + '”';
    }
    $('#libTitle').textContent = t;
    PG.title = libActive(L) ? t : 'Library'; setTitle();
    $('#libLede').textContent = libActive(L) ? '' : fmtNum(libTotal()) + ' recordings from Masjid al-Haram and the Prophet’s Mosque. Browse by year, prayer, imam or surah, or search.';
    $('#libCrumbs').innerHTML = '<a href="#/">Home</a><span aria-hidden="true">/</span>' + (libActive(L) ? '<a href="#/library">Library</a><span aria-hidden="true">/</span><span aria-current="page">Results</span>' : '<span aria-current="page">Library</span>');
  }
  /* --- landing --- */
  function libLanding() {
    var host = $('#libLanding'), ys = histYears().filter(function (y) { return y >= '2006'; }).reverse();
    var mx = Math.max.apply(null, ys.map(yearCount).concat([1]));
    var yh = ys.length ? ys.map(function (y) { var n = yearCount(y); return '<button class="lly" data-lf="y" data-v="' + y + '" aria-label="' + y + ', ' + fmtNum(n) + ' recordings"><span class="bar"><i style="--h:' + Math.max(.03, n / mx).toFixed(3) + '"></i></span><b class="num">' + y + '</b><small class="num">' + fmtNum(n) + '</small></button>'; }).join('')
      : Array.apply(null, Array(21)).map(function () { return '<span class="lly sk"><span class="bar"><i style="--h:.5"></i></span></span>'; }).join('');
    var ph = LPR.map(function (p) { var n = prCount(p); return n ? '<button class="llp" data-lf="p" data-v="' + p + '"><span class="llp-ar" lang="ar">' + esc(P[p][1]) + '</span><b>' + esc(prLabel(p)) + '</b><small class="num">' + fmtNum(n) + ' recordings</small></button>' : ''; }).join('');
    var cats = NAV.filter(function (g) { return g[0] !== 'Daily prayers'; }).map(function (g) {
      var items = g[1].filter(function (x) { return navCount(x[0]); });
      return items.length ? '<div class="llc"><h3>' + esc(g[0]) + '</h3>' + items.map(function (x) { return '<button data-lf="k" data-v="' + x[0] + '"><span>' + esc(x[1]) + '</span><small class="num">' + fmtNum(navCount(x[0])) + '</small></button>'; }).join('') + '</div>' : '';
    }).join('');
    host.innerHTML =
      '<section class="ll-sec"><div class="ll-h"><h2>Browse by year</h2><p>Choose a year to see every prayer from it, day by day.</p></div><div class="ll-years">' + yh + '</div></section>' +
      '<section class="ll-sec"><div class="ll-h"><h2>Browse by prayer</h2></div><div class="ll-prayers">' + ph + '</div></section>' +
      '<section class="ll-sec"><div class="ll-h"><h2>Browse by imam</h2><div class="im-tabs" role="group" aria-label="Imams of"><button class="chip" data-llg="mk" aria-pressed="' + (LIB.llg === 'mk') + '">Masjid al-Haram</button><button class="chip" data-llg="md" aria-pressed="' + (LIB.llg === 'md') + '">The Prophet’s Mosque</button><button class="chip" data-llg="former" aria-pressed="' + (LIB.llg === 'former') + '">Earlier imams</button></div></div><div class="ll-imams" id="llImams">' + llImams(LIB.llg) + '</div></section>' +
      '<section class="ll-sec"><div class="ll-h"><h2>Browse by surah</h2><label class="fc-find ll-find">' + icon('search') + '<input id="llSq" type="search" placeholder="Find a surah by name or number" aria-label="Find a surah" autocomplete="off"></label></div><div class="ll-surahs" id="llSurahs">' + llSurahs('') + '</div></section>' +
      '<section class="ll-sec"><div class="ll-h"><h2>From haramain.info</h2><p>Every section of the original site, kept here.</p></div><div class="ll-cats">' + (cats || '<p class="ll-wait">Loading the sections…</p>') + '</div></section>';
  }
  function llImams(g) {
    return groupList(g).map(function (i) { var n = imTotal(i.id); return '<button class="lli" data-lf="im" data-v="' + i.id + '"><span class="lli-ph">' + (i.full ? '<img src="' + esc(i.full) + '" alt="" loading="lazy" decoding="async">' : avatar(i.id)) + '</span><b>' + esc(i.en) + '</b><small class="num">' + (n ? fmtNum(n) + ' recordings' : 'In the archive') + '</small></button>'; }).join('');
  }
  function llSurahs(q) {
    q = norm(q);
    return SURAHS.map(function (s, i) { var n = i + 1, k = norm(n + ' ' + s[1] + ' ' + s[2] + ' ' + s[0]); return !q || k.indexOf(q) >= 0 ? '<button class="lls" data-lf="s" data-v="' + n + '"><span class="num">' + n + '</span><b>' + esc(s[1]) + '</b><span class="nk" lang="ar">' + esc(s[0]) + '</span></button>' : ''; }).join('') || '<p class="ll-wait">No surah matches.</p>';
  }
  /* --- results --- */
  function fcSec(t, clr, body, cls) { return '<section class="fc' + (cls ? ' ' + cls : '') + '"><div class="fc-h"><h4>' + t + '</h4>' + (clr ? '<button class="fc-x" data-lfx="' + clr + '">Clear</button>' : '') + '</div>' + body + '</section>'; }
  function yHint(L, y) { // a count for a year whose shard is not loaded yet, when the index can answer it
    if (L.q || L.m || L.c || L.p.length || L.s || L.k || L.coll) return null;
    if (!L.im) return yearCount(y);
    var ix = HIST.idx && HIST.idx.imams[L.im], n = (ix && ix[y]) || 0;
    S.all.forEach(function (r) { if (r.d.slice(0, 4) === y && r.im.indexOf(L.im) >= 0) n++; }); return n;
  }
  function libFacets(L) {
    var F = LIB.F, all = libAllLoaded(), h = '<div class="fc-top"><b>Filters</b><button class="icon-btn" data-act="lf-close" aria-label="Close the filters">' + icon('x') + '</button></div>';
    h += fcSec('Mosque', L.c ? 'c' : '', '<div class="fc-seg">' + [['', 'Both'], ['mk', 'Makkah'], ['md', 'Madinah']].map(function (x) { return '<button data-lf="c" data-v="' + x[0] + '" aria-pressed="' + (L.c === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>');
    var ys = histYears().filter(function (y) { return y >= '2006'; });
    h += fcSec('Year', L.y ? 'y' : '', '<div class="fc-years"><button data-lf="y" data-v="" aria-pressed="' + !L.y + '"><b>All</b></button>' + ys.map(function (y) { var n = all || HIST.y[y] ? (F.y[y] || 0) : yHint(L, y); return '<button data-lf="y" data-v="' + y + '" aria-pressed="' + (L.y === y) + '"' + (n === 0 && L.y !== y ? ' class="z"' : '') + '><b class="num">' + y + '</b><small class="num">' + (n == null ? '·' : fmtNum(n)) + '</small></button>'; }).join('') + '</div>');
    if (L.y) h += fcSec('Month', L.m ? 'm' : '', '<div class="fc-months">' + MON.map(function (m, i) { var k = pad(i + 1), n = F.m[k] || 0; return '<button data-lf="m" data-v="' + k + '" aria-pressed="' + (L.m === k) + '"' + (n || L.m === k ? '' : ' disabled') + '>' + m + '</button>'; }).join('') + '</div>');
    var pk = LPR.concat(['adhan', 'khutbah', 'other']).filter(function (p) { return F.p[p] || L.p.indexOf(p) >= 0; });
    h += fcSec('Prayer', L.p.length ? 'p' : '', '<div class="fc-list">' + pk.map(function (p) { return '<button class="fc-o" data-lf="p" data-v="' + p + '" aria-pressed="' + (L.p.indexOf(p) >= 0) + '"><span class="ck" aria-hidden="true"></span><span>' + esc(prLabel(p)) + '</span><small class="num">' + fmtNum(F.p[p] || 0) + '</small></button>'; }).join('') + '</div>');
    var ims = Object.keys(F.im).filter(function (id) { return IM[id]; }).sort(function (a, b) { return F.im[b] - F.im[a]; });
    if (L.im && ims.indexOf(L.im) < 0) ims.unshift(L.im);
    h += fcSec('Imam', L.im ? 'im' : '', (ims.length > 8 ? '<label class="fc-find">' + icon('search') + '<input data-ff="ims" type="search" placeholder="Find an imam" aria-label="Find an imam" autocomplete="off"></label>' : '') +
      '<div class="fc-list" data-fl="ims">' + ims.map(function (id, i) { return '<button class="fc-o fc-im' + (i >= 8 && L.im !== id ? ' more' : '') + '" data-lf="im" data-v="' + id + '" aria-pressed="' + (L.im === id) + '" data-k="' + esc(norm(IM[id].en + ' ' + IM[id].ar)) + '">' + avatar(id) + '<span>' + esc(IM[id].en) + '</span><small class="num">' + fmtNum(F.im[id] || 0) + '</small></button>'; }).join('') + '</div>' +
      (ims.length > 8 ? '<button class="fc-all" data-act="fc-all">Show all ' + ims.length + '</button>' : ''));
    var ss = Object.keys(F.s).map(Number).sort(function (a, b) { return F.s[b] - F.s[a]; });
    if (L.s && ss.indexOf(L.s) < 0) ss.unshift(L.s);
    if (ss.length) h += fcSec('Surah', L.s ? 's' : '', (ss.length > 8 ? '<label class="fc-find">' + icon('search') + '<input data-ff="ss" type="search" placeholder="Find a surah" aria-label="Find a surah" autocomplete="off"></label>' : '') +
      '<div class="fc-list" data-fl="ss">' + ss.map(function (n, i) { var s = SURAHS[n - 1]; return '<button class="fc-o' + (i >= 8 && L.s !== n ? ' more' : '') + '" data-lf="s" data-v="' + n + '" aria-pressed="' + (L.s === n) + '" data-k="' + esc(norm(n + ' ' + s[1] + ' ' + s[2] + ' ' + s[0])) + '"><span class="fc-n num">' + n + '</span><span>' + esc(s[1]) + '</span><small class="num">' + fmtNum(F.s[n] || 0) + '</small></button>'; }).join('') + '</div>' +
      (ss.length > 8 ? '<button class="fc-all" data-act="fc-all">Show all ' + ss.length + '</button>' : ''));
    var ks = Object.keys(NAVI).filter(function (k) { return !NAVI[k].p && (F.k[k] || L.k === k); });
    if (ks.length) h += fcSec('From haramain.info', L.k ? 'k' : '', '<div class="fc-list">' + ks.map(function (k) { return '<button class="fc-o" data-lf="k" data-v="' + k + '" aria-pressed="' + (L.k === k) + '"><span class="ck rd" aria-hidden="true"></span><span>' + esc(NAVI[k].t) + '</span><small class="num">' + fmtNum(F.k[k] || 0) + '</small></button>'; }).join('') + '</div>');
    h += '<div class="fc-foot"><button class="btn gold" data-act="lf-close">Show ' + fmtNum(LIB.res.length) + ' recordings</button></div>';
    $('#lrFacets').innerHTML = h;
  }
  function libChips(L) {
    var ch = [];
    if (L.q) ch.push(['q', '“' + L.q + '”']);
    if (L.c) ch.push(['c', C[L.c].en]);
    if (L.y) ch.push(['y', L.y]);
    if (L.y && L.m) ch.push(['m', MONF[+L.m - 1]]);
    L.p.forEach(function (p) { ch.push(['p:' + p, prLabel(p)]); });
    if (L.im) ch.push(['im', IM[L.im].en]);
    if (L.s) ch.push(['s', 'Surah ' + sName(L.s)]);
    if (L.k) ch.push(['k', NAVI[L.k].t]);
    if (L.coll) ch.push(['coll', COLL[L.coll].t]);
    return ch;
  }
  function libBar(L) {
    var ch = libChips(L);
    $('#lrBar').innerHTML = '<button class="lr-fbtn" data-act="lf-open">' + icon('grid') + '<span>Filters</span>' + (ch.length ? '<span class="n num">' + ch.length + '</span>' : '') + '</button>' +
      '<div class="lr-chips">' + ch.map(function (c) { return '<span class="pill">' + esc(c[1]) + '<button data-lx="' + c[0] + '" aria-label="Remove ' + esc(c[1]) + '">' + icon('x') + '</button></span>'; }).join('') + (ch.length > 1 ? '<button class="lr-clear" data-act="lib-reset">Clear all</button>' : '') + '</div>' +
      '<span class="lr-count"><b class="num">' + fmtNum(LIB.res.length) + '</b> recordings' + (LIB.loading ? '<span class="lr-dots" aria-hidden="true">…</span>' : '') + '</span>' +
      '<label class="lr-sort"><span class="sr">Order</span><select id="lrSort"><option value="new"' + (L.sort === 'new' ? ' selected' : '') + '>Newest first</option><option value="old"' + (L.sort === 'old' ? ' selected' : '') + '>Oldest first</option></select>' + icon('caret') + '</label>';
  }
  function lrRow(r, ctx) {
    var id0 = firstIm(r), cx = typeof ctx === 'string' ? ctx : 'lib';
    if (!r.parts.length) {
      var pic = r.img && r.img.length;
      return '<article class="lr-row lr-media" data-row="' + r.id + '"><button class="lr-play" ' + (pic ? 'data-pics="' + r.id + '"' : 'data-watch="' + r.id + '"') + ' aria-label="' + (pic ? 'Open the pictures' : 'Watch the video') + '">' + icon(pic ? 'grid' : 'film') + '</button>' +
        '<div class="lr-m"><div class="lr-t"><b>' + esc(recTitle(r)) + '</b>' + (r.c !== 'x' ? '<span class="tag ' + r.c + '">' + C[r.c].en + '</span>' : '') + '</div><div class="lr-w"><span>' + (pic ? r.img.length + ' pictures' : 'Video') + (r.im.length ? ' · ' + esc(imNames(r)) : '') + '</span></div></div><div class="lr-x"></div></article>';
    }
    var can = playable(r).length > 0, multi = r.parts.length > 1, len = totalT(r), st = surahText(r);
    var th = r.yt && REMOTE_OK ? ' lr-thumb" style="background-image:url(https://i.ytimg.com/vi/' + r.yt + '/mqdefault.jpg)' : ''; // the prayer's own video still, from YouTube
    return '<article class="lr-row' + (th ? ' has-th' : '') + '" data-row="' + r.id + '"><button class="lr-play' + th + '" data-play="' + r.id + '" data-ctx="' + cx + '" aria-label="' + (can ? 'Play ' : 'Open ') + esc(recTitle(r) + ', ' + C[r.c].en + ', ' + fmtDate(r.d, { full: true, y: true })) + '">' + icon('play', 'f') + '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></button>' +
      '<div class="lr-m"><div class="lr-t"><b>' + esc(recTitle(r)) + '</b>' + (r.c !== 'x' ? '<span class="tag ' + r.c + '">' + C[r.c].en + '</span>' : '') + '</div>' +
      '<div class="lr-w">' + (id0 && IM[id0] ? '<span class="fx" data-imam="' + id0 + '" title="Sheikh ' + esc(imName(id0)) + '">' + avatar(id0) + '</span>' : '') + '<span>' + esc(imNames(r) || whoOf(r)) + '</span></div>' + (st ? '<div class="lr-s">' + esc(st) + '</div>' : '') + '</div>' +
      '<div class="lr-x">' + (multi ? '<button class="lr-pt" data-act="lr-parts" aria-expanded="false">' + r.parts.length + ' parts' + icon('caret') + '</button>' : '') + '<span class="lr-d num">' + (len ? fmtT(len) : '') + '</span>' +
      (r.yt ? '<button class="icon-btn lr-ib" data-watch="' + r.id + '" aria-label="Watch the video">' + icon('film') + '</button>' : '') + '<button class="icon-btn lr-ib" data-more="' + r.id + '" aria-label="More for this recording">' + icon('more', 'f') + '</button></div>' +
      (multi ? '<div class="lr-parts" hidden>' + r.parts.map(function (p, i) { return '<button class="lr-part" data-play="' + r.id + '" data-pi="' + i + '" data-ctx="' + cx + '">' + icon('play', 'f') + '<b>' + esc(p.l || 'Part ' + (i + 1)) + '</b><span>' + esc(imName(p.im) || '') + '</span><span class="num">' + (p.t ? fmtT(p.t) : '') + '</span></button>'; }).join('') + '</div>' : '') + '</article>';
  }
  function libList() {
    var res = LIB.res, host = $('#libList'), n = Math.min(res.length, LIB.n);
    if (!res.length) {
      host.innerHTML = LIB.loading || !HIST.idx ? Array.apply(null, Array(6)).map(function () { return '<div class="lr-row sk"><span class="lr-play"></span><div class="lr-m"><span class="skel" style="width:40%"></span><span class="skel" style="width:62%"></span></div></div>'; }).join('')
        : '<div class="empty"><b>Nothing matches</b>Try fewer words, another year, or remove a filter.<div style="margin-top:18px"><button class="btn ghost sm" data-act="lib-reset">Clear the filters</button></div></div>';
      $('#libMore').innerHTML = ''; return;
    }
    var html = '', last = null;
    for (var i = 0; i < n; i++) {
      var r = res[i];
      if (r.d !== last) { if (last !== null) html += '</div>'; html += '<h3 class="lr-day"><span>' + esc(fmtDate(r.d, { full: true, y: true })) + '</span>' + (r.h ? '<small>' + esc(fmtH(r.h)) + '</small>' : '') + '</h3><div class="lr-rows">'; last = r.d; }
      html += lrRow(r);
    }
    host.innerHTML = html + '</div>';
    $('#libMore').innerHTML = n < res.length ? '<button class="btn ghost sm" data-act="lib-more">Show more · ' + fmtNum(res.length - n) + ' left</button>' : '<span class="lr-end">' + (res.length > 20 ? 'That is everything' : '') + '</span>';
    markPlaying();
  }
  function libFilters(on) {
    LIBF.open = on;
    var w = $('#lrFacetsWrap'); if (!w) return;
    w.classList.toggle('open', on);
    document.body.classList.toggle('locked', on || S.npOpen || S.sheetOpen || S.menuOpen);
  }
  function libClick(e, t) {
    var b;
    if ((b = t.closest('[data-lf]'))) {
      var k = b.dataset.lf, v = b.dataset.v, L = LIB.st, patch = {};
      if (k === 'p') { var p = L.p.slice(), i = p.indexOf(v); if (i >= 0) p.splice(i, 1); else p.push(v); patch.p = p; }
      else if (k === 's') patch.s = L.s === +v ? 0 : +v;
      else patch[k] = L[k] === v ? '' : v;
      libSet(patch, !libActive(L)); return true;
    }
    if ((b = t.closest('[data-lx]'))) { var x = b.dataset.lx, L2 = LIB.st, pt = {}; if (x.indexOf('p:') === 0) pt.p = L2.p.filter(function (y) { return y !== x.slice(2); }); else if (x === 's') pt.s = 0; else pt[x] = ''; if (x === 'q') $('#libQ').value = ''; libSet(pt); return true; }
    if ((b = t.closest('[data-lfx]'))) { var f = b.dataset.lfx, pp = {}; pp[f] = f === 'p' ? [] : f === 's' ? 0 : ''; libSet(pp); return true; }
    if ((b = t.closest('[data-llg]'))) { LIB.llg = b.dataset.llg; $$('[data-llg]').forEach(function (z) { z.setAttribute('aria-pressed', String(z.dataset.llg === LIB.llg)); }); $('#llImams').innerHTML = llImams(LIB.llg); return true; }
    if ((b = t.closest('[data-act=fc-all]'))) { var sec = b.closest('.fc'); $$('.fc-o.more', sec).forEach(function (o) { o.classList.remove('more'); }); b.remove(); return true; }
    if ((b = t.closest('[data-act=lr-parts]'))) { var row = b.closest('.lr-row'), pl = $('.lr-parts', row); pl.hidden = !pl.hidden; b.setAttribute('aria-expanded', String(!pl.hidden)); return true; }
    if ((b = t.closest('[data-act=lf-open]'))) { libFilters(true); return true; }
    if ((b = t.closest('[data-act=lf-close]'))) { libFilters(false); return true; }
    if ((b = t.closest('[data-act=lib-reset]'))) { $('#libQ').value = ''; libSet({ q: '', y: '', m: '', c: '', p: [], im: '', s: 0, k: '', coll: '', sort: 'new' }); return true; }
    if ((b = t.closest('[data-act=lib-more]'))) { LIB.n += 60; libList(); return true; }
    if ((b = t.closest('[data-act=lib-qx]'))) { $('#libQ').value = ''; libSet({ q: '' }); $('#libQ').focus(); return true; }
    if ((b = t.closest('.lr-row')) && !t.closest('button,a') && b.dataset.row) { var rr = rec(b.dataset.row); if (rr && rr.parts.length) playRecord(rr.id, undefined, PG.cur === 'imam' ? 'imam' : 'lib'); return true; }
    return false;
  }
  function bindLib() {
    var qt = 0, inp = $('#libQ');
    inp.addEventListener('input', function () { clearTimeout(qt); qt = setTimeout(function () { var v = inp.value.trim(); if (v !== LIB.st.q) libSet({ q: v }); }, 220); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { clearTimeout(qt); var v = inp.value.trim(); if (v !== LIB.st.q) libSet({ q: v }); if (window.innerWidth < 800) inp.blur(); } });
    $('#pg-library').addEventListener('input', function (e) {
      var t = e.target;
      if (t.id === 'llSq') { $('#llSurahs').innerHTML = llSurahs(t.value); return; }
      if (t.dataset.ff) { var q = norm(t.value), list = $('[data-fl=' + t.dataset.ff + ']', t.closest('.fc')); $$('.fc-o', list).forEach(function (o) { o.classList.toggle('hid', !!q && o.dataset.k.indexOf(q) < 0); if (q) o.classList.remove('more'); }); }
    });
    $('#pg-library').addEventListener('change', function (e) { if (e.target.id === 'lrSort') libSet({ sort: e.target.value }); });
    $('#lrFacetsWrap').addEventListener('click', function (e) { if (e.target.id === 'lrFacetsWrap') libFilters(false); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting && PG.cur === 'library' && libActive(LIB.st) && LIB.n < LIB.res.length) { LIB.n += 60; libList(); } }); }, { rootMargin: '900px 0px' }).observe($('#libMore'));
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

  /* ================= sheet ================= */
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
      if (!S.npOpen) document.body.classList.remove('locked');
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
  // the close button on the bar: stop, empty the queue and put the bar away until something is played again
  function closePlayer() {
    try { audio.pause(); } catch (e) { }
    S.queue = []; S.qi = -1;
    if (S.npOpen) { if (location.hash === '#now' || /^#rec-/.test(location.hash)) back(); else showNP(false); }
    var m = $('#mini'); m.classList.remove('on');
    setTimeout(function () { if (!cur()) { m.hidden = true; try { audio.removeAttribute('src'); audio.load(); } catch (e) { } } }, 700);
    try { if ('mediaSession' in navigator) navigator.mediaSession.metadata = null; } catch (e) { }
    markPlaying(); markMu();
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
    var mu = !IM[imId] ? muById(r.mu || (r.p === 'adhan' && (muMatch(r.t || r.who || '', r.c) || {}).id)) : null;
    $('#miniArt').innerHTML = mu ? muArt(mu, '') : portrait(imId);
    $('#miniT').textContent = recTitle(r) + ' · ' + C[r.c].en;
    $('#miniS').textContent = mu ? mu.en : 'Sheikh ' + imName(imId) + (p.l ? ' · ' + p.l : '');
    $('#npArt').innerHTML = mu ? '<a class="np-face" href="' + muPage(mu) + '" data-np-go aria-label="' + esc(mu.en) + ', the muadhins">' + muArt(mu, 'sq-np', true) + '</a>'
      : IM[imId] ? '<a class="np-face" href="#/imam/' + imId + '" data-np-go aria-label="Sheikh ' + esc(imName(imId)) + ', his page">' + face(imId, 'sq-np', '(min-width: 861px) 400px, 320px', true) + '</a>' : face(imId, 'sq-np', '(min-width: 861px) 400px, 320px', true);
    $('#npT').textContent = recTitle(r);
    $('#npWho').innerHTML = mu ? esc(mu.en) + (mu.ar ? '<span class="nk" lang="ar">' + esc(mu.ar) + '</span>' : '') : 'Sheikh ' + esc(imName(imId)) + (p.l ? ' · ' + esc(p.l) : '') + '<span class="nk" lang="ar">' + esc((IM[imId] || {}).ar || '') + '</span>';
    $('#npWhen').textContent = C[r.c].m + ' · ' + fmtDate(r.d, { full: true, y: true }) + (r.n ? ', evening · Night ' + r.n + ' of Ramadan ' + r.h[2] : ' · ' + fmtH(r.h));
    var chips = (r.s || []).length ? surahText(r).split(', ').slice(0, 8).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') : (r.st ? '<span class="chip">' + esc(r.st) + '</span>' : '');
    $('#npSur').innerHTML = chips;
    var ext = '';
    if (r.yt) ext += '<button class="chip" data-watch="' + r.id + '" aria-label="Watch the video">' + icon('film') + '<span class="lg">Watch the video</span><span class="sm">Video</span></button>';
    ext += '<a class="chip" href="' + esc(mp3Url(p)) + '" target="_blank" rel="noopener" aria-label="Full MP3">' + icon('down') + '<span class="lg">Full MP3</span><span class="sm">MP3</span></a>';
    ext += '<a class="chip" href="' + esc(postUrl(r)) + '" target="_blank" rel="noopener" aria-label="The post on haramain.info">' + icon('link') + '<span class="lg">Post</span><span class="sm">Post</span></a>';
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
      var host = b.closest('.slot,.rowx,.part,.axt,.lr-row,.lr-part') || b;
      host.classList.toggle('playing', !!on);
    });
    markMu();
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
    audio.addEventListener('pause', function () { S.playing = false; updatePlayerUI(false); markMu(); document.body.classList.add('paused'); if (window.HScene) HScene.setLevel(0); if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused'; });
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
  function npShift() { // on wide screens, slide the Kaaba behind the artwork so the player reads cleanly
    if (!S.npOpen || !window.HScene || !HScene.setShift) return;
    var a = $('#npArt'), r = a && a.getBoundingClientRect();
    HScene.setShift(r && r.width && window.innerWidth / window.innerHeight > 1.05 ? (r.left + r.width / 2) / window.innerWidth * 2 - 1 : null);
  }
  window.addEventListener('resize', function () { if (S.npOpen) npShift(); }, { passive: true });
  function showNP(on) {
    var np = $('#np');
    if (on === S.npOpen) return;
    S.npOpen = on;
    if (on) {
      S.lastFocusNP = document.activeElement;
      np.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { np.classList.add('on'); drawWave(); }); });
      document.body.classList.add('locked', 'np-open'); document.body.classList.toggle('np-q', np.classList.contains('q-open')); updatePlayerUI(true);
      setTimeout(npShift, 60);
      setTimeout(function () { var b = $('[data-act=np-close]'); if (b) b.focus({ preventScroll: true }); }, 80);
    } else {
      np.classList.remove('on'); document.body.classList.remove('np-open', 'np-q'); setTimeout(function () { if (!S.npOpen) np.hidden = true; }, 600);
      if (window.HScene && HScene.setShift) HScene.setShift(null);
      if (!S.sheetOpen) document.body.classList.remove('locked');
      if (S.lastFocusNP && S.lastFocusNP.focus) try { S.lastFocusNP.focus({ preventScroll: true }); } catch (e) { }
    }
    sceneCheck();
  }

  /* ================= video: the cinema and the theater ================= */
  var SBN = 30, SBC = 6, SBR = 5, W = { sel: null, startAt: 0, scrubT: 0 };
  function vidDur(r) { return (r.v && r.v[0]) || totalT(r); }
  function hasVid(r) { return !!(r && (r.yt || r.ae || r.live)); }
  function vKey(r) { return r.yt || r.ae || ''; }
  function posterUrl(r, hd) {
    if (r.live) { var lv = latestVid(r.c); return lv ? posterUrl(lv, hd) : ''; }
    if (!r.yt && r.ae) return 'https://archive.org/services/img/' + r.ae;
    if (r.v) return VID + r.yt + (hd && r.v[2] ? '-hd' : '') + '.jpg';
    if (REMOTE_OK && r.yt) return 'https://i.ytimg.com/vi/' + r.yt + (hd ? '/maxresdefault.jpg' : '/mqdefault.jpg');
    if (r.yt && !r.v) return 'https://i.ytimg.com/vi/' + r.yt + '/mqdefault.jpg';
    return '';
  }
  function spriteUrl(r) { return r.v && r.v[1] ? VID + r.yt + '-sb.jpg' : ''; }
  function frameBg(k) { var x = k % SBC, y = Math.floor(k / SBC); return (x / (SBC - 1) * 100).toFixed(3) + '% ' + (y / (SBR - 1) * 100).toFixed(3) + '%'; }
  function thumbBg(r) {
    if (!r.yt && r.ae) return 'background-image:url(https://archive.org/services/img/' + r.ae + ');background-size:cover;background-position:center';
    if (REMOTE_OK && r.yt) return 'background-image:url(https://i.ytimg.com/vi/' + r.yt + '/mqdefault.jpg);background-size:cover;background-position:center';
    if (r.tb == null) return '';
    var a = Math.floor(r.tb / 100), k = r.tb % 100;
    return 'background-image:url(' + VID + 'at' + a + '.jpg);background-size:1000% 1000%;background-position:' + ((k % 10) / 9 * 100).toFixed(3) + '% ' + (Math.floor(k / 10) / 9 * 100).toFixed(3) + '%';
  }
  function ytAt(r, t) {
    if (r.live) return 'https://www.youtube.com/channel/' + LIVE_CH[r.c] + '/live';
    if (!r.yt && r.ae) return 'https://archive.org/details/' + r.ae;
    return 'https://www.youtube.com/watch?v=' + r.yt + (t ? '&t=' + Math.floor(t) + 's' : '');
  }
  function embedUrl(r, t) {
    if (r.live) return 'https://www.youtube.com/embed/live_stream?channel=' + LIVE_CH[r.c] + '&autoplay=1&playsinline=1&rel=0';
    if (!r.yt && r.ae) return 'https://archive.org/embed/' + encodeURIComponent(r.ae) + '?autoplay=1';
    return 'https://www.youtube-nocookie.com/embed/' + r.yt + '?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1' + (t ? '&start=' + Math.floor(t) : '') + '&origin=' + encodeURIComponent(location.origin);
  }
  function firstIm(r) { return (r.parts[0] && r.parts[0].im) || r.im[0]; }
  function vidList(c) {
    var out = [], seen = {}, wk = wkRange();
    function add(r) { if (!r || !r.yt || r.c !== c || seen[r.yt] || !(r.v || REMOTE_OK)) return; seen[r.yt] = 1; out.push(r); }
    var fresh = LIVE.list.filter(function (r) { return r.c === c; });
    CV.recs.forEach(function (r) { if (r.c === c && r.p !== 'adhan' && r.d >= wk[0] && fresh.indexOf(r) < 0) fresh.push(r); });
    S.all.forEach(function (r) { if (r.yt && r.c === c && r.d >= wk[0]) fresh.push(r); });
    fresh.sort(function (a, b) { if (a.d !== b.d) return a.d < b.d ? 1 : -1; if (a.pub && b.pub) return a.pub < b.pub ? 1 : -1; return (PORDER[b.p] || 0) - (PORDER[a.p] || 0); });
    fresh.forEach(add);
    (BOOT.vids || []).forEach(function (id) { add(rec(id)); });
    return out;
  }
  function whoOf(r) {
    if (r.live) return LIVE_NAME[r.c];
    if (r.mu) { var m = muById(r.mu); if (m) return m.en; }
    var n = imName(firstIm(r)); return n ? 'Sheikh ' + n : r.who ? (r.p === 'adhan' ? r.who : 'Sheikh ' + r.who) : C[r.c].m;
  }
  function vcHtml(r) {
    var imId = firstIm(r), wk = wkRange(), old = r.d < wk[0];
    return '<button class="vc" role="listitem" data-vsel="' + r.id + '" aria-label="' + esc(recTitle(r) + ', ' + C[r.c].en + ', ' + fmtDate(r.d, { full: true, y: true }) + ', Sheikh ' + imName(imId) + ', video ' + fmtT(vidDur(r))) + '">' +
      '<span class="th" style="background-image:url(' + esc(posterUrl(r)) + ')"' + (spriteUrl(r) ? ' data-sb="' + spriteUrl(r) + '"' : '') + '>' + (posterUrl(r, true) !== posterUrl(r) ? '<img class="hq" src="' + esc(posterUrl(r, true)) + '" alt="" loading="lazy" decoding="async" onload="if(this.naturalWidth<200)this.remove()" onerror="this.remove()">' : '') + '<span class="sp"></span><span class="bar"></span>' + (vidDur(r) ? '<span class="dur">' + fmtT(vidDur(r)) + '</span>' : (r === LIVE.list[0] ? '<span class="dur new">New</span>' : '')) + '</span>' +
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
    var g = $('#vgrid'), w = $('#vgridWrap'); if (!g || !w || w.hidden) return;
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
      '<div class="scr-who">' + (IM[imId] ? '<span class="fx" data-imam="' + imId + '" title="Sheikh ' + esc(imName(imId)) + '">' + avatar(imId) + '</span>' : avatar(imId)) + '<span>' + esc(whoOf(r)) + '</span></div><div class="s">' + esc(surahText(r, true)) + '</div></div>' +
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
  // the live broadcasts: the official channels of the Saudi Broadcasting Authority (KSA Qur'an TV from Masjid al-Haram, Sunnah TV from the Prophet's Mosque)
  var LIVE_CH = { mk: 'UCos52azQNBgW63_9uDJoPDA', md: 'UCROKYPep-UuODNwyipe6JMw' };
  var LIVE_NAME = { mk: 'KSA Qurʾan TV', md: 'Saudi Sunnah TV' };
  function liveRec(c) {
    var id = 'live-' + c, r = S.byId.get(id);
    if (!r) { r = { id: id, c: c, p: 'live', live: 1, d: '', h: null, im: [], s: [], parts: [] }; S.byId.set(id, r); }
    return r;
  }
  function latestVid(c) { var l = vidList(c); return l[0] || null; }
  function tvWho(r) {
    if (r.live) return '<div class="who"><span class="av live-av" aria-hidden="true"><i class="live-dot"></i></span><span><b>' + esc(LIVE_NAME[r.c]) + '</b><span class="who-sub">The official channel of the Saudi Broadcasting Authority</span></span></div>';
    var m = muById(r.mu);
    if (m) return '<a class="who" href="' + muPage(m) + '" data-tv-go>' + muArt(m, 'sq-av') + '<span><b>' + esc(m.en) + '</b><span class="nk" lang="ar">' + esc(m.ar || '') + '</span></span></a>';
    var imId = firstIm(r);
    if (IM[imId]) return '<a class="who" href="#/imam/' + imId + '" data-tv-go>' + avatar(imId) + '<span><b>' + esc(whoOf(r)) + '</b><span class="nk" lang="ar">' + esc(IM[imId].ar || '') + '</span></span></a>';
    return '<div class="who">' + avatar(imId) + '<span><b>' + esc(whoOf(r)) + '</b></span></div>';
  }
  function openWatch(id, keep) {
    var r = rec(id); if (!r || !hasVid(r)) return;
    var same = S.tvOpen && S.tvId === id;
    S.tvId = id; S.tvTime = 0;
    var sb = spriteUrl(r), dur = r.live ? 0 : vidDur(r), t0 = W.startAt || 0; W.startAt = 0;
    var scr = $('#tvScreen'), poster = posterUrl(r, true), site = r.yt || r.live ? 'YouTube' : 'archive.org';
    var title = r.live ? 'Live from ' + C[r.c].m : recTitle(r);
    if (!(same && keep)) {
      if (REMOTE_OK) {
        scr.classList.add('live');
        scr.innerHTML = '<iframe src="' + esc(embedUrl(r, t0)) + '" title="' + esc(title + ', ' + C[r.c].m + (r.d ? ', ' + fmtDate(r.d, { full: true, y: true }) : '')) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
        var fr = $('iframe', scr);
        if (r.yt) fr.addEventListener('load', function () { try { fr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*'); } catch (x) { } });
        if (!audio.paused) audio.pause();
      } else {
        scr.classList.remove('live');
        scr.innerHTML = (poster ? '<img class="poster" src="' + esc(poster) + '" alt="">' : '') +
          '<a class="tv-cta" href="' + esc(ytAt(r, t0)) + '" target="_blank" rel="noopener"><span class="big">' + icon('play', 'f') + '</span><b>Play on ' + site + (t0 ? ' from ' + fmtT(t0) : '') + '</b><span>On haramain.info the video plays right here. This preview can’t embed it, so it opens in a new tab.</span></a>';
      }
    }
    $('#tvMom').innerHTML = sb ? '<div class="mh">Moments from this prayer<span>' + (REMOTE_OK ? 'Tap one to jump there' : 'Tap one to watch from there') + '</span></div><div class="moments">' + [1, 4, 7, 10, 13, 16, 19, 22, 25, 28].map(function (k) {
      var t = (k + .5) / SBN * dur;
      return '<a class="mo" href="' + esc(ytAt(r, t)) + '" target="_blank" rel="noopener" data-seek="' + Math.floor(t) + '" style="background-image:url(' + sb + ');background-position:' + frameBg(k) + '" aria-label="Watch from ' + fmtT(t) + '"><span>' + fmtT(t) + '</span></a>';
    }).join('') + '</div>' : '';
    var chips = (r.s || []).length ? surahText(r).split(', ').slice(0, 8).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') : (r.st ? '<span class="chip">' + esc(r.st) + '</span>' : '');
    var when = r.live ? 'Around the clock' + (PT.ok ? ' · ' + ptNextText(r.c) : '') : (r.d ? esc(fmtDate(r.d, { full: true, y: true })) + (r.n ? ' · Night ' + r.n + ' of Ramadan ' + r.h[2] : (r.h ? ' · ' + esc(fmtH(r.h)) : '')) : '') + (dur ? ' · <span class="num">' + fmtT(dur) + '</span>' : '');
    var times = '';
    if (r.live) { var td = ptDay(makkahISO(), r.c), nx0 = ptNext(r.c); times = '<div class="tv-times">' + PTN.map(function (n) { return '<span class="' + (!nx0.tomorrow && (nx0.n === n || (nx0.n === 'jumuah' && n === 'dhuhr')) ? 'on' : '') + '"><b>' + esc(PTL[n]) + '</b><span class="num">' + ptClock(td[n]) + '</span></span>'; }).join('') + '</div>'; }
    $('#tvInfo').innerHTML = '<span class="tag ' + r.c + (r.live ? ' tag-live' : '') + '">' + (r.live ? 'Live · ' : '') + esc(C[r.c].m) + '</span><h3>' + esc(title) + '</h3>' + tvWho(r) +
      '<div class="when">' + when + '</div>' + times + '<div class="np-sur">' + chips + '</div>';
    var pis = r.live ? [] : playable(r);
    $('#tvActs').innerHTML = (r.live ? '<a class="btn gold sm" href="#watch-live-' + (r.c === 'mk' ? 'md' : 'mk') + '">' + icon('film') + 'Live from ' + (r.c === 'mk' ? 'Madinah' : 'Makkah') + '</a>' : '') +
      (pis.length ? '<button class="btn gold sm" data-tvlisten="' + r.id + '">' + icon('ears') + (REMOTE_OK ? 'Listen instead' : 'Listen to the preview') + '</button>' : '') +
      '<a class="btn ghost sm" href="' + esc(ytAt(r)) + '" target="_blank" rel="noopener">' + icon(site === 'YouTube' ? 'yt' : 'arch') + site + ' ' + icon('ext') + '</a>' +
      '<button class="btn ghost sm" data-act="tv-link">' + icon('link') + 'Copy link</button>';
    $('#tvNote').textContent = REMOTE_OK ? (r.live ? 'The official broadcast. If it shows as offline, the channel is between streams; try again in a minute.' : '') : 'The stills and moments come from the video itself.';
    var more = vidList(r.c).filter(function (x) { return x.id !== r.id; });
    if (more.length < 6) more = more.concat(vidList(r.c === 'mk' ? 'md' : 'mk').slice(0, 6 - more.length));
    $('#tvMore').innerHTML = more.slice(0, 10).map(vcHtml).join('');
    $('#tv').setAttribute('aria-label', 'Watch: ' + title + ', ' + C[r.c].m);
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
      if (!S.sheetOpen && !S.npOpen) document.body.classList.remove('locked');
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
  function quiet(vt) { ['ready', 'finished', 'updateCallbackDone'].forEach(function (k) { if (vt && vt[k] && vt[k].catch) vt[k].catch(function () { }); }); return vt; } // a skipped view transition rejects its promises; that is expected
  function setMode(m, ev) {
    store('mode', m);
    if (document.startViewTransition && !RM) {
      var x = ev && ev.clientX ? ev.clientX : window.innerWidth - 60, y = ev && ev.clientY ? ev.clientY : 34;
      var rad = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      try {
        var t = quiet(document.startViewTransition(function () { applyMode(m); }));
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
    im.onload = function () { if (im.naturalWidth > 10 && !REMOTE_OK) { REMOTE_OK = true; renderLatest(); renderWeek(); renderWatch(); S.libRes = null; refreshPages(); if (S.tvOpen && S.tvId) openWatch(S.tvId); updatePlayerUI(true); } };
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
      sec('Go to', [['The library', '#/library'], ['Prayer videos', '#/watch'], ['The archive', '#/archive'], ['The imams', '#/imams'], ['The muadhins', '#/muadhins'], ['This week', '#/?to=week'], ['Haramain services', '#/services'], ['About Haramain Info', '#/about']].map(function (g) { return { ic: icon('arrow'), t: g[0], s: '', fn: function () { go(g[1]); } }; }));
    } else {
      var st = S.loaded ? imStats() : {};
      sec('The library', [{ ic: icon('search'), t: 'Search every prayer since 2006', s: '“' + q + '”', fn: function () { openLibrary({ q: q }); } }]);
      sec('Imams', IMAMS.filter(function (i) { return norm(i.en + ' ' + i.sh + ' ' + i.ar + ' ' + i.arS).indexOf(nq) >= 0; }).slice(0, 5).map(function (i) { return { ic: esc(initials(i.en)), t: 'Sheikh ' + i.en, s: (i.now ? '' : 'Earlier imam · ') + C[i.c].m, e: st[i.id] ? fmtNum(st[i.id].n) : '', fn: function () { go('#/imam/' + i.id); } }; }));
      var sm = [];
      SURAHS.forEach(function (s, k) { var key = norm((k + 1) + ' ' + s[1] + ' ' + s[2] + ' ' + s[0] + ' surah ' + s[1]); if (key.indexOf(nq) >= 0 || (+nq === k + 1)) sm.push(k + 1); });
      sec('Surahs', sm.slice(0, 5).map(function (n) { var s = SURAHS[n - 1], c = S.wc ? S.wc.mk[n] + S.wc.md[n] : ''; return { ic: n, t: s[1] + ' · ' + s[2], s: s[0], e: c ? c + ' prayers' : '', fn: function () { openLibrary({ surah: n }); } }; }));
      var toks = nq.split(' ').filter(Boolean);
      var rs = S.all.filter(function (r) { var qq = qOf(r); return toks.every(function (t) { return qq.indexOf(t) >= 0; }); });
      sec('Recordings', rs.slice(0, 7).map(function (r) { return { ic: icon(playable(r).length ? 'play' : 'play-o', playable(r).length ? 'f' : ''), t: recTitle(r) + ' · ' + C[r.c].en + ' · ' + fmtDate(r.d, { y: true }), s: 'Sheikh ' + imNames(r) + (surahText(r, true) ? ' · ' + surahText(r, true) : ''), e: fmtT(totalT(r)), fn: function () { playRecord(r.id, undefined, 'search'); } }; }));
      var mus = muList('mk').concat(muList('md')).filter(function (m) { return m.q && norm(m.en + ' ' + m.ar).indexOf(nq) >= 0; });
      sec('Muadhins', mus.slice(0, 4).map(function (m) { return { ic: esc(initials(m.en)), t: m.en, s: 'Muadhin of ' + C[m.c].m + ' · plays his adhan', fn: function () { playMu(m.id); } }; }));
    }
    palItems = out; palSel = 0;
    $('#palR').innerHTML = html || '<p class="src" style="padding:14px">No matches.</p>';
    palMark();
  }
  function palMark() { $$('#palR .o').forEach(function (b, i) { b.classList.toggle('sel', i === palSel); if (i === palSel) b.scrollIntoView({ block: 'nearest' }); }); }
  function palPick(i) { var it = palItems[i]; if (!it) return; closePalette(); setTimeout(it.fn, 40); }

  /* ================= pages and routes ================= */
  var PG = { cur: 'home', arg: '', q: {}, key: '', shown: false, scroll: {}, title: '' };
  var PTITLE = { home: '', watch: 'Watch the prayers', library: 'Library', archive: 'The archive', album: 'The archive', imams: 'The imams', imam: 'The imams', muadhins: 'The muadhins', services: 'Haramain services', about: 'About' };
  function qs(q) {
    var k = Object.keys(q || {}).filter(function (x) { return q[x] !== '' && q[x] != null && q[x] !== 0; });
    return k.length ? '?' + k.map(function (x) { return encodeURIComponent(x) + '=' + encodeURIComponent(q[x]).replace(/%2C/g, ','); }).join('&') : '';
  }
  function pageHash(page, arg, q) { return '#/' + (page === 'home' ? '' : page) + (arg ? '/' + encodeURIComponent(arg) : '') + qs(q); }
  function parseRoute(h) {
    var o = { page: 'home', arg: '', q: {}, overlay: '', anchor: '' };
    h = h || '';
    if (/^#\//.test(h)) {
      var path = h.slice(2), qstr = '', i = path.indexOf('?');
      if (i >= 0) { qstr = path.slice(i + 1); path = path.slice(0, i); }
      var seg = path.split('/');
      o.page = seg[0] && PTITLE.hasOwnProperty(seg[0]) ? seg[0] : 'home';
      try { o.arg = decodeURIComponent(seg.slice(1).join('/') || ''); } catch (e) { o.arg = ''; }
      qstr.split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); try { o.q[decodeURIComponent(p[0])] = decodeURIComponent((p[1] || '').replace(/\+/g, ' ')); } catch (e) { } });
      if (o.q.to) o.anchor = o.q.to;
      return o;
    }
    if (h === '#library') o.page = 'library';
    else if (/^#imam-/.test(h)) { o.page = 'imam'; o.arg = h.slice(6); }
    else if (/^#album-/.test(h)) { o.page = 'album'; o.arg = h.slice(7); }
    else if (h === '#now' || /^#rec-/.test(h) || /^#watch-/.test(h)) { o.page = ''; o.overlay = h; }
    else if (h.length > 1) o.anchor = h.slice(1);
    return o;
  }
  function crumbs(list, here) {
    return '<nav class="crumbs" aria-label="Breadcrumb">' + list.map(function (x) { return '<a href="' + x[0] + '">' + esc(x[1]) + '</a><span aria-hidden="true">/</span>'; }).join('') + '<span aria-current="page">' + esc(here) + '</span></nav>';
  }
  function setTitle() { var t = PG.title || PTITLE[PG.cur]; document.title = (t ? t + ' · ' : '') + 'Haramain Recordings'; }
  function showPage(page, arg, q, isPop) {
    var key = page + '/' + (arg || '') + qs(q);
    if (PG.shown && key === PG.key) return;
    var same = PG.shown && page === PG.cur;
    if (PG.shown) PG.scroll[PG.key] = window.scrollY;
    function swap() {
      if (!same) $$('#app > .page').forEach(function (el) { var on = el.dataset.page === page; el.hidden = !on; el.classList.toggle('on', on); });
      PG.cur = page; PG.arg = arg || ''; PG.q = q || {}; PG.key = key; PG.shown = true; PG.title = '';
      document.body.dataset.page = page;
      if (PAGE[page]) PAGE[page](PG.arg, PG.q, same);
      setTitle();
      $$('.nav a[data-nav]').forEach(function (a) { var n = a.dataset.nav; a.setAttribute('aria-current', String(n === page || (page === 'imam' && n === 'imams') || (page === 'album' && n === 'archive'))); });
      if (!same || page === 'imam' || page === 'album') window.scrollTo(0, isPop && PG.scroll[key] != null ? PG.scroll[key] : 0);
      observeReveals(); onScroll(); updateTabs();
    }
    if (!same && PG.shown && document.startViewTransition && !RM) { try { quiet(document.startViewTransition(swap)); } catch (e) { swap(); } } else swap();
  }
  function go(h) {
    if (location.hash === h) { route(); return; }
    try { history.pushState({ hr: 1 }, '', h); } catch (e) { location.hash = h; return; }
    route();
  }
  function replaceHash(h) { try { history.replaceState(history.state, '', h); } catch (e) { } }
  function back() {
    if (history.state && history.state.hr) history.back();
    else { replaceHash(PG.shown ? pageHash(PG.cur, PG.arg, PG.q) : '#/'); route(); }
  }
  function closeTop() {
    if (S.palOpen) return closePalette();
    if (!$('#dlg').hidden) return closeDialog();
    if (S.pop) return closePop();
    if (S.menuOpen) return showMenu(false);
    if (LIBF.open) return libFilters(false);
    if (S.tvOpen) { if (/^#watch-/.test(location.hash)) back(); else showTV(false); return; }
    if (S.npOpen) { if (location.hash === '#now' || /^#rec-/.test(location.hash)) back(); else showNP(false); return; }
    if (S.sheetOpen) { showSheet(false); return; }
  }
  function route(ev) {
    var h = location.hash, o = parseRoute(h);
    if (o.overlay) {
      if (!PG.shown) showPage('home', '', {});
      if (/^#watch-/.test(h)) {
        var wm = /^#watch-([^~]+)(?:~(\d{4}))?$/.exec(h) || [], wid = wm[1] || '', wy = wm[2], wr = rec(wid);
        if (!wr && /^live-(mk|md)$/.test(wid)) wr = liveRec(wid.slice(5));
        if (!wr && /^muv-/.test(wid)) { var wmu = muById(wid.slice(4)); if (wmu) wr = muVideo(wmu); }
        if (wr && hasVid(wr)) { showNP(false); showSheet(false); openWatch(wr.id); }
        else if (!wr && (wy || /^yt-/.test(wid)) && !route.wait) {
          route.wait = 1; // the year's file or the channel videos load first, then the video opens
          (wy ? histLoad(wy) : cvLoad()).then(function () { route.wait = 0; if (location.hash === h) route(); }, function () { route.wait = 0; replaceHash(pageHash(PG.cur, PG.arg, PG.q)); showTV(false); });
        } else { replaceHash(pageHash(PG.cur, PG.arg, PG.q)); showTV(false); }
      }
      else {
        showTV(false);
        if (h === '#now') { if (cur()) showNP(true); else replaceHash(pageHash(PG.cur, PG.arg, PG.q)); }
        else { var r = rec(h.slice(5)); if (r) { if (!cur() || cur().r.id !== r.id) { var pis = playable(r); if (pis.length) { S.queue = pis.map(function (i) { return { id: r.id, pi: i }; }); load(0, false); } } showNP(!!cur()); } }
      }
      updateTabs(); return;
    }
    showTV(false); showNP(false); showSheet(false); if (LIBF.open) libFilters(false);
    if (h === '#library' || /^#(imam|album)-/.test(h)) replaceHash(pageHash(o.page, o.arg, o.q)); // old links land on the new address
    showPage(o.page, o.arg, o.q, ev && ev.type === 'popstate');
    if (o.anchor) { var el = document.getElementById(o.anchor); if (el) setTimeout(function () { el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }, 80); }
  }

  /* ================= menu ================= */
  function showMenu(on) {
    var m = $('#menu'); S.menuOpen = on;
    if (on) { m.hidden = false; requestAnimationFrame(function () { m.classList.add('on'); }); document.body.classList.add('locked'); setTimeout(function () { $('[data-act=menu-close]').focus(); }, 60); }
    else { m.classList.remove('on'); setTimeout(function () { if (!S.menuOpen) m.hidden = true; }, 360); if (!S.sheetOpen && !S.npOpen) document.body.classList.remove('locked'); }
  }

  /* ================= scroll, reveal, scene ================= */
  var lastY = 0, scrollRaf = 0;
  function topTone(top) { // the header takes the tone of the band beneath it, so it never sits as a grey bar over a dark or light band
    var line = top.offsetHeight - 2, pg = $('.page.on'), hit = '';
    var els = pg ? $$('.tone-night,.tone-paper,.tone-brand', pg) : [];
    var ft = $('body > footer'); if (ft) els.push(ft);
    for (var i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      if (r.top <= line && r.bottom > line) { var c = els[i].classList; hit = c.contains('tone-brand') ? 'tone-brand' : c.contains('tone-paper') ? 'tone-paper' : 'tone-night'; }
    }
    return hit;
  }
  function onScroll() {
    scrollRaf = 0;
    var y = window.scrollY, hero = $('#listen'), hh = (PG.cur === 'home' && hero.offsetHeight) || window.innerHeight;
    S.heroP = clamp(y / (hh * .9), 0, 1.2);
    var top = $('#top');
    top.classList.toggle('solid', y > 30);
    var tone = topTone(top);
    if (tone !== S.topTone) { top.classList.remove('tone-night', 'tone-paper', 'tone-brand'); if (tone) top.classList.add(tone); S.topTone = tone; }
    top.classList.toggle('away', y > hh * .7 && y > lastY + 2 && !S.menuOpen);
    if (y < lastY - 2) top.classList.remove('away');
    lastY = y;
    if (window.HScene) HScene.setScroll(S.heroP);
    var hc = $('.hero-copy'), hs = $('.hero-side');
    if (!RM && PG.cur === 'home') { var tY = (S.heroP * -70).toFixed(1); hc.style.transform = hs.style.transform = 'translate3d(0,' + tY + 'px,0)'; hc.style.opacity = hs.style.opacity = (1 - clamp((S.heroP - .35) / .5, 0, 1)).toFixed(3); }
    sceneCheck();
    if (PG.cur === 'library' && LIB.st && libActive(LIB.st) && LIB.n < LIB.res.length) { var lm = $('#libMore'); if (lm && lm.getBoundingClientRect().top < window.innerHeight + 700) { LIB.n += 60; libList(); } }
  }
  function updateTabs() {
    var map = { home: 'home', watch: 'watch', library: 'library', archive: 'library', album: 'library', imams: 'imams', imam: 'imams', muadhins: 'imams', services: 'more', about: 'more' };
    var tab = S.npOpen ? '' : (map[PG.cur] || 'home');
    $$('#tabbar [data-tab]').forEach(function (a) { a.setAttribute('aria-current', String(a.dataset.tab === tab)); });
  }
  function sceneCheck() {
    if (!window.HScene || !HScene.ok) return;
    var cv = $('#gl');
    var heroVis = PG.cur === 'home' && S.heroP < 1.02 && !S.tvOpen;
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
    if (S.loaded && S.all.length) { // the newest day with a prayer, audio or video (Dhuhr and Asr come only as videos)
      var top = S.all.reduce(function (m, r) { return r.d > m ? r.d : m; }, ''), today = makkahISO();
      LIVE.list.concat(CV.recs).forEach(function (r) { if (r.p !== 'adhan' && r.d > top && r.d <= today) top = r.d; });
      return (S.wk = [isoAdd(top, -6), top]);
    }
    return BOOT.week || [BOOT.recent[BOOT.recent.length - 1].d, BOOT.recent[0].d];
  }

  /* ================= new videos from the channel (data/live.json, refreshed by the updater) ================= */
  function loadLive() {
    fetch('data/live.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.videos) return;
      LIVE.raw = j; applyLive(); renderWatch(); renderLatest(); liveStamp(); if (PG.cur === 'watch') wvRender();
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
    S.wk = null;
  }
  /* ================= every video the two channels have posted since we started keeping them (data/videos.json) ================= */
  var CV = { raw: null, p: null, recs: [], byMu: {}, n: 0 };
  function cvLoad() {
    if (CV.p) return CV.p;
    CV.p = fetch('data/videos.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : []; }).then(function (a) { CV.raw = a || []; cvApply(); return CV.raw; });
    CV.p.catch(function () { CV.p = null; });
    return CV.p;
  }
  function cvApply() {
    if (!CV.raw) return;
    CV.recs = []; CV.byMu = {};
    var seen = {};
    CV.raw.forEach(function (v) {
      if (!v.yt || !P[v.p] || !v.d || seen[v.yt]) return; seen[v.yt] = 1;
      var mu = v.adhan ? muMatch(v.who, v.c) : null;
      if (v.adhan && !mu && MU_GONE.test(norm(v.who))) return;
      var c = C[v.c] && v.c !== 'x' ? v.c : mu ? mu.c : '';
      if (!c) return;
      var r;
      if (!v.adhan) {
        r = S.byId.get(c + '-' + v.d + '-' + v.p); // the prayer is in the recordings: give it the video
        if (r) { if (!r.yt) r.yt = v.yt; if (!r.pub) r.pub = v.pub; return; }
      }
      r = S.byId.get('yt-' + v.yt);
      if (!r) {
        r = { id: 'yt-' + v.yt, c: c, p: v.adhan ? 'adhan' : v.p, d: v.d, h: null, im: v.im && IM[v.im] ? [v.im] : [], s: [], parts: [], yt: v.yt, who: v.who, pub: v.pub, cv: 1 };
        if (v.adhan) { r.pa = v.p; r.iq = v.adhan === 2; r.first = !!v.first; if (mu) { r.mu = mu.id; r.who = mu.en; } }
        S.byId.set(r.id, r);
      }
      CV.recs.push(r);
      if (r.mu) (CV.byMu[r.mu] = CV.byMu[r.mu] || []).push(r);
    });
    Object.keys(CV.byMu).forEach(function (k) { CV.byMu[k].sort(byNewest); });
    CV.n++; S.wk = null;
  }
  function liveStamp() {
    var el = $('#liveAt'); if (!el) return;
    var t = S.blogAt ? new Date(S.blogAt) : LIVE.raw && LIVE.raw.updated ? new Date(LIVE.raw.updated) : null; // the page's own check of haramain.info, else the server's
    if (!t) return;
    var mins = Math.round((Date.now() - t) / 60000), txt;
    if (!isFinite(mins)) return;
    txt = mins < 2 ? 'just now' : mins < 60 ? mins + ' minutes ago' : mins < 1440 ? Math.round(mins / 60) + (Math.round(mins / 60) === 1 ? ' hour ago' : ' hours ago') : fmtDate(t.toISOString().slice(0, 10), { wd: false });
    el.textContent = 'New prayers appear here automatically. ' + (S.blogAt ? 'Last checked ' : 'Updated ') + txt + '.';
  }

  /* ================= the archive: Taraweeh by year, complete recitations, adhan ================= */
  var AXK = { taraweeh: 'Taraweeh by year', imam: 'The complete Quran', adhan: 'The adhan' };
  function axLoad() {
    if (AX.p) return AX.p;
    AX.p = fetch('data/archive.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (a) {
      AX.data = a; AX.recs = [];
      a.cols = a.cols.filter(function (col) { return col.f.length >= 3; });
      a.cols.forEach(function (col) {
        if (col.k === 'adhan') col.f = col.f.filter(function (f) { return !MU_GONE.test(norm(f[3] || '')); });
        var r = { id: 'ax-' + col.id, c: col.c, p: 'archive', ax: col, d: '', h: null, im: col.im && IM[col.im] ? [col.im] : [], s: [],
          parts: col.f.map(function (f) {
            var p = { u: a.base + col.id + '/' + f[0].split('/').map(encodeURIComponent).join('/'), t: f[2], n: f[1], l: f[1] ? sName(f[1]) : (f[4] || 'Adhan'), who: f[3] || '', whoRaw: f[3] || '', im: col.im && IM[col.im] ? col.im : null };
            if (col.k === 'adhan') { var m = muMatch(p.who, col.c) || muMatch((f[0].split('/')[1] || '').replace(/^Sheikh\s+/i, ''), col.c); if (m) { p.mu = m.id; p.who = m.en; } }
            return p;
          }) };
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
  function axArt(r, cls) {
    var im = r.im[0];
    if (im) return face(im, cls, '64px');
    return '<span class="sq ' + (cls || '') + '">' + mono(axAr(r.ax), '', r.c) + '</span>';
  }
  function axPlayerUI(r, p) {
    var col = r.ax, ar = p.n && SURAHS[p.n - 1] ? SURAHS[p.n - 1][0] : '', m = muById(p.mu);
    $('#miniArt').innerHTML = m ? muArt(m, '') : axArt(r);
    $('#miniT').textContent = axTrack(p) + ' · ' + C[r.c].en;
    $('#miniS').textContent = axTitle(col);
    $('#npArt').innerHTML = m ? '<a class="np-face" href="' + muPage(m) + '" data-np-go aria-label="' + esc(m.en) + ', the muadhins">' + muArt(m, 'sq-np', true) + '</a>'
      : r.im[0] ? '<a class="np-face" href="#/imam/' + r.im[0] + '" data-np-go aria-label="Sheikh ' + esc(imName(r.im[0])) + ', his page">' + face(r.im[0], 'sq-np', '(min-width: 861px) 400px, 320px', true) + '</a>' : axArt(r, 'sq-np');
    $('#npT').textContent = p.n ? p.l : p.who;
    $('#npWho').innerHTML = esc(col.k === 'adhan' ? p.l : axTitle(col)) + (ar ? '<span class="nk" lang="ar">' + esc(ar) + '</span>' : '');
    $('#npWhen').textContent = axSub(col) + ' · from the archive';
    $('#npSur').innerHTML = p.n ? '<span class="chip">Surah ' + p.n + ' of 114</span>' : '';
    $('#npLinks').innerHTML = '<button class="chip" data-album="' + esc(col.id) + '" aria-label="Open the album">' + icon('grid') + '<span class="lg">Open the album</span><span class="sm">Album</span></button>';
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
    return '<a class="axc ' + col.c + (on ? ' playing' : '') + '" href="#/album/' + esc(col.id) + '" aria-label="' + esc(axTitle(col) + ', ' + C[col.c].m + ', ' + Math.round(col.h) + ' hours') + '"><span>' + label + '</span><small class="num">' + Math.round(col.h) + ' h</small></a>';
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
          return '<a class="axi" href="#/album/' + esc(col.id) + '">' + (col.im && IM[col.im] ? avatar(col.im) : '<span class="av" aria-hidden="true"><span class="ini">' + esc(initials(col.nm)) + '</span></span>') +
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
        return '<a class="axa ' + col.c + '" href="#/album/' + esc(col.id) + '"><span class="tag ' + col.c + '">' + C[col.c].m + '</span><b lang="ar">الأذان</b><span>' + Object.keys(who).length + ' muadhins · ' + col.f.length + ' recordings</span><span class="go">' + icon('play', 'f') + 'Listen</span></a>';
      }).join('') + '</div>';
    }
    host.innerHTML = html;
  }
  function openAlbum(id) { go('#/album/' + id); }

  function axFor(id) { var m = { muaiqly: 'HaramainMaher' }; if (m[id]) return m[id]; var a = AX_IDX[id]; return a || ''; }
  function archPhoto(id, sizes) { return face(id, 'sq-l', sizes || '(min-width: 900px) 360px, 70vw', true); }

  /* ================= services page and about page ================= */
  PAGE.services = function () {
    var host = $('#svPage'); if (!host || host.dataset.done) return; host.dataset.done = '1';
    host.innerHTML = '<div class="svp-list">' + SV.map(function (x, i) {
      return '<section class="svp' + (i % 2 ? ' alt' : '') + '"><div class="svp-art" aria-hidden="true"><span class="sv-num num">' + pad(i + 1) + '</span><svg viewBox="0 0 420 300">' + SVART[i] + '</svg>' + (x.w ? '<span class="sv-w">' + esc(x.w) + '</span>' : '') + '</div>' +
        '<div class="svp-copy"><span class="sv-k">' + esc(x.k) + '</span><h2>' + esc(x.t) + '</h2><p>' + esc(x.d) + '</p>' + (x.f ? '<ul class="sv-f">' + x.f.map(function (f) { return '<li>' + CHECK + '<span>' + esc(f) + '</span></li>'; }).join('') + '</ul>' : '') + '<div class="sv-acts"><a class="btn gold" href="' + esc(x.u) + '" target="_blank" rel="noopener">' + esc(x.a) + ' ' + icon('ext') + '</a>' +
        (x.x ? '<a class="btn ghost" href="' + esc(x.x[1]) + '" target="_blank" rel="noopener">' + esc(x.x[0]) + ' ' + icon('ext') + '</a>' : '<span class="sv-url">' + esc(x.l) + '</span>') + '</div></div></section>';
    }).join('') + '</div><section class="svp-cta"><h2>Questions about a service?</h2><p>Write to the Haramain team and they will help you choose.</p><a class="btn gold" href="mailto:support@haramain.com">support@haramain.com</a></section>';
  };
  PAGE.about = function (a, q) {
    var host = $('#aboutIn'); if (!host) return;
    var spon = $('#sponsors .sp-grid');
    host.innerHTML = '<section class="ab-intro"><p class="ab-big">Since 2006, Haramain Info has posted the recited prayers of Masjid al-Haram and the Prophet’s Mosque: Fajr, Maghrib and Isha every day, Jumuʿah every Friday, and Taraweeh, Tahajjud and Eid in their season, each with the imam who led it and the surahs he recited.</p>' +
      '<p>This site brings all of it together: the newest prayers within minutes of being posted, every recording from the original site year by year, the Taraweeh of both mosques since 1407, and complete recitations of the Quran by the imams. Everything is free to listen to.</p></section>' +
      '<div class="ab-nums"><div><b class="num">' + fmtNum(libTotal()) + '</b><span>recordings since 2006</span></div><div><b class="num">' + (AXS.trk ? fmtNum(AXS.trk) : '') + '</b><span>tracks in the archive</span></div><div><b class="num">' + IMAMS.length + '</b><span>imams</span></div><div><b class="num">' + (muList('mk').length + muList('md').length) + '</b><span>muadhins</span></div></div>' +
      '<section class="ab-sec"><h2>On this site</h2><div class="ab-links">' + [['#/library', 'Library', 'Every prayer since 2006, by year, prayer, imam and surah'], ['#/archive', 'Archive', 'Taraweeh by year, the complete Quran and the adhan'], ['#/watch', 'Watch', 'Prayer videos and the live broadcast'], ['#/imams', 'Imams', 'The imams of both mosques'], ['#/muadhins', 'Muadhins', 'The voices of the adhan'], ['#/services', 'Services', 'Help for your Umrah and Hajj']].map(function (x) { return '<a class="ab-l" href="' + x[0] + '"><b>' + x[1] + '</b><span>' + x[2] + '</span>' + icon('arrow') + '</a>'; }).join('') + '</div></section>' +
      '<section class="ab-sec"><h2>Watch live</h2><div class="ab-row"><a class="live-pill" href="#watch-live-mk"><span class="live-dot" aria-hidden="true"></span><b>Makkah live</b></a><a class="live-pill" href="#watch-live-md"><span class="live-dot" aria-hidden="true"></span><b>Madinah live</b></a></div></section>' +
      '<section class="ab-sec"><h2>Follow Haramain Info</h2><div class="ab-row">' + [['https://instagram.com/haramain_info/', 'Instagram'], ['https://www.youtube.com/@Haramain_Recordings', 'YouTube · Haramain Recordings'], ['https://www.youtube.com/user/haramaininfo', 'YouTube · Haramain Info'], ['https://www.snapchat.com/add/haramaininfo', 'Snapchat']].map(function (x) { return '<a class="btn ghost sm" href="' + x[0] + '" target="_blank" rel="noopener">' + x[1] + ' ' + icon('ext') + '</a>'; }).join('') + '</div></section>' +
      '<section class="ab-sec" id="ab-sponsors"><h2>Sponsors</h2><p>Every recording here is free to listen to. If your organisation would like to support Haramain Info, write to us.</p>' + (spon ? '<div class="sp-grid">' + spon.innerHTML + '</div>' : '') + '<div class="ab-row"><a class="btn gold sm" href="mailto:support@haramain.com?subject=Sponsoring%20Haramain%20Info">Sponsor Haramain Info</a></div></section>' +
      '<section class="ab-sec"><h2>Contact</h2><div class="ab-row"><a class="btn ghost sm" href="mailto:support@haramain.com">support@haramain.com</a><a class="btn ghost sm" href="https://www.haramain.info/p/privacy-policy.html" target="_blank" rel="noopener">Privacy policy ' + icon('ext') + '</a><a class="btn ghost sm" href="https://www.haramain.info" target="_blank" rel="noopener">The original haramain.info ' + icon('ext') + '</a></div></section>';
    if (q && q.to) setTimeout(function () { var el = document.getElementById(q.to === 'sponsors' ? 'ab-sponsors' : q.to); if (el) el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }, 120);
    if (!HIST.idx) histIndex().then(function () { if (PG.cur === 'about') { var b = $('.ab-nums b'); if (b) b.textContent = fmtNum(libTotal()); } }, function () { });
  };
  PAGE.home = function () { };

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
    $('#coll').innerHTML = '<div class="yr rv"><div class="yr-in">' + ribbon(e) + '</div><div class="yr-key"><span><i class="k-fri"></i>Jumuʿah</span><span><i class="k-ram"></i>Ramadan nights</span><span><i class="k-q"></i>Night 27</span></div></div><div class="oc-grid rv">' + cards + '</div>' + collEvery();
    observeReveals();
    if (!HIST.idx) histIndex().then(function () { var el = $('#ocEvery'); if (el) el.outerHTML = collEvery(); }, function () { });
  }
  // the same occasions from every year since 2006: each opens the library across all the years
  var EVERY = [['eid', 'Every Eid prayer', 'صلاة العيد'], ['khutbah-eid', 'Every Eid khutbah', 'خطبة العيد'], ['istisqa', 'Every prayer for rain', 'الاستسقاء'], ['eclipse', 'Every eclipse prayer', 'الكسوف'],
    ['khatm', 'Every duʿa of khatm', 'دعاء الختم'], ['qunoot', 'Duʿa al-Qunoot', 'القنوت'], ['hajj', 'Hajj', 'الحج']];
  function collEvery() {
    var tiles = EVERY.map(function (x) {
      var n = HIST.idx ? navCount(x[0]) : 0;
      return '<button class="oe" data-cat-open="' + x[0] + '"' + (HIST.idx && !n ? ' hidden' : '') + '><span class="oe-ar" lang="ar">' + x[2] + '</span><b>' + esc(x[1]) + '</b><span class="oe-n num">' + (HIST.idx ? fmtNum(n) + ' recordings' : '<span class="skel"></span>') + '</span><span class="oe-go" aria-hidden="true">' + icon('arrow') + '</span></button>';
    }).join('');
    return '<div class="oc-every rv in" id="ocEvery"><div class="oe-h"><b>From every year</b><span>Since 2006 · the whole archive</span></div><div class="oe-row">' + tiles +
      '<a class="oe oe-ax" href="#/archive?tab=taraweeh"><span class="oe-ar" lang="ar">التراويح</span><b>Forty years of Taraweeh</b><span class="oe-n num">' + (AXS.y0 ? AXS.y0 + '–' + AXS.y1 + ' AH, both mosques' : 'The archive') + '</span><span class="oe-go" aria-hidden="true">' + icon('arrow') + '</span></a></div></div>';
  }

  /* ================= haramain services: an index with a stage ================= */
  var SV = [ // wording from haramain.com/services and the service sites; nothing added
    { k: 'Haramain Move', t: 'Private transport', d: 'Private, fixed-fare transfers for Umrah and Hajj: airport pickups, trips between the cities and group travel.', u: 'https://move.haramain.com', l: 'move.haramain.com', a: 'Book a ride', w: 'Makkah · Madinah · Jeddah · Taif',
      f: ['Airport and train station pickups', 'Makkah to Madinah, direct or via Badr', 'Ziyarah in Madinah', 'From a sedan to a 45-seat coach'] },
    { k: 'Haramain Assist', t: 'Electric wheelchairs', d: 'Electric wheelchairs for pilgrims, delivered to your hotel in Makkah or Madinah.', u: 'https://assist.haramain.com', l: 'assist.haramain.com', a: 'Rent a wheelchair', w: 'Makkah · Madinah',
      f: ['Electric wheelchair rental', 'Delivered to your hotel'] },
    { k: 'Umrah Badal', t: 'Umrah on someone’s behalf', d: 'Qualified people perform Umrah on behalf of those who are unable to perform it themselves.', u: 'https://umrah.haramain.com', l: 'umrah.haramain.com', a: 'Arrange an Umrah', w: 'Makkah',
      f: ['Performed by qualified people', 'For those unable to go themselves'] },
    { k: 'Haramain Gifts', t: 'Give to pilgrims', d: 'Gifts handed out to pilgrims in the Haramain, for comfort and for worship.', u: 'https://haramain.gifts', l: 'haramain.gifts', a: 'Choose a gift', w: 'Makkah · Madinah',
      f: ['Foldable chairs to rest', 'Umbrellas for shade', 'Prayer mats for Salah', 'Qurans'] },
    { k: 'The Haramain app', t: 'Your guide in your pocket', d: 'The Haramain app for your journey, and the 3D Umrah guide at guide.haramain.com.', u: 'https://www.haramain.com/app', l: 'haramain.com/app', a: 'Get the app', x: ['3D Umrah guide', 'https://guide.haramain.com/'], w: 'Everywhere',
      f: ['The Haramain app', '3D Umrah guide'] }
  ];
  var SVART = [
    '<path d="M60 230h300M90 230c20-40 60-62 120-62s100 22 120 62"/><path d="M118 205l18-34c4-8 12-12 20-12h108c8 0 16 4 20 12l18 34"/><path d="M96 205h228v24H96z"/><circle cx="140" cy="232" r="17"/><circle cx="280" cy="232" r="17"/><path d="M150 186h120"/><path d="M300 80v88M290 168V96h20v72M296 96l4-24 4 24M300 72v-16"/><circle cx="300" cy="104" r="5"/><path d="M40 168h60M330 168h50"/>',
    '<circle cx="180" cy="210" r="56"/><circle cx="180" cy="210" r="6"/><circle cx="292" cy="250" r="16"/><path d="M180 154V98h70v56M250 154h40l14 80M196 210h96"/><path d="M150 98h100M236 74h24v24"/><path d="M180 98c-14 0-24-10-24-24"/><path d="M124 210h-30M180 266v20"/>',
    '<path d="M160 120l60-26 60 26v86l-60 26-60-26z"/><path d="M160 120l60 26 60-26M220 146v86"/><path d="M160 150l60 26 60-26" class="belt"/><ellipse cx="220" cy="210" rx="140" ry="40"/><ellipse cx="220" cy="214" rx="176" ry="54" opacity=".55"/><ellipse cx="220" cy="218" rx="210" ry="68" opacity=".3"/>',
    '<path d="M110 250V130c0-40 30-70 60-80 30 10 60 40 60 80v120z"/><path d="M130 250V140c0-28 20-50 40-58 20 8 40 30 40 58v110"/><path d="M100 250h140"/><path d="M270 110c0-36 30-62 62-62s62 26 62 62z" transform="translate(-30 20)"/><path d="M302 130v110c0 10 8 16 16 16"/>',
    '<rect x="150" y="50" width="120" height="216" rx="22"/><path d="M196 66h28"/><path d="M180 200v-50c0-22 14-36 30-44 16 8 30 22 30 44v50z"/><path d="M168 230h84"/><path d="M290 120l40-18 40 18v46l-40 18-40-18z" opacity=".7"/><path d="M290 120l40 18 40-18M330 138v46" opacity=".7"/>'
  ];
  var SVS = { i: 0, t: 0, paused: false, seen: false };
  var CHECK = '<svg class="ck" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8.6l3 2.9 6.6-7"/></svg>';
  function svBody(x, i, h) { // one service: artwork, then the words, the details and the way in
    return '<div class="sv-art" aria-hidden="true"><span class="sv-num num">' + pad(i + 1) + '</span><svg viewBox="0 0 420 300">' + SVART[i] + '</svg>' + (x.w ? '<span class="sv-w">' + esc(x.w) + '</span>' : '') + '</div>' +
      '<div class="sv-copy"><span class="sv-k">' + esc(x.k) + '</span><' + h + ' class="sv-t">' + esc(x.t) + '</' + h + '><p>' + esc(x.d) + '</p>' +
      (x.f ? '<ul class="sv-f">' + x.f.map(function (f) { return '<li>' + CHECK + '<span>' + esc(f) + '</span></li>'; }).join('') + '</ul>' : '') +
      '<div class="sv-acts"><a class="btn gold" href="' + esc(x.u) + '" target="_blank" rel="noopener">' + esc(x.a) + ' ' + icon('ext') + '</a>' +
      (x.x ? '<a class="btn ghost" href="' + esc(x.x[1]) + '" target="_blank" rel="noopener">' + esc(x.x[0]) + ' ' + icon('ext') + '</a>' : '<span class="sv-url">' + esc(x.l) + '</span>') + '</div></div>';
  }
  var SPONSORS = [ // to add a sponsor: one line here and a square image in img/sponsors/
    { n: 'Haramain Gifts', l: 'haramain.gifts', img: 'img/sponsors/perfumes.jpg', alt: 'Haramain Gifts perfumes', u: 'https://haramain.gifts' }
  ];
  function renderSponsors() {
    var g = $('#spGrid'); if (!g) return;
    var open = (4 - SPONSORS.length % 4) % 4; // the rest of the row is kept for the next sponsors
    g.innerHTML = SPONSORS.map(function (x) {
      return '<a class="spc" href="' + esc(x.u) + '" target="_blank" rel="noopener sponsored"><span class="spc-img"><img src="' + esc(x.img) + '" alt="' + esc(x.alt || x.n) + '" loading="lazy" decoding="async"></span><span class="spc-b"><b>' + esc(x.n) + '</b><small>' + esc(x.l) + ' ' + icon('ext') + '</small></span></a>';
    }).join('') +
      '<a class="spc spc-open" style="--span:' + (open || 4) + '" href="mailto:support@haramain.com?subject=Sponsoring%20Haramain%20Info"><span class="spc-plus" aria-hidden="true">+</span><span class="spc-o"><small>Sponsor Haramain Info</small><b>Your organisation here</b><span>Put your banner beside the prayers of the Haramain. Write to support@haramain.com.</span></span><span class="btn gold sm">Write to us ' + icon('arrow') + '</span></a>';
  }
  function renderServices() {
    var list = $('#svList'); if (!list) return;
    list.innerHTML = SV.map(function (x, i) {
      return '<button class="sv-i" role="tab" id="svt' + i + '" aria-controls="svPanel" aria-selected="' + (i === SVS.i) + '" data-sv="' + i + '"><span class="n num">' + pad(i + 1) + '</span><span class="tt"><b>' + esc(x.t) + '</b><small>' + esc(x.k) + '</small></span><span class="bar"><i></i></span></button>';
    }).join('');
    var cards = $('#svCards');
    if (cards) {
      cards.innerHTML = SV.map(function (x, i) { return '<article class="sv-card" aria-label="' + esc(x.t + ', ' + x.k) + '">' + svBody(x, i, 'h3') + '</article>'; }).join('');
      var dots = $('#svDots');
      if (dots) dots.innerHTML = SV.map(function (x, i) { return '<button data-svdot="' + i + '" aria-label="' + esc(x.t) + '"' + (i ? '' : ' aria-current="true"') + '></button>'; }).join('');
    }
    svShow(SVS.i, true);
  }
  function svShow(i, instant) {
    SVS.i = (i + SV.length) % SV.length; var x = SV[SVS.i], p = $('#svPanel');
    $$('#svList .sv-i').forEach(function (b, k) { b.setAttribute('aria-selected', String(k === SVS.i)); b.classList.remove('run'); });
    p.setAttribute('aria-labelledby', 'svt' + SVS.i);
    p.innerHTML = svBody(x, SVS.i, 'h3');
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
    var cards = $('#svCards'), dots = $('#svDots');
    if (cards && dots) {
      var cur = 0, step = function () { var c = cards.firstElementChild; return c ? c.offsetWidth + parseFloat(getComputedStyle(cards).columnGap || 12) : 1; };
      cards.addEventListener('scroll', function () {
        var k = clamp(Math.round(cards.scrollLeft / step()), 0, SV.length - 1); if (k === cur) return; cur = k;
        $$('button', dots).forEach(function (d, j) { if (j === k) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      }, { passive: true });
      dots.addEventListener('click', function (e) { var d = e.target.closest('[data-svdot]'); if (d) cards.scrollTo({ left: +d.dataset.svdot * step(), behavior: RM ? 'auto' : 'smooth' }); });
    }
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
    HIST.ip = fetch('data/y/index.json').then(function (r) { return r.json(); }).then(function (j) { HIST.idx = j; renderAxEntry(); return j; });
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
    a.sort(byNewest);
    return (HIST._all = a);
  }
  /* the old site's sections, every one of them */
  var NAV = [
    ['Daily prayers', [['fajr', 'Fajr', { p: ['fajr'] }], ['dhuhr', 'Dhuhr', { p: ['dhuhr'] }], ['asr', 'Asr', { p: ['asr'] }], ['maghrib', 'Maghrib', { p: ['maghrib'] }], ['isha', 'Isha', { p: ['isha'] }], ['first', 'An imam’s first prayer', { k: ['first'] }]]],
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
  /* pictures from the old posts */
  function openPics(id) {
    var r = rec(id); if (!r || !r.img) return;
    $('#sheetIn').innerHTML = '<div class="sheet-close"><button class="icon-btn" data-act="sheet-close" aria-label="Close">' + icon('x') + '</button></div><h3 id="sheetH" class="pics-h">' + esc(recTitle(r)) + '</h3><p class="pics-d">' + esc(fmtDate(r.d, { full: true, y: true })) + '</p><div class="pics">' +
      r.img.map(function (u) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img src="' + esc(u) + '" alt="" loading="lazy" decoding="async"></a>'; }).join('') + '</div>';
    showSheet(true);
  }

  /* ================= muadhins ================= */
  var MUADHINS = [{"id": "ali-ahmed-mulla","en": "Ali Mullah","ar": "علي بن أحمد ملا","n": 1,"c": "mk"},{"id": "isam-khan","en": "Esam Khan","ar": "عصام خان","n": 2,"c": "mk"},{"id": "nayif-fidah","en": "Naif Faydah","ar": "نايف بن صالح فيده","n": 3,"c": "mk"},{"id": "muhammad-muazzin","en": "Muhammad Muadhin","ar": "محمد مؤذن","n": 4,"c": "mk"},{"id": "muhammad-shakir","en": "Muhammad Shakir","ar": "محمد شاكر","n": 5,"c": "mk"},{"id": "ahmad-basnawi","en": "Ahmed Basnawi","ar": "أحمد بصنوي","n": 6,"c": "mk"},{"id": "tawfiq-khoj","en": "Taufiq Khoj","ar": "توفيق خوج","n": 7,"c": "mk"},{"id": "majid-al-abbas","en": "Majid Abbas","ar": "ماجد العباس","n": 8,"c": "mk"},{"id": "ahmad-nahhas","en": "Ahmed Nuhas","ar": "أحمد نحاس","n": 9,"c": "mk"},{"id": "ahmad-khoja","en": "Ahmed Khoja","ar": "أحمد خوجة","n": 10,"c": "mk"},{"id": "saeed-fallatah","en": "Saeed Fullaatah","ar": "سعيد فلاته","n": 12,"c": "mk"},{"id": "hamad-daghriri","en": "Hamd Daghreeree","ar": "حمد دغريري","n": 13,"c": "mk"},{"id": "imad-baqri","en": "Emad Baqree","ar": "عماد بقري","n": 14,"c": "mk"},{"id": "hussain-shahhat","en": "Hussain Shahat","ar": "حسين شحات","n": 15,"c": "mk"},{"id": "hashim-al-saqqaf","en": "Hashim Saqaf","ar": "هاشم السقاف","n": 16,"c": "mk"},{"id": "sami-rayyis","en": "Sami Rayees","ar": "سامي ريس","n": 17,"c": "mk"},{"id": "suhail-hafiz","en": "Suhail Hafiz","ar": "سهيل حافظ","n": 18,"c": "mk"},{"id": "muhammad-basaad","en": "Muhammad Bas'ad","ar": "محمد باسعد","n": 19,"c": "mk"},{"id": "ibrahim-al-madani","en": "Ibraheem Madani","ar": "إبراهيم المدني","n": 20,"c": "mk"},{"id": "turki-al-hasani","en": "Turki Talal Hassani","ar": "تركي الحسني","n": 21,"c": "mk"},{"id": "abdullah-baafif","en": "Abdullah BaAfeef","ar": "عبدالله باعفيف","n": 22,"c": "mk"},{"id": "muhammad-al-amri","en": "Muhammad Amry","ar": "محمد العمري","n": 23,"c": "mk"}];
  var MU_KEY = { 'ali-ahmed-mulla': 'mullah', 'isam-khan': 'esam ali khan', 'nayif-fidah': 'faydah', 'muhammad-muazzin': 'muadhin', 'muhammad-shakir': 'shaker', 'ahmad-basnawi': 'basnawi', 'majid-al-abbas': 'abbas', 'ahmad-nahhas': 'nuhas',
    'ahmad-khoja': 'khoja', 'muhammad-maghribi': 'maghribi', 'saeed-fallatah': 'fullatah', 'hamad-daghriri': 'daghreeree', 'imad-baqri': 'baqree', 'hussain-shahhat': 'shah', 'hashim-al-saqqaf': 'saqa', 'sami-rayyis': 'raheem', 'suhail-hafiz': 'suhail', 'muhammad-basaad': 'basad' };
  // the Prophet’s Mosque: house spellings, his name in the archive album (q), and a video of his adhan (v, from the Drive frames)
  var MU_MD = [['abdul-majeed-surayhi', 'Abdul Majeed Surayhi', 'surahyhi', '-ayNbDqp1y8'], ['abdul-rahman-khashuqji', 'Abdul Rahman Khashuqji', 'kashukji', 'AgbuX3K7OeY'],
    ['abdullah-hattab-al-hunayni', 'Abdullah Hattab Al Hunayni', 'hunaini', 'IX8XwBDrv_0'], ['adil-katib', 'Adil Katib', 'katib', '-vcTSD2Ne4s'],
    ['ahmed-affeefee', 'Ahmed Affeefee', 'ahmad muhammad afifi', 'mW_KFj6Vxu8'], ['ahmed-ansari', 'Ahmed Ansari', '', '2tdoCFDN8aQ'], ['anas-shareef', 'Anas Shareef', 'sharif', 'JrdD7MefSCc'],
    ['ashraf-afifi', 'Ashraf Afifi', 'ashraf', 'Mo4KrrWAUpY'], ['esam-bukhari', 'Esam Bukhari', 'esam hassan', 'dylh6gE5qDc'], ['faysal-noman', 'Faysal Noman', 'noman', ''],
    ['hassan-kashuqji', 'Hassan Kashuqji', '', 'DENxdwSJIO4'], ['iyad-shukri', 'Iyad Shukri', 'shukri', 'sG4633GEUPs'], ['mahdi-bari', 'Mahdi Bari', 'bara', '15MaxYgr-pk'],
    ['muhammad-majid-hakeem', 'Muhammad Majid Hakeem', 'hakeem', '8SnZcGcUQ7o'], ['mohammad-qassaas', 'Mohammad Qassaas', '', 'I_Kr7ujHTZY'], ['sami-dewali', 'Sami Dewali', 'dewali', 'VtZ2uG55Ots'],
    ['saud-bukhari', 'Saud Bukhari', 'saud', 'H8Bntz9O2gk'], ['umar-kamaal', 'Umar Kamaal', 'kamaal', 'DsmHpQyG2JY'], ['umar-sunbul', 'Umar Sunbul', 'sunbul', 'y7YwAutn0pg'],
    ['usaamah-akhdar', 'Usaamah Akhdar', 'akhdhar', '9rJsH_lnX9Q']];
  // how each muadhin is written in the video titles of both channels and in the archive, English and Arabic (matched on norm())
  var MU_PAT = {
    'ali-ahmed-mulla': /\bmull?ah?\b|ملا/, 'isam-khan': /\bkhan\b|خان/, 'nayif-fidah': /\bfa[iy]?dah?\b|\bfidah\b|فيده|فيدة/, 'muhammad-muazzin': /\bmu[a']*[dz]+h?in\b|muazzin|مؤذن|موذن/,
    'muhammad-shakir': /\bsha[ak]i?e?r\b|شاكر/, 'ahmad-basnawi': /basnaw|بصنوي|بسنوي/, 'tawfiq-khoj': /\bkh?oj\b|خوج(?!ه|ة)/, 'majid-al-abbas': /abb?as\b|عباس/,
    'ahmad-nahhas': /\bnu?a?h+a+s\b|نحاس/, 'ahmad-khoja': /\bkhojah?\b|خوجه|خوجة/, 'saeed-fallatah': /\bfu?a?l+a+tah?\b|فلاته|فلاتة/, 'hamad-daghriri': /dagh?r[ie]+r|دغريري/,
    'imad-baqri': /\bbaq[a]?r[ie]+\b|بقري/, 'hussain-shahhat': /\bshah+a+t\b|شحات/, 'hashim-al-saqqaf': /saq+a+f|سقاف/, 'sami-rayyis': /\bra(?:[iy]+[ae]*|e+)s\b|ريس/,
    'suhail-hafiz': /suhail|سهيل/, 'muhammad-basaad': /\bbas'?a+d\b|باسعد/, 'ibrahim-al-madani': /\bmadani\b|مدني/, 'turki-al-hasani': /\bhass?ani\b|حسني/,
    'abdullah-baafif': /\bba'?a+fee?f\b|باعفيف/, 'muhammad-al-amri': /\bamr[yi]\b|عمري/,
    'md-abdul-majeed-surayhi': /sura[iy]?h[iy]|surahyhi|سريحي/, 'md-hassan-kashuqji': /(\bhass?an\b|(^|\s)حسن\s).*(kh?a?sh?[uo]?[qgk]+[jy]|khashog|خاشقجي)/,
    'md-abdul-rahman-khashuqji': /kh?a?sh?[uo]?[qgk]+[jy]|khashog|خاشقجي/, 'md-abdullah-hattab-al-hunayni': /huna[iy]+n|حنيني/, 'md-adil-katib': /\bkatib\b|كاتب/,
    'md-ahmed-affeefee': /(ahm[ae]d|احمد).*(af+[ie]+f[ie]*|عفيفي)/, 'md-ashraf-afifi': /ashraf|اشرف/, 'md-esam-bukhari': /(e?ss?am|isam|عصام).*(bukh|بخاري)/,
    'md-saud-bukhari': /\bsa'?u+d\b|سعود/, 'md-faysal-noman': /\bno'?u?man\b|نعمان/, 'md-iyad-shukri': /shuk?r[iy]|شكري/, 'md-mahdi-bari': /\bmahdi\b|مهدي/,
    'md-muhammad-majid-hakeem': /\bhak[ie]+m\b|حكيم/, 'md-mohammad-qassaas': /\bqa?s+a+s\b|قصاص/, 'md-sami-dewali': /\bde?w[ae]?li\b|diwali|ديولي/,
    'md-umar-kamaal': /\bkama+l\b|كمال/, 'md-anas-shareef': /\banas\b|(^|\s)انس(\s|$)/, 'md-umar-sunbul': /sunbul|سنبل/, 'md-usaamah-akhdar': /akhd?h?ar|اخضر/, 'md-ahmed-ansari': /ansari|انصاري/
  };
  var MU_GONE = /maghrib[iy]|مغربي/; // no longer listed, at Haramain’s request
  /* ================= live posts straight from haramain.info (JSONP), so a new prayer shows within minutes ================= */
  function blogLive() {
    if (!REMOTE_OK || S.blogBusy) return;
    S.blogBusy = true;
    var cb = '__hrFeed' + Date.now(), sc = document.createElement('script');
    window[cb] = function (j) {
      S.blogBusy = false; delete window[cb]; sc.remove();
      S.blogAt = Date.now();
      try { blogMerge((j.feed && j.feed.entry) || []); } catch (e) { }
      liveStamp();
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
      var html = (e.content && e.content.$t) || '', parts = [], re = /href=["']([^"']+\.mp3)["']/g, x;
      var ex = S.byId.get(id);
      if (ex) { var yv = (html.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{6,})/) || [])[1]; if (yv && ex.yt !== yv) { ex.yt = yv; delete ex.v; delete ex.tb; added++; } return; } // the post names the prayer's video: new, or replaced by Haramain Info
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
    applyLive(); renderLatest(); renderWeek(); renderWatch(); refreshPages();
  }

  /* ================= watch page ================= */
  var WV = { c: '', p: '', y: '', pg: 1, mu: '' }, WV_N = 24;
  function byNewest(a, b) { if (a.d !== b.d) return a.d < b.d ? 1 : -1; if (a.pub && b.pub) return a.pub < b.pub ? 1 : -1; return (PORDER[b.p] || 0) - (PORDER[a.p] || 0); }
  // every video not in the year files: this year's recordings, the channel feed and the channel videos kept since
  function wvCur() {
    var out = [], seen = {};
    function add(r) { var k = r && vKey(r); if (!k || seen[k] || !r.d || !(r.v || REMOTE_OK)) return; seen[k] = 1; out.push(r); }
    LIVE.list.forEach(add); S.all.forEach(function (r) { if (r.yt) add(r); }); CV.recs.forEach(add); (BOOT.vids || []).forEach(function (id) { add(rec(id)); });
    return out;
  }
  function wvYears() { // newest first, each with its number of videos (exact once the year is in hand)
    var n = {};
    wvCur().forEach(function (r) { var y = r.d.slice(0, 4); n[y] = (n[y] || 0) + 1; });
    var vy = HIST.idx && HIST.idx.vy || {};
    Object.keys(vy).forEach(function (y) { n[y] = (n[y] || 0) + vy[y]; });
    Object.keys(n).forEach(function (y) { if (!vy[y] || HIST.y[y]) { var l = wvYear(y); if (l) n[y] = l.length; } });
    return Object.keys(n).sort().reverse().filter(function (y) { return n[y] >= 1; }).map(function (y) { return [y, n[y]]; });
  }
  function wvYear(y) { // one year's videos, newest first; null while its file loads
    var vy = HIST.idx && HIST.idx.vy || {};
    if (vy[y] && !HIST.y[y]) return null;
    var out = [], seen = {};
    function add(r) { var k = vKey(r); if (!k || seen[k] || !r.d || r.d.slice(0, 4) !== y) return; seen[k] = 1; out.push(r); }
    wvCur().forEach(add);
    if (HIST.y[y]) HIST.y[y].forEach(add);
    return out.sort(byNewest);
  }
  PAGE.watch = function (a, q) {
    WV.c = q.c === 'mk' || q.c === 'md' ? q.c : ''; WV.p = P[q.p] ? q.p : ''; WV.y = /^\d{4}$/.test(q.y || '') ? q.y : ''; WV.pg = Math.max(1, parseInt(q.pg, 10) || 1); WV.mu = muById(q.mu) ? muById(q.mu).id : '';
    wvRender();
    if (!HIST.idx) histIndex().then(function () { if (PG.cur === 'watch') wvRender(); }, function () { });
    if (!CV.raw) cvLoad().then(function () { if (PG.cur === 'watch') wvRender(); }, function () { });
  };
  function wvSet(patch, top) {
    Object.keys(patch).forEach(function (k) { WV[k] = patch[k]; });
    var q = { y: WV.y, c: WV.c, p: WV.p, mu: WV.mu, pg: WV.pg > 1 ? WV.pg : '' };
    replaceHash(pageHash('watch', '', q)); PG.q = q; PG.key = 'watch/' + qs(q);
    wvRender();
    if (top) { var el = $('#wvBar'), y = el.getBoundingClientRect().top + window.scrollY - 90; if (window.scrollY > y) window.scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' }); }
  }
  function wvPager(pg, n) {
    if (n <= 1) return '';
    var b = [], btn = function (i) { b.push('<button class="pgr-n num' + (i === pg ? ' on' : '') + '" data-wvpg="' + i + '"' + (i === pg ? ' aria-current="page"' : '') + ' aria-label="Page ' + i + '">' + i + '</button>'); };
    var lo = Math.max(1, pg - 2), hi = Math.min(n, pg + 2);
    if (lo > 1) { btn(1); if (lo > 2) b.push('<span class="pgr-gap" aria-hidden="true">…</span>'); }
    for (var i = lo; i <= hi; i++) btn(i);
    if (hi < n) { if (hi < n - 1) b.push('<span class="pgr-gap" aria-hidden="true">…</span>'); btn(n); }
    return '<nav class="pgr" aria-label="Pages"><button class="pgr-a" data-wvpg="' + (pg - 1) + '"' + (pg <= 1 ? ' disabled' : '') + ' aria-label="Previous page">' + icon('chev') + '<span>Newer</span></button>' +
      '<span class="pgr-ns">' + b.join('') + '</span><span class="pgr-of num">Page ' + pg + ' of ' + n + '</span>' +
      '<button class="pgr-a nx" data-wvpg="' + (pg + 1) + '"' + (pg >= n ? ' disabled' : '') + ' aria-label="Next page"><span>Older</span>' + icon('chev') + '</button></nav>';
  }
  function wvRender() {
    if (!$('#wvGrid')) return;
    var years = wvYears();
    if (WV.y && !HIST.idx && !years.some(function (x) { return x[0] === WV.y; })) { // an older year was asked for: wait for the index rather than fall back
      $('#wvBar').innerHTML = '<div class="wv-load">Loading ' + esc(WV.y) + '…</div>'; $('#wvGrid').innerHTML = ''; $('#wvPager').innerHTML = ''; return;
    }
    if (!WV.y || !years.some(function (x) { return x[0] === WV.y; })) WV.y = years.length ? years[0][0] : String(new Date().getFullYear());
    var yi = 0; years.forEach(function (x, i) { if (x[0] === WV.y) yi = i; });
    var yb = '<div class="wv-years" role="group" aria-label="Year"><button class="wv-yarr" data-wvy="' + (years[yi - 1] ? years[yi - 1][0] : '') + '"' + (yi > 0 ? '' : ' disabled') + ' aria-label="Newer year">' + icon('chev') + '</button>' +
      '<div class="wv-ys" id="wvYs">' + years.map(function (x) { return '<button class="wv-y' + (x[0] === WV.y ? ' on' : '') + '" data-wvy="' + x[0] + '" aria-pressed="' + (x[0] === WV.y) + '"><b class="num">' + x[0] + '</b><span class="num">' + fmtNum(x[1]) + '</span></button>'; }).join('') + '</div>' +
      '<button class="wv-yarr nx" data-wvy="' + (years[yi + 1] ? years[yi + 1][0] : '') + '"' + (years[yi + 1] ? '' : ' disabled') + ' aria-label="Older year">' + icon('chev') + '</button></div>';
    var all = wvYear(WV.y);
    if (!all) {
      $('#wvBar').innerHTML = yb + '<div class="wv-load">Loading ' + WV.y + '…</div>';
      $('#wvGrid').innerHTML = '<div class="wv-grid wv-skel">' + Array.apply(null, Array(8)).map(function () { return '<span class="wv sk"><span class="wv-th"></span><span class="wv-t"><b class="skel"></b></span></span>'; }).join('') + '</div>';
      $('#wvPager').innerHTML = ''; $('#wvMore').hidden = true;
      histLoad(WV.y).then(function () { if (PG.cur === 'watch') wvRender(); }, function () { $('#wvGrid').innerHTML = '<div class="empty"><b>That year could not load</b>Check the connection and try again.</div>'; });
      wvYearScroll(); return;
    }
    var keep = function (r) { return (!WV.c || r.c === WV.c) && (!WV.p || r.p === WV.p) && (!WV.mu || r.mu === WV.mu); };
    var list = all.filter(keep), pc = {}, cc = {};
    all.forEach(function (r) { if ((!WV.c || r.c === WV.c) && (!WV.mu || r.mu === WV.mu)) pc[r.p] = (pc[r.p] || 0) + 1; if (!WV.p || r.p === WV.p) cc[r.c] = (cc[r.c] || 0) + 1; });
    var pcount = Object.keys(pc).reduce(function (t, k) { return t + pc[k]; }, 0), mu = muById(WV.mu);
    $('#wvBar').innerHTML = yb + '<div class="wv-row"><div class="fc-seg wv-seg" role="group" aria-label="Mosque">' + [['', 'Both'], ['mk', 'Makkah'], ['md', 'Madinah']].map(function (x) { return '<button data-wv="c" data-v="' + x[0] + '" aria-pressed="' + (WV.c === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="wv-chips" role="group" aria-label="Prayer"><button class="chip" data-wv="p" data-v="" aria-pressed="' + !WV.p + '">All <span class="n">' + fmtNum(pcount) + '</span></button>' +
      ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'jumuah', 'taraweeh', 'tahajjud', 'eid', 'istisqa', 'eclipse', 'adhan'].filter(function (p) { return pc[p]; }).map(function (p) { return '<button class="chip" data-wv="p" data-v="' + p + '" aria-pressed="' + (WV.p === p) + '">' + esc(p === 'adhan' ? 'Adhan' : prLabel(p)) + ' <span class="n">' + fmtNum(pc[p]) + '</span></button>'; }).join('') +
      (mu ? '<button class="chip on-x" data-wv="mu" data-v="" aria-label="Show every muadhin">' + esc(mu.en) + ' ' + icon('x') + '</button>' : '') + '</div></div>';
    var pages = Math.max(1, Math.ceil(list.length / WV_N)); if (WV.pg > pages) WV.pg = pages;
    var from = (WV.pg - 1) * WV_N, slice = list.slice(from, from + WV_N), html = '', last = null;
    slice.forEach(function (r) {
      if (r.d !== last) { if (last !== null) html += '</div>'; html += '<h3 class="wv-day"><span>' + esc(fmtDate(r.d, { full: true, y: true })) + '</span>' + (r.h ? '<small>' + esc(fmtH(r.h)) + '</small>' : '') + '</h3><div class="wv-grid">'; last = r.d; }
      html += wvCard(r);
    });
    $('#wvGrid').innerHTML = slice.length ? html + '</div>' : '<div class="empty"><b>No videos here</b>' + (REMOTE_OK ? 'Try the other mosque, another prayer or another year.' : 'Videos load on the live site.') + '</div>';
    $('#wvPager').innerHTML = wvPager(WV.pg, pages);
    $('#wvMore').hidden = true;
    var sum = $('#wvSum'); if (sum) sum.textContent = fmtNum(list.length) + ' videos in ' + WV.y + (WV.c ? ' · ' + C[WV.c].m : '') + (pages > 1 ? ' · ' + WV_N + ' a page' : '');
    wvYearScroll();
  }
  function wvYearScroll() { var ys = $('#wvYs'), on = ys && $('.wv-y.on', ys); if (on) ys.scrollLeft = on.offsetLeft - ys.clientWidth / 2 + on.offsetWidth / 2; }
  function wvHref(r) { return '#watch-' + r.id + (/^h/.test(r.id) && r.d ? '~' + r.d.slice(0, 4) : ''); }
  function wvCard(r, imId) {
    var id0 = firstIm(r), d = r.live ? 0 : vidDur(r), who = whoOf(r), m = muById(r.mu);
    if (typeof imId === 'string' && r.im.indexOf(imId) >= 0) { // on an imam's page, lead with him
      id0 = imId; var others = r.im.filter(function (x) { return x !== imId && IM[x]; });
      who = 'Sheikh ' + imName(imId) + (others.length ? ' & ' + others.map(imName).join(' & ') : '');
    }
    var face0 = m ? '<span class="wv-mu" data-mu-go="' + m.id + '">' + muArt(m, 'sq-av') + '</span>' : id0 && IM[id0] ? '<span data-imam="' + id0 + '">' + avatar(id0) + '</span>' : '';
    return '<a class="wv" href="' + wvHref(r) + '"><span class="wv-th" style="' + thumbBg(r) + '">' + (d ? '<span class="dur num">' + fmtT(d) + '</span>' : '') + (r.ae && !r.yt ? '<span class="dur src">archive.org</span>' : '') + '<span class="wv-pl" aria-hidden="true">' + icon('play', 'f') + '</span></span>' +
      '<span class="wv-t"><b>' + esc(prayerName(r)) + '</b><span class="tag ' + r.c + '">' + C[r.c].en + '</span></span><span class="wv-w">' + face0 + '<span>' + esc(who) + '</span></span></a>';
  }

  /* ================= archive page and album page ================= */
  PAGE.archive = function (a, q) { if (q.tab && /^(taraweeh|imam|adhan|years)$/.test(q.tab)) AX.tab = q.tab; renderArchive(); };
  var AXS = {"tr": 76, "y0": 1407, "y1": 1447, "im": 35, "ad": 110, "trk": 12129, "h": 2255};
  PAGE.album = function (id, q) {
    var host = $('#albumIn');
    host.innerHTML = '<header class="ph tone-night al-ph"><div class="wrap">' + crumbs([['#/', 'Home'], ['#/archive', 'Archive']], 'Album') + '<div class="al-hero"><div class="al-art"><span class="skel" style="position:absolute;inset:0;border-radius:clamp(16px,2vw,26px)"></span></div><div class="al-meta"><span class="skel" style="width:30%"></span><span class="skel" style="width:70%;height:2em"></span></div></div></div></header>';
    axLoad().then(function () {
      if (PG.cur !== 'album' || PG.arg !== id) return;
      var r = rec('ax-' + id);
      if (!r) { host.innerHTML = '<header class="ph"><div class="wrap">' + crumbs([['#/', 'Home'], ['#/archive', 'Archive']], 'Not found') + '<h1 class="ph-t">This album is not in the archive</h1><div class="ph-a"><a class="btn gold" href="#/archive">Back to the archive</a></div></div></header>'; onScroll(); return; }
      var col = r.ax, cnt = r.parts.length, groups = col.k === 'adhan';
      PG.title = axTitle(col); setTitle();
      var sib = AX.data.cols.filter(function (c) { return c.k === col.k && c.id !== col.id && (col.k !== 'taraweeh' || c.c === col.c); });
      if (col.k === 'taraweeh') sib.sort(function (a, b) { return Math.abs(a.y - col.y) - Math.abs(b.y - col.y); });
      sib = sib.slice(0, 8);
      if (col.k === 'taraweeh') sib.sort(function (a, b) { return b.y - a.y; });
      var last = '', rows = r.parts.map(function (p, i) {
        var s = p.n ? SURAHS[p.n - 1] : null, gh = '';
        if (groups && p.who !== last) { last = p.who; gh = '<div class="al-g">' + esc(p.who) + '</div>'; }
        var key = norm(groups ? p.who + ' ' + p.l : p.n + ' ' + (s ? s[1] + ' ' + s[2] + ' ' + s[0] : ''));
        return gh + '<button class="axt" data-play="' + r.id + '" data-pi="' + i + '" data-ctx="ax" data-k="' + esc(key) + '"><span class="ax-n num">' + (p.n || (i + 1)) + '</span><span class="ax-l"><b>' + esc(p.l) + '</b>' + (s ? '<small>' + esc(s[2]) + '</small>' : groups ? '<small>' + esc(p.who) + '</small>' : '') + '</span>' + (s ? '<span class="nk" lang="ar">' + esc(s[0]) + '</span>' : '<span class="nk"></span>') + '<span class="num ax-d">' + fmtT(p.t) + '</span></button>';
      }).join('');
      host.innerHTML = '<header class="ph tone-night al-ph"><div class="wrap">' + crumbs([['#/', 'Home'], ['#/archive' + (col.k === 'taraweeh' ? '' : '?tab=' + col.k), 'Archive']], axTitle(col)) +
        '<div class="al-hero"><div class="al-art">' + (r.im[0] ? archPhoto(r.im[0], '240px') : axArt(r, 'sq-l')) + '</div><div class="al-meta"><span class="tag ' + r.c + '">' + C[r.c].m + '</span><h1 class="ph-t">' + esc(axTitle(col)) + '</h1><p class="al-ar" lang="ar">' + esc(axAr(col)) + '</p><p class="ph-l">' + esc(axSub(col)) + '</p>' +
        '<div class="al-kpis"><div><b class="num">' + cnt + '</b><span>' + (groups ? 'recordings' : 'surahs') + '</span></div><div><b class="num">' + Math.round(col.h) + '</b><span>hours</span></div>' + (col.k === 'taraweeh' ? '<div><b class="num">' + col.g + '</b><span>Ramadan, Gregorian year</span></div>' : '') + '</div>' +
        '<div class="ph-a"><button class="btn gold" data-play="' + r.id + '" data-pi="0" data-ctx="ax">' + icon('play', 'f') + 'Play from the start</button>' + (col.im && IM[col.im] ? '<a class="btn ghost" href="#/imam/' + col.im + '">Sheikh ' + esc(IM[col.im].en) + ' ' + icon('arrow') + '</a>' : '') + '</div></div></div></div></header>' +
        '<div class="pg-body"><div class="wrap al-body"><div class="al-tools">' + (cnt > 10 ? '<label class="fc-find al-find">' + icon('search') + '<input id="axQ" type="search" placeholder="' + (groups ? 'Find a muadhin' : 'Find a surah') + '" autocomplete="off" aria-label="Filter this album"></label>' : '') + '<span class="al-n" id="axN">' + cnt + ' ' + (groups ? 'recordings' : 'tracks') + '</span></div>' +
        '<div class="ax-list al-list" id="axList">' + rows + '</div>' +
        (sib.length ? '<section class="al-more"><h2>' + (col.k === 'taraweeh' ? 'Other years' : col.k === 'imam' ? 'More complete recitations' : 'The other mosque') + '</h2><div class="al-sib">' + sib.map(function (c) { return '<a class="chip" href="#/album/' + esc(c.id) + '">' + esc(c.k === 'taraweeh' ? c.y + ' · ' + C[c.c].en : c.k === 'adhan' ? C[c.c].m : axName(c)) + '</a>'; }).join('') + '</div></section>' : '') + '</div></div>';
      var inp = $('#axQ');
      function filt() {
        var v = norm(inp.value), shown = 0;
        $$('#axList .axt').forEach(function (b) { var on = !v || b.dataset.k.indexOf(v) >= 0; b.hidden = !on; if (on) shown++; });
        var prev = '';
        $$('#axList .al-g').forEach(function (h) { var n = h.nextElementSibling, any = false; while (n && !n.classList.contains('al-g')) { if (!n.hidden) any = true; n = n.nextElementSibling; } h.hidden = !any || h.textContent === prev; if (any) prev = h.textContent; });
        $('#axN').textContent = (v ? shown + ' of ' : '') + cnt + ' ' + (groups ? 'recordings' : 'tracks');
      }
      if (inp) { inp.addEventListener('input', filt); if (q.q) { inp.value = q.q; filt(); } }
      markPlaying(); onScroll();
    }, function () { host.innerHTML = '<header class="ph"><div class="wrap"><h1 class="ph-t">The archive could not load</h1><div class="ph-a"><button class="btn gold" data-act="album-retry">Try again</button></div></div></header>'; });
  };
  function renderAxEntry() {
    var host = $('#aeGrid'); if (!host) return;
    var ys = histYears().filter(function (y) { return y >= '2006'; }).reverse(), mx = Math.max.apply(null, ys.map(yearCount).concat([1]));
    var spark = ys.length ? '<span class="ae-spark" aria-hidden="true">' + ys.map(function (y) { return '<i style="--h:' + Math.max(.04, yearCount(y) / mx).toFixed(3) + '"></i>'; }).join('') + '</span><span class="ae-yrs" aria-hidden="true"><span>' + ys[0] + '</span><span>' + ys[ys.length - 1] + '</span></span>' : '';
    host.innerHTML = '<a class="ae ae-big" href="#/library"><span class="ae-k">Every prayer</span><b class="num">' + fmtNum(libTotal()) + '</b><span class="ae-d">recordings posted since 2006, by year, prayer, imam and surah</span>' + spark + '<span class="ae-go">Open the library ' + icon('arrow') + '</span></a>' +
      '<a class="ae" href="#/archive?tab=taraweeh"><span class="ae-k">Taraweeh by year</span><b class="num">' + (AXS.tr || '') + '</b><span class="ae-d">Ramadans from both mosques, ' + AXS.y0 + '–' + AXS.y1 + ' AH</span><span class="ae-go">' + icon('arrow') + '</span></a>' +
      '<a class="ae" href="#/archive?tab=imam"><span class="ae-k">The complete Quran</span><b class="num">' + (AXS.im || '') + '</b><span class="ae-d">complete recitations by the imams of the Haramain</span><span class="ae-go">' + icon('arrow') + '</span></a>' +
      '<a class="ae" href="#/archive?tab=adhan"><span class="ae-k">The adhan</span><b class="num">' + (AXS.ad || '') + '</b><span class="ae-d">recordings of the muadhins of both mosques</span><span class="ae-go">' + icon('arrow') + '</span></a>';
  }

  /* ================= imams page and imam page ================= */
  var IMP = { g: 'mk' };
  PAGE.imams = function (a, q) {
    IMP.g = q.g === 'md' || q.g === 'former' ? q.g : 'mk';
    $$('[data-imp-tab]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.impTab === IMP.g)); });
    var st = S.loaded ? imStats() : null;
    $('#imGrid').innerHTML = groupList(IMP.g).map(function (i) {
      var s = st && st[i.id], n = imTotal(i.id);
      var line = i.since ? 'Imam since ' + i.since + ' AH' : i.now ? 'Imam today' : 'Earlier imam of ' + C[i.c].m;
      return '<a class="imc" href="#/imam/' + i.id + '">' + archPhoto(i.id, '(min-width: 900px) 260px, 45vw') + '<span class="imc-t"><b>' + esc(i.en) + '</b><span class="nk" lang="ar">' + esc(i.ar) + '</span><small>' + esc(line) + '</small>' +
        '<span class="imc-n">' + (s ? '<span><b class="num">' + fmtNum(s.n) + '</b> this year</span>' : '') + (n ? '<span><b class="num">' + fmtNum(n) + '</b> in the archive</span>' : '') + '</span></span></a>';
    }).join('');
    histIndex().then(function () { if (PG.cur === 'imams' && !PG.idxDone) { PG.idxDone = 1; PAGE.imams(a, q); } }, function () { });
  };
  PAGE.imam = function (id) {
    var i = IM[id], host = $('#imamIn');
    if (!i) { host.innerHTML = '<header class="ph"><div class="wrap">' + crumbs([['#/', 'Home'], ['#/imams', 'Imams']], 'Not found') + '<h1 class="ph-t">This imam is not on the list</h1><div class="ph-a"><a class="btn gold" href="#/imams">All imams</a></div></div></header>'; return; }
    PG.title = 'Sheikh ' + i.en;
    var st = S.loaded ? imStats()[id] : null, recs = S.all.filter(function (r) { return r.im.indexOf(id) >= 0; });
    var total = imTotal(id), ax = axFor(id);
    var role = i.now ? (i.since ? 'Imam of ' + C[i.c].m + ' since ' + i.since + ' AH' : 'Imam of ' + C[i.c].m) : 'Earlier imam of ' + C[i.c].m;
    var src = i.src ? '<p class="ip-src">Source: <a href="' + esc(i.src[1]) + '" target="_blank" rel="noopener">' + esc(i.src[0]) + ' ' + icon('ext') + '</a></p>' : '';
    var by = {}; if (HIST.idx && HIST.idx.imams[id]) Object.keys(HIST.idx.imams[id]).forEach(function (y) { by[y] = HIST.idx.imams[id][y]; });
    recs.forEach(function (r) { var y = r.d.slice(0, 4); by[y] = (by[y] || 0) + 1; });
    var yk = Object.keys(by).filter(function (y) { return y >= '2006'; }).sort(), mx = Math.max.apply(null, yk.map(function (y) { return by[y]; }).concat([1]));
    var sc = {}; recs.forEach(function (r) { var seen = {}; (r.s || []).forEach(function (x) { if (seen[x[0]]) return; seen[x[0]] = 1; sc[x[0]] = (sc[x[0]] || 0) + 1; }); });
    var topS = Object.keys(sc).sort(function (a, b) { return sc[b] - sc[a]; }).slice(0, 10);
    var vids = recs.filter(function (r) { return r.yt && (r.v || REMOTE_OK); }).slice(0, 3);
    var mates = groupList(i.now ? i.c : 'former').filter(function (x) { return x.id !== id; });
    var kp = [];
    if (total) kp.push([fmtNum(total), 'recordings in the archive']);
    if (yk.length) kp.push([yk[0], 'first recording here']);
    if (st) { kp.push([fmtNum(st.n), 'prayers this year']); kp.push([Math.round(st.t / 3600), 'hours this year']); }
    host.innerHTML = '<header class="ph ip-ph"><div class="wrap">' + crumbs([['#/', 'Home'], ['#/imams' + (i.now ? (i.c === 'md' ? '?g=md' : '') : '?g=former'), 'Imams']], i.en) +
      '<div class="ip-hero"><div class="ip-art">' + archPhoto(id, '(min-width: 820px) 360px, 70vw') + '</div><div class="ip-meta"><span class="tag ' + i.c + '">' + C[i.c].m + '</span><h1 class="ph-t">Sheikh ' + esc(i.en) + '</h1><p class="ip-ar" lang="ar">' + esc(i.ar) + '</p><p class="ip-role">' + esc(role) + '</p>' + (i.line ? '<p class="ph-l">' + esc(i.line) + '</p>' : '') + src +
      '<div class="ph-a">' + (recs.length ? '<button class="btn gold" data-play="' + recs[0].id + '" data-ctx="imam">' + icon('play', 'f') + 'Play the latest</button>' : '') + (total ? '<a class="btn ghost" href="' + pageHash('library', '', { im: id }) + '">All recordings ' + icon('arrow') + '</a>' : '') + (ax ? '<a class="btn ghost" href="#/album/' + ax + '">The complete Quran</a>' : '') + '</div>' +
      (kp.length ? '<div class="ip-kpis">' + kp.map(function (k) { return '<div><b class="num">' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('') + '</div>' : '') + '</div></div></div></header>' +
      '<div class="pg-body"><div class="wrap ip-body">' +
      (recs.length ? '<section class="ip-sec"><div class="ip-h"><h2>Latest recordings</h2><a class="ip-more" href="' + pageHash('library', '', { im: id }) + '">See all ' + icon('arrow') + '</a></div><div class="lr-rows">' + recs.slice(0, 6).map(function (r) { return lrRow(r, 'imam'); }).join('') + '</div></section>' : '') +
      (yk.length > 1 ? '<section class="ip-sec"><div class="ip-h"><h2>Across the years</h2><p>Recordings on Haramain Info, year by year. Choose a year to hear them.</p></div><div class="ll-years ip-years">' + yk.map(function (y) { return '<a class="lly" href="' + pageHash('library', '', { im: id, y: y }) + '"><span class="bar"><i style="--h:' + Math.max(.03, by[y] / mx).toFixed(3) + '"></i></span><b class="num">' + y + '</b><small class="num">' + fmtNum(by[y]) + '</small></a>'; }).join('') + '</div></section>' : '') +
      (topS.length ? '<section class="ip-sec"><div class="ip-h"><h2>Most recited this year</h2></div><div class="ip-surahs">' + topS.map(function (n) { var s = SURAHS[n - 1]; return '<a class="ip-s" href="' + pageHash('library', '', { im: id, s: n }) + '"><span class="num">' + n + '</span><b>' + esc(s[1]) + '</b><span class="nk" lang="ar">' + esc(s[0]) + '</span><small class="num">' + sc[n] + '×</small></a>'; }).join('') + '</div></section>' : '') +
      (vids.length ? '<section class="ip-sec"><div class="ip-h"><h2>Videos</h2><a class="ip-more" href="#/watch">All videos ' + icon('arrow') + '</a></div><div class="wv-grid">' + vids.map(function (r) { return wvCard(r, id); }).join('') + '</div></section>' : '') +
      (mates.length ? '<section class="ip-sec"><div class="ip-h"><h2>' + (i.now ? 'Also at ' + C[i.c].m : 'Other earlier imams') + '</h2></div><div class="ip-mates">' + mates.map(function (x) { return '<a class="ip-mate" href="#/imam/' + x.id + '">' + (x.full ? '<span class="lli-ph"><img src="' + esc(x.full) + '" alt="" loading="lazy" decoding="async"></span>' : '<span class="lli-ph">' + avatar(x.id) + '</span>') + '<b>' + esc(x.en) + '</b></a>'; }).join('') + '</div></section>' : '') +
      '</div></div>';
    markPlaying();
    if (!HIST.idx) histIndex().then(function () { if (PG.cur === 'imam' && PG.arg === id) PAGE.imam(id); }, function () { });
  };
  function openImam(id) { go('#/imam/' + id); }

  /* ================= muadhins ================= */
  var MU = null;
  function muList(c) {
    if (!MU) MU = {
      mk: MUADHINS.map(function (m) { return { id: m.id, en: m.en, ar: m.ar, ph: 'img/muadhins/' + m.id + '.jpg', phs: 'img/muadhins/s/' + m.id + '.jpg', q: MU_KEY[m.id] || '', c: 'mk' }; }),
      md: MU_MD.map(function (x) { var id = 'md-' + x[0], ph = x[0] !== 'faysal-noman'; return { id: id, en: x[1], ar: '', ph: ph ? 'img/muadhins/' + id + '.jpg' : '', phs: ph ? 'img/muadhins/s/' + id + '.jpg' : '', q: x[2], v: x[3], c: 'md' }; }) // no photo of Sheikh Faysal Noman yet
    };
    return MU[c];
  }
  var MU_ORDER = null;
  function muMatch(who, c) { // a name as the archive or a video title writes it -> the muadhin
    var n = norm(who); if (!n || MU_GONE.test(n)) return null;
    if (!MU_ORDER) { MU_ORDER = {}; ['mk', 'md'].forEach(function (g) { MU_ORDER[g] = muList(g).slice().sort(function (a, b) { return (a.id === 'md-hassan-kashuqji' ? -1 : 0) - (b.id === 'md-hassan-kashuqji' ? -1 : 0); }); }); }
    var gs = c === 'mk' ? ['mk'] : c === 'md' ? ['md'] : ['md', 'mk'];
    for (var g = 0; g < gs.length; g++) for (var i = 0; i < MU_ORDER[gs[g]].length; i++) { var m = MU_ORDER[gs[g]][i]; if (MU_PAT[m.id] && MU_PAT[m.id].test(n)) return m; }
    return null;
  }
  function muArt(m, cls, big) {
    return '<span class="sq ' + (cls || '') + '">' + (m.ph ? '<img src="' + (big ? m.ph : m.phs) + '" alt="" loading="lazy" decoding="async">' : mono(m.ar, m.en, m.c)) + '</span>';
  }
  function muHref(m) { return '#/album/' + (m.c === 'mk' ? 'MuadhinsMakkah' : 'HaramainMuadhins') + '?q=' + encodeURIComponent(m.q); }
  function muPage(m) { return '#/muadhins?g=' + m.c + '&m=' + m.id.replace(/^md-/, ''); }
  function muById(id) { return id ? muList('mk').concat(muList('md')).filter(function (m) { return m.id === id || m.id === 'md-' + id; })[0] : null; }
  // his newest adhan on video: from the channels (data/videos.json), else the video his photo came from
  function muVideo(m) {
    var l = CV.byMu[m.id]; if (l && l.length) return l[0];
    if (!m.v) return null;
    var id = 'muv-' + m.id, r = S.byId.get(id);
    if (!r) { r = { id: id, c: m.c, p: 'adhan', d: '', h: null, im: [], s: [], parts: [], yt: m.v, mu: m.id }; S.byId.set(id, r); }
    return r;
  }
  // the muadhin's adhan, straight into the player; his other recordings follow in the queue. No archive recording: his newest adhan video
  function playMu(id) {
    var m = muById(id); if (!m) return;
    if (!m.q) { var v = muVideo(m); if (v) go('#watch-' + v.id); return; }
    var q = norm(m.q);
    axLoad().then(function () {
      var r = rec('ax-' + (m.c === 'mk' ? 'MuadhinsMakkah' : 'HaramainMuadhins')), best = -1;
      if (r) r.parts.forEach(function (p, i) {
        if (p.mu ? p.mu !== m.id : norm(p.whoRaw + ' ' + p.l).indexOf(q) < 0) return;
        if (best < 0 || (/adhan/i.test(p.l) && !/adhan/i.test(r.parts[best].l))) best = i;
      });
      if (best < 0) { var v = muVideo(m); if (v) go('#watch-' + v.id); else go(muHref(m)); return; }
      playRecord(r.id, best, 'ax');
    }, function () { toast('The adhan could not load right now'); });
  }
  function muPlayingId() {
    var c = cur(); if (!c) return '';
    if (c.r.ax && c.r.ax.k === 'adhan') return c.p.mu || '';
    return c.r.mu || '';
  }
  function markMu() {
    var id = muPlayingId(), on = !!(id && !audio.paused);
    $$('[data-mu-play]').forEach(function (b) { var me = b.dataset.muPlay === id; b.classList.toggle('playing', me); b.classList.toggle('paused', me && !on); });
  }
  function muTile(m, cls) {
    var can = m.q || muVideo(m), what = m.q ? ', play his adhan' : can ? ', watch his adhan' : '';
    return '<button class="vw-c' + (cls ? ' ' + cls : '') + '" data-mu-play="' + m.id + '" id="mu-' + m.id + '"' + (can ? '' : ' disabled') + ' aria-label="' + esc(m.en) + what + '"><span class="vw-art">' + muArt(m, 'sq-m') +
      '<span class="vw-play" aria-hidden="true">' + icon(m.q ? 'play' : 'film', m.q ? 'f' : '') + '</span><span class="vw-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span></span>' +
      '<span class="vw-n"><b>' + esc(m.en) + '</b>' + (m.ar ? '<span class="nk" lang="ar">' + esc(m.ar) + '</span>' : '') + '</span></button>';
  }
  function renderMuFlow(c) {
    S.muGroup = c;
    $$('[data-mu-tab]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.muTab === c)); });
    var list = muList(c), host = $('#muWall'); if (!host) return;
    host.innerHTML = list.map(function (m) { return muTile(m); }).join('');
    $('#muNote').textContent = (c === 'mk' ? 'Masjid al-Haram' : 'The Prophet’s Mosque') + ' · ' + list.length + ' muadhins';
    muBalance(); markMu();
  }
  // even rows on the wall: 17 voices sit 6, 6, 5 rather than 8, 8, 1
  function muBalance() {
    var host = $('#muWall'), t = host && host.firstElementChild; if (!t) return;
    host.style.maxWidth = '';
    if (getComputedStyle(host).display !== 'flex') return;
    var gap = parseFloat(getComputedStyle(host).columnGap) || 16, w = t.getBoundingClientRect().width, n = host.children.length;
    var per = Math.max(1, Math.floor((host.clientWidth + gap) / (w + gap))), rows = Math.ceil(n / per), even = Math.ceil(n / rows);
    if (even < per) host.style.maxWidth = Math.ceil(even * w + (even - 1) * gap + 1) + 'px';
  }
  window.addEventListener('resize', function () { clearTimeout(muBalance.t); muBalance.t = setTimeout(muBalance, 150); }, { passive: true });
  PAGE.muadhins = function (a, q) {
    var c = q.g === 'md' ? 'md' : 'mk';
    ['mk', 'md'].forEach(function (g) { var el = $('#mupN' + g); if (el) el.textContent = muList(g).length; });
    $$('[data-mup-tab]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mupTab === c)); });
    $('#muGrid').innerHTML = muList(c).map(function (m) {
      var v = muVideo(m), n = (CV.byMu[m.id] || []).length;
      return '<div class="muc" id="muc-' + m.id + '">' + muTile(m, 'vw-l') + '<div class="muc-acts">' +
        (n > 1 ? '<a class="muc-all" href="#/watch?p=adhan&mu=' + m.id + '">' + icon('film') + n + ' adhans on video</a>' : v ? '<a class="muc-all" href="#watch-' + v.id + '">' + icon('film') + 'His adhan on video</a>' : '') +
        (m.q ? '<a class="muc-all" href="' + muHref(m) + '">All his recordings ' + icon('arrow') + '</a>' : '') + '</div></div>';
    }).join('');
    markMu();
    if (q.m) { var el = $('#muc-' + (c === 'md' ? 'md-' : '') + q.m); if (el) { el.classList.add('hl'); setTimeout(function () { el.scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' }); }, 120); } }
    if (!CV.raw) cvLoad().then(function () { if (PG.cur === 'muadhins') PAGE.muadhins(a, q); }, function () { });
  };

  function refreshPages() {
    HIST._all = null;
    if (PG.cur === 'library' && LIB.st) libRender();
    else if (PG.cur === 'watch') wvRender();
    else if (PG.cur === 'imams') PAGE.imams('', PG.q);
    else if (PG.cur === 'imam') PAGE.imam(PG.arg);
    renderAxEntry();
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
      refreshPages();
      if (S.sheetOpen && /^#imam-/.test(location.hash)) openImam(location.hash.slice(6));
      if (/^#rec-/.test(location.hash)) route();
    }).catch(function (e) { console.warn(e); toast('The full library could not load'); });
  }

  /* ================= events ================= */
  function bind() {
    document.addEventListener('click', function (e) {
      var t = e.target, b;
      // a face opens that person: an imam's page, or the muadhins with him marked (even inside a card that plays or watches)
      if ((b = t.closest('[data-imam]')) && IM[b.dataset.imam]) { e.preventDefault(); e.stopPropagation(); if (S.pop) closePop(); go('#/imam/' + b.dataset.imam); return; }
      if ((b = t.closest('[data-mu-go]'))) { var gm = muById(b.dataset.muGo); if (gm) { e.preventDefault(); e.stopPropagation(); go(muPage(gm)); return; } }
      if ((b = t.closest('[data-sched]'))) { openSched(b.dataset.sched); return; }
      if ((b = t.closest('[data-wvy]'))) { if (b.dataset.wvy) wvSet({ y: b.dataset.wvy, pg: 1 }); return; }
      if ((b = t.closest('[data-wvpg]'))) { wvSet({ pg: +b.dataset.wvpg }, true); return; }
      if ((b = t.closest('[data-act=mini-close]'))) { e.stopPropagation(); closePlayer(); return; }
      if (libClick(e, t)) return;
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
      if ((b = t.closest('[data-open-imam]'))) { go('#/imam/' + b.dataset.openImam); return; }
      if ((b = t.closest('[data-ph]'))) { pickPhoto(b.dataset.ph); return; }
      if ((b = t.closest('[data-phx]'))) { store('ph:' + b.dataset.phx, null); refreshPortraits(b.dataset.phx); toast('Portrait removed'); return; }
      if ((b = t.closest('[data-cat-open]'))) { openLibrary({ cat: b.dataset.catOpen, scope: 'all' }); return; }
      if ((b = t.closest('[data-yr-open]'))) { openLibrary({ scope: b.dataset.yrOpen }); return; }
      if ((b = t.closest('[data-pics]'))) { openPics(b.dataset.pics); return; }
      if ((b = t.closest('[data-mu-tab]'))) { renderMuFlow(b.dataset.muTab); return; }
      if ((b = t.closest('[data-imp-tab]'))) { replaceHash(pageHash('imams', '', { g: b.dataset.impTab === 'mk' ? '' : b.dataset.impTab })); PG.q = { g: b.dataset.impTab }; PG.key = 'imams/' + qs(PG.q); PAGE.imams('', PG.q); return; }
      if ((b = t.closest('[data-mup-tab]'))) { replaceHash(pageHash('muadhins', '', { g: b.dataset.mupTab === 'mk' ? '' : b.dataset.mupTab })); PG.q = { g: b.dataset.mupTab }; PG.key = 'muadhins/' + qs(PG.q); PAGE.muadhins('', PG.q); return; }
      if ((b = t.closest('[data-wv]'))) { var wp = { pg: 1 }; wp[b.dataset.wv] = b.dataset.v; if (b.dataset.wv === 'mu' && !b.dataset.v && WV.p === 'adhan') wp.p = 'adhan'; wvSet(wp); return; }
      if ((b = t.closest('[data-ax-tab]'))) { AX.tab = b.dataset.axTab; if (PG.cur === 'archive') { replaceHash(pageHash('archive', '', { tab: AX.tab === 'taraweeh' ? '' : AX.tab })); PG.q = { tab: AX.tab }; PG.key = 'archive/' + qs(PG.q); } renderArchive(); return; }
      if ((b = t.closest('[data-act=ax-retry]'))) { renderArchive(); return; }
      if ((b = t.closest('[data-album]'))) { e.preventDefault(); go('#/album/' + b.dataset.album); return; }
      if ((b = t.closest('[data-im-tab]'))) { S.imGroupAuto = false; renderArcade(b.dataset.imTab); return; }
      if ((b = t.closest('[data-imx]'))) { if (b.getAttribute('aria-selected') !== 'true') imxPick(b.dataset.imx); return; }
      if ((b = t.closest('[data-mu-play]'))) { if (b.classList.contains('playing') && !audio.paused) { audio.pause(); } else if (b.classList.contains('playing')) { var pr = audio.play(); if (pr && pr.catch) pr.catch(function () { }); } else playMu(b.dataset.muPlay); return; }
      if ((b = t.closest('[data-coll]'))) { openLibrary({ coll: b.dataset.coll }); return; }
      if ((b = t.closest('[data-surah]'))) { openLibrary({ surah: +b.dataset.surah }); return; }
      if ((b = t.closest('[data-libimam]'))) { openLibrary({ imam: b.dataset.libimam }); return; }
      if ((b = t.closest('[data-libimsurah]'))) { var a = b.dataset.libimsurah.split(':'); openLibrary({ imam: a[0], surah: +a[1] }); return; }
      if ((b = t.closest('[data-qi]'))) { load(+b.dataset.qi, true); return; }
      if ((b = t.closest('[data-pi]')) && b.closest('#palR')) { palPick(+b.dataset.pi); return; }
      if ((b = t.closest('#mini')) && !t.closest('button')) { go('#now'); return; }
      if ((b = t.closest('a[href^="#"]'))) {
        var h = b.getAttribute('href');
        if (S.menuOpen) showMenu(false);
        e.preventDefault();
        if (h.indexOf('#/') === 0 || /^#(watch|imam|album|rec)-/.test(h) || h === '#now') { go(h); return; }
        if (h === '#library') { go('#/library'); return; }
        if (h === '#' || h === '#listen') { if (PG.cur !== 'home') go('#/'); else window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); return; }
        if (PG.cur !== 'home') { go('#/?to=' + h.slice(1)); return; }
        var el = document.getElementById(h.slice(1)); if (el) el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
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
      else if (act === 'queue') { var q = $('#npQueue'); q.hidden = !q.hidden; b.setAttribute('aria-pressed', String(!q.hidden)); $('#np').classList.toggle('q-open', !q.hidden); document.body.classList.toggle('np-q', !q.hidden); }
      else if (act === 'sleep') sleepMenu(b);
      else if (act === 'album-retry') PAGE.album(PG.arg, PG.q);
      else if (act === 'wk-all') { var dd = $('#days'), on = !dd.classList.contains('all'); dd.classList.toggle('all', on); b.setAttribute('aria-expanded', String(on)); b.querySelector('span').textContent = on ? 'Show fewer days' : 'Show the whole week'; if (!on) { var wk = $('#week'); if (wk && wk.getBoundingClientRect().top < 0) wk.scrollIntoView({ block: 'start' }); } }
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
    renderLatest(); renderWeek(); renderWatch(); renderArcade(S.city); renderMuFlow('mk'); renderColl(); renderAxEntry();
    bind(); renderSponsors(); bindServices(); bindWheel(); bindLib(); bindWave(); bindAudio(); bindWatch();
    tickClock(); setInterval(tickClock, 15000); schedLoad(); ptLoadFix(); cvLoad().then(function () { renderWeek(); renderToday(); renderWatch(); if (PG.cur === 'watch') wvRender(); }, function () { });
    if (window.HScene && HScene.init($('#gl'), { city: S.city, still: RM, mode: curMode() })) { sceneCheck(); }
    else { $('#gl').style.display = 'none'; }
    observeReveals();
    onScroll();
    route();
    loadAll(); loadLive(); setInterval(function () { if (!document.hidden) { loadLive(); blogLive(); } }, 5 * 60000);
    probeRemote(); setTimeout(blogLive, 2500);
    var axs = $('#archive');
    if (axs && 'IntersectionObserver' in window) { var io = new IntersectionObserver(function (en) { if (en.some(function (x) { return x.isIntersecting; })) { io.disconnect(); histIndex().then(renderAxEntry, function () { }); } }, { rootMargin: '1200px 0px' }); io.observe(axs); } else histIndex();
  }
  start();
})();
