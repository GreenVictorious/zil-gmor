/* Zil Gmor : livres, parachiot, fêtes, histoire, dictionnaire, quiz, alphabet. */
/* id | français | hébreu | nom hébreu translittéré | section | résumé */
const BOOKS=`Gn|Genèse|בראשית|Beréchit|t|La Création, le Déluge, puis Abraham, Isaac, Jacob et Joseph.
Ex|Exode|שמות|Chemot|t|La sortie d'Égypte, le don de la Torah au Sinaï, le Michkan.
Lv|Lévitique|ויקרא|Vayikra|t|Le service des prêtres, la pureté, les fêtes, « tu aimeras ton prochain ».
Nb|Nombres|במדבר|Bamidbar|t|Quarante ans dans le désert, des explorateurs aux portes de Canaan.
Dt|Deutéronome|דברים|Devarim|t|Les derniers discours de Moïse, le Chema, sa mort au mont Nébo.
Jos|Josué|יהושע|Yehochoua|n|L'entrée en terre d'Israël et son partage entre les tribus.
Jg|Juges|שופטים|Choftim|n|Débora, Gédéon, Samson : le temps d'avant les rois.
1S|I Samuel|שמואל א|Chemouel I|n|Hanna et Samuel, le roi Saül, le jeune David.
2S|II Samuel|שמואל ב|Chemouel II|n|Le règne de David à Jérusalem.
1R|I Rois|מלכים א|Melakhim I|n|Salomon et le Temple, le schisme, le prophète Élie.
2R|II Rois|מלכים ב|Melakhim II|n|Élisée, la chute de Samarie, puis celle de Jérusalem.
Is|Isaïe|ישעיהו|Yecha'yahou|n|La justice, la consolation, la paix entre les nations.
Jr|Jérémie|ירמיהו|Yirmeyahou|n|Le prophète de la destruction, et de l'espoir du retour.
Ez|Ézéchiel|יחזקאל|Ye'hezkel|n|Le char céleste, les ossements desséchés, le Temple futur.
Os|Osée|הושע|Hochéa|n|L'amour de Dieu pour un peuple infidèle.
Jl|Joël|יואל|Yoël|n|La plaie des sauterelles et l'appel au retour.
Am|Amos|עמוס|Amos|n|Le berger de Tekoa réclame la justice pour les pauvres.
Ab|Abdias|עובדיה|Ovadia|n|Un seul chapitre, contre Édom.
Jon|Jonas|יונה|Yona|n|Le prophète en fuite. Lu en entier à Kippour après-midi.
Mi|Michée|מיכה|Mikha|n|« Pratiquer la justice, aimer la bonté, marcher humblement. »
Na|Nahum|נחום|Na'houm|n|La chute de Ninive.
Ha|Habacuc|חבקוק|'Havakouk|n|« Le juste vivra par sa fidélité. »
So|Sophonie|צפניה|Tsefania|n|Le jour de l'Éternel et la joie de Sion.
Ag|Aggée|חגי|'Haggaï|n|L'appel à rebâtir le Temple.
Za|Zacharie|זכריה|Zekharia|n|Visions du retour : « ni par la puissance, ni par la force ».
Ml|Malachie|מלאכי|Malakhi|n|Le dernier des prophètes.
Ps|Psaumes|תהילים|Tehilim|k|Cent cinquante poèmes, livre de prière de tous les jours.
Pr|Proverbes|משלי|Michlé|k|Sagesse de la vie quotidienne, et la femme vaillante.
Jb|Job|איוב|Iyov|k|Pourquoi le juste souffre-t-il ?
Ct|Cantique des cantiques|שיר השירים|Chir hachirim|k|Poème d'amour. Lu à Pessa'h.
Rt|Ruth|רות|Routh|k|La Moabite fidèle, aïeule de David. Lu à Chavouot.
Lm|Lamentations|איכה|Eikha|k|Jérusalem en ruine. Lu le 9 Av.
Qo|Ecclésiaste|קהלת|Kohélet|k|« Vanité des vanités. » Lu à Souccot.
Est|Esther|אסתר|Esther|k|Le salut des Juifs de Perse. Lu à Pourim.
Dn|Daniel|דניאל|Daniel|k|À la cour de Babylone : la fosse aux lions, les visions.
Esd|Esdras|עזרא|Ezra|k|Le retour de Babylone et le second Temple.
Ne|Néhémie|נחמיה|Ne'hemia|k|Les murailles relevées, la Torah lue au peuple.
1Ch|I Chroniques|דברי הימים א|Divré hayamim I|k|Des généalogies au règne de David.
2Ch|II Chroniques|דברי הימים ב|Divré hayamim II|k|De Salomon à l'édit de Cyrus.`.split("\n").map(l=>{const[a,n,h,tr,g,s]=l.split("|");return{a,n,h,tr,g,s}});
const CHN={Gn:50,Ex:40,Lv:27,Nb:36,Dt:34,Jos:24,Jg:21,"1S":31,"2S":24,"1R":22,"2R":25,Is:66,Jr:52,Ez:48,Os:14,Jl:4,Am:9,Ab:1,Jon:4,Mi:7,Na:3,Ha:3,So:3,Ag:2,Za:14,Ml:3,Ps:150,Pr:31,Jb:42,Ct:8,Rt:4,Lm:5,Qo:12,Est:10,Dn:12,Esd:10,Ne:13,"1Ch":29,"2Ch":36};
const SECT={t:["Torah","תורה"],n:["Neviim, les Prophètes","נביאים"],k:["Ketouvim, les Écrits","כתובים"]};
const REFN={"I Samuel":"1S"};

