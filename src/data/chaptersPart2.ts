import { CourseChapter } from '../types/course';

export const chaptersPart2: CourseChapter[] = [
  {
    id: 'ch2-3',
    order: 4,
    code: 'Chapitre II.3',
    sourcePdf: 'chapitre_2_3_chiff_sym_DES_v5_294292e7.pdf',
    title: {
      fr: 'Architecture interne DES, Triple-DES et AES',
      ar: 'البنية الداخلية لخوارزميات DES و Triple-DES و AES',
    },
    subtitle: {
      fr: 'Substitution et transposition, réseau de Feistel en 16 tours, fonction f et S-Boxes, attaque Meet-in-the-Middle et standard AES',
      ar: 'الاستبدال والإبدال، شبكة فايستل من 16 جولة، الدالة f وصناديق S، هجوم الالتقاء في المنتصف ومعيار AES',
    },
    estimatedMinutes: 20,
    overview: {
      fr: 'Au cœur des chiffrements modernes par bloc se trouvent deux opérations complémentaires sans perte d’information : la substitution (remplacer des bits) et la transposition (permuter leurs positions). Nous explorons ici l’anatomie complète de DES, son déchiffrement « en effet miroir », les raisons historiques de son abandon (Deep Crack 1998), la réponse Triple-DES et la suprématie actuelle d’AES.',
      ar: 'تعتمد شيفرات الكتل الحديثة على عمليتين متكاملتين بلا فقدان للبيانات: الاستبدال (تغيير القيم) والإبدال (تغيير المواضع). نستعرض هنا البنية الدقيقة لخوارزمية DES، وفك التشفير بطريقة «المرآة»، وأسباب هجرها تاريخياً (1998)، والحل المؤقت 3DES ثم معيار AES الحديث.',
    },
    sections: [
      {
        id: 'ch2-3-s1',
        chapterId: 'ch2-3',
        number: '2.3.1',
        title: {
          fr: 'Cycle de vie complet d’un bloc DES et réseau de Feistel',
          ar: 'دورة حياة كتلة DES كاملة وشبكة فايستل (Feistel)',
        },
        summary: {
          fr: 'DES chiffre des blocs de 64 bits à l’aide d’une clé de 64 bits dont seuls 56 bits sont effectifs (8 bits de parité ignorés).',
          ar: 'تشفّر خوارزمية DES كتلاً بحجم 64 بت باستخدام مفتاح من 64 بت، الفعلي منها 56 بت فقط (تُتجاهَل 8 بتّات للتحقق الزوجي).',
        },
        diagram: {
          id: 'ch2-3-des-arch',
          title: {
            fr: 'Cycle de vie d’un bloc de 64 bits dans DES (IP → 16 tours → IP⁻¹)',
            ar: 'مخطط دورة حياة كتلة 64 بت داخل خوارزمية DES',
          },
          caption: {
            fr: 'La clé principale génère 16 sous-clés K₁…K₁₆ de 48 bits via PC-1, rotations circulaires et PC-2.',
            ar: 'يولّد المفتاح الرئيسي 16 مفتاحاً فرعياً بطول 48 بت عبر جداول PC-1 والإزاحة الدائرية وPC-2.',
          },
          code: `flowchart TD
    IN["Texte clair (64 bits)"] --> IP["1. Permutation Initiale (IP)<br/>P-Box · ex: bit 58 → pos 1"]
    IP --> R1["3. Tour 1 (Feistel)<br/>L₁ = R₀ · R₁ = L₀ ⊕ f(R₀, K₁)"]
    R1 --> MID["Tours 2 à 15"]
    MID --> R16["Tour 16 (Feistel)"]
    R16 --> IPI["4. Permutation Inverse (IP⁻¹)"]
    IPI --> OUT["Texte chiffré (64 bits)"]

    K["Clé 64 bits"] --> PC1["2. PC-1 (56 bits effectifs)<br/>Cᵢ (28b) | Dᵢ (28b)"]
    PC1 --> SH["Rotation circulaire (1 ou 2 bits)"]
    SH --> PC2["PC-2 (48 bits)"]
    PC2 -. "K₁" .-> R1
    PC2 -. "K₁₆" .-> R16`,
        },
        analogy: {
          title: {
            fr: 'Analogie du mélangeur de cartes en miroir',
            ar: 'تشبيه آلة خلط الأوراق المعكوسة (المرآة)',
          },
          explanation: {
            fr: 'L’élégance du réseau de Feistel vient de son déchiffrement « en effet miroir » : il n’est pas nécessaire d’inventer une nouvelle fonction inverse de f. On exécute exactement le même circuit matériel en injectant simplement les sous-clés à l’envers, de K₁₆ jusqu’à K₁.',
            ar: 'تكمن عبقرية شبكة فايستل في أن فك التشفير يتم بنفس الدائرة الكهربائية دون الحاجة لعكس الدالة f؛ يكفي تمرير المفاتيح الفرعية بترتيب عكسي (من K₁₆ نزولاً إلى K₁).',
          },
        },
        formula: {
          expression: 'L_{i+1} = R_i    |    R_{i+1} = L_i ⊕ f(R_i, K_{i+1})    où    f(R, K) = P( S( E(R) ⊕ K ) )',
          caption: {
            fr: 'Équation d’un tour DES : la moitié gauche et la moitié droite font 32 bits chacune.',
            ar: 'معادلة الجولة الواحدة في DES: يبلغ طول كل نصف (أيسر L وأيمن R) 32 بت.',
          },
        },
      },
      {
        id: 'ch2-3-s2',
        chapterId: 'ch2-3',
        number: '2.3.2',
        title: {
          fr: 'Zoom sur la fonction f : Expansion E, S-Boxes et Permutation P',
          ar: 'تفاصيل الدالة f: التوسيع E وصناديق الاستبدال S والإبدال P',
        },
        summary: {
          fr: 'La fonction f est le moteur non linéaire de DES : elle étend 32 bits à 48, mélange avec Kᵢ, compresse via 8 S-Boxes (6→4 bits) puis brasse via P.',
          ar: 'تمثل الدالة f قلب التشفير غير الخطي: توسّع 32 بت إلى 48، تمزجها مع المفتاح الفرعي عبر XOR، تقلصها بـ 8 صناديق S ثم تعيد ترتيبها بجدول P.',
        },
        visualizer: 'des-sbox',
        memorizationTip: {
          fr: 'Dans une S-Box DES (6 bits en entrée), les deux bits EXTRÊMES choisissent la LIGNE (0 à 3) et les quatre bits CENTRAUX choisissent la COLONNE (0 à 15).',
          ar: 'في صندوق S (دخل 6 بت): البتّان الخارجيان (الأول والأخير) يحدّدان السطر (0–3)، والبتّات الأربعة الوسطى تحدّد العمود (0–15).',
        },
      },
      {
        id: 'ch2-3-s3',
        chapterId: 'ch2-3',
        number: '2.3.3',
        title: {
          fr: 'De DES à 3DES et AES : attaques historiques et comparaison',
          ar: 'الانتقال من DES إلى 3DES ثم AES: الهجمات والمقارنة',
        },
        summary: {
          fr: 'En 1998, la machine « Deep Crack » a cassé DES (2⁵⁶ ≈ 72 quadrillions de clés) en quelques jours. Le double DES échoue face au Meet-in-the-Middle.',
          ar: 'في عام 1998 كسر حاسوب Deep Crack خوارزمية DES خلال أيام. كما فشل التشفير المزدوج 2DES أمام هجوم الالتقاء في المنتصف.',
        },
        diagram: {
          id: 'ch2-3-3des',
          title: {
            fr: 'Évolution : 2DES vulnérable vs construction Triple-DES (E-D-E)',
            ar: 'التطور: ضعف 2DES مقابل بنية 3DES الثلاثية (E-D-E)',
          },
          caption: {
            fr: 'Triple-DES évite l’attaque par le milieu mais reste 3 fois plus lent ; AES offre aujourd’hui vitesse (2,7×) et sécurité maximale.',
            ar: 'تتجنب 3DES هجوم المنتصف لكنها أبطأ ثلاث مرات، مما مهّد للانتقال الكلي إلى معيار AES الأسرع بـ 2.7 مرة.',
          },
          code: `flowchart LR
    subgraph D3["Triple-DES (3DES) : E(k₁, D(k₂, E(k₃, x)))"]
      M["M"] --> E1["DES E (k₃)"] --> D2["DES D (k₂)"] --> E3["DES E (k₁)"] --> C["C"]
    end`,
        },
        table: {
          caption: {
            fr: 'Tableau comparatif final DES / 3DES face à AES (Chapitre II.3)',
            ar: 'مقارنة شاملة بين DES / 3DES ومعيار AES الحديث',
          },
          headers: [
            { fr: 'Dimension', ar: 'المعيار' },
            { fr: 'DES / 3DES', ar: 'DES / 3DES' },
            { fr: 'AES (Standard actuel)', ar: 'AES (المعيار الحالي)' },
          ],
          rows: [
            [
              { fr: 'Architecture', ar: 'البنية الهندسية' },
              { fr: 'Réseau de Feistel (16 tours).', ar: 'شبكة فايستل (16 جولة).' },
              { fr: 'Réseau Substitution-Permutation SPN (10, 12 ou 14 tours).', ar: 'شبكة استبدال وإبدال SPN (10 أو 12 أو 14 جولة).' },
            ],
            [
              { fr: 'Taille de bloc / clé', ar: 'حجم الكتلة / المفتاح' },
              { fr: 'Bloc 64 bits · Clé 56 bits (DES) ou 112/168 bits (3DES).', ar: 'كتلة 64 بت · مفتاح 56 بت (DES) أو 112/168 (3DES).' },
              { fr: 'Bloc 128 bits · Clé 128, 192 ou 256 bits.', ar: 'كتلة 128 بت · مفتاح 128 أو 192 أو 256 بت.' },
            ],
            [
              { fr: 'Sécurité', ar: 'مستوى الأمان' },
              { fr: 'DES cassé (Deep Crack 1998, 2⁵⁶). 3DES hérité (legacy).', ar: 'DES مكسور بالقوة الشاملة. 3DES للأنظمة القديمة فقط.' },
              { fr: 'Standard NSA, immunisé contre cryptanalyse linéaire et différentielle.', ar: 'معيار عالمي مقاوم للتحليل الخطي والتفاضلي والقوة الشاملة.' },
            ],
            [
              { fr: 'Vitesse', ar: 'الأداء والسرعة' },
              { fr: 'Lent (3DES est 3× plus lent que DES).', ar: 'بطيء (خاصة 3DES).' },
              { fr: '2,7 fois plus rapide que 3DES (gain massif).', ar: 'أسرع بـ 2.7 مرة من 3DES.' },
            ],
          ],
        },
        callout: {
          tone: 'warning',
          title: {
            fr: 'Nombre de tours AES selon la clé',
            ar: 'عدد جولات AES حسب طول المفتاح',
          },
          body: {
            fr: 'Pour un bloc standard de 128 bits : clé 128 bits → 10 tours ; clé 192 bits → 12 tours ; clé 256 bits → 14 tours (recommandé pour les informations les plus sensibles).',
            ar: 'لكتلة قياسية بحجم 128 بت: مفتاح 128 بت ← 10 جولات؛ مفتاح 192 بت ← 12 جولة؛ مفتاح 256 بت ← 14 جولة (موصى به لأكثر البيانات حساسية).',
          },
        },
      },
    ],
  },
  {
    id: 'ch2-4',
    order: 5,
    code: 'Chapitre II.4',
    sourcePdf: 'chapitre_2_4_Chiff_Asym_75fdad33.pdf',
    title: {
      fr: 'Cryptographie asymétrique et algorithme RSA',
      ar: 'التشفير غير المتماثل وخوارزمية RSA',
    },
    subtitle: {
      fr: 'Paire clé publique / clé privée, fonction trappe, 3 scénarios d’usage, mathématiques RSA pas à pas et cryptographie hybride',
      ar: 'زوج المفتاح العام والخاص، الدالة وحيدة الاتجاه بفخ، السيناريوهات الثلاثة، خطوات RSA والتشفير الهجين',
    },
    estimatedMinutes: 18,
    overview: {
      fr: 'La cryptographie à clé publique constitue une révolution : chacun possède une clé publique librement diffusée et une clé privée jalousement gardée. Ce chapitre détaille la mécanique mathématique de la fonction trappe, les trois grands scénarios (confidentialité, authentification, échange de clé de session) et déroule intégralement l’algorithme RSA sur les exemples concrets du cours.',
      ar: 'مثّل التشفير بالمفتاح العام ثورة حقيقية في علم التشفير: يمتلك كل شخص مفتاحاً عاماً يُنشر للجميع ومفتاحاً خاصاً لا يُكشف أبداً. يفصّل هذا الفصل الدالة الرياضية أحادية الاتجاه، والسيناريوهات الثلاثة للاستخدام، ويطبق خوارزمية RSA خطوة بخطوة على أمثلة الدرس.',
    },
    sections: [
      {
        id: 'ch2-4-s1',
        chapterId: 'ch2-4',
        number: '2.4.1',
        title: {
          fr: 'Le cadenas ouvert et la fonction trappe à sens unique',
          ar: 'تشبيه القفل المفتوح والدالة وحيدة الاتجاه بفخ',
        },
        summary: {
          fr: 'Chiffrer avec une clé de la paire impose obligatoirement de déchiffrer avec l’autre. Impossible de déduire Kₚᵣ à partir de Kₚᵤ.',
          ar: 'أي رسالة تُشفَّر بأحد مفتاحَي الزوج لا يمكن فك تشفيرها إلا بالمفتاح الآخر، ويستحيل حساب المفتاح الخاص انطلاقاً من العام.',
        },
        analogy: {
          title: {
            fr: 'Analogie du cadenas personnel d’Alice',
            ar: 'تشبيه قفل أليس المفتوح',
          },
          explanation: {
            fr: 'Alice fabrique des copies de son cadenas ouvert (clé publique Kₚᵤ,A) et les distribue au monde entier, tout en gardant l’unique petite clé dans sa poche (clé privée Kₚᵣ,A). N’importe qui peut enfermer un message dans une boîte et cliquer le cadenas : une fois fermé, même l’expéditeur ne peut plus le rouvrir. Seule Alice le peut.',
            ar: 'توزّع أليس نسخاً من قفلها المفتوح (المفتاح العام Kₚᵤ) على الجميع وتحتفظ بالمفتاح الوحيد في جيبها (المفتاح الخاص Kₚᵣ). يستطيع أي شخص إغلاق صندوق بقفلها، وبمجرد الإغلاق لا يستطيع حتى المُرسل فتحه — وحدها أليس تملك القدرة على ذلك.',
          },
        },
        formula: {
          expression: 'Y = f_{K_pr}(X)    |    X = f_{K_pu}^{-1}(Y)    (impossible sans la clé inverse)',
          caption: {
            fr: 'Principe de la fonction trappe à sens unique : clés très grandes (RSA : 1024, 2048 bits et plus).',
            ar: 'مبدأ الدالة ذات الفخ: تُستخدم مفاتيح كبيرة جداً (1024 إلى 2048 بت فأكثر في RSA).',
          },
        },
      },
      {
        id: 'ch2-4-s2',
        chapterId: 'ch2-4',
        number: '2.4.2',
        title: {
          fr: 'Les trois scénarios fondamentaux d’utilisation',
          ar: 'السيناريوهات الثلاثة الأساسية لاستخدام التشفير غير المتماثل',
        },
        summary: {
          fr: 'Le choix de la clé utilisée en premier détermine la propriété de sécurité obtenue.',
          ar: 'يحدّد المفتاح الذي يُستخدم أولاً الخاصية الأمنية التي نحصل عليها (سرية أو مصادقة).',
        },
        diagram: {
          id: 'ch2-4-scenarios',
          title: {
            fr: 'Confidentialité vs Authenticité / Non-répudiation vs Échange hybride',
            ar: 'السرية مقابل المصادقة وعدم الإنكار مقابل التبادل الهجين',
          },
          caption: {
            fr: 'Règle d’or : pour garder un secret, utilisez la clé PUBLIQUE du destinataire ; pour signer/authentifier, utilisez VOTRE clé PRIVÉE.',
            ar: 'القاعدة الذهبية: لإخفاء سر استخدم المفتاح العام للمُستقبل؛ وللتوقيع وإثبات هويتك استخدم مفتاحك الخاص.',
          },
          code: `flowchart TB
    subgraph S1["1. Confidentialité (السرية)"]
      A1["Émetteur"] -->|"Chiffrer avec K_pu (Récepteur)"| R1["Récepteur<br/>Déchiffre avec K_pr (Récepteur)"]
    end
    subgraph S2["2. Authenticité & Non-répudiation (المصادقة)"]
      A2["Émetteur"] -->|"Chiffrer avec K_pr (Émetteur)"| R2["Récepteur<br/>Vérifie avec K_pu (Émetteur)"]
    end
    subgraph S3["3. Échange hybride / Clé de session (مفتاح الجلسة)"]
      A3["Clé symétrique K_s"] -->|"Protégée par K_pu (Récepteur)"| R3["Déchiffrée par K_pr (Récepteur)<br/>puis données via AES rapide"]
    end`,
        },
      },
      {
        id: 'ch2-4-s3',
        chapterId: 'ch2-4',
        number: '2.4.3',
        title: {
          fr: 'Algorithme RSA pas à pas (Rivest, Shamir & Adleman)',
          ar: 'خوارزمية RSA خطوة بخطوة مع الأمثلة المحلولة',
        },
        summary: {
          fr: 'La sécurité de RSA repose sur la difficulté pratique de factoriser un très grand entier n = p × q en ses deux facteurs premiers.',
          ar: 'يستمد RSA أمانه من صعوبة تحليل عدد ضخم جداً n = p × q إلى عامليه الأوليين.',
        },
        visualizer: 'rsa-walkthrough',
        callout: {
          tone: 'insight',
          title: {
            fr: 'Pourquoi l’approche hybride s’impose en pratique',
            ar: 'لماذا يُعتمد النظام الهجين عملياً في الإنترنت',
          },
          body: {
            fr: 'Le chiffrement asymétrique est environ 10 fois plus lent que le symétrique et lourd pour les petits équipements (cartes bancaires, mobiles). Solution universelle : utiliser l’asymétrique (RSA ou Diffie-Hellman) uniquement pour échanger une clé de session secrète, puis chiffrer toutes les données massives en symétrique (AES).',
            ar: 'التشفير غير المتماثل أبطأ بنحو 10 مرات من المتماثل ومرهق للأجهزة محدودة الموارد (البطاقات البنكية والهواتف). الحل العملي هو النظام الهجين: تبادل مفتاح الجلسة بتشفير غير متماثل، ثم تشفير جميع البيانات بسرعة عبر التشفير المتماثل (AES).',
          },
        },
      },
    ],
  },
  {
    id: 'ch2-5',
    order: 6,
    code: 'Chapitre II.5',
    sourcePdf: 'chapitre_2_5_signature_certificat_v2_4a8aa7d9.pdf',
    title: {
      fr: 'Hachage, signature numérique, certificats X.509 et PKI',
      ar: 'دوال التجزئة، التوقيع الرقمي، شهادات X.509 والبنية التحتية PKI',
    },
    subtitle: {
      fr: 'Empreinte cryptographique irréversible, effet avalanche, signature numérique, attaque MITM, norme X.509 et chaîne de confiance',
      ar: 'البصمة الرقمية غير القابلة للعكس، تأثير الانهيار الجليدي، التوقيع الرقمي، هجوم الرجل في المنتصف، شهادة X.509 وسلسلة الثقة',
    },
    estimatedMinutes: 22,
    overview: {
      fr: 'La cryptographie asymétrique seule assure la confidentialité, mais pas l’intégrité ni la preuve de propriété d’une clé publique. Ce dernier chapitre boucle la boucle complète de la confiance sur Internet : fonctions de hachage (MD5, SHA-1), signature numérique, défense contre l’attaque de l’Homme du Milieu (MITM) grâce aux certificats X.509, cycle de vie en 9 étapes et Infrastructure de Gestion de Clés (IGC / PKI).',
      ar: 'لا يكفي التشفير غير المتماثل وحده لضمان سلامة البيانات أو إثبات هوية صاحب المفتاح العام. يُكمل هذا الفصل الأخير حلقة الثقة الكاملة عبر الإنترنت: دوال التجزئة (MD5 و SHA-1)، التوقيع الرقمي، الحماية من هجوم الرجل في المنتصف عبر شهادات X.509، ودورة حياة الشهادة والبنية التحتية للمفاتيح العامة (PKI).',
    },
    sections: [
      {
        id: 'ch2-5-s1',
        chapterId: 'ch2-5',
        number: '2.5.1',
        title: {
          fr: 'Fonctions de hachage : l’empreinte numérique irréversible',
          ar: 'دوال التجزئة (Hash): البصمة الرقمية غير القابلة للعكس',
        },
        summary: {
          fr: 'Un message de taille quelconque produit une empreinte (digest) de taille fixe, très rapide à calculer et impossible à inverser.',
          ar: 'تحوّل دالة التجزئة أي رسالة مهما كان حجمها إلى بصمة ثابتة الطول، سريعة الحساب ومستحيلة العكس عملياً.',
        },
        analogy: {
          title: {
            fr: 'Analogie de l’empreinte digitale (et du mixeur)',
            ar: 'تشبيه بصمة الأصبع (والخلاط الكهربائي)',
          },
          explanation: {
            fr: 'Comme une empreinte digitale identifie une personne sans jamais contenir sa taille ni sa photo, le hash caractérise un fichier entier en quelques dizaines d’octets. Modifier une seule minuscule en majuscule bouleverse totalement la sortie — comme on ne peut jamais reconstituer une pomme entière à partir de son jus.',
            ar: 'كما تميّز بصمة الأصبع الإنسان دون أن تصف طوله أو شكله، تلخص البصمة الرقمية ملفاً كاملاً في بضعة بايتات. تغيير حرف واحد صغير إلى كبير يغيّر البصمة جذرياً، ويستحيل العودة من البصمة إلى النص الأصلي تماماً كما يستحيل إعادة العصير إلى ثمرة كاملة.',
          },
        },
        points: [
          {
            label: { fr: 'Irréversible (sens unique)', ar: 'أحادية الاتجاه (غير قابلة للعكس)' },
            detail: {
              fr: 'Connaissant y = H(x), il est pratiquement infaisable de retrouver x (complexité de l’ordre de 2ⁿ).',
              ar: 'بمعرفة البصمة y، يستحيل عملياً إيجاد الرسالة الأصلية x (تعقيد من رتبة 2ⁿ).',
            },
          },
          {
            label: { fr: 'Résistance forte aux collisions', ar: 'مقاومة التصادم (Collision Resistance)' },
            detail: {
              fr: 'Il est pratiquement infaisable de trouver deux messages différents x ≠ x′ ayant la même empreinte H(x) = H(x′).',
              ar: 'يستحيل عملياً إيجاد رسالتين مختلفتين لهما نفس البصمة الرقمية.',
            },
          },
          {
            label: { fr: 'Algorithmes classiques du cours', ar: 'أمثلة الدرس' },
            detail: {
              fr: 'MD5 (1991, empreinte 128 bits, blocs 512 bits) et SHA-1 (empreinte 160 bits, plus robuste que MD5). Aujourd’hui, SHA-256 (256 bits) est la norme recommandée.',
              ar: 'MD5 (1991، بصمة 128 بت) و SHA-1 (بصمة 160 بت وأقوى من MD5)، ويُعتمد حديثاً SHA-256.',
            },
          },
        ],
        visualizer: 'hash-avalanche',
      },
      {
        id: 'ch2-5-s2',
        chapterId: 'ch2-5',
        number: '2.5.2',
        title: {
          fr: 'Signature numérique : génération, vérification et comparaison',
          ar: 'التوقيع الرقمي: التوليد والتحقق والمقارنة مع التوقيع اليدوي',
        },
        summary: {
          fr: 'On ne chiffre pas tout le message (trop lent) : on hache le message puis on chiffre uniquement son empreinte avec la clé privée.',
          ar: 'بدلاً من تشفير الرسالة كاملة (لأنه بطيء)، نحسب بصمتها ثم نشفّر البصمة فقط بالمفتاح الخاص للمُرسل.',
        },
        image: {
          src: '/src/assets/images/illus_digital_seal_pki_1798571131494.jpg',
          alt: 'Sceau cryptographique, empreinte digitale géométrique et pilier hiérarchique symbolisant la signature numérique et l’autorité racine',
          caption: {
            fr: 'Alliance du hachage (empreinte), de la clé privée (sceau) et de la hiérarchie de certification (pilier racine).',
            ar: 'تكامل البصمة الرقمية (التجزئة)، والختم (المفتاح الخاص)، وهيكل الثقة الهرمي (السلطة الجذر).',
          },
          aspect: '4/3',
        },
        formula: {
          expression: 'Signature : S = E_{K_pr}(H(M))     |     Vérification : H(M) =? D_{K_pu}(S)',
          caption: {
            fr: 'Le récepteur reçoit (M, S) : si l’empreinte recalculée égale l’empreinte déchiffrée par Kₚᵤ, le message est intègre et authentique.',
            ar: 'يستقبل المُستلِم الزوج (M, S): إذا تطابقت البصمة المُعاد حسابها مع البصمة المفكوكة بالمفتاح العام للمُرسل، فالتوقيع صحيح والرسالة سليمة.',
          },
        },
        diagram: {
          id: 'ch2-5-signature-flow',
          title: {
            fr: 'Processus complet de génération et de vérification d’une signature numérique',
            ar: 'مراحل توليد التوقيع الرقمي والتحقق منه',
          },
          caption: {
            fr: 'Contrairement à la signature manuscrite (qui assure authentification et non-répudiation), la signature numérique garantit en PLUS l’intégrité du document.',
            ar: 'على عكس التوقيع اليدوي الذي يضمن المصادقة وعدم الإنكار فقط، يضيف التوقيع الرقمي ضمان «سلامة البيانات».',
          },
          code: `flowchart LR
    subgraph Em["Émetteur (المُرسل)"]
      M["Message M"] --> H1["Hachage H"] --> h1["Empreinte h"]
      h1 --> E["Chiffrement<br/>Clé privée K_pr"] --> S["Signature S"]
    end
    M --> Tr["Transmission (M, S)"]
    S --> Tr
    subgraph Rec["Récepteur (المُستقبل)"]
      Tr --> H2["Hachage H(M)"] --> h2["Empreinte recalculée"]
      Tr --> D["Déchiffrement<br/>Clé publique K_pu"] --> h3["Empreinte reçue"]
      h2 --> CMP{"Égaux ?"}
      h3 --> CMP
      CMP -->|Oui| OK["Valide · Intègre · Authentique"]
      CMP -->|Non| KO["Invalide · Altéré"]
    end`,
        },
      },
      {
        id: 'ch2-5-s3',
        chapterId: 'ch2-5',
        number: '2.5.3',
        title: {
          fr: 'Attaque de l’Homme du Milieu (MITM) et certificats X.509',
          ar: 'هجوم الرجل في المنتصف (MITM) وشهادات X.509 الرقمية',
        },
        summary: {
          fr: 'Sans preuve d’identité, un usurpateur M peut intercepter l’échange de clés publiques et lire toutes les communications.',
          ar: 'دون إثبات موثوق لصاحب المفتاح العام، يمكن لمهاجم (M) أن يتوسط الاتصال ويقرأ كل شيء دون أن يلاحظ أحد.',
        },
        diagram: {
          id: 'ch2-5-mitm',
          title: {
            fr: 'Mécanisme de l’attaque Man-in-the-Middle (Homme du Milieu)',
            ar: 'آلية هجوم الرجل في المنتصف (MITM)',
          },
          caption: {
            fr: 'Alice chiffre avec la clé de M en croyant écrire à Bob. M déchiffre, lit, puis rechiffre avec la vraie clé de Bob.',
            ar: 'تشفّر أليس بمفتاح المهاجم ظناً أنه مفتاح بوب؛ فيفك المهاجم الرسالة ويقرؤها ثم يعيد تشفيرها لبوب.',
          },
          code: `sequenceDiagram
    participant A as Alice
    participant M as Attaquant M (MITM)
    participant B as Bob
    Note over A,B: Échange de clés publiques intercepté
    M->>A: Envoie K_pu(M) en prétendant être Bob
    M->>B: Envoie K_pu(M) en prétendant être Alice
    A->>M: Message chiffré avec K_pu(M)
    Note over M: Déchiffre avec K_pr(M), lit ou modifie
    M->>B: Rechiffre avec la vraie K_pu(B)
    Note over B: Déchiffre normalement sans soupçon`,
        },
        analogy: {
          title: {
            fr: 'Analogie du passeport délivré par l’État',
            ar: 'تشبيه جواز السفر المختوم من الدولة',
          },
          explanation: {
            fr: 'Un certificat X.509 est le passeport numérique d’une clé publique. Tout le monde ne peut pas vérifier directement la vie de chaque inconnu ; en revanche, tout le monde reconnaît le sceau officiel d’une Autorité de Certification (CA), l’équivalent numérique de l’État.',
            ar: 'شهادة X.509 هي بمثابة جواز سفر رقمي يربط الهوية بالمفتاح العام. لا يمكن التحقق شخصياً من كل موقع أو شخص، لكن الجميع يثق في ختم سلطة التصديق (CA) تماماً مثل الثقة في ختم الدولة.',
          },
        },
        visualizer: 'x509-inspector',
      },
      {
        id: 'ch2-5-s4',
        chapterId: 'ch2-5',
        number: '2.5.4',
        title: {
          fr: 'Cycle de vie, architecture IGC / PKI et chaîne de certification',
          ar: 'دورة الحياة، البنية التحتية PKI وسلسلة التصديق',
        },
        summary: {
          fr: 'Une Infrastructure de Gestion de Clés (IGC / PKI) gère l’ensemble de la vie des certificats (9 étapes) et s’appuie sur une Autorité Racine.',
          ar: 'تتولى البنية التحتية للمفاتيح العامة (PKI) إدارة الشهادات عبر 9 مراحل وتستند إلى سلطة جذر موثوقة.',
        },
        diagram: {
          id: 'ch2-5-pki-chain',
          title: {
            fr: 'Architecture PKI et Chaîne de certification hiérarchique',
            ar: 'معمارية البنية التحتية PKI وسلسلة التصديق الهرمية',
          },
          caption: {
            fr: 'Au sommet se trouve un certificat racine auto-certifié. Si l’on ne fait pas confiance à cette racine, toute la chaîne perd sa valeur.',
            ar: 'في القمة توجد شهادة جذر موقّعة ذاتياً. إذا فقدت السلطة الجذر موثوقيتها تنهار الثقة في السلسلة بأكملها.',
          },
          code: `flowchart TD
    Root["Autorité Racine (Auto-certifiée)<br/>سلطة التصديق الجذر"] --> CA["Autorité Intermédiaire A<br/>(CA) إصدار الشهادات"]
    RA["Autorité d'Enregistrement (RA)<br/>Validation des justificatifs (PC, DPC)"] --> CA
    CA --> User["Certificat Utilisateur / Serveur<br/>شهادة المشترك"]
    CA --> Dir["Annuaire & CRL<br/>Liste des certificats révoqués"]
    CA --> TS["Service d'horodatage<br/>الختم الزمني"]`,
        },
        points: [
          {
            label: { fr: 'Les 9 étapes du cycle de vie', ar: 'المراحل التسع لدورة حياة الشهادة' },
            detail: {
              fr: '1. Génération des clés → 2. Demande de certificat → 3. Validation des justificatifs (RA) → 4. Émission (CA) → 5. Acceptation → 6. Utilisation clés & certificat → 7. Validation → 8. Suspension ou révocation (CRL) → 9. Expiration.',
              ar: '1. توليد المفاتيح ← 2. طلب الشهادة ← 3. التحقق من الوثائق ← 4. الإصدار ← 5. القبول ← 6. الاستخدام ← 7. التحقق ← 8. التعليق أو الإلغاء (CRL) ← 9. انتهاء الصلاحية.',
            },
          },
          {
            label: { fr: 'Composants clés d’une IGC / PKI', ar: 'المكونات الأساسية للـ PKI' },
            detail: {
              fr: 'Autorité de Certification (CA), Autorité d’Enregistrement (RA), Autorité de Validation / Publication et Annuaire (clés publiques, certificats valides et liste CRL des certificats révoqués).',
              ar: 'سلطة التصديق (CA)، سلطة التسجيل (RA)، سلطة التحقق والنشر، والدليل الذي يضم المفاتيح العامة والشهادات الصالحة وقائمة الملغاة (CRL).',
            },
          },
        ],
      },
    ],
  },
];
