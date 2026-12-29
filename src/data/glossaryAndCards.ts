import { GlossaryItem, SpacedCard } from '../types/course';

export const glossaryItems: GlossaryItem[] = [
  {
    id: 'g-1',
    chapterId: 'ch1',
    termFr: 'Promiscuous (Mode)',
    termAr: 'نمط الاستماع العام',
    definition: {
      fr: 'Mode d’une carte réseau Ethernet permettant de capter toutes les trames circulant sur le segment local, même celles destinées à d’autres machines.',
      ar: 'وضع في بطاقة شبكة الإيثرنت يسمح بالتقاط كل الحزم المارة محلياً حتى الموجهة لأجهزة أخرى.',
    },
    analogy: {
      fr: 'Écouter toutes les conversations dans une pièce sans mur.',
      ar: 'سماع جميع المحادثات في غرفة مفتوحة بلا جدران.',
    },
  },
  {
    id: 'g-2',
    chapterId: 'ch1',
    termFr: 'IP Spoofing',
    termAr: 'انتحال عنوان IP',
    definition: {
      fr: 'Falsification de l’adresse IP source d’un paquet pour usurper l’identité d’un expéditeur légitime.',
      ar: 'تزوير عنوان IP الخاص بالمُرسل لإخفاء الهوية أو انتحال صفة جهاز آخر.',
    },
    analogy: {
      fr: 'Écrire une fausse adresse d’expéditeur au dos d’une lettre.',
      ar: 'كتابة عنوان مُرسل مزوّر على ظهر رسالة بريدية.',
    },
  },
  {
    id: 'g-3',
    chapterId: 'ch1',
    termFr: 'Vulnérabilité',
    termAr: 'ثغرة أمنية',
    definition: {
      fr: 'Faille ou bug exploitable par une menace pour obtenir un accès illicite ou des privilèges supérieurs.',
      ar: 'خلل أو نقطة ضعف يمكن للمهاجم استغلالها لاختراق النظام أو رفع صلاحياته.',
    },
    analogy: {
      fr: 'Une fenêtre mal verrouillée au rez-de-chaussée.',
      ar: 'نافذة غير مقفلة في الطابق الأرضي.',
    },
  },
  {
    id: 'g-4',
    chapterId: 'ch1',
    termFr: 'Non-répudiation',
    termAr: 'عدم الإنكار',
    definition: {
      fr: 'Service X.800 empêchant l’émetteur de nier l’envoi ou le récepteur de nier la réception d’un message.',
      ar: 'خدمة تمنع المُرسل من إنكار إرسال رسالة أو المُستقبل من إنكار استلامها.',
    },
    analogy: {
      fr: 'Lettre recommandée avec accusé de réception signé.',
      ar: 'رسالة مضمونة الوصول مع إشعار استلام موقّع.',
    },
  },
  {
    id: 'g-5',
    chapterId: 'ch1',
    termFr: 'Rejeu (Replay)',
    termAr: 'هجوم إعادة الإرسال',
    definition: {
      fr: 'Attaque active consistant à capturer des données valides puis à les retransmettre plus tard pour obtenir un effet non autorisé.',
      ar: 'التقاط رسالة صالحة وإعادة إرسالها لاحقاً لتكرار عملية غير مصرح بها.',
    },
    analogy: {
      fr: 'Enregistrer la voix d’une personne disant « Ouvrir » et la rejouer devant la porte.',
      ar: 'تسجيل صوت شخص يقول «افتح» وإعادة تشغيله لاحقاً.',
    },
  },
  {
    id: 'g-6',
    chapterId: 'ch1',
    termFr: 'Traffic Padding',
    termAr: 'حشو حركة البيانات',
    definition: {
      fr: 'Mécanisme non cryptographique ajoutant des bits factices pour masquer la longueur réelle et la fréquence des messages.',
      ar: 'إضافة بتّات وهمية لإخفاء الطول الحقيقي للرسائل ومعدل إرسالها ضد تحليل الحركة.',
    },
    analogy: {
      fr: 'Envoyer des boîtes de taille identique même pour un petit objet.',
      ar: 'إرسال صناديق بنفس الحجم دائماً لإخفاء وزن ومحتوى الطرد.',
    },
  },
  {
    id: 'g-7',
    chapterId: 'ch1',
    termFr: 'Horodatage (Timestamping)',
    termAr: 'الختم الزمني',
    definition: {
      fr: 'Insertion d’une date et d’une heure certifiées dans un message afin de contrer le rejeu et d’établir une preuve temporelle.',
      ar: 'إرفاق تاريخ ووقت موثوق بالرسالة لإثبات توقيتها ومقاومة هجمات إعادة الإرسال.',
    },
    analogy: {
      fr: 'Le cachet daté de la poste sur un courrier officiel.',
      ar: 'ختم البريد الرسمي بالتاريخ والساعة.',
    },
  },
  {
    id: 'g-8',
    chapterId: 'ch2-1',
    termFr: 'Cryptanalyse',
    termAr: 'تحليل الشيفرات',
    definition: {
      fr: 'Science permettant de retrouver un message clair ou une clé à partir d’un message chiffré sans connaître la clé.',
      ar: 'علم كسر الشيفرات لاسترجاع النص الواضح أو المفتاح دون معرفة المفتاح السري.',
    },
    analogy: {
      fr: 'Serrurier expert ouvrant un coffre en observant les sons du mécanisme.',
      ar: 'خبير يكتشف آلية فتح قفل دون امتلاك مفتاحه.',
    },
  },
  {
    id: 'g-9',
    chapterId: 'ch2-1',
    termFr: 'Substitution mono-alphabétique',
    termAr: 'الاستبدال أحادي الأبجدية',
    definition: {
      fr: 'Chaque lettre du texte clair est toujours remplacée par la même lettre de substitution (ex. César).',
      ar: 'استبدال كل حرف من النص الواضح بالحرف المقابل نفسه طوال الرسالة.',
    },
    analogy: {
      fr: 'Un dictionnaire fixe de correspondance 1-pour-1.',
      ar: 'قاموس ثابت يربط كل حرف برمز واحد لا يتغير.',
    },
  },
  {
    id: 'g-10',
    chapterId: 'ch2-1',
    termFr: 'Chiffre de Vigenère',
    termAr: 'شيفرة فيجينير',
    definition: {
      fr: 'Chiffrement poly-alphabétique utilisant un mot clef répété et une table de 26 alphabets décalés.',
      ar: 'تشفير متعدد الأبجديات يعتمد على كلمة مفتاحية متكررة ومربع من 26 أبجدية مزاحة.',
    },
    analogy: {
      fr: 'Alterner plusieurs serrures César différentes d’une lettre à l’autre.',
      ar: 'التنقل بين عدة إزاحات قيصر مختلفة من حرف لآخر.',
    },
  },
  {
    id: 'g-11',
    chapterId: 'ch2-2',
    termFr: 'Keystream (Flux de clé)',
    termAr: 'التدفق المفتاحي',
    definition: {
      fr: 'Suite pseudo-aléatoire générée à partir d’une clé K et d’un IV, combinée bit à bit avec le texte clair par XOR.',
      ar: 'سلسلة شبه عشوائية تُولَّد من المفتاح وIV وتُدمج مع النص الواضح عبر XOR.',
    },
    analogy: {
      fr: 'Un ruban de masque jetable déroulé en continu au même rythme que la parole.',
      ar: 'شريط أرقام عشوائية يُمزَج بالصوت لحظة بلحظة.',
    },
  },
  {
    id: 'g-12',
    chapterId: 'ch2-2',
    termFr: 'Vecteur d’initialisation (IV)',
    termAr: 'متجه التهيئة (IV)',
    definition: {
      fr: 'Valeur initiale c₀ mélangée au premier bloc en mode CBC (ou au GPA en flux) pour empêcher deux messages identiques de produire le même chiffré.',
      ar: 'قيمة ابتدائية تُدمج مع الكتلة الأولى في CBC لضمان اختلاف النص المشفّر لنفس الرسالة.',
    },
    analogy: {
      fr: 'Changer la page de départ avant de mélanger un jeu de cartes.',
      ar: 'تغيير نقطة الانطلاق قبل كل عملية خلط جديدة.',
    },
  },
  {
    id: 'g-13',
    chapterId: 'ch2-2',
    termFr: 'Mode ECB',
    termAr: 'نمط القاموس الإلكتروني ECB',
    definition: {
      fr: 'Mode par bloc indépendant : deux blocs clairs identiques produisent toujours deux blocs chiffrés identiques (dangereux pour les images).',
      ar: 'نمط يشفّر كل كتلة منفردة، فتنتج الكتل المتماثلة نفس التشفير وتبقى الأنماط ظاهرة.',
    },
    analogy: {
      fr: 'Remplacer chaque brique blanche par une brique rayée identique : le dessin du mur reste visible.',
      ar: 'استبدال كل بلاطة بيضاء ببلاطة منقوشة مماثلة فيبقى شكل الجدار واضحاً.',
    },
  },
  {
    id: 'g-14',
    chapterId: 'ch2-3',
    termFr: 'Réseau de Feistel',
    termAr: 'شبكة فايستل',
    definition: {
      fr: 'Architecture symétrique symétrisable (DES, 16 tours) divisant le bloc en L et R, permettant de déchiffrer en inversant simplement l’ordre des sous-clés.',
      ar: 'بنية تقسم الكتلة إلى نصفين وتسمح بفك التشفير بعكس ترتيب المفاتيح الفرعية فقط.',
    },
    analogy: {
      fr: 'Un tourbillon réversible qui se défait exactement en tournant la manivelle en sens inverse.',
      ar: 'آلة ميكانيكية تُفَكّ بإدارتها في الاتجاه المعاكس.',
    },
  },
  {
    id: 'g-15',
    chapterId: 'ch2-3',
    termFr: 'S-Box (Boîte de substitution)',
    termAr: 'صندوق الاستبدال (S-Box)',
    definition: {
      fr: 'Composant non linéaire de DES transformant 6 bits d’entrée en 4 bits de sortie selon une table fixe (bits extrêmes = ligne, bits centraux = colonne).',
      ar: 'عنصر غير خطي في DES يحوّل 6 بتّات إلى 4 بتّات باستخدام جدول ثابت.',
    },
    analogy: {
      fr: 'Une table de correspondance complexe qui brise tout lien linéaire entre entrée et sortie.',
      ar: 'جدول تحويل يُخفي أي علاقة رياضية بسيطة بين المدخل والمخرج.',
    },
  },
  {
    id: 'g-16',
    chapterId: 'ch2-3',
    termFr: 'Meet-in-the-Middle',
    termAr: 'هجوم الالتقاء في المنتصف',
    definition: {
      fr: 'Attaque rendant le double chiffrement (2DES) inefficace en chiffrant depuis P et en déchiffrant depuis C jusqu’à trouver une collision intermédiaire.',
      ar: 'هجوم يضعف 2DES بتشفير النص الواضح وفك النص المشفّر حتى تتقاطع القيمة الوسطى.',
    },
    analogy: {
      fr: 'Creuser un tunnel des deux côtés de la montagne pour se rencontrer au milieu beaucoup plus vite.',
      ar: 'حفر نفق من جهتين للالتقاء في المنتصف بجهد أقل بكثير.',
    },
  },
  {
    id: 'g-17',
    chapterId: 'ch2-4',
    termFr: 'Fonction trappe',
    termAr: 'الدالة ذات الفخ',
    definition: {
      fr: 'Fonction mathématique facile à calculer dans un sens mais pratiquement impossible à inverser sans connaître une information secrète (la clé privée).',
      ar: 'دالة سهلة الحساب في اتجاه واحد، ويستحيل عكسها إلا بمعرفة سرّ خاص (المفتاح الخاص).',
    },
    analogy: {
      fr: 'Un cadenas facile à refermer d’un clic mais impossible à rouvrir sans la clé.',
      ar: 'قفل سهل الإغلاق لكنه مستحيل الفتح بدون مفتاحه.',
    },
  },
  {
    id: 'g-18',
    chapterId: 'ch2-4',
    termFr: 'Indicateur d’Euler φ(n)',
    termAr: 'دالة أويلر φ(n)',
    definition: {
      fr: 'Pour n = p × q (p, q premiers), φ(n) = (p − 1)(q − 1) ; sert à calculer la clé privée d = e⁻¹ mod φ(n) dans RSA.',
      ar: 'عندما يكون n = p×q لعددين أوليين، تكون φ(n)=(p−1)(q−1) وتُستخدم لحساب المفتاح الخاص d.',
    },
    analogy: {
      fr: 'Le secret de fabrication caché derrière le produit public n.',
      ar: 'السر الرياضي المختبئ خلف العدد العام n.',
    },
  },
  {
    id: 'g-19',
    chapterId: 'ch2-5',
    termFr: 'Empreinte / Digest (Hash)',
    termAr: 'البصمة الرقمية',
    definition: {
      fr: 'Résultat de taille fixe d’une fonction de hachage à sens unique caractérisant de manière unique une donnée quelconque.',
      ar: 'ناتج ثابت الطول لدالة تجزئة أحادية الاتجاه يميّز البيانات ويكشف أي تعديل.',
    },
    analogy: {
      fr: 'L’empreinte digitale ou l’ADN numérique d’un fichier.',
      ar: 'بصمة الأصبع أو الحمض النووي الرقمي للملف.',
    },
  },
  {
    id: 'g-20',
    chapterId: 'ch2-5',
    termFr: 'Man-in-the-Middle (MITM)',
    termAr: 'هجوم الرجل في المنتصف',
    definition: {
      fr: 'Attaque où un intrus M s’intercale entre Alice et Bob, remplace leurs clés publiques par la sienne et déchiffre secrètement les deux sens.',
      ar: 'يتوسط المهاجم بين الطرفين ويدّعي أنه كل منهما ليقرأ الرسائل ويعيد تشفيرها سراً.',
    },
    analogy: {
      fr: 'Un traducteur malhonnête qui lit et modifie les lettres de deux correspondants.',
      ar: 'وسيط خبيث يفتح الرسائل ويقرؤها ثم يعيد ختمها دون علم الطرفين.',
    },
  },
  {
    id: 'g-21',
    chapterId: 'ch2-5',
    termFr: 'Certificat X.509',
    termAr: 'شهادة رقمية X.509',
    definition: {
      fr: 'Document numérique normalisé et signé par une CA attestant de façon infalsifiable qu’une clé publique appartient bien à une identité précise.',
      ar: 'وثيقة رقمية قياسية موقّعة من سلطة تصديق تثبت ملكية شخص أو موقع لمفتاح عام محدد.',
    },
    analogy: {
      fr: 'Le passeport officiel liant photo (clé publique) et nom (identité).',
      ar: 'جواز السفر الرسمي الذي يربط الصورة (المفتاح العام) بالاسم (الهوية).',
    },
  },
  {
    id: 'g-22',
    chapterId: 'ch2-5',
    termFr: 'IGC / PKI',
    termAr: 'البنية التحتية للمفاتيح العامة',
    definition: {
      fr: 'Ensemble des services (CA, RA, Validation, Annuaire, CRL, Horodatage) assurant la gestion complète du cycle de vie des certificats.',
      ar: 'مجموعة السلطات والخدمات التي تدير إصدار الشهادات ونشرها وإلغاءها وحفظها.',
    },
    analogy: {
      fr: 'L’administration complète des passeports (guichets, imprimerie d’État, liste des passeports volés).',
      ar: 'إدارة الجوازات المتكاملة: مكاتب التسجيل، الإصدار، وقائمة الجوازات المفقودة.',
    },
  },
  {
    id: 'g-23',
    chapterId: 'ch2-5',
    termFr: 'CRL (Liste de révocation)',
    termAr: 'قائمة الشهادات الملغاة',
    definition: {
      fr: 'Liste publiée par la CA recensant les certificats invalidés avant leur date d’expiration (perte ou compromission de clé privée).',
      ar: 'قائمة تنشرها سلطة التصديق تتضمن الشهادات التي أُلغيت قبل انتهاء صلاحيتها.',
    },
    analogy: {
      fr: 'La liste nationale des cartes bancaires déclarées volées ou bloquées.',
      ar: 'قائمة البطاقات البنكية المبلغ عن سرقتها أو إيقافها.',
    },
  },
];