/* 54 parachiot : translittération | sens | résumé */
const PARA=`Beréchit|Au commencement|La création du monde en six jours et le premier chabbat, le jardin d'Éden, Caïn et Abel.
Noa'h|Noé|Le Déluge, l'arche, l'arc-en-ciel de l'alliance, la tour de Babel.
Lekh lekha|Va pour toi|Abram quitte son pays pour la terre promise. L'alliance et la circoncision.
Vayéra|Il apparut|L'hospitalité d'Abraham, Sodome, la naissance d'Isaac et sa ligature sur le mont Moriah.
'Hayé Sarah|La vie de Sarah|Abraham achète la grotte de Makhpéla. Éliézer trouve Rébecca au puits.
Toledot|Les générations|Jacob et Ésaü, le droit d'aînesse contre un plat de lentilles, la bénédiction dérobée.
Vayétsé|Il sortit|L'échelle de Jacob, ses vingt ans chez Laban, Léa et Rachel, la naissance des tribus.
Vayichla'h|Il envoya|Jacob lutte avec l'ange et devient Israël. Il se réconcilie avec Ésaü.
Vayéchev|Il s'établit|Joseph, sa tunique et ses rêves, vendu par ses frères. Juda et Tamar.
Mikets|Au bout de|Les rêves de Pharaon. Joseph gouverne l'Égypte et retrouve ses frères.
Vayigach|Il s'avança|Juda plaide pour Benjamin. Joseph se fait reconnaître, la famille descend en Égypte.
Vaye'hi|Il vécut|Jacob bénit Éphraïm et Manassé, puis ses douze fils. Mort de Jacob et de Joseph.
Chemot|Les noms|L'esclavage en Égypte, Moïse sauvé des eaux, le buisson ardent.
Vaéra|J'apparus|Les sept premières plaies d'Égypte.
Bo|Viens|Les trois dernières plaies, le premier Pessa'h, la sortie d'Égypte.
Bechala'h|Quand il renvoya|La mer s'ouvre, le chant de la mer, la manne, la guerre contre Amalec.
Yitro|Jéthro|Les conseils du beau-père de Moïse, puis les Dix Paroles au Sinaï.
Michpatim|Les lois|Lois civiles et morales : dommages, prêts, protection de l'étranger.
Terouma|L'offrande|« Ils Me feront un sanctuaire et Je résiderai au milieu d'eux » : le plan du Michkan.
Tetsavé|Tu ordonneras|L'huile de la menora et les vêtements des prêtres.
Ki tissa|Quand tu compteras|Le demi-sicle, le veau d'or, les secondes tables, les treize attributs de miséricorde.
Vayakhel|Il rassembla|Le peuple offre avec tant d'élan qu'il faut l'arrêter. Betsalel construit le Michkan.
Pekoudé|Les comptes|Le compte des matériaux, le Michkan dressé, la nuée qui l'emplit.
Vayikra|Il appela|Les différentes offrandes apportées à l'autel.
Tsav|Ordonne|Le service des prêtres, le feu perpétuel, l'intronisation d'Aaron.
Chemini|Le huitième jour|Inauguration du Michkan, mort de Nadav et Avihou, animaux permis et interdits.
Tazria|Elle concevra|La naissance, et les signes de la tsara'at.
Metsora|Le lépreux|La purification du metsora, que les Sages lient à la médisance.
A'haré mot|Après la mort|Le service de Kippour au Temple, les unions interdites.
Kedochim|Soyez saints|Le cœur éthique de la Torah : « Tu aimeras ton prochain comme toi-même. »
Émor|Dis|La sainteté des prêtres et le calendrier des fêtes.
Behar|Sur la montagne|L'année chabbatique et le jubilé : la terre se repose, les esclaves sont libérés.
Be'houkotaï|Dans mes lois|Bénédictions et avertissements.
Bamidbar|Dans le désert|Le recensement et la disposition du camp autour du Michkan.
Nasso|Relève|Le nazir, la bénédiction des Cohanim, les offrandes des chefs de tribus.
Beha'alotekha|Quand tu feras monter|La menora, le départ du Sinaï, les plaintes, la guérison de Miriam.
Chela'h lekha|Envoie|Les explorateurs découragent le peuple : quarante ans de désert. Les tsitsit.
Kora'h|Coré|La révolte de Coré contre Moïse et Aaron, le bâton d'Aaron fleurit.
'Houkat|Le décret|La vache rousse, la mort de Miriam et d'Aaron, Moïse frappe le rocher.
Balak|Balak|Balaam vient maudire et bénit : « Qu'elles sont belles tes tentes, ô Jacob ! »
Pin'has|Pin'has|Les filles de Tselof'had obtiennent l'héritage. Josué est désigné. Les offrandes des fêtes.
Matot|Les tribus|Les vœux, la guerre contre Madian, les tribus de Transjordanie.
Massé|Les étapes|Les quarante-deux étapes du désert, les frontières, les villes de refuge.
Devarim|Les paroles|Moïse commence son dernier discours et relit le voyage.
Vaét'hanan|J'implorai|Moïse supplie d'entrer en terre d'Israël. Les Dix Paroles, le Chema.
Ékev|En conséquence|« L'homme ne vit pas seulement de pain. » Les bienfaits de la terre et le devoir de gratitude.
Reéh|Vois|La bénédiction et la malédiction, la tsedaka, les trois fêtes de pèlerinage.
Choftim|Les juges|« La justice, la justice tu poursuivras » : juges, rois, prophètes, lois de la guerre.
Ki tétsé|Quand tu sortiras|Soixante-quatorze commandements, du nid d'oiseau aux poids justes.
Ki tavo|Quand tu entreras|L'offrande des prémices, les bénédictions et les malédictions.
Nitsavim|Vous vous tenez|« Tu choisiras la vie. » Le retour à Dieu est tout proche.
Vayélekh|Il alla|Moïse a cent vingt ans. Il passe le relais à Josué et achève d'écrire la Torah.
Haazinou|Prêtez l'oreille|Le chant d'adieu de Moïse.
Vezot haberakha|Voici la bénédiction|Moïse bénit les tribus et meurt au mont Nébo. On relit aussitôt Beréchit.`.split("\n").map(l=>l.split("|"));

/* Fêtes : clé (nom interne du calendrier) | genre | nom | hébreu | explication
   genres : y jour chômé, h demi-fête, j jeûne, m fête mineure, r Roch 'Hodech, s chabbat particulier, n date nationale ou mémoire, v veille */
