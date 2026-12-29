import { CourseChapter } from '../types/course';

export const chaptersPart1: CourseChapter[] = [
  {
    id: 'ch1',
    order: 1,
    code: 'Chapitre I',
    sourcePdf: 'chp1_fba931eb.pdf',
    title: {
      fr: 'Notions de base de la sécurité informatique',
      ar: 'المفاهيم الأساسية لأمن المعلومات',
    },
    subtitle: {
      fr: 'Menaces, vulnérabilités, services X.800, attaques passives et actives, modèle réseau et gestion de risque',
      ar: 'التهديدات، الثغرات، خدمات X.800، الهجمات السلبية والنشطة، نموذج أمن الشبكات وإدارة المخاطر',
    },
    estimatedMinutes: 18,
    overview: {
      fr: 'L’information est devenue une ressource stratégique et le patrimoine essentiel de toute organisation. Ce premier chapitre pose les fondations indispensables pour comprendre les faiblesses naturelles des réseaux, les cinq services de sécurité normalisés (X.800), la distinction entre attaques passives et actives, les mécanismes de protection et la gestion méthodique des risques.',
      ar: 'أصبحت المعلومة مورداً استراتيجياً ورأس مال أساسياً لكل مؤسسة. يضع هذا الفصل الأول الأسس الضرورية لفهم نقاط الضعف الطبيعية في الشبكات، وخدمات الأمن الخمس القياسية (X.800)، والفرق بين الهجمات السلبية والنشطة، وآليات الحماية، والإدارة المنهجية للمخاطر.',
    },
    sections: [
      {
        id: 'ch1-s1',
        chapterId: 'ch1',
        number: '1.1',
        title: {
          fr: 'L’importance de la sécurité et les limites natives des réseaux',
          ar: 'أهمية أمن المعلومات وحدود الشبكات الأساسية',
        },
        summary: {
          fr: 'Les protocoles réseaux historiques ont été conçus pour connecter rapidement les machines, non pour les protéger.',
          ar: 'صُممت بروتوكولات الشبكات التاريخية لتسهيل الاتصال السريع بين الأجهزة وليس لحمايتها.',
        },
        paragraphs: [
          {
            fr: 'Dans un réseau Ethernet, les trames circulent en mode dit « promiscuous » : une carte réseau malveillante peut écouter tout le trafic passant sur le segment local. De même, la suite TCP/IP envoie nativement les données en clair (lisibles par tout observateur intermédiaire), et l’adresse IP source peut être falsifiée (« spoofing »).',
            ar: 'في شبكة الإيثرنت (Ethernet)، تمر البيانات في نمط يسمح لبطاقة شبكة متطفلة بالتنصت على جميع الحزم المارة محلياً (promiscuous). وبالمثل، يُرسل بروتوكول TCP/IP البيانات أصلاً بشكل مكشوف (في النص الواضح)، كما يمكن تزوير عنوان IP الخاص بالمُرسل (IP spoofing).',
          },
          {
            fr: 'Face à des menaces variées — erreurs humaines, employés malhonnêtes ou intrusions externes — une faille peut entraîner le vol de données confidentielles, des pertes financières par transactions erronées et une perte durable de confiance des clients. La sécurité informatique repose donc sur trois piliers chronologiques : la Prévention, la Détection et la Réaction.',
            ar: 'أمام التهديدات المتنوعة — مثل الأخطاء البشرية، أو الموظفين غير النزهاء، أو الاختراقات الخارجية — قد يؤدي أي خلل إلى سرقة بيانات سرية وخسائر مالية وفقدان ثقة العملاء. لذلك يقوم أمن المعلومات على ثلاث ركائز متتابعة: الوقاية (الاستباق)، الكشف (الرصد)، وردّ الفعل (الاستجابة والتعافي).',
          },
        ],
        analogy: {
          title: {
            fr: 'Analogie de la carte postale et de la serrure',
            ar: 'تشبيه البطاقة البريدية وقفل المنزل',
          },
          explanation: {
            fr: 'Envoyer un message TCP/IP non protégé revient à poster une carte postale sans enveloppe : chaque employé du centre de tri peut la lire, la recopier ou écrire un faux nom d’expéditeur au dos. La sécurité informatique ajoute l’enveloppe scellée (prévention), la caméra d’entrée (détection) et la procédure d’intervention si une vitre est brisée (réaction).',
            ar: 'إرسال رسالة عبر TCP/IP دون حماية يشبه إرسال بطاقة بريدية مكشوفة بلا ظرف: كل من يمرّ بها يستطيع قراءتها أو نسخها أو كتابة اسم مُرسل مزوّر. يضيف أمن المعلومات الظرف المختوم (الوقاية)، وكاميرا المراقبة (الكشف)، وخطة إصلاح الضرر عند وقوع حادث (ردّ الفعل).',
          },
        },
        points: [
          {
            label: { fr: 'Prévention', ar: 'الوقاية (Prévention)' },
            detail: {
              fr: 'Mesures prises en amont pour empêcher les biens et actifs d’être attaqués (chiffrement, pare-feu, contrôle d’accès).',
              ar: 'إجراءات استباقية لمنع مهاجمة الأصول والموارد مثل التشفير وجدران الحماية وضبط الصلاحيات.',
            },
          },
          {
            label: { fr: 'Détection', ar: 'الكشف (Détection)' },
            detail: {
              fr: 'Mécanismes permettant d’identifier quand, comment et par qui un actif a été compromis (systèmes de détection d’intrusion, journaux).',
              ar: 'آليات ترصد متى وكيف ومن قام بالإضرار بأحد الأصول مثل أنظمة كشف التسلل وسجلات المراقبة.',
            },
          },
          {
            label: { fr: 'Réaction', ar: 'ردّ الفعل والتعافي (Réaction)' },
            detail: {
              fr: 'Actions déclenchées après un incident afin de restaurer les systèmes et réduire l’impact global (sauvegardes, confinement).',
              ar: 'إجراءات تُنفَّذ بعد وقوع الحادث لاستعادة الأنظمة وتقليل الأضرار مثل النسخ الاحتياطي وعزل الأجهزة المصابة.',
            },
          },
        ],
        memorizationTip: {
          fr: 'Retenez la trilogie temporelle P-D-R : Avant (Prévenir), Pendant (Détecter), Après (Réagir).',
          ar: 'احفظ الثلاثية الزمنية: قبل الهجوم (وقاية)، أثناءه (كشف)، بعده (استجابة وتعافٍ).',
        },
      },
      {
        id: 'ch1-s2',
        chapterId: 'ch1',
        number: '1.2',
        title: {
          fr: 'Vocabulaire fondamental : intrus, menace, vulnérabilité et attaque',
          ar: 'المصطلحات الأساسية: المتسلل، التهديد، الثغرة والهجوم',
        },
        summary: {
          fr: 'Distinguer précisément la cause (menace), la faiblesse (vulnérabilité) et l’événement concret (attaque).',
          ar: 'التمييز الدقيق بين السبب المحتمل (التهديد)، ونقطة الضعف (الثغرة)، والحدث الفعلي (الهجوم).',
        },
        points: [
          {
            label: { fr: 'Intrus (Intruder / Cracker)', ar: 'المتسلل (Intruder / Cracker)' },
            detail: {
              fr: 'Entité responsable d’une attaque, capable d’accéder illicitement aux ressources d’une victime, de manipuler les machines ou de casser les mots de passe (cas spécifique du cracker).',
              ar: 'الجهة المسؤولة عن تنفيذ الهجوم والوصول غير المصرح به إلى موارد الضحية أو التلاعب بالأنظمة أو كسر كلمات المرور (Cracker).',
            },
          },
          {
            label: { fr: 'Menace (Threat)', ar: 'التهديد (Threat)' },
            detail: {
              fr: 'Signe annonciateur d’un danger potentiel (personne, objet ou événement) pouvant nuire à la confidentialité, l’intégrité ou la disponibilité. Ex. : un virus circulant sur le réseau local, ou un programme épuisant le CPU.',
              ar: 'مؤشر على خطر محتمل (شخص أو برنامج أو حادثة) قد يمسّ السرية أو السلامة أو الإتاحة، مثل وجود فيروس في الشبكة المحلية أو برنامج يستنزف الذاكرة.',
            },
          },
          {
            label: { fr: 'Vulnérabilité (Vulnerability)', ar: 'الثغرة الأمنية (Vulnerability)' },
            detail: {
              fr: 'Faille ou bug exploitable pour obtenir un accès illicite ou des privilèges supérieurs à la normale. Ex. : mots de passe faibles ou comptes non protégés.',
              ar: 'خلل أو خطأ برمجي أو إداري يمكن استغلاله للحصول على وصول غير مشروع أو صلاحيات أعلى، مثل كلمات المرور الضعيفة أو الحسابات بلا حماية.',
            },
          },
          {
            label: { fr: 'Attaque de sécurité', ar: 'الهجوم الأمني (Attack)' },
            detail: {
              fr: 'Concrétisation réelle d’une menace qui exploite une vulnérabilité pour compromettre les données d’une organisation.',
              ar: 'التحقق الفعلي للتهديد عبر استغلال ثغرة أمنية لإلحاق الضرر ببيانات المؤسسة أو خدماتها.',
            },
          },
        ],
        analogy: {
          title: {
            fr: 'Analogie de la fenêtre ouverte',
            ar: 'تشبيه النافذة المفتوحة',
          },
          explanation: {
            fr: 'La fenêtre laissée entrouverte au rez-de-chaussée est la vulnérabilité. Le cambrioleur qui rôde dans la rue représente la menace (et l’intrus). Le moment où il franchit la fenêtre pour prendre un objet est l’attaque. Le verrou solide et l’alarme constituent les mécanismes de sécurité.',
            ar: 'النافذة المفتوحة في الطابق الأرضي هي «الثغرة»، واللص الذي يراقب الشارع هو «التهديد / المتسلل»، ولحظة دخوله وسرقته هي «الهجوم»، أما القفل المتين وجهاز الإنذار فهما «آليات الأمن».',
          },
        },
        diagram: {
          id: 'ch1-risk-model',
          title: {
            fr: 'Modèle de relation entre Biens, Vulnérabilités, Menaces et Risque',
            ar: 'نموذج العلاقة بين الأصول والثغرات والتهديدات والمخاطر',
          },
          caption: {
            fr: 'Schéma conceptuel issu de la gestion de risque (Chapitre I, diapositive 29).',
            ar: 'مخطط مفاهيمي يوضّح كيفية تولّد الخطر واختيار التدابير المضادة.',
          },
          code: `flowchart TD
    B["Biens / Actifs (الأصول)<br/>Matériel · Logiciel · Données · Personnes"]
    V["Vulnérabilités (الثغرات)<br/>Failles · Mots de passe faibles"]
    M["Menaces (التهديدات)<br/>Virus · Intrus · Pannes"]
    R["Risque (الخطر)<br/>Probabilité × Impact"]
    C["Contre-mesures (التدابير المضادة)<br/>Cryptage · Pare-feu · Politique"]

    B --> R
    V --> R
    M --> R
    R --> C`,
        },
      },
      {
        id: 'ch1-s3',
        chapterId: 'ch1',
        number: '1.3',
        title: {
          fr: 'Les cinq services de sécurité normalisés (X.800 / OSI)',
          ar: 'خدمات الأمن الخمس القياسية وفق معيار X.800',
        },
        summary: {
          fr: 'La norme X.800 transpose dans le monde numérique les garanties des documents physiques : signature, confidentialité, date et certification.',
          ar: 'ينقل معيار X.800 ضمانات الوثائق الورقية إلى العالم الرقمي: التوقيع، السرية، التاريخ، والتوثيق.',
        },
        table: {
          caption: {
            fr: 'Synthèse des 5 catégories de services X.800',
            ar: 'ملخص الفئات الخمس لخدمات الأمن حسب معيار X.800',
          },
          headers: [
            { fr: 'Service', ar: 'الخدمة' },
            { fr: 'Garantie apportée', ar: 'الضمان المقدم' },
            { fr: 'Techniques courantes', ar: 'التقنيات المستخدمة' },
          ],
          rows: [
            [
              { fr: 'Authentification', ar: 'المصادقة' },
              {
                fr: 'Confirme l’identité des entités communicantes et l’origine réelle du message.',
                ar: 'التأكد من الهوية الحقيقية للمُرسل والأطراف المشاركة في الاتصال.',
              },
              {
                fr: 'Mots de passe, PIN, chiffrement, signature numérique.',
                ar: 'كلمات المرور، رمز PIN، التشفير، التوقيع الرقمي.',
              },
            ],
            [
              { fr: 'Contrôle d’accès', ar: 'ضبط الوصول' },
              {
                fr: 'Détermine qui a droit d’accéder à une ressource, sous quelles conditions et pour quelles actions.',
                ar: 'تحديد من يحق له الوصول إلى المورد وتحت أي شروط وما هي العمليات المسموح بها.',
              },
              {
                fr: 'Listes de droits, rôles, politiques de sécurité.',
                ar: 'قوائم الصلاحيات، الأدوار، سياسات الأمن.',
              },
            ],
            [
              { fr: 'Confidentialité', ar: 'السرية' },
              {
                fr: 'Protège les données contre les écoutes passives et l’analyse de trafic (tout le flux ou un bloc précis).',
                ar: 'حماية البيانات من الاطلاع غير المصرح به وتحليل حركة البيانات.',
              },
              {
                fr: 'Chiffrement symétrique et asymétrique, traffic padding.',
                ar: 'التشفير المتماثل وغير المتماثل، حشو حركة البيانات.',
              },
            ],
            [
              { fr: 'Intégrité', ar: 'السلامة (التكامل)' },
              {
                fr: 'Détecte toute modification, duplication, suppression, insertion, rejeu ou réordonnancement.',
                ar: 'اكتشاف أي تعديل أو حذف أو تكرار أو إدخال أو إعادة ترتيب للبيانات.',
              },
              {
                fr: 'Hachage, signature numérique, contrôles d’intégrité.',
                ar: 'دوال التجزئة (Hash)، التوقيع الرقمي، آليات التحقق.',
              },
            ],
            [
              { fr: 'Non-répudiation', ar: 'عدم الإنكار' },
              {
                fr: 'Empêche l’émetteur (envoi) ou le récepteur (réception) de nier sa participation à l’échange.',
                ar: 'منع المُرسل أو المُستقبل من إنكار إرسال الرسالة أو استلامها.',
              },
              {
                fr: 'Signature électronique, horodatage, notarisation.',
                ar: 'التوقيع الإلكتروني، الختم الزمني، التوثيق عبر طرف ثالث.',
              },
            ],
          ],
        },
        callout: {
          tone: 'insight',
          title: {
            fr: 'Inclusion hiérarchique clé (Intégrité ⊂ Authentification ⊂ Non-répudiation)',
            ar: 'التدرج المنطقي للخدمات: السلامة ← المصادقة ← عدم الإنكار',
          },
          body: {
            fr: 'Comme illustré dans le cours (diapositive 17), l’intégrité se trouve au cœur du dispositif. L’authentification l’englobe (identifier l’auteur d’un message altéré n’a pas de sens), et la non-répudiation englobe les deux (prouver de façon opposable qui a envoyé exactement quel message intact).',
            ar: 'تقع السلامة في المركز، وتشملها المصادقة (فلا معنى لإثبات هوية مرسل لرسالة تم تعديلها)، ويشملهما معاً عدم الإنكار الذي يقدّم دليلاً قانونياً وتقنياً لا يُدحض على أن شخصاً محدداً أرسل محتوى سليماً ومحدداً.',
          },
        },
      },
      {
        id: 'ch1-s4',
        chapterId: 'ch1',
        number: '1.4',
        title: {
          fr: 'Classification des attaques : passives, actives et les quatre actions',
          ar: 'تصنيف الهجمات: السلبية والنشطة والأنواع الأربعة الأساسية',
        },
        summary: {
          fr: 'Les normes X.800 et RFC 2828 séparent les attaques qui observent en silence de celles qui altèrent le système.',
          ar: 'يفصل معيارا X.800 و RFC 2828 بين الهجمات التي تراقب بصمت وتلك التي تغيّر البيانات أو تعطل الخدمة.',
        },
        diagram: {
          id: 'ch1-attacks-taxonomy',
          title: {
            fr: 'Taxonomie des attaques de sécurité (X.800 / RFC 2828)',
            ar: 'تصنيف الهجمات الأمنية (X.800 / RFC 2828)',
          },
          caption: {
            fr: 'Les attaques passives sont difficiles à détecter mais simples à prévenir par chiffrement ; les actives sont plus visibles mais plus difficiles à bloquer.',
            ar: 'الهجمات السلبية يصعب كشفها ويسهل منعها بالتشفير، أما الهجمات النشطة فيمكن رصدها لكنها أكثر خطورة على تشغيل النظام.',
          },
          code: `flowchart LR
    A["Attaques de sécurité<br/>(الهجمات الأمنية)"]
    A --> P["Passives (سلبية)<br/>Aucune altération"]
    A --> Ac["Actives (نشطة)<br/>Modification ou blocage"]

    P --> P1["Interception (اعتراض / تنصت)<br/>Lecture du contenu"]
    P --> P2["Analyse de trafic (تحليل الحركة)<br/>Fréquence, taille, identités"]

    Ac --> A1["Mascarade (انتحال هوية)"]
    Ac --> A2["Rejeu / Replay (إعادة الإرسال)"]
    Ac --> A3["Fabrication (تزوير واختلاق)"]
    Ac --> A4["Modification (تعديل وتخريب)"]
    Ac --> A5["Déni de service / DoS (حجب الخدمة)"]`,
        },
        points: [
          {
            label: { fr: 'Interruption (Disponibilité)', ar: 'المقاطعة (Interruption)' },
            detail: {
              fr: 'La ligne de communication est coupée : le message n’atteint jamais sa destination (ex. : coupure réseau, surcharge DoS).',
              ar: 'قطع قناة الاتصال أو إتلاف المورد بحيث لا تصل الرسالة أو تتعطل الخدمة (مثل هجوم حجب الخدمة).',
            },
          },
          {
            label: { fr: 'Interception (Confidentialité)', ar: 'الاعتراض (Interception)' },
            detail: {
              fr: 'Un tiers lit une copie du flux sans bloquer la transmission ni laisser de trace visible.',
              ar: 'استراق النظر أو نسخ البيانات أثناء مرورها دون إيقافها ودون ترك أثر واضح.',
            },
          },
          {
            label: { fr: 'Modification (Intégrité)', ar: 'التعديل (Modification)' },
            detail: {
              fr: 'L’attaquant s’intercale, intercepte le message, altère son contenu (ou son ordre), puis le retransmet.',
              ar: 'يعترض المهاجم الرسالة ويغيّر محتواها أو ترتيبها ثم يعيد توجيهها إلى المُستقبل.',
            },
          },
          {
            label: { fr: 'Fabrication (Authenticité)', ar: 'الاختلاق والتزوير (Fabrication)' },
            detail: {
              fr: 'L’intrus crée de toutes pièces un faux message et l’injecte en se faisant passer pour un expéditeur légitime.',
              ar: 'إنشاء رسالة مزوّرة بالكامل وحقنها في الشبكة بانتحال صفة مُرسل شرعي.',
            },
          },
        ],
      },
      {
        id: 'ch1-s5',
        chapterId: 'ch1',
        number: '1.5',
        title: {
          fr: 'Mécanismes de sécurité, couches de protocoles et modèle réseau',
          ar: 'آليات الأمن، طبقات البروتوكولات ونموذج أمن الشبكات',
        },
        summary: {
          fr: 'Combiner mécanismes cryptographiques et non cryptographiques à plusieurs couches du modèle réseau.',
          ar: 'الجمع بين الآليات التشفيرية وغير التشفيرية عبر عدة طبقات من الشبكة لتحقيق دفاع متكامل.',
        },
        image: {
          src: '/src/assets/images/illus_network_security_layers_1798571130363.jpg',
          alt: 'Illustration isométrique des trois couches de sécurité réseau : Application, Transport et IP',
          caption: {
            fr: 'Défense en profondeur : la sécurité de bout en bout est plus simple dans les couches supérieures (logiciel), tandis que les couches basses s’appuient souvent sur le matériel.',
            ar: 'الدفاع متعدد الطبقات: الأمن من طرف إلى طرف أسهل في الطبقات العليا (برمجياً)، بينما تعتمد الطبقات السفلى غالباً على العتاد.',
          },
          aspect: '16/9',
        },
        points: [
          {
            label: { fr: 'Mécanismes cryptographiques', ar: 'آليات تشفيرية' },
            detail: {
              fr: 'Cryptage (transformation inintelligible), signature numérique, échange d’authentification, notarisation (tiers de confiance) et horodatage (timestamping).',
              ar: 'التشفير، التوقيع الرقمي، تبادل المصادقة، التوثيق عبر طرف ثالث موثوق، والختم الزمني.',
            },
          },
          {
            label: { fr: 'Mécanismes non cryptographiques', ar: 'آليات غير تشفيرية' },
            detail: {
              fr: 'Traffic Padding (insertion de bits factices pour tromper l’analyse de trafic), systèmes de détection d’intrusion (IDS) et pare-feu (Firewalls).',
              ar: 'حشو البيانات (إضافة بتّات وهمية لتضليل تحليل الحركة)، أنظمة كشف التسلل، وجدران الحماية.',
            },
          },
          {
            label: { fr: 'Couches protocolaires', ar: 'البروتوكولات حسب الطبقات' },
            detail: {
              fr: 'Couche Application : PGP, PEM (courrier sécurisé). Couche Transport : SSH, SSL/TLS. Couche IP : AH (Authentication Header) et ESP (Encapsulating Security Payload).',
              ar: 'طبقة التطبيق: PGP و PEM. طبقة النقل: SSH و SSL. طبقة الشبكة IP: ترويسة المصادقة AH وتغليف الحمولة ESP.',
            },
          },
        ],
        diagram: {
          id: 'ch1-network-model',
          title: {
            fr: 'Modèle général de sécurité réseau',
            ar: 'النموذج العام لأمن الشبكات',
          },
          caption: {
            fr: 'L’expéditeur et le destinataire s’appuient sur des informations secrètes et une autorité de confiance face à un adversaire sur le canal.',
            ar: 'يعتمد المُرسل والمُستقبل على معلومات سرية وسلطة موثوقة لمواجهة الخصم الموجود على قناة الاتصال.',
          },
          code: `flowchart LR
    T["Autorité de confiance<br/>(سلطة موثوقة)"]
    S["Expéditeur (المُرسل)<br/>Message clair"] --> E["Transformation<br/>de sécurité"]
    K1["Informations secrètes"] --> E
    E --> C["Canal d'information<br/>(Message sécurisé)"]
    C --> D["Transformation<br/>de sécurité"]
    K2["Informations secrètes"] --> D
    D --> R["Destination (المُستقبل)<br/>Message clair"]
    Adv["Adversaire (الخصم)"] <--> C
    T -.-> S
    T -.-> R
    T -.-> C`,
        },
      },
      {
        id: 'ch1-s6',
        chapterId: 'ch1',
        number: '1.6',
        title: {
          fr: 'Politique de sécurité et panorama des attaques réelles',
          ar: 'السياسة الأمنية وأمثلة واقعية على الهجمات',
        },
        summary: {
          fr: 'Une politique de sécurité fixe les règles permises et interdites face à des menaces en forte croissance (rançongiciels, phishing, DDoS, fuites).',
          ar: 'تحدّد السياسة الأمنية القواعد المسموح بها والممنوعة لمواجهة تهديدات متنامية مثل الفدية والتصيد وحجب الخدمة وتسرب البيانات.',
        },
        table: {
          caption: {
            fr: 'Chiffres clés et mécanismes des grandes attaques (données du cours)',
            ar: 'الأرقام المرجعية وآليات أشهر الهجمات الواقعية (من محتوى الدرس)',
          },
          headers: [
            { fr: 'Type d’attaque', ar: 'نوع الهجوم' },
            { fr: 'Mode opératoire', ar: 'آلية العمل' },
            { fr: 'Repères chiffrés cités', ar: 'إحصائيات مرجعية مذكورة' },
          ],
          rows: [
            [
              { fr: 'Ransomware (Rançongiciel)', ar: 'برامج الفدية' },
              {
                fr: 'Caché dans une pièce jointe, chiffre les fichiers locaux et partagés puis exige une rançon.',
                ar: 'يختبئ في مرفق، يشفّر الملفات المحلية والمشتركة ويطلب فدية لفك التشفير.',
              },
              {
                fr: '192 attaques ANSSI en 2020 (vs 54 en 2019) · Rançon moyenne : 11 000 € → 130 000 €.',
                ar: '192 هجوماً في 2020 مقابل 54 في 2019 · متوسط الفدية: ارتفع من 11,000€ إلى 130,000€.',
              },
            ],
            [
              { fr: 'Phishing (Hameçonnage)', ar: 'التصيد الاحتيالي' },
              {
                fr: 'Courriels usurpant des logos officiels pour voler des mots de passe ou installer un malware.',
                ar: 'رسائل بريد تنتحل شعارات رسمية لسرقة كلمات المرور أو تثبيت برمجيات خبيثة.',
              },
              {
                fr: 'Taux de réussite estimé entre 12 % et 25 % (étude Google).',
                ar: 'معدل نجاح يتراوح بين 12% و25% (وفق دراسة Google).',
              },
            ],
            [
              { fr: 'Attaque DDoS', ar: 'هجوم حجب الخدمة الموزّع' },
              {
                fr: 'Inonde simultanément une cible de Gigabit/s de requêtes pour la rendre inaccessible.',
                ar: 'إغراق الهدف بطلبات اتصال متزامنة تصل إلى غيغابت/ثانية لشلّ الخدمة.',
              },
              {
                fr: '5,4 millions d’attaques au S1 2021 (+11 % vs 2020, Netscout).',
                ar: '5.4 مليون هجوم في النصف الأول من 2021 (+11% مقارنة بـ 2020).',
              },
            ],
            [
              { fr: 'Fuite de données', ar: 'تسرب البيانات' },
              {
                fr: 'Externe (infiltration) ou interne (employé malveillant via clé USB ou simple négligence).',
                ar: 'خارجي (اختراق) أو داخلي (موظف متعمّد عبر USB أو بسبب الإهمال).',
              },
              {
                fr: 'Cyberattaques +255 % en 2020 · Violations +20 % · 20M patients / 120 hôpitaux.',
                ar: 'ارتفاع الهجمات +255% في 2020 · الخروقات +20% · 20 مليون مريض و120 مستشفى.',
              },
            ],
          ],
        },
        memorizationTip: {
          fr: 'Une politique de sécurité est partiellement automatisée, mais elle implique toujours tous les humains de l’organisation.',
          ar: 'السياسة الأمنية تُؤتمت جزئياً، لكن نجاحها يعتمد أساساً على وعي والتزام جميع أفراد المؤسسة.',
        },
      },
    ],
  },
  {
    id: 'ch2-1',
    order: 2,
    code: 'Chapitre II.1',
    sourcePdf: 'chapitre_2_1_chiff_classq_68fe1342.pdf',
    title: {
      fr: 'Cryptographie et chiffrement classique',
      ar: 'علم التشفير وخوارزميات التشفير الكلاسيكية',
    },
    subtitle: {
      fr: 'Définition d’un crypto-système, cryptanalyse, César, substitution simple, carré de Polybe et Vigenère',
      ar: 'تعريف نظام التشفير، تحليل الشيفرات، قيصر، الاستبدال البسيط، مربع بوليبيوس وفيجينير',
    },
    estimatedMinutes: 16,
    overview: {
      fr: 'La cryptographie est la science mathématique qui transforme un message lisible afin de garantir la confidentialité, l’intégrité, l’authentification et la non-répudiation. Ce module étudie sa formalisation (le 5-uplet), les méthodes d’attaque (cryptanalyse) et l’évolution progressive des chiffres historiques de César à Vigenère.',
      ar: 'التشفير هو العلم الرياضي الذي يحوّل النص الواضح لضمان السرية والسلامة والمصادقة وعدم الإنكار. يتناول هذا الفصل التعريف الرياضي لنظام التشفير، وأساليب كسر الشيفرات، والتطور التاريخي من شيفرة قيصر البسيطة إلى شيفرة فيجينير متعددة الأبجديات.',
    },
    sections: [
      {
        id: 'ch2-1-s1',
        chapterId: 'ch2-1',
        number: '2.1.1',
        title: {
          fr: 'Définition formelle d’un crypto-système et cryptanalyse',
          ar: 'التعريف الرسمي لنظام التشفير وتحليل الشيفرات',
        },
        summary: {
          fr: 'Tout système cryptographique repose sur cinq composantes mathématiques strictes : (P, C, K, E, D).',
          ar: 'يعتمد كل نظام تشفير على خمسة عناصر رياضية مترابطة هي: (P, C, K, E, D).',
        },
        formula: {
          expression: '(P, C, K, E, D)   avec   d_k(e_k(x)) = x   pour tout x ∈ P',
          caption: {
            fr: 'Condition fondamentale d’inversibilité : déchiffrer un message chiffré avec la bonne clé restitue exactement le message original.',
            ar: 'شرط العكسية الأساسي: فك التشفير باستخدام المفتاح الصحيح يُعيد الرسالة الأصلية بدقة تامة.',
          },
          breakdown: [
            { fr: 'P : ensemble fini des textes clairs (Plaintext).', ar: 'P: مجموعة النصوص الواضحة (Plaintext).' },
            { fr: 'C : ensemble fini des textes chiffrés (Ciphertext).', ar: 'C: مجموعة النصوص المشفّرة (Ciphertext).' },
            { fr: 'K : espace fini des clés possibles (Key space), qui doit être immense contre la force brute.', ar: 'K: فضاء المفاتيح الممكنة، ويجب أن يكون شاسعاً لمقاومة الهجوم الشامل (Brute-force).' },
            { fr: 'E et D : familles de fonctions de chiffrement e_k : P → C et de déchiffrement d_k : C → P.', ar: 'E و D: دوال التشفير وفك التشفير المرتبطة بكل مفتاح k.' },
          ],
        },
        diagram: {
          id: 'ch2-1-cryptosystem',
          title: {
            fr: 'Flux formel d’un crypto-système (P, C, K, E, D)',
            ar: 'التدفق الرسمي لنظام التشفير (P, C, K, E, D)',
          },
          caption: {
            fr: 'La cryptanalyse cherche à retrouver x ou k en observant C sans posséder la clé secrète.',
            ar: 'يسعى تحليل الشيفرات (Cryptanalyse) إلى استرجاع النص الواضح أو المفتاح دون معرفة المفتاح السري.',
          },
          code: `flowchart LR
    P["Texte clair x ∈ P"] --> E["Fonction e_k (E)"]
    K["Clé k ∈ K"] --> E
    E --> C["Texte chiffré y ∈ C"]
    C --> D["Fonction d_k (D)"]
    K2["Clé k ∈ K"] --> D
    D --> P2["Texte clair x ∈ P"]
    C -. "Observation (sans k)" .-> A["Cryptanalyste<br/>Objectif : trouver x ou k"]`,
        },
        points: [
          {
            label: { fr: 'Texte chiffré uniquement', ar: 'النص المشفّر فقط (Ciphertext-only)' },
            detail: {
              fr: 'L’intrus ne connaît que l’algorithme E et le message chiffré C.',
              ar: 'يعرف المهاجم الخوارزمية E والنص المشفّر C فقط.',
            },
          },
          {
            label: { fr: 'Texte clair connu', ar: 'النص الواضح المعروف (Known-plaintext)' },
            detail: {
              fr: 'L’intrus possède en plus quelques paires (texte clair / texte chiffré) produites avec la même clé K.',
              ar: 'يمتلك المهاجم بعض الأزواج (نص واضح / نص مشفّر) تم إنتاجها بنفس المفتاح K.',
            },
          },
          {
            label: { fr: 'Texte clair choisi', ar: 'النص الواضح المختار (Chosen-plaintext)' },
            detail: {
              fr: 'Cas le plus puissant : l’intrus peut choisir lui-même des textes clairs P et observer leur version chiffrée.',
              ar: 'الأخطر على الإطلاق: يستطيع المهاجم اختيار نصوص واضحة بنفسه ومراقبة ناتج تشفيرها.',
            },
          },
        ],
      },
      {
        id: 'ch2-1-s2',
        chapterId: 'ch2-1',
        number: '2.1.2',
        title: {
          fr: 'Chiffre de César et faiblesse de la recherche exhaustive',
          ar: 'شيفرة قيصر وضعفها أمام التجربة الشاملة',
        },
        summary: {
          fr: 'Décaler toutes les lettres de l’alphabet d’un pas fixe (ex. 3 crans) offre trop peu de clés pour résister.',
          ar: 'إزاحة جميع حروف الأبجدية بمقدار ثابت (مثل 3 خانات) توفر عدداً ضئيلاً جداً من المفاتيح.',
        },
        analogy: {
          title: {
            fr: 'Analogie de la bague à combinaison',
            ar: 'تشبيه القفل الدوّار البسيط',
          },
          explanation: {
            fr: 'Le chiffre de César équivaut à un cadenas qui ne possède que 26 positions possibles. Un attaquant n’a même pas besoin de mathématiques complexes : il tourne simplement la roue 1, 2, 3… jusqu’à reconnaître des mots français lisibles.',
            ar: 'شيفرة قيصر تشبه قفلاً برقم واحد من 26 احتمالاً فقط؛ لا يحتاج المهاجم لأي عبقريّة، بل يجرّب الإزاحة تلو الأخرى حتى تظهر له كلمات مفهومة.',
          },
        },
        example: {
          title: {
            fr: 'Exemples officiels du cours (décalages 3 et 13)',
            ar: 'أمثلة الدرس الرسمية (إزاحة 3 وإزاحة 13)',
          },
          steps: [
            {
              fr: 'Décalage +3 : A→D, B→E, C→F… Le message clair « AVE CAESAR » devient « DYH FDHVDU ».',
              ar: 'بإزاحة +3: تتحول AVE CAESAR إلى النص المشفّر DYH FDHVDU.',
            },
            {
              fr: 'Attaque par force brute sur « FAGEMYREMPURZV_EMZR_R FMNMDAZR » : au décalage 13, le texte clair apparaît immédiatement.',
              ar: 'عند تجربة الإزاحات على الرسالة المعترضة، تظهر الجملة الواضحة فوراً عند الإزاحة 13.',
            },
          ],
          result: 'Décalage 13 → TOUS_LES_CHEMINS_MENENT_A_ROME',
        },
      },
      {
        id: 'ch2-1-s3',
        chapterId: 'ch2-1',
        number: '2.1.3',
        title: {
          fr: 'Substitution mono-alphabétique et analyse de fréquences',
          ar: 'الاستبدال أحادي الأبجدية وتحليل التكرار الإحصائي',
        },
        summary: {
          fr: 'Même avec 27! possibilités (≈ 10²⁸), remplacer chaque lettre de façon fixe trahit la signature statistique de la langue.',
          ar: 'رغم وجود 27! احتمالاً، فإن استبدال كل حرف بحرف ثابت يحافظ على البصمة الإحصائية للغة ويكشف الرسالة.',
        },
        paragraphs: [
          {
            fr: 'On pourrait croire qu’un alphabet désordonné (27! = 10 888 869 450 418 352 160 768 000 000 clés) est inviolable. Pourtant, chaque lettre étant toujours remplacée par le même symbole, la lettre la plus fréquente du français (l’espace « _ » à 19,3 %, puis « E » à 13,9 %) reste la plus fréquente dans le cryptogramme.',
            ar: 'قد يبدو أن 27! ترتيباً مختلفاً للأبجدية عدد مستحيل الكسر. لكن لأن كل حرف يُستبدل دائماً بالرمز نفسه، يبقى الرمز الأكثر تكراراً في النص المشفّر مطابقاً لأكثر الحروف شيوعاً في اللغة (المسافة 19.3% ثم حرف E بنسبة 13.9% في الفرنسية).',
          },
        ],
        visualizer: 'frequency-chart',
        memorizationTip: {
          fr: 'Un espace des clés gigantesque ne garantit pas la sécurité si la structure statistique de la langue reste intacte.',
          ar: 'كِبَر عدد المفاتيح وحده لا يضمن الأمان إذا بقيت الأنماط الإحصائية للغة ظاهرة في النص المشفّر.',
        },
      },
      {
        id: 'ch2-1-s4',
        chapterId: 'ch2-1',
        number: '2.1.4',
        title: {
          fr: 'Carré de Polybe et chiffre poly-alphabétique de Vigenère',
          ar: 'مربع بوليبيوس وشيفرة فيجينير متعددة الأبجديات',
        },
        summary: {
          fr: 'Polybe transforme les lettres en coordonnées numériques 5×5 ; Vigenère brise l’analyse de fréquences simple grâce à un mot clef répété.',
          ar: 'يحوّل مربع بوليبيوس الحروف إلى إحداثيات رقمية (5×5)، بينما تكسر شيفرة فيجينير تحليل التكرار البسيط باستخدام كلمة مفتاحية متكررة.',
        },
        paragraphs: [
          {
            fr: 'Dans le carré de Polybe (5×5, où I et J partagent la case 24), chaque lettre devient un couple (ligne, colonne) : L→31, O→34, A→11. Dans le chiffre de Vigenère, on répète un mot clef (ex. « ECSECSECSE » ou « MATHWEB ») sous le message et on applique « chiffré = clair + clef ». Ainsi, la lettre E peut être codée en I, A, Q ou E selon sa position : l’analyse statistique simple devient inopérante.',
            ar: 'في مربع بوليبيوس (5×5 مع جمع I و J في الخانة 24)، يتحوّل كل حرف إلى رقميْن (سطر ثم عمود). أما في فيجينير، فنكرر كلمة مفتاحية تحت النص ونجمع الحرفين (المشفّر = الواضح + المفتاح)، فيتحول الحرف الواحد (مثل E) إلى عدة حروف مختلفة حسب موقعه، ما يُفشل تحليل التكرار البسيط.',
          },
        ],
        visualizer: 'polybe-vigenere',
      },
    ],
  },
  {
    id: 'ch2-2',
    order: 3,
    code: 'Chapitre II.2',
    sourcePdf: 'chapitre_2_2_chiff_sym_modes_62b16413.pdf',
    title: {
      fr: 'Chiffrement symétrique et modes opératoires',
      ar: 'التشفير المتماثل وأنماط التشغيل (ECB و CBC)',
    },
    subtitle: {
      fr: 'Clé secrète partagée, chiffrement par flux (Stream) vs par bloc (Block), vulnérabilité visuelle d’ECB et robustesse de CBC',
      ar: 'المفتاح السري المشترك، التشفير بالتدفق مقابل الكتل، ثغرة ECB البصرية وقوة ربط الكتل CBC',
    },
    estimatedMinutes: 14,
    overview: {
      fr: 'Dans la cryptographie symétrique, l’émetteur (Alice) et le récepteur (Bob) partagent la même clé secrète transmise par un canal sûr. Ce module compare les approches par flux continu (temps réel) et par blocs fixes, puis démontre visuellement pourquoi le mode ECB divulgue la structure des données alors que le mode CBC les masque.',
      ar: 'في التشفير المتماثل، يتشارك المُرسل والمُستقبل نفس المفتاح السري المنقول عبر قناة آمنة. يقارن هذا الفصل بين التشفير بالتدفق المستمر (الزمن الحقيقي) والتشفير بالكتل الثابتة، ثم يوضّح بصرياً لماذا يكشف نمط ECB بنية البيانات بينما يخفيها نمط CBC.',
    },
    sections: [
      {
        id: 'ch2-2-s1',
        chapterId: 'ch2-2',
        number: '2.2.1',
        title: {
          fr: 'Principe du chiffrement symétrique : une seule clé secrète',
          ar: 'مبدأ التشفير المتماثل: مفتاح سري واحد',
        },
        summary: {
          fr: 'Très rapide et efficace pour de gros volumes, mais exige un échange préalable sécurisé de la clé.',
          ar: 'سريع جداً ومناسب للبيانات الكبيرة، لكنه يتطلب قناة آمنة مسبقاً لمشاركة المفتاح السري.',
        },
        image: {
          src: '/src/assets/images/illus_symmetric_vs_asymmetric_1798571131012.jpg',
          alt: 'Comparaison visuelle entre une clé unique symétrique et la paire cadenas public / clé privée asymétrique',
          caption: {
            fr: 'À gauche : la cryptographie symétrique utilise la même clé pour verrouiller et ouvrir le coffre. À droite : l’asymétrique sépare cadenas public et clé privée (Chapitre II.4).',
            ar: 'يساراً: التشفير المتماثل يستخدم نفس المفتاح للإغلاق والفتح. يميناً: التشفير غير المتماثل يفصل بين القفل العام والمفتاح الخاص.',
          },
          aspect: '4/3',
        },
        analogy: {
          title: {
            fr: 'Analogie du double de clé du coffre familial',
            ar: 'تشبيه نسختي مفتاح الخزنة الواحدة',
          },
          explanation: {
            fr: 'Alice et Bob possèdent exactement la même clé physique. Elle permet à la fois de fermer et d’ouvrir le coffre très rapidement. Le vrai défi consiste à remettre cette première copie à Bob sans qu’un espion ne puisse en faire un moulage en chemin.',
            ar: 'يمتلك أليس وبوب نسختين متطابقتين من نفس المفتاح لإغلاق الخزنة وفتحها بسرعة كبيرة. التحدي الحقيقي هو تسليم النسخة الأولى لبوب دون أن ينسخها أي متطفل في الطريق.',
          },
        },
      },
      {
        id: 'ch2-2-s2',
        chapterId: 'ch2-2',
        number: '2.2.2',
        title: {
          fr: 'Chiffrement par flux (Stream Cipher) et chiffrement par bloc (Block Cipher)',
          ar: 'التشفير بالتدفق (Stream) والتشفير بالكتل (Block)',
        },
        summary: {
          fr: 'Deux grandes familles techniques selon que les données sont traitées bit par bit en continu ou par paquets de taille fixe.',
          ar: 'عائلتان رئيسيتان حسب معالجة البيانات: بتّاً ببتّ بشكل مستمر، أو في صورة كتل ذات حجم ثابت.',
        },
        diagram: {
          id: 'ch2-2-stream-block',
          title: {
            fr: 'Comparaison entre chiffrement par flux (XOR) et par bloc',
            ar: 'مقارنة بين التشفير بالتدفق (XOR) والتشفير بالكتل',
          },
          caption: {
            fr: 'Le chiffrement par flux combine un keystream pseudo-aléatoire généré depuis K et IV avec chaque bit clair via XOR (⊕).',
            ar: 'يمزج التشفير بالتدفق سلسلة مفتاحية شبه عشوائية (Keystream) مع كل بت واضح عبر عملية XOR (⊕).',
          },
          code: `flowchart TB
    subgraph Flux["Chiffrement par flux (Stream Cipher)"]
      K["Clé K + IV"] --> GPA["Générateur GPA"]
      GPA --> KS["Keystream s_i"]
      M1["Bit clair m_i"] --> X["XOR ⊕"]
      KS --> X
      X --> C1["Bit chiffré c_i"]
    end
    subgraph Bloc["Chiffrement par bloc (Block Cipher)"]
      MB["Bloc fixe (64 ou 128 bits)"] --> ENC["Fonction E(m, K)"]
      KB["Clé K"] --> ENC
      ENC --> CB["Bloc chiffré (même taille)"]
    end`,
        },
        table: {
          caption: {
            fr: 'Critères comparatifs et algorithmes emblématiques',
            ar: 'معايير المقارنة وأشهر الخوارزميات',
          },
          headers: [
            { fr: 'Critère', ar: 'المعيار' },
            { fr: 'Par flux (Stream Cipher)', ar: 'بالتدفق (Stream)' },
            { fr: 'Par bloc (Block Cipher)', ar: 'بالكتل (Block)' },
          ],
          rows: [
            [
              { fr: 'Unité traitée', ar: 'وحدة المعالجة' },
              { fr: 'Bit ou octet continu, sans connaître la longueur totale.', ar: 'بت أو بايت مستمر دون الحاجة لمعرفة الطول الكلي.' },
              { fr: 'Bloc entier de taille fixe (64 bits DES, 128 bits AES).', ar: 'كتلة كاملة ثابتة الحجم (64 بت DES، 128 بت AES).' },
            ],
            [
              { fr: 'Usage privilégié', ar: 'مجال الاستخدام' },
              { fr: 'Temps réel et multimédia (implémentation hardware).', ar: 'الاتصال الفوري والوسائط المتعددة (غالباً عتادياً).' },
              { fr: 'Fichiers, bases de données, trafic web (logiciel).', ar: 'الملفات وقواعد البيانات وتصفح الويب (غالباً برمجياً).' },
            ],
            [
              { fr: 'Exemples du cours', ar: 'أمثلة الدرس' },
              { fr: 'RC4 (SSL/WiFi 802.11, clé 128b), E0/1 (Bluetooth), A5/1–3 (GSM).', ar: 'RC4 (WiFi/SSL)، E0/1 (بلوتوث)، A5/1–3 (GSM).' },
              { fr: 'DES (56b), 3DES (112/168b), RC2 (128b), Blowfish (≤448b), AES (128/192/256b).', ar: 'DES (56 بت)، 3DES (112/168)، RC2، Blowfish، AES (128/192/256).' },
            ],
          ],
        },
      },
      {
        id: 'ch2-2-s3',
        chapterId: 'ch2-2',
        number: '2.2.3',
        title: {
          fr: 'Modes opératoires ECB et CBC : démonstration visuelle',
          ar: 'أنماط التشغيل ECB و CBC: شرح بصري وتفاعلي',
        },
        summary: {
          fr: 'Quatre modes existent (ECB, CBC, CFB, OFB). ECB chiffre chaque bloc isolément ; CBC les enchaîne grâce à un vecteur d’initialisation (IV).',
          ar: 'توجد أربعة أنماط (ECB، CBC، CFB، OFB). يشفّر ECB كل كتلة منفردة، بينما يربط CBC كل كتلة بسابقتها عبر متجه تهيئة (IV).',
        },
        formula: {
          expression: 'ECB : c_i = E(m_i, k)    |    CBC : c_0 = IV,  c_i = E(c_{i-1} ⊕ m_i, k)',
          caption: {
            fr: 'Déchiffrement CBC : m_i = c_{i-1} ⊕ D(c_i, k). Le XOR avec le bloc chiffré précédent rend chaque bloc dépendant de tout l’historique.',
            ar: 'فك تشفير CBC: m_i = c_{i-1} ⊕ D(c_i, k). بفضل عملية XOR مع الكتلة المشفّرة السابقة، تختلف نتيجة الكتل المتطابقة كلياً.',
          },
        },
        visualizer: 'ecb-cbc-canvas',
        diagram: {
          id: 'ch2-2-cbc-chain',
          title: {
            fr: 'Enchaînement des blocs en mode CBC (Cipher Block Chaining)',
            ar: 'سلسلة ربط الكتل في نمط CBC',
          },
          caption: {
            fr: 'Avantage : très sûr car les répétitions disparaissent. Défaut : une erreur de transmission affecte la lecture de la suite des données.',
            ar: 'الميزة: أمان عالٍ لإخفاء التكرارات. العيب: أي خطأ في كتلة أثناء النقل يفسد قراءة ما يليها.',
          },
          code: `flowchart LR
    IV["IV (c_0)"] --> X1["XOR ⊕"]
    M1["Bloc m_1"] --> X1
    X1 --> E1["E_k"] --> C1["c_1"]
    C1 --> X2["XOR ⊕"]
    M2["Bloc m_2"] --> X2
    X2 --> E2["E_k"] --> C2["c_2"]
    C2 --> X3["XOR ⊕"]
    M3["Bloc m_3"] --> X3
    X3 --> E3["E_k"] --> C3["c_3"]`,
        },
      },
    ],
  },
];