/**
 * Pure concept synthesis cards for Spaced Repetition (SM-2).
 * STRICTLY ZERO questions, ZERO quizzes, ZERO exercises — pure reading & self-paced memorization!
 */
export const spacedCards: SpacedCard[] = [
  {
    id: 'sc-1',
    chapterId: 'ch1',
    chapterCode: 'Ch. I',
    title: { fr: 'Les 3 piliers temporels de la sécurité', ar: 'الركائز الزمنية الثلاث للأمن' },
    coreIdea: {
      fr: 'Prévention (avant l’attaque pour bloquer), Détection (repérer quand/comment/qui), Réaction (restaurer et limiter l’impact après incident).',
      ar: 'الوقاية قبل الهجوم، الكشف أثناءه لتحديد الفاعل والطريقة، والاستجابة بعده للاستعادة وتقليل الضرر.',
    },
    analogy: {
      fr: 'Serrure (prévention) · Alarme (détection) · Assurance & réparation (réaction).',
      ar: 'القفل (وقاية) · الإنذار (كشف) · الإصلاح والاستعادة (ردّ فعل).',
    },
    anchorKeyword: { fr: 'P → D → R', ar: 'وقاية ← كشف ← استجابة' },
  },
  {
    id: 'sc-2',
    chapterId: 'ch1',
    chapterCode: 'Ch. I',
    title: { fr: 'Menace vs Vulnérabilité vs Attaque', ar: 'التهديد مقابل الثغرة مقابل الهجوم' },
    coreIdea: {
      fr: 'La vulnérabilité est une faille du système ; la menace est un danger potentiel ; l’attaque est la réalisation concrète d’une menace exploitant une vulnérabilité.',
      ar: 'الثغرة هي نقطة ضعف داخلية؛ التهديد خطر محتمل؛ الهجوم هو تحقق التهديد باستغلال الثغرة.',
    },
    analogy: {
      fr: 'Fenêtre ouverte (vulnérabilité) · Cambrioleur (menace) · Effraction (attaque).',
      ar: 'نافذة مفتوحة (ثغرة) · لص (تهديد) · اقتحام فعلي (هجوم).',
    },
    anchorKeyword: { fr: 'Faille + Danger = Attaque', ar: 'ثغرة + خطر = هجوم' },
  },
  {
    id: 'sc-3',
    chapterId: 'ch1',
    chapterCode: 'Ch. I',
    title: { fr: 'Les 5 services X.800 (OSI)', ar: 'خدمات الأمن الخمس X.800' },
    coreIdea: {
      fr: 'Authentification, Contrôle d’accès, Confidentialité, Intégrité et Non-répudiation. Retenez l’inclusion : Intégrité ⊂ Authentification ⊂ Non-répudiation.',
      ar: 'المصادقة، ضبط الوصول، السرية، السلامة، وعدم الإنكار. وتُحفظ بالتدرج: السلامة ⊂ المصادقة ⊂ عدم الإنكار.',
    },
    analogy: {
      fr: 'Les garanties d’un acte officiel sur papier transposées au numérique.',
      ar: 'نقل ضمانات الوثيقة الرسمية الورقية إلى العالم الرقمي.',
    },
    anchorKeyword: { fr: 'A · CA · C · I · NR', ar: 'مصادقة · وصول · سرية · سلامة · عدم إنكار' },
  },
  {
    id: 'sc-4',
    chapterId: 'ch1',
    chapterCode: 'Ch. I',
    title: { fr: 'Attaques passives vs actives', ar: 'الهجمات السلبية مقابل النشطة' },
    coreIdea: {
      fr: 'Passives (interception, analyse de trafic) : discrètes, aucune modification, contrées par chiffrement. Actives (mascarade, rejeu, fabrication, modification, DoS) : altèrent ou bloquent le système.',
      ar: 'السلبية (اعتراض وتحليل حركة) لا تغيّر البيانات ويُصدّها التشفير. النشطة (انتحال، إعادة إرسال، تزوير، تعديل، حجب خدمة) تخرب أو تعطل النظام.',
    },
    analogy: {
      fr: 'Espion silencieux avec jumelles vs saboteur qui modifie les panneaux.',
      ar: 'مراقب صامت بمنظار مقابل مخرب يغيّر اللافتات أو يقطع الطريق.',
    },
    anchorKeyword: { fr: 'Observer vs Altérer', ar: 'مراقبة مقابل تغيير' },
  },
  {
    id: 'sc-5',
    chapterId: 'ch1',
    chapterCode: 'Ch. I',
    title: { fr: 'Sécurité par couches protocolaires', ar: 'الأمن عبر طبقات البروتوكولات' },
    coreIdea: {
      fr: 'Application (PGP, PEM) · Transport (SSH, SSL/TLS) · IP (AH, ESP). Plus la couche est haute, plus la sécurité de bout en bout est facile à déployer en logiciel.',
      ar: 'التطبيق (PGP/PEM) · النقل (SSH/SSL) · الشبكة IP (AH/ESP). الأمن من طرف لطرف أسهل في الطبقات العليا برمجياً.',
    },
    analogy: {
      fr: 'Enveloppe scellée (app), camion blindé (transport), autoroute sécurisée (IP).',
      ar: 'ظرف مختوم (تطبيق)، شاحنة مصفحة (نقل)، طريق محمي (IP).',
    },
    anchorKeyword: { fr: 'PGP · SSL/SSH · AH/ESP', ar: 'تطبيق · نقل · شبكة' },
  },
  {
    id: 'sc-6',
    chapterId: 'ch2-1',
    chapterCode: 'Ch. II.1',
    title: { fr: 'Le 5-uplet d’un crypto-système', ar: 'الخماسية الرياضية لنظام التشفير' },
    coreIdea: {
      fr: 'Un crypto-système (P, C, K, E, D) garantit que pour chaque clé k ∈ K et tout message clair x ∈ P, déchiffrer annule le chiffrement : d_k(e_k(x)) = x.',
      ar: 'يتألف من النصوص الواضحة P، المشفرة C، المفاتيح K، ودوال التشفير E وفك التشفير D بشرط d_k(e_k(x)) = x.',
    },
    analogy: {
      fr: 'Une machine parfaitement réversible tant que l’on détient le bon code.',
      ar: 'آلة عكسية تماماً طالما نملك المفتاح الصحيح.',
    },
    formula: 'd_k(e_k(x)) = x',
    anchorKeyword: { fr: '(P, C, K, E, D)', ar: 'شرط العكسية' },
  },
  {
    id: 'sc-7',
    chapterId: 'ch2-1',
    chapterCode: 'Ch. II.1',
    title: { fr: 'Pourquoi la substitution simple échoue', ar: 'لماذا يفشل الاستبدال البسيط' },
    coreIdea: {
      fr: 'Même avec 27! clés possibles, chaque lettre conserve sa fréquence linguistique (en français : espace 19,3 %, E 13,9 %, A 6,7 %). L’analyse de fréquences la brise aisément.',
      ar: 'رغم وجود 27! مفتاحاً، يحتفظ كل حرف بتكراره في اللغة (المسافة 19.3% وحرف E بنسبة 13.9%)، مما يسهّل كسرها إحصائياً.',
    },
    analogy: {
      fr: 'Déguiser une personne très grande ne change pas sa taille dans la foule.',
      ar: 'تغيير الملابس لا يُخفي طول الشخص البارز في الحشد.',
    },
    anchorKeyword: { fr: 'E = 13,9 % · _ = 19,3 %', ar: 'تحليل التكرار' },
  },
  {
    id: 'sc-8',
    chapterId: 'ch2-1',
    chapterCode: 'Ch. II.1',
    title: { fr: 'Force poly-alphabétique de Vigenère', ar: 'قوة شيفرة فيجينير متعددة الأبجديات' },
    coreIdea: {
      fr: 'Grâce à un mot clef répété, la même lettre (ex. E) est chiffrée en lettres différentes selon sa position (I, A, Q, E), bloquant l’analyse fréquentielle simple.',
      ar: 'باستخدام كلمة مفتاحية متكررة، يتحول نفس الحرف إلى عدة رموز مختلفة حسب موقعه، ما يُربك التحليل الإحصائي البسيط.',
    },
    analogy: {
      fr: 'Un cadenas dont le décalage change à chaque lettre grâce à un mot de passe.',
      ar: 'قفل تتبدّل إزاحته عند كل حرف تبعاً لكلمة السر.',
    },
    formula: 'C_i = (P_i + K_{i mod m}) mod 26',
    anchorKeyword: { fr: 'clair + clef', ar: 'واضح + مفتاح' },
  },
  {
    id: 'sc-9',
    chapterId: 'ch2-2',
    chapterCode: 'Ch. II.2',
    title: { fr: 'Flux (Stream) vs Bloc (Block)', ar: 'التشفير بالتدفق مقابل الكتل' },
    coreIdea: {
      fr: 'Flux : continu bit à bit par XOR avec un keystream (temps réel : RC4, Bluetooth E0/1, GSM A5/1). Bloc : paquets de taille fixe (64b DES, 128b AES).',
      ar: 'التدفق يعالج البيانات بتّاً ببتّ في الزمن الحقيقي (RC4، بلوتوث، GSM). الكتل تعالج حزماً ثابتة الحجم (DES و AES).',
    },
    analogy: {
      fr: 'Tuyau d’eau continu (flux) vs cartons déménagés un par un (bloc).',
      ar: 'تيار ماء متواصل (تدفق) مقابل صناديق متساوية الحجم (كتل).',
    },
    anchorKeyword: { fr: 'Continu vs 64/128 bits', ar: 'مستمر مقابل حجم ثابت' },
  },
  {
    id: 'sc-10',
    chapterId: 'ch2-2',
    chapterCode: 'Ch. II.2',
    title: { fr: 'ECB dangereux vs CBC sûr', ar: 'خطورة ECB مقابل أمان CBC' },
    coreIdea: {
      fr: 'ECB chiffre chaque bloc seul : motifs répétés visibles (exemple de la montagne). CBC enchaîne chaque bloc avec c_{i-1} par XOR et démarre avec un IV aléatoire.',
      ar: 'ECB يشفّر كل كتلة منفردة فيكشف الأنماط المتكررة. CBC يربط كل كتلة بالكتلة المشفرة السابقة عبر XOR بدءاً من IV.',
    },
    analogy: {
      fr: 'Tamponner chaque carreau de la même couleur (ECB) vs mélanger chaque goutte avec la précédente (CBC).',
      ar: 'تلوين كل مربع بنفس اللون (ECB) مقابل مزج كل لون بسابقه (CBC).',
    },
    formula: 'CBC : c_i = E(c_{i-1} ⊕ m_i, k)',
    anchorKeyword: { fr: 'IV + XOR = Chaînage', ar: 'ربط متسلسل' },
  },
  {
    id: 'sc-11',
    chapterId: 'ch2-3',
    chapterCode: 'Ch. II.3',
    title: { fr: 'Anatomie DES : 64 bits bloc, 56 bits clé', ar: 'بنية DES: كتلة 64 بت ومفتاح 56 بت' },
    coreIdea: {
      fr: 'IP → 16 tours de Feistel (sous-clés K₁…K₁₆ de 48 bits) → IP⁻¹. Sur 64 bits de clé fournis, 8 bits servent à la parité et sont ignorés.',
      ar: 'إبدال ابتدائي ← 16 جولة فايستل (مفاتيح فرعية 48 بت) ← إبدال عكسي. تُتجاهل 8 بتّات للتحقق من الزوجية.',
    },
    analogy: {
      fr: 'Déchiffrement en miroir : même machine, sous-clés passées de K₁₆ à K₁.',
      ar: 'فك التشفير بالمرآة: نفس الآلة مع عكس ترتيب المفاتيح الفرعية.',
    },
    formula: 'f(R, K) = P( S( E(R) ⊕ K ) )',
    anchorKeyword: { fr: '16 tours · Effet miroir', ar: '16 جولة · مرآة' },
  },
  {
    id: 'sc-12',
    chapterId: 'ch2-3',
    chapterCode: 'Ch. II.3',
    title: { fr: 'Lecture d’une S-Box DES (6 → 4 bits)', ar: 'قراءة صندوق S في DES (6 ← 4 بت)' },
    coreIdea: {
      fr: 'Les 2 bits aux extrémités donnent la ligne (0 à 3) ; les 4 bits du centre donnent la colonne (0 à 15). Exemple S5 : 011011 → ligne 01, col 1101 → sortie 1001.',
      ar: 'البتّان الخارجيان يحدّدان السطر (0–3)، والبتّات الأربعة الوسطى تحدّد العمود (0–15). مثال S5: 011011 ← 1001.',
    },
    analogy: {
      fr: 'Lire une case dans une bataille navale binaire.',
      ar: 'استخراج قيمة من جدول بالإحداثيات (سطر ثم عمود).',
    },
    anchorKeyword: { fr: 'Extrêmes = Ligne · Centre = Colonne', ar: 'طرفان = سطر · وسط = عمود' },
  },
  {
    id: 'sc-13',
    chapterId: 'ch2-3',
    chapterCode: 'Ch. II.3',
    title: { fr: 'Deep Crack, 2DES, 3DES et AES', ar: 'سقوط DES والانتقال إلى 3DES و AES' },
    coreIdea: {
      fr: 'DES cassé en 1998 (2⁵⁶). 2DES faible (Meet-in-the-Middle). 3DES robuste mais 3× plus lent. AES (SPN, 128b bloc, clés 128/192/256b) est 2,7× plus rapide que 3DES.',
      ar: 'كُسر DES عام 1998، وضعف 2DES أمام هجوم المنتصف، و3DES بطيء. لذلك يهيمن AES (10/12/14 جولة) بسرعة وأمان فائقين.',
    },
    analogy: {
      fr: 'Passer d’une vieille serrure rouillée à un coffre bancaire biométrique moderne.',
      ar: 'الانتقال من قفل قديم ضعيف إلى خزنة حديثة فائقة السرعة والأمان.',
    },
    anchorKeyword: { fr: 'AES = 10 / 12 / 14 tours', ar: 'معيار AES العالمي' },
  },
  {
    id: 'sc-14',
    chapterId: 'ch2-4',
    chapterCode: 'Ch. II.4',
    title: { fr: 'Règle d’or de l’asymétrique', ar: 'القاعدة الذهبية للتشفير غير المتماثل' },
    coreIdea: {
      fr: 'Confidentialité = chiffrer avec la clé PUBLIQUE du récepteur (il déchiffre avec sa privée). Authenticité/Signature = chiffrer avec SA propre clé PRIVÉE (on vérifie avec sa publique).',
      ar: 'للسرية: نُشفّر بالمفتاح العام للمُستقبل. للمصادقة والتوقيع: نُشفّر بمفتاحنا الخاص.',
    },
    analogy: {
      fr: 'Le cadenas ouvert que tout le monde peut fermer mais que seul le propriétaire ouvre.',
      ar: 'القفل المفتوح الذي يغلقه الجميع ويفتحه المالك فقط.',
    },
    anchorKeyword: { fr: 'Secret→K_pu(dest) · Signer→K_pr(soi)', ar: 'سر=عام الآخر · توقيع=خاصي' },
  },
  {
    id: 'sc-15',
    chapterId: 'ch2-4',
    chapterCode: 'Ch. II.4',
    title: { fr: 'Les formules clés de RSA', ar: 'معادلات RSA الأساسية' },
    coreIdea: {
      fr: 'Choisir p, q premiers → n = p×q → φ(n) = (p−1)(q−1) → choisir e premier avec φ(n) → d = e⁻¹ mod φ(n). Chiffrer : C = Mᵉ mod n. Déchiffrer : M = Cᵈ mod n.',
      ar: 'نختار p و q أوليين، n=p×q، φ(n)=(p−1)(q−1)، ونختار e ثم نحسب d=e⁻¹ mod φ(n). التشفير C=Mᵉ mod n وفكّه M=Cᵈ mod n.',
    },
    analogy: {
      fr: 'Multiplier deux grands nombres premiers est instantané ; les retrouver depuis n est gigantesque.',
      ar: 'ضرب عددين أوليين سهل جداً، لكن تفكيك الناتج الضخم شبه مستحيل.',
    },
    formula: 'C = M^e mod n  |  M = C^d mod n',
    anchorKeyword: { fr: 'Factorisation de n = p × q', ar: 'تحليل العوامل الأولية' },
  },
  {
    id: 'sc-16',
    chapterId: 'ch2-4',
    chapterCode: 'Ch. II.4',
    title: { fr: 'Pourquoi la cryptographie hybride', ar: 'لماذا التشفير الهجين' },
    coreIdea: {
      fr: 'L’asymétrique est ~10× plus lent que le symétrique. On utilise donc RSA/Diffie-Hellman pour échanger la clé de session, puis AES pour chiffrer les données.',
      ar: 'التشفير غير المتماثل أبطأ بـ 10 مرات؛ لذا يُستخدم لتبادل مفتاح الجلسة فقط، ثم يتولى AES تشفير البيانات بسرعة.',
    },
    analogy: {
      fr: 'Envoyer la clé d’un camion blindé dans une enveloppe sécurisée, puis transporter tout le trésor par camion.',
      ar: 'إرسال مفتاح الشاحنة داخل ظرف مختوم، ثم نقل البضائع كلها بالشاحنة.',
    },
    anchorKeyword: { fr: 'RSA (clé) + AES (données)', ar: 'RSA للمفتاح + AES للبيانات' },
  },
  {
    id: 'sc-17',
    chapterId: 'ch2-5',
    chapterCode: 'Ch. II.5',
    title: { fr: 'Propriétés du hachage (MD5, SHA-1)', ar: 'خصائص دالة التجزئة (Hash)' },
    coreIdea: {
      fr: 'Entrée de taille arbitraire → empreinte de taille fixe (128b MD5, 160b SHA-1). Rapide, irréversible (sens unique), forte résistance aux collisions et effet avalanche.',
      ar: 'دخل غير محدود ← بصمة ثابتة الطول (128 أو 160 بت). سريعة، أحادية الاتجاه، مقاومة للتصادم وذات أثر انهيار جليدي.',
    },
    analogy: {
      fr: 'Changer une seule majuscule dans un texte modifie toute l’empreinte.',
      ar: 'تعديل حرف واحد يبدّل البصمة الرقمية بالكامل.',
    },
    anchorKeyword: { fr: 'Taille fixe · Sens unique', ar: 'طول ثابت · بلا عكس' },
  },
  {
    id: 'sc-18',
    chapterId: 'ch2-5',
    chapterCode: 'Ch. II.5',
    title: { fr: 'Signature numérique vs manuscrite', ar: 'التوقيع الرقمي مقابل اليدوي' },
    coreIdea: {
      fr: 'Les deux assurent authentification et non-répudiation. Seule la signature numérique (S = E_{K_pr}(H(M))) garantit en plus l’intégrité exacte du message.',
      ar: 'كلاهما يضمن المصادقة وعدم الإنكار، لكن التوقيع الرقمي وحده يضمن سلامة البيانات من أي تعديل.',
    },
    analogy: {
      fr: 'Un sceau de cire magique qui change de forme si l’on modifie une seule virgule du texte.',
      ar: 'ختم سحري يتلف فوراً إذا تغيرت فاصلة واحدة في الوثيقة.',
    },
    formula: 'H(M) =? D_{K_pu}(E_{K_pr}(H(M)))',
    anchorKeyword: { fr: 'Auth + NR + Intégrité', ar: 'مصادقة + عدم إنكار + سلامة' },
  },
  {
    id: 'sc-19',
    chapterId: 'ch2-5',
    chapterCode: 'Ch. II.5',
    title: { fr: 'Certificat X.509 contre l’attaque MITM', ar: 'شهادة X.509 ضد هجوم المنتصف' },
    coreIdea: {
      fr: 'Pour empêcher un intrus M de remplacer une clé publique, une Autorité de Certification (CA) vérifie l’identité, ajoute la date de validité et signe le certificat.',
      ar: 'لمنع المهاجم من استبدال المفتاح العام، تتحقق سلطة التصديق (CA) من الهوية وتوقّع شهادة رقمية تربط الاسم بالمفتاح.',
    },
    analogy: {
      fr: 'Le passeport officiel tamponné par l’État.',
      ar: 'جواز السفر الرسمي المختوم من الدولة.',
    },
    anchorKeyword: { fr: 'Identité ↔ Clé publique', ar: 'ربط الهوية بالمفتاح' },
  },
  {
    id: 'sc-20',
    chapterId: 'ch2-5',
    chapterCode: 'Ch. II.5',
    title: { fr: 'Architecture IGC / PKI & Chaîne racine', ar: 'بنية PKI وسلسلة الثقة الجذر' },
    coreIdea: {
      fr: 'PKI regroupe CA (émission), RA (vérification), Validation/Publication, Annuaire et CRL. La confiance remonte jusqu’à l’Autorité Racine auto-certifiée.',
      ar: 'تجمع PKI بين CA و RA والدليل وقائمة الملغاة CRL. وتصعد سلسلة الثقة نحو السلطة الجذر الموقعة ذاتياً.',
    },
    analogy: {
      fr: 'Si la banque centrale est fiable, tous les chèques certifiés par ses filiales le sont aussi.',
      ar: 'إذا كانت السلطة الجذر موثوقة، كانت كل الشهادات المتفرعة عنها موثوقة.',
    },
    anchorKeyword: { fr: 'CA · RA · Annuaire · CRL', ar: 'تصديق · تسجيل · دليل · ملغاة' },
  },
];