const FETES={};
`Rosh Hashana|y|Roch Hachana, premier jour|רֹאשׁ הַשָּׁנָה|Le nouvel an, jour du jugement. On sonne le chofar (sauf le chabbat) et l'on trempe la pomme dans le miel. « Chana tova ! »
Rosh Hashana II|y|Roch Hachana, second jour|רֹאשׁ הַשָּׁנָה|Le chofar sonne de nouveau. On goûte un fruit nouveau.
Tzom Gedaliah|j|Jeûne de Guedalia|צוֹם גְּדַלְיָה|En mémoire du gouverneur Guedalia, assassiné après la chute de Jérusalem. De l'aube à la nuit.
Shabbat Shuva|s|Chabbat Chouva|שַׁבָּת שׁוּבָה|Le « chabbat du retour », entre Roch Hachana et Kippour.
Erev Yom Kippur|v|Veille de Kippour|עֶרֶב יוֹם כִּפּוּר|Repas avant le jeûne, demande de pardon à ses proches. À la tombée du jour : Kol Nidré.
Yom Kippur|y|Yom Kippour|יוֹם כִּפּוּר|Le Grand Pardon. Environ vingt-cinq heures de jeûne et de prière, closes par la Né'ila et un long son de chofar.
Erev Sukkot|v|Veille de Souccot|עֶרֶב סֻכּוֹת|On achève la soucca et l'on noue le loulav.
Sukkot I|y|Souccot, premier jour|סֻכּוֹת|La fête des cabanes. On mange dans la soucca et l'on agite les quatre espèces : loulav, étrog, myrte et saule.
Sukkot II|y|Souccot, deuxième jour|סֻכּוֹת|Deuxième jour chômé en diaspora.
Sukkot II (CH''M)|h|'Hol hamoed Souccot|חֹל הַמּוֹעֵד סֻכּוֹת|Demi-fête : on continue de vivre dans la soucca.
Sukkot III (CH''M)|h|'Hol hamoed Souccot|חֹל הַמּוֹעֵד סֻכּוֹת|Demi-fête : on continue de vivre dans la soucca.
Sukkot IV (CH''M)|h|'Hol hamoed Souccot|חֹל הַמּוֹעֵד סֻכּוֹת|Demi-fête : on continue de vivre dans la soucca.
Sukkot V (CH''M)|h|'Hol hamoed Souccot|חֹל הַמּוֹעֵד סֻכּוֹת|Demi-fête : on continue de vivre dans la soucca.
Sukkot VI (CH''M)|h|'Hol hamoed Souccot|חֹל הַמּוֹעֵד סֻכּוֹת|Demi-fête : on continue de vivre dans la soucca.
Sukkot VII (Hoshana Raba)|h|Hochaana Rabba|הוֹשַׁעֲנָא רַבָּה|Dernier jour de Souccot : sept tours autour de la bima, on frappe les branches de saule.
Shmini Atzeret|y|Chemini Atséret|שְׁמִינִי עֲצֶרֶת|Le « huitième jour de clôture ». On dit la prière pour la pluie. En Israël, c'est aussi Sim'hat Torah.
Simchat Torah|y|Sim'hat Torah|שִׂמְחַת תּוֹרָה|On achève la lecture de la Torah, on la recommence aussitôt, et l'on danse avec les rouleaux.
Asara B'Tevet|j|Jeûne du 10 Tevet|עֲשָׂרָה בְּטֵבֵת|Début du siège de Jérusalem par Nabuchodonosor. De l'aube à la nuit.
Tu BiShvat|m|Tou Bichvat|ט״וּ בִּשְׁבָט|Le nouvel an des arbres. On mange des fruits, surtout ceux de la terre d'Israël.
Shabbat Shirah|s|Chabbat Chira|שַׁבַּת שִׁירָה|Le « chabbat du chant » : on lit le chant de la mer.
Shabbat Shekalim|s|Chabbat Chekalim|שַׁבַּת שְׁקָלִים|Rappel du demi-sicle versé pour le Temple.
Shabbat Zachor|s|Chabbat Zakhor|שַׁבַּת זָכוֹר|« Souviens-toi » de ce que fit Amalec, avant Pourim.
Shabbat Parah|s|Chabbat Para|שַׁבַּת פָּרָה|La vache rousse : se purifier avant Pessa'h.
Shabbat HaChodesh|s|Chabbat Ha'hodech|שַׁבַּת הַחֹדֶשׁ|« Ce mois est pour vous le premier des mois. »
Shabbat HaGadol|s|Chabbat Hagadol|שַׁבַּת הַגָּדוֹל|Le « grand chabbat » qui précède Pessa'h.
Ta'anit Esther|j|Jeûne d'Esther|תַּעֲנִית אֶסְתֵּר|En souvenir du jeûne demandé par la reine Esther. De l'aube à la nuit.
Erev Purim|v|Veille de Pourim|עֶרֶב פּוּרִים|Ce soir, première lecture de la Meguila.
Purim|m|Pourim|פּוּרִים|Les Juifs de Perse sauvés d'Haman. Quatre commandements : écouter la Meguila, offrir des mets à un ami, donner aux pauvres, faire un festin.
Shushan Purim|m|Chouchan Pourim|שׁוּשַׁן פּוּרִים|Pourim à Jérusalem, comme dans les villes jadis entourées de murailles.
Purim Meshulash|m|Pourim mechoulach|פּוּרִים מְשֻׁלָּשׁ|À Jérusalem, Pourim s'étend cette année sur trois jours.
Ta'anit Bechorot|j|Jeûne des premiers-nés|תַּעֲנִית בְּכוֹרוֹת|Les aînés jeûnent en souvenir de la dixième plaie. On s'en acquitte souvent en assistant à la fin d'une étude.
Erev Pesach|v|Veille de Pessa'h|עֶרֶב פֶּסַח|On brûle le 'hamets le matin. Ce soir : le séder.
Pesach I|y|Pessa'h, premier jour|פֶּסַח|La sortie d'Égypte. Huit jours sans pain levé (sept en Israël). Séder la veille au soir.
Pesach II|y|Pessa'h, deuxième jour|פֶּסַח|Second jour chômé en diaspora, avec un second séder. Début du compte de l'Omer.
Pesach II (CH''M)|h|'Hol hamoed Pessa'h|חֹל הַמּוֹעֵד פֶּסַח|Demi-fête. Début du compte de l'Omer.
Pesach III (CH''M)|h|'Hol hamoed Pessa'h|חֹל הַמּוֹעֵד פֶּסַח|Demi-fête : on ne mange toujours que de la matsa.
Pesach IV (CH''M)|h|'Hol hamoed Pessa'h|חֹל הַמּוֹעֵד פֶּסַח|Demi-fête : on ne mange toujours que de la matsa.
Pesach V (CH''M)|h|'Hol hamoed Pessa'h|חֹל הַמּוֹעֵד פֶּסַח|Demi-fête : on ne mange toujours que de la matsa.
Pesach VI (CH''M)|h|'Hol hamoed Pessa'h|חֹל הַמּוֹעֵד פֶּסַח|Demi-fête : on ne mange toujours que de la matsa.
Pesach VII|y|Septième jour de Pessa'h|שְׁבִיעִי שֶׁל פֶּסַח|Le jour où la mer s'ouvrit. On lit le chant de la mer.
Pesach VIII|y|Huitième jour de Pessa'h|אַחֲרוֹן שֶׁל פֶּסַח|Dernier jour en diaspora. Yizkor, puis la Mimouna le soir chez les Juifs du Maroc.
Yom HaShoah|n|Yom HaChoah|יוֹם הַשּׁוֹאָה|Jour du souvenir des six millions de victimes de la Choah et de la révolte des ghettos.
Yom HaZikaron|n|Yom HaZikaron|יוֹם הַזִּכָּרוֹן|En Israël, souvenir des soldats tombés et des victimes du terrorisme.
Yom HaAtzma'ut|n|Yom HaAtsmaout|יוֹם הָעַצְמָאוּת|Anniversaire de l'indépendance de l'État d'Israël, en 1948.
Pesach Sheni|m|Pessa'h Chéni|פֶּסַח שֵׁנִי|La « seconde chance » de ceux qui n'avaient pu offrir l'agneau pascal un mois plus tôt.
Lag BaOmer|m|Lag Baomer|ל״ג בָּעֹמֶר|Trente-troisième jour de l'Omer : feux de joie, souvenir de Rabbi Chimon bar Yo'haï.
Yom Yerushalayim|n|Yom Yerouchalayim|יוֹם יְרוּשָׁלַיִם|Commémore la réunification de Jérusalem en 1967.
Erev Shavuot|v|Veille de Chavouot|עֶרֶב שָׁבוּעוֹת|Ce soir, beaucoup étudient toute la nuit : le tikoun.
Shavuot|y|Chavouot|שָׁבוּעוֹת|Le don de la Torah au Sinaï. On lit les Dix Paroles et le livre de Ruth, on mange des laitages.
Shavuot I|y|Chavouot, premier jour|שָׁבוּעוֹת|Le don de la Torah au Sinaï. On lit les Dix Paroles, on mange des laitages.
Shavuot II|y|Chavouot, second jour|שָׁבוּעוֹת|Second jour en diaspora. On lit le livre de Ruth. Yizkor.
Tzom Tammuz|j|Jeûne du 17 Tamouz|שִׁבְעָה עָשָׂר בְּתַמּוּז|La première brèche dans les murailles de Jérusalem. Ouvre les trois semaines de deuil.
Shabbat Chazon|s|Chabbat 'Hazon|שַׁבַּת חֲזוֹן|Le « chabbat de la vision », avant le 9 Av.
Erev Tish'a B'Av|v|Veille du 9 Av|עֶרֶב תִּשְׁעָה בְּאָב|Le jeûne commence au coucher du soleil. On lit les Lamentations, assis par terre.
Tish'a B'Av|j|9 Av|תִּשְׁעָה בְּאָב|Destruction des deux Temples. Environ vingt-cinq heures de jeûne, d'un soir à l'autre.
Tish'a B'Av (observed)|j|9 Av (jeûne reporté)|תִּשְׁעָה בְּאָב נִדְחֶה|Destruction des deux Temples. Le 9 tombant un chabbat, le jeûne est reporté au dimanche.
Shabbat Nachamu|s|Chabbat Na'hamou|שַׁבַּת נַחֲמוּ|« Consolez, consolez Mon peuple » : première des sept consolations.
Tu B'Av|m|Tou Beav|ט״וּ בְּאָב|Fête de l'amour : les jeunes filles dansaient dans les vignes.
Leil Selichot|m|Début des Seli'hot (rite achkénaze)|סְלִיחוֹת|Prières de pardon avant Roch Hachana. Les séfarades les disent depuis le début d'Eloul.
Erev Rosh Hashana|v|Veille de Roch Hachana|עֶרֶב רֹאשׁ הַשָּׁנָה|Dernier jour de l'année. Ce soir, on se souhaite d'être inscrits pour une bonne année.`.split("\n").forEach(l=>{const[k,g,n,h,d]=l.split("|");FETES[k]={g,n,h,d}});
const GENRE={y:"Jour chômé",h:"Demi-fête",j:"Jeûne",m:"Fête",r:"Nouveau mois",s:"Chabbat particulier",n:"Commémoration",v:"Veille de fête"};

/* Histoire : époque, couleur, [date, titre, récit, référence]. s = récit biblique et tradition, h = histoire documentée */
const TL=[
["Les patriarches","#1d3c8f",[["Récit biblique","s","Abraham et Sarah","Appelés à quitter leur pays, ils reçoivent la promesse d'une terre et d'une descendance.","Gn 12"],["Récit biblique","s","Jacob devient Israël","Ses douze fils donnent leur nom aux tribus. La famille descend en Égypte, où gouverne Joseph.","Gn 32"]]],
["Exode et Torah","#0f5c63",[["XIIIe s. av. è. c. ?","s","La sortie d'Égypte","Moïse mène les Hébreux hors d'esclavage. Date traditionnelle : l'an 2448 de la Création.","Ex 12"],["Sept semaines après","s","Le don de la Torah","Au pied du Sinaï, le peuple reçoit les Dix Paroles : « Nous ferons et nous écouterons. »","Ex 20"],["vers 1208 av. è. c.","h","La stèle de Mérenptah","Plus ancienne mention connue du nom « Israël » hors de la Bible, sur une stèle égyptienne.",""]]],
["Les rois et le premier Temple","#7a1533",[["vers 1000 av. è. c.","s","David à Jérusalem","Il fait de la ville sa capitale et y amène l'arche.","2S 5"],["vers 960 av. è. c.","s","Salomon bâtit le Temple","Sept ans de travaux, une prière ouverte même à l'étranger.","1R 8"],["vers 930 av. è. c.","s","Deux royaumes","Israël au nord, Juda au sud.","1R 12"],["722 av. è. c.","h","Chute de Samarie","L'Assyrie détruit le royaume du Nord. Naît le souvenir des dix tribus perdues.","2R 17"],["586 av. è. c.","h","Destruction du premier Temple","Nabuchodonosor prend Jérusalem et déporte la population à Babylone.","2R 25"]]],
["Le second Temple","#8a5a12",[["538 av. è. c.","h","L'édit de Cyrus","Le roi de Perse autorise le retour. Le second Temple est achevé vers 516.","Esd 1"],["Ve s. av. è. c.","s","Ezra lit la Torah au peuple","La lecture publique devient le cœur de la vie juive.","Ne 8"],["IIIe s. av. è. c.","h","La Septante","À Alexandrie, la Torah est traduite en grec.",""],["164 av. è. c.","h","Les Maccabées","Ils reprennent le Temple profané par Antiochos IV et le réinaugurent : c'est 'Hanoucca.",""],["Ier s. av. è. c.","h","Hillel et Chammaï","Deux maîtres, deux écoles, et l'art de la controverse « pour le Ciel ».",""],["70","h","Destruction du second Temple","Titus incendie Jérusalem. Yo'hanan ben Zakkaï fonde l'académie de Yavné : l'étude et la prière remplacent les sacrifices.",""]]],
["Michna et Talmud","#2c6e49",[["132-135","h","Révolte de Bar Kokhba","Rome l'écrase. Rabbi Akiva meurt en martyr, le Chema aux lèvres.",""],["vers 200","h","La Michna","Rabbi Yehouda Hanassi met en ordre la Torah orale en six sections.",""],["vers 400","h","Talmud de Jérusalem","Rédigé en Galilée.",""],["vers 500","h","Talmud de Babylone","Rav Achi et Ravina en dirigent la compilation. Il devient la référence du judaïsme.",""],["VIIe-Xe s.","h","Les Massorètes","À Tibériade, ils fixent les voyelles et la cantillation du texte biblique.",""]]],
["Le Moyen Âge","#4a2a7a",[["1040-1105","h","Rachi de Troyes","Vigneron champenois selon la tradition, il commente la Bible et le Talmud. Ses gloses sont un trésor de l'ancien français.",""],["1096","h","Première croisade","Massacres des communautés de Rhénanie : Spire, Worms, Mayence.",""],["1138-1204","h","Maïmonide","Né à Cordoue, médecin en Égypte, il écrit le Michné Torah et le Guide des égarés.",""],["1242","h","Le Talmud brûlé à Paris","Vingt-quatre charretées de manuscrits détruites en place de Grève.",""],["1306 et 1394","h","Expulsions de France","Philippe le Bel, puis Charles VI, chassent les Juifs du royaume.",""],["fin du XIIIe s.","h","Le Zohar","Le grand livre de la kabbale paraît en Castille. La tradition l'attribue à Rabbi Chimon bar Yo'haï.",""],["1492","h","Expulsion d'Espagne","Les séfarades se dispersent au Maghreb, dans l'Empire ottoman, en Italie.",""]]],
["Les temps modernes","#a5421c",[["1565","h","Le Choul'han Aroukh","Yossef Caro publie à Venise le code de lois rédigé à Safed.",""],["1698-1760","h","Le Baal Chem Tov","Il fonde le 'hassidisme : servir Dieu dans la joie.",""],["27 septembre 1791","h","Émancipation en France","L'Assemblée constituante fait des Juifs de France des citoyens à part entière.",""],["1808","h","Le Consistoire","Napoléon organise le culte israélite.",""],["1860","h","L'Alliance israélite universelle","Fondée à Paris, elle ouvre des écoles tout autour de la Méditerranée.",""],["1870","h","Le décret Crémieux","Les Juifs d'Algérie deviennent citoyens français.",""],["1894-1906","h","L'affaire Dreyfus","Un capitaine innocent condamné, puis réhabilité.",""],["1899","h","La Bible du Rabbinat","Traduction dirigée par le grand rabbin Zadoc Kahn : celle que vous lisez ici.","Gn 1"]]],
["Le XXe siècle et nous","#2b2b30",[["1933-1945","h","La Choah","Six millions de Juifs assassinés, dont environ 76 000 déportés de France.",""],["16-17 juillet 1942","h","Rafle du Vél' d'Hiv","À Paris et en banlieue, la police française arrête plus de 13 000 Juifs, dont plus de 4 000 enfants.",""],["1947","h","Les manuscrits de la mer Morte","À Qoumrân, des rouleaux bibliques vieux de deux mille ans.","Is 1"],["14 mai 1948","h","L'État d'Israël","David Ben Gourion proclame l'indépendance. L'hébreu est redevenu langue vivante.",""],["Années 1950-1960","h","Les Juifs d'Afrique du Nord en France","Leur arrivée renouvelle en profondeur le judaïsme français.",""],["1995","h","Discours du Vél' d'Hiv","Jacques Chirac reconnaît la responsabilité de l'État français dans la déportation.",""]]]
];

/* Dictionnaire : mot | hébreu | genre | explication | formes reconnues dans la traduction */
const DICO=`Abraham|אַבְרָהָם|p|Premier patriarche, né à Our en Chaldée. Il quitte tout sur un appel, accueille les voyageurs et discute avec Dieu pour sauver Sodome.|Abraham,Abram
Sarah|שָׂרָה|p|Première matriarche. Elle donne naissance à Isaac à quatre-vingt-dix ans.|Sara,Sarah,Saraï
Isaac|יִצְחָק|p|Fils d'Abraham et de Sarah. Son nom signifie « il rira ».|Isaac
Rébecca|רִבְקָה|p|Épouse d'Isaac, reconnue à sa générosité près du puits.|Rébecca
Jacob|יַעֲקֹב|p|Troisième patriarche. Après sa lutte avec l'ange il est nommé Israël. Père des douze tribus.|Jacob
Rachel et Léa|רָחֵל וְלֵאָה|p|Les deux sœurs épouses de Jacob. Rachel est enterrée sur la route de Bethléem.|Rachel,Léa
Joseph|יוֹסֵף|p|Fils préféré de Jacob, vendu par ses frères, devenu vice-roi d'Égypte.|Joseph
Moïse|מֹשֶׁה|p|Moché rabbénou, « notre maître ». Il conduit le peuple hors d'Égypte et reçoit la Torah.|Moïse
Aaron|אַהֲרֹן|p|Frère de Moïse, premier grand prêtre. Modèle de celui qui « aime la paix et la poursuit ».|Aaron
Miriam|מִרְיָם|p|Sœur de Moïse et prophétesse. Elle mène la danse des femmes après le passage de la mer.|Miryam,Miriam
Josué|יְהוֹשֻׁעַ|p|Successeur de Moïse, il fait entrer le peuple en terre d'Israël.|Josué
Débora|דְּבוֹרָה|p|Juge et prophétesse, elle rend la justice sous un palmier.|Débora
Samuel|שְׁמוּאֵל|p|Prophète, il oint Saül puis David.|Samuel
David|דָּוִד|p|Berger, musicien, roi. La tradition lui attribue les Psaumes, et le Messie descendra de lui.|David
Salomon|שְׁלֹמֹה|p|Fils de David, bâtisseur du premier Temple, célèbre pour sa sagesse.|Salomon
Élie|אֵלִיָּהוּ|p|Prophète monté au ciel dans un char de feu. Une coupe lui est réservée au séder.|Élie,Elie
Isaïe|יְשַׁעְיָהוּ|p|Prophète de Jérusalem. Près d'une haftara sur trois est tirée de son livre.|Isaïe
Jérémie|יִרְמְיָהוּ|p|Prophète de la chute de Jérusalem. On lui attribue les Lamentations.|Jérémie
Esther|אֶסְתֵּר|p|Reine de Perse, elle sauve son peuple. Le nom de Dieu n'apparaît pas dans son livre.|Esther
Ruth|רוּת|p|Moabite qui choisit le peuple d'Israël : « Ton peuple sera mon peuple, et ton Dieu mon Dieu. »|Ruth
Pharaon|פַּרְעֹה|p|Titre des rois d'Égypte. La Torah ne donne pas le nom de celui de l'Exode.|Pharaon
Jérusalem|יְרוּשָׁלַיִם|l|Capitale de David, ville du Temple. Tout Juif prie tourné vers elle.|Jérusalem
Sion|צִיּוֹן|l|Colline de Jérusalem, devenue nom de la ville et de l'espérance du retour.|Sion
Hébron|חֶבְרוֹן|l|Ville de la grotte de Makhpéla, tombeau des patriarches et des matriarches.|Hébron
Sinaï|סִינַי|l|La montagne du don de la Torah, appelée aussi Horeb. Son emplacement est inconnu.|Sinaï,Horeb
Canaan|כְּנַעַן|l|Nom du pays promis à Abraham.|Canaan
Babylone|בָּבֶל|l|Lieu de l'exil, puis grand foyer d'étude où fut rédigé le Talmud.|Babylone,Babel
Béthel|בֵּית אֵל|l|« Maison de Dieu » : là, Jacob rêve de l'échelle.|Béthel,Bethel
Philistins|פְּלִשְׁתִּים|l|Peuple de la côte, adversaire d'Israël au temps des Juges et de David.|Philistins,Philistin
Lévites|לְוִיִּם|m|Descendants de Lévi, attachés au service du sanctuaire et au chant.|Lévites,Lévite
Arche d'alliance|אֲרוֹן הַבְּרִית|m|Coffre qui contenait les tables de la Loi, placé dans le Saint des saints.|arche d'alliance,arche de l'alliance
Chabbat|שַׁבָּת|m|Le septième jour, du vendredi soir au samedi soir. Ni travail ni transformation du monde : on cesse, on se repose.|Sabbat,sabbat,Chabbat
Chekhina|שְׁכִינָה|m|La présence de Dieu dans le monde, avec une nuance féminine.|
Halakha|הֲלָכָה|m|La loi juive ; littéralement « la marche », la manière d'aller.|
Haggada|הַגָּדָה|m|Le livre du récit de Pessa'h, lu à table pendant le séder.|
Haftara|הַפְטָרָה|m|Passage des Prophètes lu après la Torah, en lien avec la paracha ou la fête.|
Paracha|פָּרָשָׁה|m|Section hebdomadaire de la Torah. Il y en a cinquante-quatre, réparties sur l'année.|
Michna|מִשְׁנָה|m|Recueil de la loi orale, rédigé vers l'an 200 par Rabbi Yehouda Hanassi.|
Guemara|גְּמָרָא|m|Discussion araméenne de la Michna. Michna et Guemara forment le Talmud.|
Talmud|תַּלְמוּד|m|« Étude » : 63 traités de discussions, de lois et de récits.|
Midrach|מִדְרָשׁ|m|L'art d'interroger le texte et d'en combler les silences par le récit.|
Mitsva|מִצְוָה|m|Commandement. La tradition en compte 613 : 248 positifs et 365 négatifs.|
Tsedaka|צְדָקָה|m|Le don, compris comme une justice et non comme une faveur.|
Techouva|תְּשׁוּבָה|m|Le retour : reconnaître sa faute, la réparer, changer.|
Tikoun olam|תִּקּוּן עוֹלָם|m|La « réparation du monde ».|
Cacherout|כַּשְׁרוּת|m|Lois alimentaires : animaux permis, abattage rituel, séparation du lait et de la viande.|
Kiddouch|קִדּוּשׁ|m|Sanctification du jour sur une coupe de vin.|
Minyan|מִנְיָן|m|Quorum de dix : hommes majeurs dans l'orthodoxie, hommes et femmes dans les courants massorti et libéral.|
Séfarade|סְפָרַדִּי|m|De Sefarad, l'Espagne : rites et coutumes des Juifs d'Espagne, étendus au Maghreb et à l'Orient.|
Achkénaze|אַשְׁכְּנַזִּי|m|D'Achkenaz, la Rhénanie : rites et coutumes d'Europe centrale et orientale.|
Mezouza|מְזוּזָה|m|Parchemin portant le Chema, fixé au montant des portes.|
Tefilines|תְּפִלִּין|m|Boîtiers de cuir contenant quatre passages de la Torah, portés au bras et à la tête.|
Talit|טַלִּית|m|Châle de prière aux quatre coins garnis de tsitsit.|
Tsitsit|צִיצִית|m|Franges nouées, rappel des commandements. L'un des fils était autrefois teint en bleu, le tekhélet.|
Tekhélet|תְּכֵלֶת|m|Le bleu des tsitsit, tiré d'un mollusque marin. C'est la couleur de cette application.|
Menora|מְנוֹרָה|m|Chandelier d'or à sept branches du Temple. Celui de 'Hanoucca en a neuf : la 'hanoukkia.|
Chofar|שׁוֹפָר|m|Corne de bélier sonnée à Roch Hachana et à la fin de Kippour.|
Mikvé|מִקְוֶה|m|Bain rituel d'eau de pluie ou de source.|
Kabbale|קַבָּלָה|m|La « réception » : tradition mystique juive.|
Daf yomi|דַּף יוֹמִי|m|Une page de Talmud par jour, la même partout dans le monde. Le cycle dure un peu moins de sept ans et demi.|
Bar-mitsva, bat-mitsva|בַּר מִצְוָה|m|Majorité religieuse, à 13 ans pour les garçons, 12 ans pour les filles.|
Machia'h|מָשִׁיחַ|m|« L'oint » : le Messie, descendant de David, dont on espère le règne de paix.|`.split("\n").map(l=>{const[t,h,g,d,f]=l.split("|");return{t,h,g,d,f:f?f.split(","):[]}});
const DG={p:"Personnages",l:"Lieux et peuples",m:"Mots du judaïsme"};

const QZ=[
["Combien de livres compte le Tanakh selon le décompte traditionnel ?",["5","24","39","73"],1,"Vingt-quatre. On arrive à 39 en séparant Samuel, Rois, Chroniques, Ezra-Néhémie et les douze petits prophètes."],
["Que signifie le mot TaNaKh ?",["Un prophète","Torah, Neviim, Ketouvim","« Écriture » en araméen","Le nom d'un scribe"],1,"C'est un acronyme : Torah, Prophètes, Écrits."],
["À qui Hillel répond-il « Va, étudie » ?",["À son fils","À un homme voulant apprendre la Torah sur un pied","À Hérode","À Chammaï"],1,"Talmud, Chabbat 31a : un candidat à la conversion, que Hillel accueille avec patience."],
["Combien de parachiot la Torah compte-t-elle ?",["52","54","70","613"],1,"Cinquante-quatre. Certaines sont jumelées selon les années."],
["Quelle lettre ouvre la Torah ?",["Alef","Bet","Mem","Chin"],1,"Bet, de Beréchit : « Au commencement »."],
["Combien de lumières brûlent le dernier soir de 'Hanoucca, chamach compris ?",["7","8","9","10"],2,"Huit lumières, plus le chamach qui sert à les allumer."],
["Quel livre lit-on à Pourim ?",["Ruth","Esther","Jonas","Job"],1,"La Meguila d'Esther, le soir et le matin."],
["Quel livre lit-on l'après-midi de Kippour ?",["Jonas","Daniel","Amos","Lamentations"],0,"Même Ninive peut changer : c'est le thème de la techouva."],
["Combien de jours compte-t-on entre Pessa'h et Chavouot ?",["33","40","49","50"],2,"Sept semaines entières. Chavouot est le cinquantième jour."],
["Où est né Rachi ?",["Worms","Cordoue","Troyes","Narbonne"],2,"À Troyes, en Champagne, vers 1040."],
["Qui a rédigé la Michna ?",["Rabbi Akiva","Rabbi Yehouda Hanassi","Maïmonide","Rav Achi"],1,"Vers l'an 200, en Galilée."],
["Quelle est la valeur numérique de 'haï (חי), « vivant » ?",["8","10","18","26"],2,"'Het = 8, youd = 10. D'où l'usage d'offrir des multiples de dix-huit."],
["Quel mois hébreu est doublé dans une année embolismique ?",["Tichri","Adar","Nissan","Eloul"],1,"On ajoute un Adar pour que Pessa'h reste au printemps : sept fois en dix-neuf ans."],
["Que commémore Tou Bichvat ?",["Le Temple","Les arbres","La pluie","Les rois"],1,"Le 15 Chevat, nouvel an des arbres."],
["Quelle sœur de Moïse mène la danse après la mer ?",["Débora","Tsippora","Miriam","Hanna"],2,"Exode 15, 20."],
["Quel est le premier commandement que la tradition voit dans la Torah ?",["Le chabbat","Croître et multiplier","La circoncision","Les offrandes"],1,"Genèse 1, 28."],
["Combien de fois par jour dit-on la Amida en semaine ?",["1","2","3","5"],2,"Cha'harit, Min'ha et Arvit."],
["Quand commence le jour dans le calendrier juif ?",["À minuit","À l'aube","À midi","Au coucher du soleil"],3,"« Il fut soir, il fut matin » : le jour commence par la nuit."],
["Que veut dire « Israël », le nom donné à Jacob ?",["Fils du roi","Il a lutté avec Dieu","Terre promise","Le juste"],1,"Genèse 32, 29 : « car tu as jouté contre des puissances célestes et humaines, et tu es resté fort »."],
["Dans quelle langue le Kaddich est-il écrit ?",["Hébreu","Araméen","Grec","Yiddish"],1,"La langue parlée de l'époque, pour que tous comprennent."]
];

/* Alphabet : lettre, nom, valeur, son, histoire, mot hébreu, traduction, finale */
const ALEF=[["א","Alef","1","muet, porte la voyelle","À l'origine, une tête de bœuf. Lettre silencieuse : elle ouvre les Dix Paroles.","אָב","père"],
["ב","Bet","2","b avec un point, v sans","Une maison. Première lettre de la Torah.","בַּיִת","maison"],
["ג","Guimel","3","g dur","Proche de « chameau ». Le Talmud y voit celui qui court vers le pauvre, le dalet.","גֶּשֶׁם","pluie"],
["ד","Dalet","4","d","Une porte. Sa petite pointe la distingue du rech.","דֶּלֶת","porte"],
["ה","Hé","5","h soufflé","Un souffle. Ajoutée au nom d'Abram, elle en fait Abraham.","הַר","montagne"],
["ו","Vav","6","v, ou bien o, ou","Un crochet. Placée devant un mot, elle signifie « et ».","וֶרֶד","rose"],
["ז","Zayin","7","z","Le septième, comme le chabbat.","זַיִת","olive"],
["ח","'Het","8","comme la jota espagnole","Au-delà du sept : le huitième jour, celui de la circoncision.","חַלָּה","pain du chabbat"],
["ט","Tet","9","t","Première apparition dans la Torah : tov, « bon ».","טוֹב","bon"],
["י","Youd","10","y, ou i","La plus petite des lettres, et la première du Nom.","יָד","main"],
["כ","Kaf","20","k avec un point, kh sans","La paume de la main.","כֶּלֶב","chien","ך"],
["ל","Lamed","30","l","La plus haute, elle veut dire « apprendre ».","לֵב","cœur"],
["מ","Mem","40","m","L'eau. Quarante jours de déluge, quarante ans de désert.","מַיִם","eau","ם"],
["נ","Noun","50","n","Un poisson, en araméen.","נֵר","bougie","ן"],
["ס","Samekh","60","s","Un soutien : ce qui entoure et porte.","סֵפֶר","livre"],
["ע","'Ayin","70","presque muet, du fond de la gorge","Un œil.","עֵץ","arbre"],
["פ","Pé","80","p avec un point, f sans","La bouche.","פֶּה","bouche","ף"],
["צ","Tsadé","90","ts","Proche de tsaddik, « le juste ».","צִפּוֹר","oiseau","ץ"],
["ק","Kof","100","k","Première lettre de kadoch, « saint ».","קוֹל","voix"],
["ר","Rech","200","r","La tête.","רֹאשׁ","tête"],
["ש","Chin","300","ch à droite, s à gauche","Trois flammes. Elle figure sur les mezouzot pour Chaddaï.","שֶׁמֶשׁ","soleil"],
["ת","Tav","400","t","La dernière. Elle achève le mot émet, « vérité », fait de la première, de la médiane et de la dernière lettre.","תּוֹרָה","Torah"]];
const VOY=[["ָ","Kamats","a (parfois o)"],["ַ","Pata'h","a"],["ֵ","Tséré","é"],["ֶ","Ségol","è"],["ִ","'Hirik","i"],["ֹ","'Holam","o"],["ֻ","Koubouts","ou"],["ְ","Cheva","e bref ou muet"]];

const VILLES=`Paris|48.8566|2.3522|Europe/Paris
Marseille|43.2965|5.3698|Europe/Paris
Lyon|45.7640|4.8357|Europe/Paris
Nice|43.7102|7.2620|Europe/Paris
Strasbourg|48.5734|7.7521|Europe/Paris
Toulouse|43.6047|1.4442|Europe/Paris
Bordeaux|44.8378|-0.5792|Europe/Paris
Montpellier|43.6108|3.8767|Europe/Paris
Nantes|47.2184|-1.5536|Europe/Paris
Lille|50.6292|3.0573|Europe/Paris
Rennes|48.1173|-1.6778|Europe/Paris
Rouen|49.4432|1.0993|Europe/Paris
Grenoble|45.1885|5.7245|Europe/Paris
Metz|49.1193|6.1757|Europe/Paris
Nancy|48.6921|6.1844|Europe/Paris
Dijon|47.3220|5.0415|Europe/Paris
Tours|47.3941|0.6848|Europe/Paris
Ajaccio|41.9192|8.7386|Europe/Paris
Bruxelles|50.8503|4.3517|Europe/Brussels
Anvers|51.2194|4.4025|Europe/Brussels
Genève|46.2044|6.1432|Europe/Zurich
Luxembourg|49.6116|6.1319|Europe/Luxembourg
Londres|51.5074|-0.1278|Europe/London
Montréal|45.5017|-73.5673|America/Toronto
New York|40.7128|-74.0060|America/New_York
Casablanca|33.5731|-7.5898|Africa/Casablanca
Djerba|33.8076|10.8451|Africa/Tunis
Jérusalem|31.7683|35.2137|Asia/Jerusalem|40
Tel-Aviv|32.0853|34.7818|Asia/Jerusalem|18
Haïfa|32.7940|34.9896|Asia/Jerusalem|30
Netanya|32.3215|34.8532|Asia/Jerusalem|18
Ashdod|31.8044|34.6553|Asia/Jerusalem|18
Eilat|29.5577|34.9519|Asia/Jerusalem|18`.split("\n").map(l=>{const[n,la,lo,tz,b]=l.split("|");return{n,la:+la,lo:+lo,tz,il:tz=="Asia/Jerusalem",b:+b||18}});
const DAFS=[["Berakhot",64],["Chabbat",157],["Érouvin",105],["Pessa'him",121],["Chekalim",22],["Yoma",88],["Soucca",56],["Beitsa",40],["Roch Hachana",35],["Taanit",31],["Meguila",32],["Moed Katan",29],["'Haguiga",27],["Yevamot",122],["Ketoubot",112],["Nedarim",91],["Nazir",66],["Sota",49],["Guittin",90],["Kiddouchin",82],["Baba Kama",119],["Baba Metsia",119],["Baba Batra",176],["Sanhédrin",113],["Makot",24],["Chevouot",49],["Avoda Zara",76],["Horayot",14],["Zeva'him",120],["Mena'hot",110],["'Houlin",142],["Bekhorot",61],["Arakhin",34],["Temoura",34],["Keritot",28],["Meïla",22],["Kinnim",25],["Tamid",33],["Middot",37],["Nidda",73]];
