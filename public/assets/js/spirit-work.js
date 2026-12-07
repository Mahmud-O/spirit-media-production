/* ===========================================================================
   SPIRIT MEDIA PRODUCTION — portfolio project data
   ---------------------------------------------------------------------------
   The server-rendered project detail page imports this array.

   OUR WORK IS THREE SECTIONS, in this order. `division` decides which one a
   title sits in:

     'full'     01 — Full Production & Execution
                     Productions Spirit originated and carried end to end.
     'post'     02 — Post Production & Creative Solutions
                     Titles Spirit cut, graded or finished for someone else.
     'support'  03 — Production Support & Logistics
                     Co-productions where Spirit was the local partner.

   A title with any other division (or none) is kept in the file but not drawn,
   so nothing is ever lost while the client decides where it belongs.

   To add a project, copy one block and change the values:

     {
       id:       'unique-url-slug',          // appears in the address bar
       year:     2024,                       // drives the Oldest/Newest sort
       division: 'full',
       title:    { en: 'English title',  ar: 'العنوان بالعربية' },
       category: { en: 'Documentary',    ar: 'فيلم وثائقي' },
       role:     { en: 'Direction',      ar: 'إخراج' },
       desc:     { en: 'The short line the card shows.', ar: 'السطر القصير.' },
       image:    '/media/stills/my-film.webp', // 3:4 lead frame for the collage.
                                              // Leave '' and a film-leader
                                              // plate is drawn instead.
       portrait: true,                        // OPTIONAL, row cards only: a 9:16
                                              // source renders as a reel preview.
       watch:    'https://…',                 // the public link people click
       embed:    'https://…/embed/…',          // in-page player, see note below
       gallery:  ['/media/stills/my-film-02.webp', '…'],
       bts:      ['/media/bts/my-film-01.webp'],

       // THE SIX BLOCKS THE CLIENT ASKED EVERY FILM TO CARRY.
       // Each is optional, and the action button for it is only drawn when
       // there is something behind it — so a film with no promo, or no score,
       // shows five buttons and still reads as finished rather than broken.
       synopsis: { en: 'The full summary.', ar: 'الملخص الكامل.' },  // 4
       promo:    'https://…',                  // 2
       poster:   '/media/posters/my-film.webp', // 3 — offered as a download
       soundtrack: {                           // 5
         cover:    '/media/ost/my-film.webp',   //     the composer's poster
         composer: { en: 'Composer name', ar: 'اسم مؤلف الموسيقى' },
         listen:   'https://…',
         tracks:   [{ t: { en: 'Main Title', ar: 'التتر' }, len: '2:41', driveId: 'FILE_ID' }]
       }
     },

   EMBED URL CHEAT SHEET
     YouTube   https://www.youtube.com/watch?v=ABC  ->  https://www.youtube-nocookie.com/embed/ABC
     Shorts    https://www.youtube.com/shorts/ABC   ->  https://www.youtube-nocookie.com/embed/ABC
     Drive     https://drive.google.com/file/d/ID/view -> https://drive.google.com/file/d/ID/preview
               (the Drive file must be shared as "Anyone with the link")
               Drive folder https://drive.google.com/drive/folders/ID
                         -> https://drive.google.com/embeddedfolderview?id=ID#list
               Drive audio tracks use each file's ID as track.driveId and play
               through the on-page audio player.
   =========================================================================== */

window.SPIRIT_WORKS = [

  /* =======================================================================
     01 — FULL PRODUCTION & EXECUTION
     Source: the client's "صفحة our work" brief, in his order, oldest first.
     ======================================================================= */
  {
    id: 'motorino-the-capital',
    /* Omar's chosen key frame (thump folder, Oct 2026), resize only */
    hero: '/media/stills/motorino-the-capital-hero.webp',
    year: 2015,                    // the brief says 2015; the client's own summary file is named "…2014" — confirm
    division: 'full',
    title:    { en: 'Motorino The Capital: Escaping the Congestion', ar: 'موتورينو العاصمة: الهروب من الزحام' },
    category: { en: 'Documentary', ar: 'فيلم وثائقي' },
    /* The poster credits إنتاج الجزيرة الوثائقية, with Spirit as منتج منفذ and
       Omar Khodier as منتج فني. Shown as the poster states it. */
    role:     { en: 'Executive Production — for Al Jazeera Documentary', ar: 'منتج منفذ — لصالح الجزيرة الوثائقية' },
    desc: {
      en: 'The film documents citizens’ daily struggle with suffocating traffic congestion and its negative impact on work and school schedules. It presents the scooter as a practical, direct solution that saves time and effort while significantly reducing weekly commute costs compared to cars.',
      ar: 'يوثق الفيلم المعاناة اليومية للمواطنين مع الاختناقات المرورية الخانقة وتأثيرها السلبي على مواعيد العمل والمدارس. ويقدّم السكوتر كحل عملي ومباشر يوفر الوقت والجهد ويخفض تكاليف التنقل الأسبوعية بنسبة كبيرة مقارنة بالسيارة.'
    },
    /* Verbatim from the client's own summary file in the film's Drive folder
       (موتورينو العاصمة2014.docx) — fuller and better written than the brief. */
    synopsis: {
      en: 'This documentary sheds light on the “Scooter Revolution in Egypt” as a practical and innovative solution to escaping the severe traffic congestion that plagues Egyptian streets. The film follows the real-life experiences of people from different social backgrounds and age groups who chose to give up their cars and rely on scooters as a way to save significant amounts of time, effort, and money compared to traditional means of transportation. It also explores how this culture has evolved from an individual desire for faster mobility into communities and a more integrated ecosystem, through specialized clubs such as the “Cairo Scooter Club.” These clubs focus on promoting a culture of safe and responsible riding while respecting traffic regulations on Egyptian streets, while also working to challenge the social barriers and stereotypes surrounding motorcycle riding in Egypt. Ultimately, the film documents a journey in search of freedom, comfort, and practicality amid the congestion of the capital.',
      ar: 'يسلط هذا الفيلم الوثائقي الضوء على «ثورة السكوتر في مصر» كحل عملي ومبتكر للهروب من أزمة الازدحام المروري الخانق في الشوارع المصرية. يستعرض الفيلم تجارب حقيقية لأشخاص من فئات مجتمعية وأعمار مختلفة قرروا التخلي عن السيارات والاعتماد على السكوتر لتوفير الوقت والجهد والمال بشكل ملحوظ مقارنة بوسائل الانتقال التقليدية. كما يرصد الفيلم تطور هذه الثقافة لتتحول من مجرد رغبة فردية في الانتقال السريع إلى مجتمعات ومنظومة متكاملة عبر أندية متخصصة مثل «كايرو سكوتر كلوب». تركز هذه الأندية على نشر ثقافة القيادة الآمنة والملتزمة بالقواعد المرورية في الشارع المصري، مع السعي لكسر الحواجز والأفكار النمطية الاجتماعية المرتبطة بقيادة الدراجات النارية في مصر. إنه فيلم يوثق رحلة البحث عن الحرية والراحة والعملية وسط زحام العاصمة.'
    },
    note:  { en: 'First production made entirely in-house.', ar: 'أول إنتاج خاص بالكامل للشركة.' },
    image: '/media/stills/motorino-01.webp',
    watch: 'https://drive.google.com/file/d/1H-jftYPGVE1UVdj3kHdWYjKyIBjhln9h/view',
    embed: 'https://drive.google.com/file/d/1H-jftYPGVE1UVdj3kHdWYjKyIBjhln9h/preview',
    promo: 'https://drive.google.com/file/d/1BQESneEurljarXQEXU9CNCNHfXekuupE/view',
    poster: '/media/posters/motorino.webp',
    soundtrack: {
      cover: '/media/ost/motorino.webp',
      /* Read off the composer's poster inside the ost folder — the file is
         named "Visba Poster", which is not the composer. */
      composer: { en: 'Mark Milad Boshry', ar: 'مارك ميلاد بشري' },
      listen: 'https://drive.google.com/drive/folders/1Rjsa2yqg3t7i58_yU6C164j0ztQv917Y',
      tracks: [
        { t: { en: 'Intro', ar: 'Intro' }, driveId: '1k64OxThz2zR5wE46r9U-XbFXCPd_eK06' },
        { t: { en: 'Dina Hegab', ar: 'Dina Hegab' }, driveId: '1ZD0CJoItG8fwDL88wvYAaUM6DbYf9HTe' },
        { t: { en: 'Mohamed Abd El Wahed', ar: 'Mohamed Abd El Wahed' }, driveId: '17wu9gqPjpv2Q4vrkzBRzCrbi4FwWTU6J' },
        { t: { en: 'Islam Zogmar Intro', ar: 'Islam Zogmar Intro' }, driveId: '1I2KRNGC1PhGZxX8J1NTbmfUqAj2wi6Pu' },
        { t: { en: 'Basma El Gabry', ar: 'Basma El Gabry' }, driveId: '1kqr9d2AoGEhLAHet02o2f5Eht8NynaRy' },
        { t: { en: 'Scooter Passion', ar: 'Scooter Passion' }, driveId: '1X2xiSs2zE6jm-YemQmwxvJfFCRAHwg0d' },
        { t: { en: 'Mohamed Abd El Wahed — Reprise', ar: 'Mohamed Abd El Wahed — Reprise' }, driveId: '1Yh-b2wTfulDGeintPg0mE1REwIwUqbVg' },
        { t: { en: 'Islam Zogmar', ar: 'Islam Zogmar' }, driveId: '1Ov2_XDh_gDFA5tHiH4HT48cyki2CfIH1' },
        { t: { en: 'Islam Zogmar — Reprise', ar: 'Islam Zogmar — Reprise' }, driveId: '1QHanWOEuVRTRgSXATeG1Ri2rDkdmBwOk' },
        { t: { en: 'Girls Go Wheels', ar: 'Girls Go Wheels' }, driveId: '1ukfRmMgpaXCmWHo5WODzfPhOPd2ILJxV' },
        { t: { en: 'Girls Go Wheels — Reprise', ar: 'Girls Go Wheels — Reprise' }, driveId: '1q1TNaEbtqH9TI5HEKHPLm1fGeK2f2kk7' },
        { t: { en: 'Cairo Scooter Club', ar: 'Cairo Scooter Club' }, driveId: '1pgPJtbPRBvnWv81RsavDq0Ld3_rkklyb' },
        { t: { en: 'Cairo Scooter Club — Reprise', ar: 'Cairo Scooter Club — Reprise' }, driveId: '1moD92r6FVcaNbbcfd4BIBgDt9O0JoOD0' },
        { t: { en: 'Scooter Passion — Reprise', ar: 'Scooter Passion — Reprise' }, driveId: '1jTrTQ6rnHw2KzsV81derletgyY7fjjYd' },
        { t: { en: 'Intro — Reprise', ar: 'Intro — Reprise' }, driveId: '1ARpkzBGFSgBKBzY8_2w0iYL9n85j8Ta0' },
        { t: { en: 'Outro', ar: 'Outro' }, driveId: '1pTuN8d2BI1LFFEfkX95AKCHGlcJqz-h6' }
      ]
    },
    gallery: [
      '/media/stills/motorino-02.webp','/media/stills/motorino-03.webp','/media/stills/motorino-04.webp',
      '/media/stills/motorino-05.webp','/media/stills/motorino-06.webp','/media/stills/motorino-07.webp',
      '/media/stills/motorino-08.webp','/media/stills/motorino-09.webp','/media/stills/motorino-10.webp',
      '/media/stills/motorino-11.webp','/media/stills/motorino-12.webp','/media/stills/motorino-13.webp',
      '/media/stills/motorino-14.webp','/media/stills/motorino-15.webp','/media/stills/motorino-16.webp',
      '/media/stills/motorino-17.webp'
    ],
    bts: []
    /* drive 1hhIMXhOjwpzpM9UwKL-4fORPScHabLvK — the feature is 1.93 GB; see the
       hosting note before putting it on the server. */
  },
  {
    id: 'yashmak',
    year: 2016,                    // from the brief; Omar's note (Oct 2026) reads "٢٠١…" with the last digit cut — confirm
    division: 'full',              // Omar, Oct 2026: goes in Full Production & Execution
    title:    { en: 'Yashmk — Restaurant & Café', ar: 'إعلان مطعم يشمك' },
    category: { en: 'Commercial', ar: 'إعلان تجاري' },
    role:     { en: 'Production — for Yashmk Restaurant & Café', ar: 'إنتاج — لصالح مطعم ومقهى يشمك' },
    desc: {
      en: 'An oriental evening in one commercial — grills, mezze and the full table, a warm room drawn from heritage, music and dance. A meal that becomes a night out.',
      ar: 'تجربة شرقية متكاملة في إعلان واحد — المشويات والمقبلات والسفرة العامرة، وديكور دافئ مستوحى من التراث، وموسيقى وعروض شرقية. وجبة تتحول إلى أمسية.'
    },
    /* Arabic verbatim from the client's file (ملخص إعلان مطعم يشمك.docx); English is a translation. */
    synopsis: {
      en: 'The Yashmk commercial takes the viewer into a complete oriental experience that brings together authentic flavour and the charm of an oriental atmosphere. It shows a rich spread of oriental dishes, grills and mezze in a warm setting inspired by heritage, with music and oriental performances that turn dinner into something more than a meal. Yashmk is presented as a destination where food, music, atmosphere and hospitality meet in one place — where a meal becomes an evening full of flavour and joy. Yashmk – Restaurant & Café: “The taste of the East… with an authentic soul.”',
      ar: 'إعلان «يشمك» يأخذ المشاهد في تجربة شرقية متكاملة تجمع بين أصالة المذاق وسحر الأجواء الشرقية. يستعرض الإعلان تشكيلة غنية من المأكولات الشرقية والمشويات والمقبلات، وسط ديكور دافئ مستوحى من التراث، تتناغم معه الموسيقى والعروض الشرقية لتصنع تجربة تتجاوز مجرد تناول الطعام. يبرز الإعلان «يشمك» كوجهة تجمع الطعام، الموسيقى، الأجواء والضيافة في مكان واحد، حيث تتحول الوجبة إلى أمسية مليئة بالنكهة والبهجة. يشمك – Restaurant & Café «مذاق الشرق... بروح أصيلة».'
    },
    /* The client's own stills and key art from the Drive folder, resized only. */
    image: '/media/stills/yashmak-01.webp', hero: '/media/stills/yashmak-01.webp',
    poster: '/media/posters/yashmak.webp',
    watch: 'https://drive.google.com/file/d/18_2bQFHlPPYEFlHfhzf5j0XQ5n-BA4Or/view',
    embed: 'https://drive.google.com/file/d/18_2bQFHlPPYEFlHfhzf5j0XQ5n-BA4Or/preview',
    gallery: [
      '/media/stills/yashmak-02.webp','/media/stills/yashmak-03.webp','/media/stills/yashmak-04.webp',
      '/media/stills/yashmak-05.webp','/media/stills/yashmak-06.webp','/media/stills/yashmak-07.webp',
      '/media/stills/yashmak-08.webp'
    ],
    bts: []
    /* drive 1_vbctkHZ3ebjMcWFNU7paomsZdSvg1YI */
  },
  {
    id: 'ghareeb-el-dar',
    year: 2017,                    // the brief says 2017; the client's own summary file is named "…٢٠١٨" — confirm
    division: 'full',
    title:    { en: 'Ghareeb El Dar… The Life of Fouad Abdel Meguid', ar: 'غريب الدار.. عن حياة فؤاد عبد المجيد' },
    category: { en: 'Documentary', ar: 'فيلم وثائقي' },
    /* The poster carries الجزيرة الوثائقية alongside the Spirit mark, and credits
       Omar Khodier as إشراف فني عام — general artistic supervision, not direction.
       Stated as the poster states it. */
    role:     { en: 'General Artistic Supervision — for Al Jazeera Documentary', ar: 'إشراف فني عام — لصالح الجزيرة الوثائقية' },
    desc: {
      en: 'The story of an extraordinary Egyptian artist who devoted his life to the art of Muwashahat, earning the title “The Artist of Muwashahat” — and who never received the recognition his legacy deserved.',
      ar: 'قصة فنان مصري استثنائي كرّس حياته لفن الموشحات حتى لُقّب بفنان الموشحات، رغم أنه لم يحظَ بما يستحقه من شهرة واهتمام.'
    },
    /* Verbatim from the client's own summary file in the film's Drive folder. */
    synopsis: {
      en: 'The documentary “Ghareeb El Dar… The Life of Fouad Abdel Meguid” tells the story of an extraordinary Egyptian artist who devoted his life to the art of Muwashahat, earning the title “The Artist of Muwashahat.” He became one of the most prominent figures to preserve and develop this art form during the second half of the 20th century, despite never receiving the recognition and attention his legacy deserved. The film follows Fouad Abdel Meguid’s journey from his many years as an amateur, away from the spotlight, to the discovery of his talent by director Ali Reda and maestro Abdel Halim Noueira — a moment that transformed the course of his life and opened the way for his Muwashahat to reach television audiences and the Reda Troupe. The film also explores his artistic journey, from recording and presenting his work to audiences to his attempt to move closer to mainstream popular music, before ultimately returning to his first passion: Muwashahat. Through rare archival footage and personal testimonies, the film reveals an artist of remarkable courage and distinctive melodic talent, capable of reimagining traditional Muwashahat with new melodies and creating more than one musical interpretation of the same piece. “Ghareeb El Dar” is not merely the biography of an artist; it is a journey into a rare musical world and the story of a man who chose to remain faithful to his art, even at the cost of staying away from fame, leaving behind a legacy that deserves to be rediscovered and preserved.',
      ar: 'يروي الفيلم الوثائقي «غريب الدار.. عن حياة فؤاد عبد المجيد» قصة فنان مصري استثنائي كرّس حياته لفن الموشحات، حتى لُقّب بـفنان الموشحات، ليصبح واحدًا من أبرز من حافظوا على هذا الفن وطوّروه في النصف الثاني من القرن العشرين، رغم أنه لم يحظَ بما يستحقه من شهرة واهتمام. يتتبع الفيلم رحلة فؤاد عبد المجيد منذ سنواته الطويلة كهاوٍ، بعيدًا عن الأضواء، وصولًا إلى اكتشاف موهبته على يد المخرج علي رضا والمايسترو عبد الحليم نويرة، في لحظة غيّرت مسار حياته وفتحت أمام موشحاته طريقًا إلى التلفزيون وفرقة رضا. كما يستعرض الفيلم تجربته الفنية، من تسجيل أعماله وتقديمها للجمهور، إلى محاولته الاقتراب من الأغنية الجماهيرية، قبل أن يعود إلى شغفه الأول: الموشح. ومن خلال شهادات ومواد أرشيفية نادرة، يكشف الفيلم عن شخصية فنان امتلك جرأة استثنائية وموهبة لحنية متفردة، استطاع أن يعيد صياغة موشحات تراثية بألحان جديدة، وأن يبتكر أكثر من لحن للموشح الواحد. «غريب الدار» ليس فقط سيرة فنان، بل رحلة لاكتشاف عالم موسيقي نادر، وتجربة إنسان اختار أن يظل وفيًا لفنه، حتى لو ظل بعيدًا عن الشهرة، ليترك وراءه تراثًا يستحق أن يُكتشف ويُحفظ.'
    },
    /* Frames lifted straight from the client's own broadcast master of the film
       (1920x1080, Drive 1LyZ…). Cropped to the layout and resized, nothing else —
       no grade, no retouch. Every frame carries the الجزيرة الوثائقية bug bottom
       right, because the master does; it has been left exactly where it sits. */
    image: '/media/stills/ghareeb-el-dar-01.webp',
    poster: '/media/posters/ghareeb-el-dar.webp',
    watch: 'https://www.youtube.com/watch?v=QESqpHQxNaY',
    embed: 'https://www.youtube-nocookie.com/embed/QESqpHQxNaY',
    gallery: [
      '/media/stills/ghareeb-el-dar-02.webp','/media/stills/ghareeb-el-dar-03.webp',
      '/media/stills/ghareeb-el-dar-04.webp','/media/stills/ghareeb-el-dar-05.webp',
      '/media/stills/ghareeb-el-dar-06.webp','/media/stills/ghareeb-el-dar-07.webp',
      '/media/stills/ghareeb-el-dar-08.webp','/media/stills/ghareeb-el-dar-09.webp',
      '/media/stills/ghareeb-el-dar-10.webp','/media/stills/ghareeb-el-dar-11.webp',
      '/media/stills/ghareeb-el-dar-12.webp','/media/stills/ghareeb-el-dar-13.webp'
    ],
    bts: []
    /* drive 1emIg_2J6w-8_2krJELqeFzc1C2JeWoNd
       The client states there is NO PROMO for this title, so no promo button. */
  },
  {
    id: 'al-khidr-hussein',
    /* Omar's chosen key frame (thumbnial folder, Oct 2026), resize only */ hero: '/media/stills/al-khidr-hussein-hero.webp',
    year: 2019,                    // the client's own summary file is named "…٢٠١٩" — agrees with the brief
    division: 'full',
    title:    { en: 'Al-Khidr Hussein: Between Light and Shadow', ar: 'الخضر حسين بين الأضواء والظلال' },
    category: { en: 'Documentary Drama', ar: 'دراما وثائقية' },
    /* Read off the film's own poster: إنتاج الجزيرة الوثائقية top left, the Spirit
       mark bottom right under منتج منفذ, عمر خضير as منتج فني and as مشرف عام على
       الشريط الوثائقي, and حسن البلاسي as مخرج الدراما. Stated as the poster states it. */
    role:     { en: 'Executive Production · Artistic Producer and General Supervisor, Omar Khodier — for Al Jazeera Documentary',
                ar: 'منتج منفذ · منتج فني ومشرف عام: عمر خضير — لصالح الجزيرة الوثائقية' },
    note:     { en: 'Drama directed by Hassan El Belasy.', ar: 'مخرج الدراما: حسن البلاسي.' },
    desc: {
      en: 'The life of Sheikh Mohamed El Khadr Hussein — the Tunisian scholar of Algerian descent who became Grand Imam of Al-Azhar, and who resigned in 1954 rather than accept political interference in it.',
      ar: 'سيرة الشيخ محمد الخضر حسين، العالم التونسي ذي الأصول الجزائرية الذي تولّى مشيخة الأزهر، وقدّم استقالته عام 1954 رفضاً للتدخل في شؤونه.'
    },
    /* Verbatim from the client's own summary file in the film's Drive folder
       (فيلم الخضر حسين بين الأضواء والظلال٢٠١٩.docx). */
    synopsis: {
      en: 'The documentary “Mohamed El Khadr Hussein” chronicles the remarkable and influential life of Sheikh Mohamed El Khadr Hussein, a Tunisian scholar of Algerian descent who served as Grand Imam of Al-Azhar from 1952 to 1954, becoming one of the most prominent figures in Islamic scholarship, reform, and thought in the modern era. The film traces his early upbringing and scholarly formation in Nefta and Tunis, his education at the historic Zaytouna Mosque, and his relationships with some of the leading scholars of his time. It then follows his journey through reformist and journalistic work, as well as his national struggle in Tunisia and Algeria, before exploring his travels to the Levant and Istanbul. In Egypt, the film examines some of his most significant intellectual and scholarly battles, highlighting his defense of Islamic law and identity through his writings and critical responses to influential intellectual debates of his time. The film also explores his appointment as Grand Imam of Al-Azhar and the historic decision that led him to resign in 1954 in protest against political interference in Al-Azhar’s affairs — a stand that reflected his commitment to the institution’s independence, dignity, and authority. “Mohamed El Khadr Hussein” is more than the biography of a scholar and imam; it is the story of a man who brought together knowledge, reform, intellectual courage, and a steadfast defense of Al-Azhar’s independence, remaining committed to his principles until his death in 1958.',
      ar: 'يروي الفيلم الوثائقي المسيرة الحافلة والمؤثرة للعالم والإمام الأكبر الشيخ محمد الخضر حسين، العالم التونسي ذي الأصول الجزائرية، والذي تولّى منصب شيخ الأزهر الشريف بين عامي 1952 و1954، ليصبح من أبرز علماء الإصلاح والفكر الإسلامي في العصر الحديث. يتتبع الفيلم نشأته العلمية في نفطة وتونس، وتكوينه في جامع الزيتونة، وعلاقاته العلمية مع كبار علماء عصره، قبل أن ينتقل إلى ساحات العمل الإصلاحي والصحفي والنضال الوطني في تونس والجزائر، ثم رحلته إلى الشام وإسطنبول. وفي مصر، يرصد الفيلم أبرز معاركه الفكرية والعلمية، ودفاعه عن الشريعة والهوية الإسلامية من خلال مؤلفاته وردوده على عدد من الأطروحات الفكرية التي أثارت جدلاً واسعاً في عصره. كما يتناول الفيلم وصوله إلى مشيخة الأزهر، والموقف التاريخي الذي دفعه إلى تقديم استقالته عام 1954 رفضاً للتدخل في شؤون الأزهر، في موقف جسّد تمسكه باستقلال المؤسسة ومكانتها. محمد الخضر حسين ليس مجرد سيرة لعالم وإمام، بل رحلة في حياة رجل جمع بين العلم والإصلاح والنضال الفكري والدفاع عن استقلال الأزهر، وظل متمسكاً بمبادئه ومواقفه حتى وفاته عام 1958.'
    },
    /* Frames are the client's own graded selects from the film's Drive folder
       (khedr stills/select), resized only — no grade, no retouch. This master
       carries no broadcaster bug. */
    image: '/media/stills/al-khidr-hussein-01.webp',
    /* The client's poster file is 7680x4320 key art, not a portrait one-sheet;
       kept at its own ratio rather than cropped to look like the others. */
    poster: '/media/posters/al-khidr-hussein.webp',
    watch: 'https://www.youtube.com/watch?v=C0oukCj3Luc',
    embed: 'https://www.youtube-nocookie.com/embed/C0oukCj3Luc',
    promo: 'https://drive.google.com/file/d/1-z4aFDfGezfkmBIJhVP8T3JfIAtO75VZ/view',
    gallery: [
      '/media/stills/al-khidr-hussein-02.webp','/media/stills/al-khidr-hussein-03.webp',
      '/media/stills/al-khidr-hussein-04.webp','/media/stills/al-khidr-hussein-05.webp',
      '/media/stills/al-khidr-hussein-06.webp','/media/stills/al-khidr-hussein-07.webp',
      '/media/stills/al-khidr-hussein-08.webp','/media/stills/al-khidr-hussein-09.webp',
      '/media/stills/al-khidr-hussein-10.webp','/media/stills/al-khidr-hussein-11.webp',
      '/media/stills/al-khidr-hussein-12.webp','/media/stills/al-khidr-hussein-13.webp'
    ],
    bts: []
    /* drive 1pgttLhKx3Ft5lLCQ_uOGLInII1aB1Wxu — feature is 1.99 GB; no soundtrack
       folder in the client's material, so no soundtrack button. */
  },
  {
    id: 'ali-ismail',
    /* Omar's chosen key frame (thump folder, Oct 2026), resize only */ hero: '/media/stills/ali-ismail-hero.webp',
    year: 2020,                    // the client's own summary file is named "…٢٠٢٠" — agrees with the brief
    division: 'full',
    title:    { en: 'Ali Ismail: The Beethoven of Egypt', ar: 'علي إسماعيل.. بيتهوفن مصر' },
    category: { en: 'Documentary', ar: 'فيلم وثائقي' },
    /* Read off the film's own two posters: the Spirit mark top left under
       EXECUTIVE PRODUCTION / منتج منفذ, عمر أحمد خضير as General supervision /
       إشراف عام, and حسن البلاسي as director. No commissioning broadcaster is
       named on either sheet. Stated as the posters state it. */
    role:     { en: 'Executive Production · General Supervision, Omar Ahmed Khodier · Directed by Hassan El-Plisy',
                ar: 'منتج منفذ · إشراف عام: عمر أحمد خضير · إخراج: حسن البلاسي' },
    note:     { en: 'Dramatised scenes led by Sherif Zaki.', ar: 'بطل المشاهد التمثيلية: شريف زكي.' },
    desc: {
      en: 'The composer who broke Egyptian music out of its traditional forms — from the jazz clubs of Emad El Din Street to the Reda Troupe, the scores of The Land and Love in Karnak, and the Palestinian anthem Fida’i.',
      ar: 'الموسيقار الذي خرج بالموسيقى المصرية من قوالبها التقليدية — من ملاهي شارع عماد الدين إلى فرقة رضا، وموسيقى الأرض وغرام في الكرنك، ونشيد فدائي الفلسطيني.'
    },
    /* Verbatim from the client's own summary file in the film's Drive folder
       (علي إسماعيل.. بيتهوفن مصر٢٠٢٠.docx). */
    synopsis: {
      en: 'The documentary “Ali Ismail… The Beethoven of Egypt” takes audiences on a journey into the world of an extraordinary composer who transformed Egyptian music, breaking away from traditional forms and opening new horizons by blending the spirit of the East with modern musical orchestration. From the vibrant streets of old Cairo and the nightclubs of Emad El Din Street, Ali Ismail began his career as a jazz musician. A life-changing encounter with Mohamed Abdel Wahab opened the doors to the worlds of cinema and radio, launching an artistic journey that would leave a lasting mark on Egyptian songs, film scores, and folk performance. The film explores his role as one of the founders of the Reda Troupe for Folkloric Arts, and how he traveled across Egypt in search of traditional folk heritage, transforming it into innovative musical and theatrical performances. It also highlights his artistic and personal partnership with poet Nabila Kandil, whose collaboration with him produced songs that became part of Egypt’s collective memory. From “The Land” and “The Choice” to “Love in Karnak,” the film reveals Ali Ismail’s extraordinary ability to turn music into a dramatic language that moves with the image and captures the emotions of every scene. During some of the nation’s defining moments, his music became a voice of resistance, resilience, and victory — from the Suez Crisis and the aftermath of the 1967 defeat to the October War, as well as his deep connection to the Palestinian cause and his composition of the Palestinian national anthem, “Fida’i.” Despite his declining health, Ali Ismail continued to work with relentless passion, as if racing against time, leaving behind an extraordinary body of work within a relatively short life. “Ali Ismail… The Beethoven of Egypt” is more than the biography of a composer. It is the story of a man who transformed music into a voice for art, identity, and homeland, leaving an enduring mark on Egypt’s cultural consciousness as one of the country’s most influential musical innovators.',
      ar: 'يأخذك الفيلم الوثائقي علي إسماعيل.. بيتهوفن مصر في رحلة إلى عالم موسيقار استثنائي غيّر شكل الموسيقى المصرية، وخرج بها من القوالب التقليدية إلى آفاق جديدة جمعت بين روح الشرق وتقنيات التوزيع الموسيقي الحديث. من أجواء القاهرة القديمة وملاهي شارع عماد الدين، بدأت رحلة علي إسماعيل كعازف جاز، قبل أن يفتح له لقاؤه بمحمد عبد الوهاب أبواب السينما والإذاعة، وينطلق بعدها في مسيرة فنية صنعت علامات فارقة في الأغنية والموسيقى التصويرية والفنون الشعبية. يكشف الفيلم كيف شارك في تأسيس فرقة رضا للفنون الشعبية، وجاب أقاليم مصر بحثًا عن التراث الشعبي ليعيد تقديمه في صورة موسيقية واستعراضية جديدة، كما يستعرض شراكته الفنية والإنسانية مع الشاعرة نبيلة قنديل، وأعماله التي أصبحت جزءًا من الذاكرة المصرية. ومن الأرض والاختيار إلى غرام في الكرنك، تتجلى قدرته على تحويل الموسيقى إلى لغة درامية تنبض بالصورة والمشاعر. وفي لحظات الوطن الكبرى، تحولت موسيقاه إلى صوت للمقاومة والانتصار، من أناشيد العدوان الثلاثي ونكسة 1967 إلى حرب أكتوبر، وصولًا إلى ارتباطه بالقضية الفلسطينية وتلحينه للنشيد الوطني الفلسطيني فدائي. ورغم المرض، ظل علي إسماعيل يعمل بشغف وكأنه في سباق مع الزمن، تاركًا خلال عمر قصير إرثًا موسيقيًا غزيرًا ومؤثرًا. علي إسماعيل.. بيتهوفن مصر ليس مجرد سيرة موسيقار، بل قصة رجل جعل من الموسيقى صوتًا للفن والهوية والوطن، وترك بصمته في الوجدان المصري كواحد من أهم المجددين في تاريخ الموسيقى المصرية.'
    },
    /* The client's own graded selects from the film's Drive folder (ali stills),
       resized only — no grade, no retouch. No broadcaster bug on this master. */
    image: '/media/stills/ali-ismail-01.webp',
    /* Two one-sheets, Arabic and English, both 4125x5597. Each reader gets their own. */
    poster: { en: '/media/posters/ali-ismail-en.webp', ar: '/media/posters/ali-ismail-ar.webp' },
    watch: 'https://www.youtube.com/watch?v=fM2QMhlQE0c',
    embed: 'https://www.youtube-nocookie.com/embed/fM2QMhlQE0c',
    promo: 'https://drive.google.com/file/d/181mhwv7I23ckAOKTDsqI1uCKjpJtqORC/view',
    soundtrack: {
      cover: '/media/ost/ali-ismail.webp',
      /* Credited on the poster as Composer. */
      composer: { en: 'Mark Milad Bushra', ar: 'مارك ميلاد بشري' },
      listen: 'https://drive.google.com/drive/folders/10baWoDlxzBSDngJaBshtqKA76aUWc6Ku',
      /* Track names exactly as the client named the files; he has not supplied
         Arabic titles, so both languages carry his own spelling. */
      tracks: [
        { t: { en: 'Leih Tetsha2em', ar: 'Leih Tetsha2em' }, driveId: '1j_XCfr12inP3C3RbYvzIX0qNQFY1tQWR' },
        { t: { en: 'Ali Ismail (Main Theme)', ar: 'Ali Ismail (Main Theme)' }, driveId: '1cjqppZNAtUjyb_eXzP8rh3Iq9Jgz_grt' },
        { t: { en: 'Archive', ar: 'Archive' }, driveId: '12bWNn5DLrsru45G2ZWm3yfwh2G8e5un8' },
        { t: { en: 'Albi Tabb', ar: 'Albi Tabb' }, driveId: '19Cx8FCRhCu7_KkoETy_dnO0luY7X7HXB' },
        { t: { en: 'Falling in Love', ar: 'Falling in Love' }, driveId: '1HdIWpC0WQVCeq20b6zI_BQMcYdc0mtTn' },
        { t: { en: 'Autumn Leaves', ar: 'Autumn Leaves' }, driveId: '1yyraFqvBFG-WVZTn1VSAMZlGI-8Iwwkn' },
        { t: { en: 'Andrea Rider', ar: 'Andrea Rider' }, driveId: '1bo8m26sd4H8Obvh969cUtdFj2eehnCvi' },
        { t: { en: 'Sawret 23 Yolio', ar: 'Sawret 23 Yolio' }, driveId: '1mm52lzkYs9I5xP3Zxbe6tHJlL1whd1Sc' },
        { t: { en: 'Patriot', ar: 'Patriot' }, driveId: '1h1EKj-ver7x00REeCjUsmomsa7EipSGq' },
        { t: { en: 'Mohamed el Shoga3i', ar: 'Mohamed el Shoga3i' }, driveId: '1HpFYG21jC7thVs_QskGTd0KCLzcQoP9f' },
        { t: { en: '3edwan 56', ar: '3edwan 56' }, driveId: '1lrqY8z68rvnRD8Vth5fZvUeDZyFSbpx0' },
        { t: { en: 'El Solasi el Mare7', ar: 'El Solasi el Mare7' }, driveId: '1DNjmCHnjgxu_U2tWmXBgnAxSQsFCo7qO' },
        { t: { en: 'El Solasi el Mare7 Continued', ar: 'El Solasi el Mare7 Continued' }, driveId: '1BYdGR37bQ_rlFu8mBMiElNzziDiq2spK' },
        { t: { en: 'Nakset 67', ar: 'Nakset 67' }, driveId: '1GQJ3v6cKV-9rtpBCuwI0eJprW1-aIhiE' },
        { t: { en: 'Sot el moqawma', ar: 'Sot el moqawma' }, driveId: '1Q3wwj1eYyrhB4gOfu_eWNgS1CEBfeea5' },
        { t: { en: '5etab Abd el Nasser', ar: '5etab Abd el Nasser' }, driveId: '1HBy0RqgbOJ7uedSgEJglTaDR2Q52mycY' },
        { t: { en: 'Naksa Se7eya', ar: 'Naksa Se7eya' }, driveId: '1cR8fNFcEWqjy98up3uDxb1_4d0O4H4Bq' },
        { t: { en: "Andrea's Death", ar: "Andrea's Death" }, driveId: '1_VYQetQnHYsV9ENCcda7D8MLsSIt2U5c' },
        { t: { en: 'October 73', ar: 'October 73' }, driveId: '1yUYv12O6cTDYV6hCLR3w2E0i2mLubwuX' },
        { t: { en: 'Finale', ar: 'Finale' }, driveId: '1ZjsCQn_0l0bR271oYiKUE9jrAnjNv73T' },
        { t: { en: 'Sax Ending', ar: 'Sax Ending' }, driveId: '1WI0Kk7XteKxkHBPIcpmPyAVzFjHnpT48' }
      ]
    },
    gallery: [
      '/media/stills/ali-ismail-02.webp','/media/stills/ali-ismail-03.webp',
      '/media/stills/ali-ismail-04.webp','/media/stills/ali-ismail-05.webp',
      '/media/stills/ali-ismail-06.webp','/media/stills/ali-ismail-07.webp',
      '/media/stills/ali-ismail-08.webp','/media/stills/ali-ismail-09.webp',
      '/media/stills/ali-ismail-10.webp','/media/stills/ali-ismail-11.webp',
      '/media/stills/ali-ismail-12.webp','/media/stills/ali-ismail-13.webp'
    ],
    bts: []
    /* drive 1dV94WHD21lkT0g1GnLuj7QZGdP8wkqEe — feature is 1.99 GB. */
  },
  {
    id: 'hekayet-oghneya',
    /* episode stills from Omar's 7kayet o3nya folders, resize only */ hero: '/media/stills/hekaya-hero.webp',
    year: 2021,                    // every one of the client's four summary files is named "…٢٠٢١"
    division: 'full',
    title:    { en: 'The Story of a Song', ar: 'حكاية أغنية' },
    category: { en: 'Documentary Series · Four Episodes', ar: 'سلسلة وثائقية · أربع حلقات' },
    /* Read off all four episode sheets: إنتاج الجزيرة الوثائقية with the Spirit
       mark beside it under منتج منفذ. Stated as the sheets state it. */
    role:     { en: 'Executive Production — for Al Jazeera Documentary', ar: 'منتج منفذ — لصالح الجزيرة الوثائقية' },
    desc: {
      en: 'Four films, four songs that outlived the moment that made them — a wartime message from a father to his son, a song written to save a film, a studio accident, and a complaint overheard at a post office.',
      ar: 'أربعة أفلام، وأربع أغنيات تجاوزت اللحظة التي وُلدت فيها — رسالة أب إلى ابنه على الجبهة، وأغنية كُتبت لإنقاذ فيلم، ومصادفة في استوديو، وشكوى ساعي بريد.'
    },
    /* The client's four summary files, each under its episode title. */
    synopsis: {
      en: '<b>Wah Ya Abd El-Wadoud.</b> The documentary tells the story of a song born out of the shock of the 1967 defeat, which went on to become a powerful popular voice of resistance and hope during one of the most difficult periods in modern Egyptian history. The film explores how poet Ahmed Fouad Negm wrote the lyrics, while Sheikh Imam composed and performed the song as a moving message from a father in Upper Egypt to his son stationed at the front, urging him to stand firm, remain resilient, and never surrender. As the song spread, its story transcended the father and son, becoming a symbol of every Egyptian soldier who continued to resist despite defeat. With the War of Attrition and later the October Victory, it became the voice of a generation that refused to let defeat define its future. <b>Zeina Zeina.</b> The documentary takes audiences behind the scenes of the unusual and inspiring story behind the creation of one of the timeless songs in Egyptian cinema — born unexpectedly as a creative solution to an unforeseen production crisis. The film explores the making of “Enta Habibi” in 1956 and how its producer and star, Farid Al Atrash, faced a problem when he discovered that the film did not reach the required weight of film stock. Through archival materials, the documentary reveals how Farid Al Atrash, lyricist Mahmoud Fahmy Ibrahim, and director Youssef Chahine came together to create the song and integrate it into the film’s narrative, set during a Nubian wedding celebration featuring Shadia. <b>Ma Tezawqini Ya Mama.</b> The documentary tells the story behind one of Maha Sabry’s most famous songs, exploring the unusual circumstances surrounding its creation — a meeting that brought together Maha Sabry’s distinctive voice, the talent of then-young composer Baligh Hamdi, and the words of poet Abdel Rahman El-Khamissy. The film explores the different accounts surrounding the song’s creation, and traces how a simple coincidence brought together three remarkable talents, resulting in a song that became part of Egypt’s musical memory. <b>El-Postagiyya Eshtakou.</b> The documentary explores the inspiring story behind the timeless Egyptian song composed by Mohamed Abdel Wahab and performed by Raga’a Abdo in the mid-1940s, and how the idea emerged from a spontaneous incident witnessed by writer Abou El-Soud El-Ebiary, inspired by the complaint of a real postal worker overwhelmed by letters addressed to Badi’a Masabni. The film also sheds light on the political challenges the song faced after 1952, when it was temporarily banned from radio after its lyrics were misinterpreted, and on the secret behind its presence in Arab cultural memory for more than eighty years.',
      ar: '<b>واه يا عبد الودود.</b> يتناول الفيلم حكاية أغنية وُلدت من رحم صدمة نكسة 1967، وتحولت إلى صوت شعبي للمقاومة واستعادة الأمل في واحدة من أصعب اللحظات في التاريخ المصري. يرصد الفيلم كيف صاغ الشاعر أحمد فؤاد نجم كلمات الأغنية، ولحنها وأداها الشيخ إمام، في صورة رسالة مؤثرة من أب صعيدي إلى ابنه المرابط على الجبهة، تحثه على الثبات والصمود ورفض الاستسلام. ومع حرب الاستنزاف ثم انتصار أكتوبر، أصبحت صوتًا لجيل رفض أن تكون الهزيمة نهايته. <b>زينة زينة.</b> يأخذك الفيلم إلى الكواليس الغريبة والمُلهمة وراء ولادة إحدى الأغاني الخالدة في ذاكرة السينما المصرية، والتي وُلدت في الأساس كحل مبتكر لأزمة إنتاجية غير متوقعة. يروي الفيلم كواليس إنتاج فيلم «إنت حبيبي» عام 1956، وكيف واجه المنتج وبطل الفيلم فريد الأطرش أزمة بعد اكتشاف أن مدة الفيلم لم تحقق الوزن المطلوب لشريط السينما، وكيف اجتمع مع الشاعر محمود فهمي إبراهيم والمخرج يوسف شاهين لصناعة الأغنية ودمجها في مشهد فرح نوبي بمشاركة شادية. <b>ما تزوقيني يا ماما.</b> يتناول الفيلم حكاية واحدة من أشهر أغاني الفنانة مها صبري، ويرصد الظروف الطريفة والاستثنائية التي أحاطت بولادتها، في لقاء جمع بين صوت مها صبري وموهبة الملحن الشاب آنذاك بليغ حمدي وكلمات الشاعر عبد الرحمن الخميسي، ويتتبع كيف تحولت مصادفة بسيطة إلى تعاون فني أسهم في ولادة أغنية بقيت حاضرة في الذاكرة المصرية. <b>البوسطجية اشتكوا.</b> يتناول الفيلم القصة الملهمة وراء الأغنية المصرية الخالدة التي لحنها محمد عبد الوهاب وشدت بها رجاء عبده في منتصف الأربعينيات، وكيف استلهم الكاتب أبو السعود الإبياري الكلمات من تذمر ساعي بريد حقيقي بسبب كثرة الرسائل الموجهة إلى بديعة مصابني. كما يسلط الضوء على منعها من البث الإذاعي بعد ثورة يوليو 1952 نتيجة سوء تأويل كلماتها، وعلى سر استمرارها أكثر من ثمانين عامًا في الوجدان العربي.'
    },
    /* This title has no stills in the client's folder — only key art, one sheet
       per episode. The lead and the collage tiles are those sheets, cropped to
       the layout and resized, nothing else. */
    image: '/media/stills/hekaya-01.webp',
    tiles: [
      '/media/stills/hekaya-tp2.webp','/media/stills/hekaya-tp3.webp',
      '/media/stills/hekaya-tp4.webp','/media/stills/hekaya-tp1.webp'
    ],
    poster: '/media/posters/hekaya.webp',
    watch: 'https://www.youtube.com/watch?v=Tffjs7RU4fQ',
    embed: 'https://www.youtube-nocookie.com/embed/Tffjs7RU4fQ',
    promo: 'https://drive.google.com/file/d/1Ud00WXgrfKk-EWYhDHEeRD5MZRWjF0X-/view',
    /* Four episodes, each with its own sheet, promo and link in the client's
       folder. زينة زينة is the one he has not published to YouTube. */
    episodes: [
      { title: { en: 'Wah Ya Abd El-Wadoud', ar: 'واه يا عبد الودود' },
        desc:  { en: 'Negm wrote it, Sheikh Imam sang it — a father on the Nile writing to his son at the front after 1967.',
                 ar: 'كتبها نجم وغنّاها الشيخ إمام — رسالة أب صعيدي إلى ابنه على الجبهة بعد نكسة 1967.' },
        poster: '/media/stills/hekaya-ep1.webp',
        watch:  'https://www.youtube.com/watch?v=Tffjs7RU4fQ',
        promo:  'https://drive.google.com/file/d/1Ud00WXgrfKk-EWYhDHEeRD5MZRWjF0X-/view' },
      { title: { en: 'Zeina Zeina', ar: 'زينة زينة' },
        desc:  { en: 'Written in 1956 because “Enta Habibi” came up short on film stock — Farid Al Atrash, Youssef Chahine and a Nubian wedding.',
                 ar: 'كُتبت عام 1956 لأن «إنت حبيبي» لم يحقق الوزن المطلوب لشريط السينما — فريد الأطرش ويوسف شاهين وفرح نوبي.' },
        poster: '/media/stills/hekaya-ep2.webp',
        promo:  'https://drive.google.com/file/d/1UBEbQqVXhIgN6tVqbgFV2tc_5YyofZsM/view' },
      { title: { en: 'Ma Tezawqini Ya Mama', ar: 'ما تزوقيني يا ماما' },
        desc:  { en: 'Maha Sabry, a young Baligh Hamdi and the poet Abdel Rahman El-Khamissy — a song that arrived by accident.',
                 ar: 'مها صبري وبليغ حمدي الشاب والشاعر عبد الرحمن الخميسي — أغنية جاءت بالمصادفة.' },
        poster: '/media/stills/hekaya-ep3.webp',
        watch:  'https://www.youtube.com/watch?v=cwYXiFgBdWM',
        promo:  'https://drive.google.com/file/d/1bsK8yOBD9mNRPr_Mwf-8tw46G8mAN-Ts/view' },
      { title: { en: 'El-Postagiyya Eshtakou', ar: 'البوسطجية اشتكوا' },
        desc:  { en: 'Abdel Wahab’s melody, Raga’a Abdo’s voice, and a postman’s complaint about the mail piling up for Badi’a Masabni.',
                 ar: 'لحن عبد الوهاب وصوت رجاء عبده، وشكوى ساعي بريد من رسائل بديعة مصابني.' },
        poster: '/media/stills/hekaya-ep4.webp',
        watch:  'https://www.youtube.com/watch?v=-HvkAfGZ0po',
        promo:  'https://drive.google.com/file/d/1JynHak9ztdurB5TQFi7FMpczwtBBRu02/view' }
    ],
    gallery: ['/media/stills/hekaya-02.webp','/media/stills/hekaya-03.webp','/media/stills/hekaya-04.webp','/media/stills/hekaya-05.webp','/media/stills/hekaya-06.webp','/media/stills/hekaya-07.webp','/media/stills/hekaya-08.webp'], bts: []
    /* drive 1CToKnyUQAwfrTYT-EswcNU1TMKhpqgp6 — no stills and no feature file in
       the client's folder; posters and promos only. */
  },
  {
    id: 'otsuka',
    year: 2021,                    // Omar's note, Oct 2026: ٢٠٢١
    division: 'full',              // Omar, Oct 2026: goes in Full Production & Execution
    title:    { en: 'The Story of Egypt Otsuka', ar: 'قصة مصر أوتسوكا' },
    category: { en: 'Corporate Documentary', ar: 'فيلم تسجيلي مؤسسي' },
    role:     { en: 'Production — for Egypt Otsuka Pharmaceutical', ar: 'إنتاج — لصالح مصر أوتسوكا للأدوية' },
    note:     { en: '100 years in Japan · 45 years in Egypt', ar: '١٠٠ عام في اليابان · ٤٥ عامًا في مصر' },
    desc: {
      en: 'The history of Japan’s Otsuka and its journey in Egypt — and how the company met industrial and economic challenges to lead in medicines and intravenous solutions.',
      ar: 'تاريخ شركة أوتسوكا اليابانية ورحلة توسعها في مصر، وكيف واجهت التحديات الصناعية والاقتصادية لتصل إلى الريادة في صناعة الدواء والمحاليل الوريدية.'
    },
    /* Arabic verbatim from the client's file in the Drive folder; English is a translation. */
    synopsis: {
      en: 'The film “The Story of Egypt Otsuka — and how are we ready for the challenge?” offers a full account of the history and founding of the Japanese company Otsuka, its journey of expansion in Egypt, and how it faced industrial and economic challenges on the way to leadership in pharmaceuticals and intravenous solutions. The story of Otsuka: 100 years in Japan. The story of Egypt Otsuka: 45 years in Egypt.',
      ar: 'يقدم الفيلم «قصة مصر أوتسوكا - وازاي احنا جاهزين للتحدي؟» استعراضاً شاملاً لتاريخ ونشأة شركة أوتسوكا (Otsuka) اليابانية، ورحلة توسعها في مصر، بالإضافة إلى كيفية مواجهتها للتحديات الصناعية والاقتصادية للوصول إلى الريادة في مجال صناعة الدواء والمحاليل الوريدية. قصة أوتسوكا: ١٠٠ عام في اليابان. قصة مصر أوتسوكا: ٤٥ عامًا في مصر.'
    },
    image: '/media/stills/otsuka-01.webp', hero: '/media/stills/otsuka-01.webp',
    poster: '/media/posters/otsuka.webp',
    /* English cut on the English page, the Arabic cut on the Arabic page (both on YouTube). */
    watch:   'https://www.youtube.com/watch?v=5oPeUAmmVRY',
    embed:   'https://www.youtube-nocookie.com/embed/5oPeUAmmVRY',
    watchAr: 'https://www.youtube.com/watch?v=STjYvFp7ZQ0',
    embedAr: 'https://www.youtube-nocookie.com/embed/STjYvFp7ZQ0',
    gallery: [
      '/media/stills/otsuka-02.webp','/media/stills/otsuka-03.webp','/media/stills/otsuka-04.webp',
      '/media/stills/otsuka-05.webp','/media/stills/otsuka-06.webp','/media/stills/otsuka-07.webp',
      '/media/stills/otsuka-08.webp','/media/stills/otsuka-09.webp','/media/stills/otsuka-10.webp',
      '/media/stills/otsuka-11.webp','/media/stills/otsuka-12.webp'
    ],
    bts: []
    /* drive 1rn3sPyVojHsYmz9aEme9i7EeZuv_HmnV */
  },
  {
    id: 'helm-baqa-el-seera',
    year: 2023,                    // the client's own summary file is named "…٢٠٢٣"
    division: 'full',
    title:    { en: 'The Dream of a Lasting Legacy', ar: 'حلم بقاء السيرة' },
    category: { en: 'Documentary', ar: 'فيلم وثائقي' },
    /* Read off the film's own poster: الجزيرة الوثائقية top right, the Spirit mark
       under منتج منفذ, and إخراج عمر خضير. The one title in this section where the
       client is credited as director. */
    role:     { en: 'Directed by Omar Khodier · Executive Production — for Al Jazeera Documentary',
                ar: 'إخراج: عمر خضير · منتج منفذ — لصالح الجزيرة الوثائقية' },
    desc: {
      en: 'Dr Mona El-Sabban spent her life making film education reachable — from the editing table to Beirut and Palestinian cinema, and finally to an Arabic film school that teaches online, to students traditional education could not reach.',
      ar: 'كرّست الدكتورة منى الصبان حياتها لجعل تعليم السينما متاحًا — من طاولة المونتاج إلى بيروت والسينما الفلسطينية، وصولًا إلى مدرسة عربية تعلّم فنون السينما عن بُعد لمن لم يصل إليهم التعليم التقليدي.'
    },
    /* Verbatim from the client's own summary file in the film's Drive folder
       (فيلم حلم بقاء السيرة٢٠٢٣.docx). */
    synopsis: {
      en: 'The documentary “The Dream of a Lasting Legacy” takes audiences on a journey through the life of Dr. Mona El-Sabban, one of the pioneers of film education in the Arab world, who dedicated her career to transforming cinematic knowledge into an opportunity for anyone with a dream of becoming a filmmaker. From her early passion for editing and her studies at the Cinema Institute to working alongside some of Egypt’s leading directors, the film traces a professional journey that began behind the editing table and later took her to Beirut and Palestinian cinema, where she worked, taught, and helped nurture a new generation of filmmakers. Upon returning to Egypt, Mona El-Sobban embraced the future, championing the introduction of video and digital technologies into film education and working to modernize curricula and create an educational environment capable of keeping pace with technological change. But her greatest dream extended far beyond the walls of the institute. Through her vision and determination, she founded the Arab School for Cinema and Television, a pioneering initiative that made film education available online in Arabic, opening its doors to thousands of students across Egypt and the Arab world — including those whose circumstances or disabilities prevented them from accessing traditional education. Through testimonies, archival materials, and moments from her personal and professional journey, the film portrays a woman who saw education not simply as a profession, but as a mission and a means of shaping the future. “The Dream of a Lasting Legacy” is a film about an unstoppable passion and a woman who believed that the greatest legacy one can leave behind is knowledge that continues long after them — a legacy that refuses to end because its creator still believes she has so much more to give.',
      ar: 'يأخذ الفيلم الوثائقي «حلم بقاء السيرة» المشاهد في رحلة داخل حياة الدكتورة منى الصبان، إحدى أبرز رائدات تعليم السينما في العالم العربي، والتي كرّست مسيرتها لتحويل المعرفة السينمائية إلى فرصة متاحة لكل من يحلم بأن يصبح صانع أفلام. من شغفها المبكر بالمونتاج ودراستها في معهد السينما، إلى عملها مع كبار المخرجين، يرصد الفيلم محطات رحلة مهنية بدأت خلف طاولة المونتاج، ثم امتدت إلى بيروت والسينما الفلسطينية، حيث عملت ودرّست وأسهمت في صناعة جيل جديد من السينمائيين. وبعودتها إلى مصر، تدخل منى الصبان في مواجهة مع المستقبل، فتدفع نحو إدخال الفيديو والتقنيات الرقمية إلى تعليم السينما، وتعمل على تطوير المناهج وتأسيس بيئة تعليمية تواكب التحولات التكنولوجية. لكن حلمها الأكبر كان أبعد من جدران المعهد. فمن خلال رؤيتها وإصرارها، ولدت المدرسة العربية للسينما والتلفزيون، لتصبح تجربة رائدة أتاحت تعلم فنون السينما عن بُعد باللغة العربية، وفتحت أبوابها لآلاف الدارسين في مصر والعالم العربي، بمن فيهم من حالت ظروفهم أو إعاقتهم دون الوصول إلى التعليم التقليدي. ومن خلال شهادات ومواد أرشيفية ومحطات من حياتها الشخصية والمهنية، يكشف الفيلم عن امرأة لم ترَ التعليم مجرد مهنة، بل رسالة وأداة لصناعة المستقبل. «حلم بقاء السيرة» هو فيلم عن الشغف الذي لا يهدأ، وعن امرأة آمنت بأن أفضل ما يمكن أن يتركه الإنسان وراءه هو المعرفة التي تستمر بعده؛ سيرة لا تريد أن تنتهي، لأن صاحبَتها ما زالت تؤمن بأن لديها الكثير لتقدمه.'
    },
    /* The client's own stills from the film's Drive folder, resized only —
       no grade, no retouch. */
    image: '/media/stills/helm-baqa-el-seera-01.webp',
    /* The client's sheet is 3840x2160 key art rather than a portrait one-sheet;
       kept at its own ratio. */
    poster: '/media/posters/helm-baqa-el-seera.webp',
    watch: 'https://www.youtube.com/watch?v=RYyEdfoVtJQ',
    embed: 'https://www.youtube-nocookie.com/embed/RYyEdfoVtJQ',
    /* No promo button: the only other video in the folder is "Sequence 04.mp4",
       which the client has not named as a promo — confirm before linking it. */
    gallery: [
      '/media/stills/helm-baqa-el-seera-02.webp','/media/stills/helm-baqa-el-seera-03.webp',
      '/media/stills/helm-baqa-el-seera-04.webp','/media/stills/helm-baqa-el-seera-05.webp',
      '/media/stills/helm-baqa-el-seera-06.webp','/media/stills/helm-baqa-el-seera-07.webp',
      '/media/stills/helm-baqa-el-seera-08.webp','/media/stills/helm-baqa-el-seera-09.webp',
      '/media/stills/helm-baqa-el-seera-10.webp','/media/stills/helm-baqa-el-seera-11.webp',
      '/media/stills/helm-baqa-el-seera-12.webp','/media/stills/helm-baqa-el-seera-13.webp'
    ],
    bts: []
    /* drive 1Jze6FHOPdern0JL4bwqLZl533MLJXdHy */
  },
  {
    id: 'matbakh-om-el-hana',
    year: 2026,
    division: 'full',
    /* The sheet reads أم الهنا مع خلود — the presenter's name is part of the title. */
    title:    { en: 'Om El Hana with Kholoud', ar: 'أم الهنا مع خلود' },
    category: { en: 'Television Programme', ar: 'برنامج تلفزيوني' },
    /* The sheet carries the Spirit mark alone — no broadcaster, and no direction
       credit printed on it. The only title in this section with no commissioner. */
    role:     { en: 'Spirit Media Production · Presented by Kholoud', ar: 'إنتاج سبريت للإنتاج الفني · تقديم: خلود' },
    note:     { en: 'From the Saudi badia to the table.', ar: 'من البادية السعودية إلى السفرة.' },
    desc: {
      en: 'A Saudi programme that travels from the badia to the table — the dishes, how they are made, and the stories and customs that hold them.',
      ar: 'برنامج سعودي يأخذ المشاهد من البادية إلى السفرة — الأكلات الشعبية وطرق إعدادها وقصصها وارتباطها بالتراث والعادات.'
    },
    /* The Arabic is verbatim from the client's own file (برنامج أم الهنا.doc);
       he supplied no English, so the English here is a translation of it. */
    synopsis: {
      en: 'Om El Hana is a Saudi programme that takes the viewer on a journey through authentic Saudi cooking — from the heart of the Saudi badia, with its simplicity, its generosity and its ways of preparing food, to the table that gathers family and guests. The viewer comes to know the popular Saudi dishes, how they are made, the stories behind them and the way they are bound up with heritage and social custom, in a warm atmosphere that brings together food, storytelling and memory. Om El Hana: from the badia to the table, the story of a country told with the taste of authenticity.',
      ar: 'أم الهنا برنامج سعودي يأخذ المشاهد في رحلة ممتعة عبر المطبخ السعودي الأصيل، من قلب البادية السعودية حيث البساطة والكرم وعادات إعداد الطعام، وصولًا إلى السفرة التي تجمع العائلة والضيوف. يتعرف المشاهد على الأكلات الشعبية السعودية، طرق إعدادها، قصصها وارتباطها بالتراث والعادات الاجتماعية، في أجواء دافئة تجمع بين الطعام والحكاية والذاكرة. أم الهنا من البادية إلى السفرة، حكاية وطن تُروى بطعم الأصالة.'
    },
    /* The client's own stills from the programme's Drive folder, resized only —
       no grade, no retouch. */
    image: '/media/stills/matbakh-om-el-hana-01.webp',
    /* The client's sheet is 16:9 key art rather than a portrait one-sheet; kept
       at its own ratio. */
    poster: '/media/posters/matbakh-om-el-hana.webp',
    watch: 'https://drive.google.com/file/d/11bbUbgfml8B1xmvt1j8mfxT2H__Vnz6E/view?usp=sharing',
    embed: 'https://drive.google.com/file/d/11bbUbgfml8B1xmvt1j8mfxT2H__Vnz6E/preview',
    gallery: [
      '/media/stills/matbakh-om-el-hana-02.webp','/media/stills/matbakh-om-el-hana-03.webp',
      '/media/stills/matbakh-om-el-hana-04.webp','/media/stills/matbakh-om-el-hana-05.webp',
      '/media/stills/matbakh-om-el-hana-06.webp','/media/stills/matbakh-om-el-hana-07.webp',
      '/media/stills/matbakh-om-el-hana-08.webp','/media/stills/matbakh-om-el-hana-09.webp',
      '/media/stills/matbakh-om-el-hana-10.webp','/media/stills/matbakh-om-el-hana-11.webp',
      '/media/stills/matbakh-om-el-hana-12.webp','/media/stills/matbakh-om-el-hana-13.webp'
    ],
    bts: []
    /* drive 1l9UbNTffn1WW4rf592w1I24JQhHdYFTl — the folder's own cut is
       "final om el hana-_1.mp4" (206 MB); the page plays the client's existing
       Drive link, which must stay shared "anyone with the link". */
  },

  /* =======================================================================
     02 — POST PRODUCTION & CREATIVE SOLUTIONS
     Source: the client's "POST-PRODUCTION & CREATIVE SOLUTIONS" brief.
     Titles Spirit finished for someone else. Kept apart from section 01 on
     purpose: claiming a Pringles spot as a Spirit production overstates it.
     ======================================================================= */
  {
    id: 'ghariban-wa-laila',
    year: 2022,
    division: 'post',
    title:    { en: 'Ghariban & Laila', ar: 'غريبان وليلى' },
    category: { en: 'Short Film', ar: 'فيلم قصير' },
    role:     { en: 'Editing partnership & logistical support', ar: 'شراكة لوجستية في المونتاج ودعم ما بعد الإنتاج' },
    desc: {
      en: 'Among our post-production projects, Spirit Production contributed to the short film “Ghariban & Laila” (2022), providing logistical support and partnership during the editing process and helping ensure a smooth, efficient post-production workflow.',
      ar: 'من بين أعمالنا في مجال ما بعد الإنتاج، شاركت Spirit Production في الفيلم القصير «غريبان وليلى» (2022) من خلال شراكة لوجستية في مرحلة المونتاج، وتقديم الدعم اللازم لسير عملية ما بعد الإنتاج بكفاءة.'
    },
    /* The film's own published key frame, cropped and resized only. */
    image: '/media/stills/ghariban-wa-laila-01.webp',
    watchImg: '/media/stills/ghariban-wa-laila-02.webp',
    watch: 'https://vimeo.com/411160692',
    embed: 'https://player.vimeo.com/video/411160692',
    note: { en: 'Teaser.', ar: 'برومو.' },
    gallery: [
      '/media/stills/ghariban-wa-laila-01.webp',
      '/media/stills/ghariban-wa-laila-02.webp',
      '/media/stills/ghariban-wa-laila-03.webp'
    ], bts: []
    /* drive 1W-eHUndYkDrX6olbS9n0rl-BsG8wBirl — the folder holds only the Vimeo
       link, no stills and no sheet. */
  },
  {
    id: 'qatar-charity-showreel',
    year: 2025,
    division: 'post',
    title:    { en: 'Qatar Charity Showreel', ar: 'شوريل قطر الخيرية' },
    category: { en: 'Showreel', ar: 'شوريل' },
    role:     { en: 'Editing & post-production', ar: 'مونتاج وما بعد الإنتاج' },
    desc: {
      en: 'Spirit Production contributed to the editing and post-production of Qatar Charity’s 2025 showreel, shaping diverse footage into a cohesive visual narrative through editing, pacing, and creative post-production solutions.',
      ar: 'ساهمت Spirit Production في تنفيذ أعمال المونتاج وما بعد الإنتاج لشوريل قطر الخيرية لعام 2025، من خلال تنظيم ومعالجة المواد المصورة وبناء الإيقاع البصري والسردي، وصولًا إلى نسخة نهائية متماسكة تعكس حجم الأنشطة والمشروعات وتنوعها.'
    },
    /* A frame from the showreel itself (aerial, Qatar Charity HQ), cropped and resized only. */
    image: '/media/stills/qatar-charity-showreel-01.webp', hero: '/media/stills/qatar-charity-hero239.webp',
    watch: 'https://drive.google.com/file/d/1qQOwTv4RdlW93ym4ZJfEiPAHtemr9nrB/view?usp=share_link',
    embed: 'https://drive.google.com/file/d/1qQOwTv4RdlW93ym4ZJfEiPAHtemr9nrB/preview',
    gallery: [], bts: []
    /* drive 1qQOwTv4RdlW93ym4ZJfEiPAHtemr9nrB — TODO: confirm public-display clearance */
  },
  {
    id: 'pringles',
    /* the commercial and its stills are square (1:1) */
    ratio: '1/1',
    year: 2018,
    division: 'post',
    title:    { en: 'Pringles Commercial', ar: 'إعلان برينجلز' },
    category: { en: 'Commercial', ar: 'إعلان تجاري' },
    role:     { en: 'Editing & post-production', ar: 'مونتاج وما بعد الإنتاج' },
    desc: {
      en: 'Spirit Production contributed to the editing and post-production of a Pringles commercial, focusing on dynamic pacing, visual treatment, and polished storytelling tailored to the fast-paced nature of commercial content.',
      ar: 'شاركت Spirit Production في أعمال المونتاج وما بعد الإنتاج لإعلان Pringles، مع التركيز على الإيقاع السريع والمعالجة البصرية وتقديم المنتج بصورة جاذبة تتناسب مع طبيعة المحتوى الإعلاني وهوية العلامة التجارية.'
    },
    /* Frames from the client's own master (1080x1080, 16s), resized and cropped
       to the layout only — no grade, no retouch. The file sits in his قطر الخيرية
       folder as "1080 colord 2.mov"; its content and its 2018 date are what
       identify it. */
    image: '/media/stills/pringles-01.webp',
    watch: 'https://drive.google.com/file/d/1Qf1R0Pg5e7WtNrK0N6JDf9x-8DE_WQEN/view?usp=sharing',
    embed: 'https://drive.google.com/file/d/1Qf1R0Pg5e7WtNrK0N6JDf9x-8DE_WQEN/preview',
    pnPoster: '/media/stills/pringles-06.webp',
    stills: ['/media/stills/pringles-05.webp','/media/stills/pringles-04.webp','/media/stills/pringles-03.webp','/media/stills/pringles-t3.webp'],
    tiles: [
      '/media/stills/pringles-t1.webp','/media/stills/pringles-t2.webp',
      '/media/stills/pringles-t3.webp','/media/stills/pringles-t4.webp'
    ],
    /* Square, because the master is — this cut was made for social. */
    gallery: [
      '/media/stills/pringles-02.webp','/media/stills/pringles-03.webp',
      '/media/stills/pringles-04.webp','/media/stills/pringles-05.webp',
      '/media/stills/pringles-06.webp'
    ],
    bts: []
  },
  {
    id: 'qatar-museums',
    /* source video is vertical (1080x1920) */
    ratio: '9/16',
    year: 2024,                    // the brief says 2024; the client's files are dated 2023 — confirm
    division: 'post',
    title:    { en: 'Qatar Museums', ar: 'أعمال خاصة بمتاحف قطر' },
    category: { en: 'Exhibition Films · Four Pieces', ar: 'أفلام معارض · أربع قطع' },
    role:     { en: 'Post-production & creative solutions', ar: 'ما بعد الإنتاج والحلول الإبداعية' },
    desc: {
      en: 'Spirit Production contributed to a range of projects for Qatar Museums, providing post-production and creative solutions and supporting the development of visual content tailored to the cultural and artistic identity of each project.',
      ar: 'ساهمت Spirit Production في عدد من الأعمال والمشروعات الخاصة بمتاحف قطر، من خلال تقديم خدمات ما بعد الإنتاج والحلول الإبداعية، والمساهمة في تطوير وتنفيذ المحتوى البصري بما يتناسب مع الطابع الثقافي والفني لكل مشروع.'
    },
    synopsis: {
      en: 'A set of short vertical films made for Qatar Museums and for Mathaf, the Arab Museum of Modern Art in Doha. Each one takes a single subject — a calligrapher, a sculptor, a tradition of embroidery — and builds it out of archival photographs, documents and artworks, animated and captioned in Arabic and English for the exhibition and its audiences online. The work is post-production and design rather than shooting: assembling the sources, animating them, setting the type, timing the captions and finishing each piece to the museum’s identity.',
      ar: 'مجموعة أفلام رأسية قصيرة أُنتجت لمتاحف قطر وللمتحف العربي للفن الحديث في الدوحة. يتناول كل فيلم موضوعًا واحدًا — خطّاط، أو نحّات، أو تقليد من تقاليد التطريز — ويبنيه من صور ووثائق وأعمال فنية أرشيفية، تتحرك وتُكتب بالعربية والإنجليزية للمعرض ولجمهوره على الإنترنت. العمل هنا ما بعد إنتاج وتصميم أكثر منه تصوير: تجميع المواد وتحريكها وضبط الخط وتوقيت العبارات وإنهاء كل قطعة على هوية المتحف.'
    },
    /* Frames from the client's own masters, cropped to the layout and resized —
       no grade, no retouch. These films carry Qatar Museums and Mathaf branding
       and third-party archival photographs; clearance before publicising widely. */
    image: '/media/stills/qatar-museums-hero.webp',
    hero: '/media/stills/qatar-museums-hero.webp', epsImg: '/media/stills/qatar-museums-ep3.webp',
    tiles: [
      '/media/stills/qatar-museums-t1.webp','/media/stills/qatar-museums-t2.webp',
      '/media/stills/qatar-museums-t3.webp','/media/stills/qatar-museums-t4.webp'
    ],
    episodes: [
      { title: { en: 'The Written Word', ar: 'الكلمة المخطوطة' },
        desc:  { en: 'Hassan Massoudy, who spent eight years in advertising before the Arabic letter became his subject — for Mathaf’s “Baghdad: Apple of My Eye”.',
                 ar: 'حسن المسعود، الذي عمل ثماني سنوات في الدعاية والإعلان قبل أن يصبح الحرف العربي موضوعه — لمعرض «بغداد قُرَّةُ العين» بالمتحف العربي للفن الحديث.' },
        poster: '/media/stills/qatar-museums-ep1.webp',
        watch:  'https://drive.google.com/file/d/14B1LwfO2dNWn91OGeKdbxPKYCevT3jXJ/view' },
      { title: { en: 'Portrait of a Lady', ar: 'صورة سيدة' },
        desc:  { en: 'How photography preserved the evolution of Palestinian embroidery — for “Labour of Love: Embroidering Palestinian History”.',
                 ar: 'كيف حفظت الفوتوغرافيا تطوّر التطريز الفلسطيني — لمعرض «غَزْل العروق: حياكة تاريخ فلسطين».' },
        poster: '/media/stills/qatar-museums-ep2.webp',
        watch:  'https://drive.google.com/file/d/13ivCTZE13r4NKXrBl_N1lBA-op4EtEh9/view' },
      { title: { en: 'Baghdadiyat (Two Women)', ar: 'بغداديات (امرأتان)' },
        desc:  { en: 'Jewad Selim — Paris, Rome and Baghdad, the Fine Arts Institute’s sculpture department, and the Baghdad Modern Art Group.',
                 ar: 'جواد سليم — باريس وروما وبغداد، وقسم النحت في معهد الفنون الجميلة، وجماعة بغداد للفن الحديث.' },
        poster: '/media/stills/qatar-museums-ep3.webp',
        watch:  'https://drive.google.com/file/d/1Y2LajJD_zvBUKD9QzeYtu9EJ3vZfOLgD/view' },
      { title: { en: 'Etel Adnan — Simone Fattal', ar: 'إيتيل عدنان — سيمون فاتال' },
        desc:  { en: 'The Arabic edition of the pair’s exhibition film.',
                 ar: 'النسخة العربية من فيلم معرض الفنانتين.' },
        watch:  'https://drive.google.com/file/d/1JSwsPCe4M1CONeb1G6B6dct-0IAOs3dc/view' }
    ],
    gallery: [], bts: []
    /* drive 1tN1Z_na5VAASKO5YfirRjt4FjBfPBbi3 */
  },

  /* =======================================================================
     03 — PRODUCTION SUPPORT & LOGISTICS
     Source: the client's "PRODUCTION SUPPORT & LOGISTICS" brief, which names
     these five by title and gives the collaborating country for each. English
     titles below are his, not ours.
     ======================================================================= */
  {
    id: 'ahl-taybah',
    /* source video is vertical (1080x1920) */
    ratio: '9/16',
    year: 2022,
    division: 'support',
    title:    { en: 'The Good People of Thebes', ar: 'أهل طيبة الطيبة' },
    category: { en: 'Documentary', ar: 'فيلم وثائقي' },
    /* The client's own cut carries the الجزيرة الوثائقية bug throughout. */
    role:     { en: 'Local production partner — for Al Jazeera Documentary', ar: 'شريك إنتاج محلي — لصالح الجزيرة الوثائقية' },
    desc: {
      en: 'Medina through the people who live beside the Prophet’s Mosque — the city, its courtyards and its neighbours, filmed vertically.',
      ar: 'المدينة المنورة من خلال من يعيشون بجوار المسجد النبوي — المدينة وساحاتها وجيرانها، بتصوير رأسي.'
    },
    /* Frames from the client's own cut (1080x1920), cropped to the layout and
       resized — no grade, no retouch. The broadcaster bug is left where it sits. */
    image: '/media/stills/ahl-taybah-hero2.webp',
    watchImg: '/media/stills/ahl-taybah-03.webp', hero: '/media/stills/ahl-taybah-hero2.webp',
    tiles: [
      '/media/stills/ahl-taybah-t1.webp','/media/stills/ahl-taybah-t2.webp',
      '/media/stills/ahl-taybah-t3.webp','/media/stills/ahl-taybah-t4.webp'
    ],
    watch: 'https://drive.google.com/file/d/1L1zxCyyNtEkewVicMHeZ-oMCGZ24QtcR/view?usp=sharing',
    embed: 'https://drive.google.com/file/d/1L1zxCyyNtEkewVicMHeZ-oMCGZ24QtcR/preview',
    gallery: [], bts: []
    /* The subject is المدينة المنورة, not Egypt — the "Egypt" in the old role line
       looked wrong against the footage; confirm what Spirit's role actually was. */
  },
  {
    id: 'palestinian-cinema',
    year: 2021,                                   // TODO: confirm year
    division: 'support',
    title:    { en: 'Palestinian Cinema Before the Nakba', ar: 'سينما فلسطين ما قبل النكبة' },
    category: { en: 'Documentary', ar: 'فيلم وثائقي' },
    role:     { en: 'Local production partner — with Palestine & France', ar: 'شريك إنتاج محلي — بالتعاون مع فلسطين وفرنسا' },
    desc: {
      en: 'A documentary made in collaboration with Palestinian and French partners.',
      ar: 'فيلم تسجيلي بالتعاون مع شركاء من فلسطين وفرنسا.'
    },
    /* No client material for this title yet — the old lead was artwork
       generated before his folders arrived, so it has been taken off. */
    /* The film's own published key frame, cropped and resized only. */
    image: '/media/stills/palestinian-cinema-02.webp', portrait: true,
    watchImg: '/media/stills/palestinian-cinema-03.webp', hero: '/media/stills/palestinian-cinema-02.webp',
    portrait: true,
    watch: 'https://www.youtube.com/shorts/VYhQ-g_kq-4',
    embed: 'https://www.youtube-nocookie.com/embed/VYhQ-g_kq-4',
    aj360: 'https://www.aljazeera360.com/video/870764',
    gallery: [], bts: []
  },
  {
    id: 'the-traveler',
    year: 2019,                                   // TODO: confirm year
    division: 'support',
    title:    { en: 'The Travelers Series — Mohamed Bayram V', ar: 'سلسلة الرحالة.. محمد بيرم الخامس' },
    category: { en: 'Documentary Series', ar: 'سلسلة وثائقية' },
    role:     { en: 'Local production partner — with Tunisia', ar: 'شريك إنتاج محلي — بالتعاون مع تونس' },
    desc: {
      en: 'A documentary series made in collaboration with Tunisian partners.',
      ar: 'سلسلة وثائقية بالتعاون مع شركاء من تونس.'
    },
    /* No client material for this title yet — the old lead was artwork
       generated before his folders arrived, so it has been taken off. */
    /* The film's own published key frame, cropped and resized only. */
    image: '/media/stills/the-traveler-01.webp',
    watchImg: '/media/stills/the-traveler-03.webp',
    watch: 'https://www.youtube.com/watch?v=eKcPgoE49hw',
    embed: 'https://www.youtube-nocookie.com/embed/eKcPgoE49hw',
    aj360: 'https://www.aljazeera360.com/video/668375',
    gallery: [], bts: []
  },
  {
    id: 'less-than-147',
    year: 2018,                                   // TODO: confirm year
    division: 'support',
    title:    { en: 'Under 147 cm', ar: 'أقل من 147 سم' },
    category: { en: 'Documentary Film', ar: 'فيلم تسجيلي' },
    role:     { en: 'Local production partner — with Morocco', ar: 'شريك إنتاج محلي — بالتعاون مع المغرب' },
    desc: {
      en: 'A documentary made in collaboration with Moroccan partners.',
      ar: 'فيلم تسجيلي بالتعاون مع شركاء من المغرب.'
    },
    /* No client material for this title yet — the old lead was artwork
       generated before his folders arrived, so it has been taken off. */
    /* The film's own published key frame, cropped and resized only. */
    image: '/media/stills/less-than-147-01.webp',
    watchImg: '/media/stills/less-than-147-02.webp',
    watch: 'https://www.youtube.com/watch?v=IBHwH6JolPg',
    embed: 'https://www.youtube-nocookie.com/embed/IBHwH6JolPg',
    aj360: 'https://www.aljazeera360.com/video/697809',
    gallery: [], bts: []
  },
  {
    id: 'pension',
    year: 2017,
    division: 'support',
    title:    { en: 'Pension', ar: 'بنسيون' },
    category: { en: 'Documentary Film', ar: 'فيلم تسجيلي' },
    role:     { en: 'Local production partner — Egypt', ar: 'شريك إنتاج محلي — مصر' },
    desc: {
      en: 'A documentary among Spirit’s collaborative projects in Egypt.',
      ar: 'فيلم تسجيلي ضمن مشاريع سبريت التعاونية في مصر.'
    },
    /* The film's own key frame, from the client's published cut. Cropped to the
       layout and resized, nothing else. */
    /* the film's own published frame, full 16:9, resize only */
    image: '/media/stills/pension-16x9.webp',
    hero: '/media/stills/pension-frame.webp', watchImg: '/media/stills/pension-02.webp',
    watch: 'https://www.youtube.com/watch?v=NGPbP1Y-wP4&t=2s',
    embed: 'https://www.youtube-nocookie.com/embed/NGPbP1Y-wP4',
    gallery: [], bts: []
  },

  /* =======================================================================
     AWAITING A SECTION
     These two were on the site before the client restructured Our Work, and
     he has not named them in any of the three briefs. They are kept here in
     full — nothing is lost — but `division` is blank so they are not drawn.
     Give either one a division above and it appears immediately.
     ======================================================================= */
  {
    id: 'al-sadanah',
    year: 2023,                                   // TODO: confirm year
    division: '',
    title:    { en: 'Al-Sadanah', ar: 'السدنة' },
    category: { en: 'Documentary', ar: 'فيلم وثائقي' },
    role:     { en: 'Direction', ar: 'إخراج' },
    desc: {
      en: 'A documentary directed by Omar Khodier for the Saudi market, produced as part of the company’s ongoing work in cultural and heritage storytelling.',
      ar: 'فيلم وثائقي من إخراج عمر خضير للسوق السعودي، ضمن أعمال الشركة المستمرة في سرد القصص الثقافية والتراثية.'
    },
    image: '/media/stills/al-sadanah-01.webp',
    gallery: [
      '/media/stills/al-sadanah-02.webp',
      '/media/stills/al-sadanah-03.webp',
      '/media/stills/al-sadanah-04.webp'
    ],
    watch: 'https://www.youtube.com/watch?v=tDAeDctkIJA',
    embed: 'https://www.youtube-nocookie.com/embed/tDAeDctkIJA',
    bts: []
  },
  {
    id: 'abu-siraj',
    year: 2021,                                   // TODO: confirm year
    division: '',
    title:    { en: 'Abu Siraj: A Story of Melody', ar: 'أبو سراج.. حكاية نغم' },
    category: { en: 'Documentary', ar: 'فيلم وثائقي' },
    role:     { en: 'Production & Direction', ar: 'إنتاج وإخراج' },
    desc: {
      en: 'A documentary produced and directed under Spirit Media Production.',
      ar: 'فيلم وثائقي من إنتاج وإخراج سبريت للإنتاج الفني.'
    },
    image: '/media/stills/abu-siraj-01.webp',
    gallery: [
      '/media/stills/abu-siraj-02.webp',
      '/media/stills/abu-siraj-03.webp',
      '/media/stills/abu-siraj-04.webp'
    ],
    watch: 'https://drive.google.com/file/d/1DA1Rv_k8WHoCDmZPh5LHaTtLdM7UYXbB/view?usp=sharing',
    embed: 'https://drive.google.com/file/d/1DA1Rv_k8WHoCDmZPh5LHaTtLdM7UYXbB/preview',
    bts: []
  }
];


/* ---------------------------------------------------------------------------
   THE THREE SECTIONS OF "OUR WORK"
   Edit the copy here and the page follows. `image` is optional: a section with
   no cover draws a typographic plate instead of a photograph, so an unfinished
   section still looks deliberate.
   --------------------------------------------------------------------------- */
window.SPIRIT_DIVISIONS = [
  {
    id: 'full',
    n:  '01',
    title: { en: 'Full Production & Execution', ar: 'الإنتاج والتنفيذ الكامل' },
    lead:  { en: 'End-to-End Production Services', ar: 'إنتاج وتنفيذ متكامل' },
    desc: {
      en: 'We manage the entire project from concept to final delivery, including planning, pre-production, filming, crew and equipment management, and full supervision across every stage of production.',
      ar: 'نتولى المشروع بالكامل من الفكرة وحتى التسليم النهائي، بما يشمل التخطيط، والـPre-production، والتصوير، وإدارة الطاقم والمعدات، والإشراف على جميع مراحل التنفيذ.'
    },
    image: '/assets/img/div/01-full.webp'
  },
  {
    id: 'post',
    n:  '02',
    title: { en: 'Post Production & Creative Solutions', ar: 'ما بعد الإنتاج والحلول الإبداعية' },
    lead:  { en: 'From Raw Footage to Powerful Stories.', ar: 'من المادة الخام إلى قصص مؤثرة.' },
    desc: {
      en: 'The creative process doesn’t end when filming wraps. We manage every stage of post-production and creative development — editing, colour, motion graphics, visual effects, sound design and final mastering — turning raw footage into polished content ready for delivery across platforms.',
      ar: 'لا تتوقف عملية صناعة المحتوى بانتهاء التصوير. ندير جميع مراحل ما بعد الإنتاج والحلول الإبداعية — المونتاج، وتصحيح الألوان، والرسوم المتحركة، والمؤثرات البصرية، وتصميم ومزج الصوت، والمعالجة النهائية — لتحويل المادة المصورة إلى محتوى متكامل جاهز للعرض على مختلف المنصات.'
    },
    image: '/assets/img/div/02-post.webp'
  },
  {
    id: 'support',
    n:  '03',
    title: { en: 'Production Support & Logistics', ar: 'المشاركة في التنفيذ والخدمات اللوجستية' },
    lead:  { en: 'Seamless Support. Efficient Execution.', ar: 'دعم سلس وتنفيذ فعّال.' },
    desc: {
      en: 'We provide comprehensive production support and logistics tailored to each project’s needs. From professional crews, equipment and locations to permits, transportation, coordination and on-ground services, we make sure every part of a production runs smoothly and on schedule.',
      ar: 'نوفر دعمًا إنتاجيًا ولوجستيًا متكاملًا وفقًا لاحتياجات كل مشروع، بدءًا من توفير الطواقم والمعدات والمواقع، وصولًا إلى التصاريح والنقل والتنسيق والخدمات الميدانية، لضمان تنفيذ سلس واحترافي وفق الجدول الزمني المحدد.'
    },
    image: '/assets/img/div/03-support.webp'
  }
];


/* SPIRIT MEDIA PRODUCTION — behaviour. No dependencies. */
(function () {
  'use strict';

  var KEY = 'spirit-lang', root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------ language ------------------------------
  /* In the Next.js build the locale is a route (/en, /ar) and <html lang dir>
  /* is rendered server-side, so the renderers below just read it. */
  function L() { return document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en'; }

  /* ------------------------------------------------------------- chrome -- */
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('stuck', window.scrollY > 40); };
    onScroll(); addEventListener('scroll', onScroll, { passive: true });
  }

  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        menu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
    addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { burger.click(); burger.focus(); }
    });
  }

  document.querySelectorAll('[data-scroll]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = document.querySelector(b.getAttribute('data-scroll'));
      if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ------------------------------------------------------------ reveals -- */
  function watch(nodes) {
    if (!('IntersectionObserver' in window) || reduce) {
      nodes.forEach(function (n) { n.classList.add('in'); }); return;
    }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: .06 });
    nodes.forEach(function (n) { io.observe(n); });
  }
  watch([].slice.call(document.querySelectorAll('.rv')));

  /* ----------------------------------------------------------- parallax -- */
  var par = [].slice.call(document.querySelectorAll('[data-parallax]'));
  if (par.length && !reduce) {
    var ticking = false;
    var run = function () {
      var vh = innerHeight;
      par.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var k = parseFloat(el.getAttribute('data-parallax')) || .08;
        var mid = r.top + r.height / 2 - vh / 2;
        var img = el.querySelector('img') || el;
        img.style.transform = 'translate3d(0,' + (-mid * k).toFixed(1) + 'px,0) scale(' + (1 + k * 1.6) + ')';
      });
      ticking = false;
    };
    addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(run); }
    }, { passive: true });
    addEventListener('resize', run, { passive: true });
    run();
  }

  /* ------------------------------------------------- background clips --- */
  /* Only loaded on a wide screen, when motion is welcome and the connection
     is not metered. Everywhere else the still poster is the whole story, so
     phones never pay for a megabyte of video. */
  function backgroundClips() {
    var holders = [].slice.call(document.querySelectorAll('[data-video]'));
    if (!holders.length) return;

    var conn = navigator.connection || {};
    var slow = conn.saveData === true || /^(slow-)?2g$/.test(conn.effectiveType || '');
    var ok = !reduce && !slow;   /* phones get the clip too — no cover anywhere */

    holders.forEach(function (box) {
      var mp4s  = (box.getAttribute('data-video') || '').split(',').filter(Boolean);
      var webms = (box.getAttribute('data-video-webm') || '').split(',').filter(Boolean);
      var still = box.getAttribute('data-poster');

      function fallback() {
        if (!still || box.querySelector('img')) return;
        var im = document.createElement('img');
        im.src = still; im.alt = ''; im.decoding = 'async'; im.loading = 'lazy';
        box.insertBefore(im, box.firstChild);
      }
      if (!ok) { fallback(); return; }

      var vids = null, at = 0, dead = false, built = false;

      function show(i) {
        if (!vids) return;
        vids.forEach(function (v, k) { v.classList.toggle('on', k === i); });
      }
      function start(i) {
        if (!vids || dead) return;
        var v = vids[i];
        if (!v) return;
        var q = v.play();
        if (q && q.catch) q.catch(function () {});
      }
      function pauseAll() {
        if (vids) vids.forEach(function (v) { v.pause(); });
      }

      function build(i, eager) {
        var v = document.createElement('video');
        if (webms[i]) {
          var sw = document.createElement('source');
          sw.src = webms[i]; sw.type = 'video/webm'; v.appendChild(sw);
        }
        var sm = document.createElement('source');
        sm.src = mp4s[i]; sm.type = 'video/mp4'; v.appendChild(sm);
        v.muted = true; v.defaultMuted = true;
        v.playsInline = true; v.setAttribute('playsinline', '');
        v.setAttribute('aria-hidden', 'true');
        v.tabIndex = -1;
        v.loop = mp4s.length === 1;
        v.preload = eager ? 'auto' : 'none';
        return v;
      }

      function boot() {
        if (built) return;
        built = true;

        vids = mp4s.map(function (_, i) { return build(i, i === 0); });
        vids.forEach(function (v) { box.appendChild(v); });

        vids.forEach(function (v, i) {
          v.addEventListener('playing', function () { if (!dead) show(i); });
          v.addEventListener('canplay', function () { if (!dead && i === at) show(i); });

          /* wake the next clip shortly before the hand-off */
          v.addEventListener('timeupdate', function () {
            if (vids.length < 2 || !v.duration) return;
            if (v.duration - v.currentTime < 2.2) {
              var nx = vids[(i + 1) % vids.length];
              if (nx.preload === 'none') { nx.preload = 'auto'; nx.load(); }
            }
          });

          v.addEventListener('ended', function () {
            if (vids.length < 2) return;
            at = (i + 1) % vids.length;
            vids[at].currentTime = 0;
            start(at);
            show(at);
            setTimeout(function () { v.pause(); v.currentTime = 0; }, 1400);
          });

          v.addEventListener('error', function () {
            if (vids.length === 1) {
              dead = true;
              if (v.parentNode) v.parentNode.removeChild(v);
              fallback();
            }
          });
        });

        start(0);
      }

      if ('IntersectionObserver' in window) {
        /* build only once it is within a screen of the viewport */
        new IntersectionObserver(function (en, o) {
          if (en[0].isIntersecting) { boot(); o.disconnect(); }
        }, { rootMargin: '400px' }).observe(box);

        /* and stop decoding whenever it is off screen */
        new IntersectionObserver(function (en) {
          en.forEach(function (x) {
            if (dead || !vids) return;
            if (x.isIntersecting) start(at); else pauseAll();
          });
        }, { threshold: .01 }).observe(box);
      } else {
        boot();
      }
    });
  }

  /* Start straight away — the clips are small and the hero should move at once. */
  backgroundClips();

  /* ------------------------------------------------------ video facades -- */
  /* Film players. Drive's player ignores autoplay, so a click-to-inject facade
     meant two taps and a black frame while Drive booted (worst on phones). Drive
     embeds now load quietly as they come near the screen and are revealed once
     ready, so the first tap lands on the real play button. YouTube and Vimeo keep
     the still and start playing on the first tap. */
  function wire(box) {
    if (box.dataset.wired) return;
    box.dataset.wired = '1';
    var src = box.getAttribute('data-embed') || '';
    var drive = /drive\.google\.com/.test(src);
    if (drive) box.classList.add('is-drive');
    var f = null;
    var reveal = function () {
      if (!f) return;
      f.style.opacity = '1';
      f.style.pointerEvents = 'auto';
      box.classList.remove('loading');
      box.classList.add('live');
      box.querySelectorAll('video').forEach(function (bg) {
        bg.pause(); bg.innerHTML = ''; bg.removeAttribute('src'); bg.load();
      });
    };
    var make = function (auto) {
      if (f) return;
      var u = src;
      if (auto && !drive) u += (u.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1&playsinline=1&rel=0';
      f = document.createElement('iframe');
      f.src = u;
      f.title = box.getAttribute('data-embed-title') || 'Video player';
      f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      f.allowFullscreen = true;
      f.style.opacity = '0';
      f.style.pointerEvents = 'none';
      f.style.transition = 'opacity .45s cubic-bezier(.4,0,.2,1)';
      f.addEventListener('load', reveal);
      box.appendChild(f);
    };
    var go = function () {
      if (box.classList.contains('live')) return;
      box.classList.add('loading');
      var pl = box.querySelector('.play');
      if (pl && !pl.querySelector('.spin')) { var sp = document.createElement('span'); sp.className = 'spin'; pl.appendChild(sp); }
      make(true);
      if (drive) setTimeout(reveal, 2500);
    };
    box.addEventListener('click', go);
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
    });

    if (drive || box.getAttribute('data-embed-auto')) {
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es, ob) {
          if (es[0].isIntersecting) { ob.disconnect(); make(false); }
        }, { rootMargin: '900px 0px' });
        io.observe(box);
      } else {
        make(false);
      }
    }
  }
  document.querySelectorAll('[data-embed]').forEach(wire);

  /* --------------------------------------------------- services index --- */
  var index = document.getElementById('index'), view = document.getElementById('idxView');
  if (index && view) {
    var rows = [].slice.call(index.querySelectorAll('.idx'));
    var vN = view.querySelector('.idx-n'), vT = view.querySelector('.idx-t');
    var vA = view.querySelector('#idxArt');

    /* Preload each service still once so the cross-fade never shows a gap. */
    rows.forEach(function (r) {
      var src = r.getAttribute('data-svc');
      if (src) { var im = new Image(); im.src = src; }
    });

    var swapTo = function (n, t, src) {
      if (!vN || !vT) return;
      if (vN.textContent === n && vT.textContent === t) return;
      view.classList.add('swap');
      setTimeout(function () {
        vN.textContent = n; vT.textContent = t;
        if (vA && src && vA.getAttribute('src') !== src) vA.setAttribute('src', src);
        view.classList.remove('swap');
      }, 220);
    };
    var pick = function (r) {
      var n = (r.querySelector('.n') || {}).textContent || '';
      var t = r.querySelector('.t [data-l="' + L() + '"]') || r.querySelector('.t');
      swapTo(n.trim(), (t ? t.textContent : '').trim(), r.getAttribute('data-svc'));
    };
    rows.forEach(function (r) {
      r.addEventListener('mouseenter', function () { pick(r); });
      r.addEventListener('focus', function () { pick(r); });
    });
    if (rows.length) pick(rows[0]);
    document.addEventListener('langchange', function () { if (rows.length) pick(rows[0]); });
  }

  /* ------------------------------------------------------------- works --- */
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var ARROW = '<svg class="ar" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  var T = {
    view:  { en: 'View Project',  ar: 'تفاصيل المشروع' },
    watch: { en: 'Watch',         ar: 'مشاهدة' },
    aProm: { en: 'The Promo',          ar: 'البرومو' },
    aPost: { en: 'The Poster',         ar: 'البوستر' },
    aOst:  { en: 'Soundtrack',         ar: 'الموسيقى التصويرية' }
  };

  /* The six things the client asked every film to carry, as a row of actions
     fixed to the foot of its display. A button is drawn only when there is
     something behind it, so a film with no promo or no score shows five and
     still reads as finished rather than broken. */
  /* A film may ship one poster or one per language — the client gave علي إسماعيل
     an Arabic sheet and an English sheet, so each reader gets their own. A plain
     string still works, which is what every other title has. */
  /* Client, 16 Oct: project dates show only in section 01. */
  function yearOf(p) { return p && p.division === 'full' ? (p.year || '') : ''; }
  function plateN(p) { return yearOf(p) ? String(yearOf(p)).slice(-2) : (p.division === 'post' ? '02' : '03'); }

  /* Client, 16 Oct: every project shows in its own frame shape — reels and
     shorts tall (9:16), films and programmes wide (16:9). `ratio` in work-data
     wins; `portrait: true` means 9:16. */
  function ratioOf(p) { return (p && p.ratio) || (p && p.portrait ? '9/16' : '16/9'); }
  function isTall(p) { var r = ratioOf(p).split('/'); return (+r[0]) < (+r[1]); }
  function isSquare(p) { var r = ratioOf(p).split('/'); return (+r[0]) === (+r[1]); }

  function posterSrc(v, l) {
    return (v && typeof v === 'object') ? (v[l] || v.en || v.ar) : v;
  }

  /* Client, 16 Oct: every button names what the project actually is —
     "Watch the Showreel", "Watch the Programme", "Watch the Documentary"… */
  var KINDS = {
    doc:   { watch:['Watch the Documentary','مشاهدة الفيلم الوثائقي'], sum:['Documentary Summary','ملخص الفيلم الوثائقي'], stills:['Stills from the Documentary','صور من الفيلم الوثائقي'], eps:['Episodes','الحلقات'], ep:['Watch the Episode','مشاهدة الحلقة'] },
    drama: { watch:['Watch the Docudrama','مشاهدة الدراما الوثائقية'], sum:['Docudrama Summary','ملخص الدراما الوثائقية'], stills:['Stills from the Docudrama','صور من الدراما الوثائقية'], eps:['Episodes','الحلقات'], ep:['Watch the Episode','مشاهدة الحلقة'] },
    series:{ watch:['Watch the Series','مشاهدة السلسلة'], sum:['Series Summary','ملخص السلسلة'], stills:['Stills from the Series','صور من السلسلة'], eps:['Episodes','الحلقات'], ep:['Watch the Episode','مشاهدة الحلقة'] },
    prog:  { watch:['Watch the Programme','مشاهدة البرنامج'], sum:['Programme Summary','ملخص البرنامج'], stills:['Stills from the Programme','صور من البرنامج'], eps:['Episodes','الحلقات'], ep:['Watch the Episode','مشاهدة الحلقة'] },
    reel:  { watch:['Watch the Showreel','مشاهدة الشوريل'], sum:['About the Showreel','عن الشوريل'], stills:['Stills from the Showreel','صور من الشوريل'], eps:['Pieces','الأجزاء'], ep:['Watch','مشاهدة'] },
    ad:    { watch:['Watch the Commercial','مشاهدة الإعلان'], sum:['About the Commercial','عن الإعلان'], stills:['Stills from the Commercial','صور من الإعلان'], eps:['Spots','الإعلانات'], ep:['Watch the Spot','مشاهدة الإعلان'] },
    corp:  { watch:['Watch the Corporate Film','مشاهدة الفيلم المؤسسي'], sum:['About the Film','عن الفيلم'], stills:['Stills from the Film','صور من الفيلم'], eps:['Films','الأفلام'], ep:['Watch the Film','مشاهدة الفيلم'] },
    exhib: { watch:['Watch the Films','مشاهدة الأفلام'], sum:['About the Films','عن الأفلام'], stills:['Stills from the Films','صور من الأفلام'], eps:['The Films','الأفلام'], ep:['Watch the Film','مشاهدة الفيلم'] },
    short: { watch:['Watch the Short Film','مشاهدة الفيلم القصير'], sum:['Film Summary','ملخص الفيلم'], stills:['Stills from the Film','صور من الفيلم'], eps:['Episodes','الحلقات'], ep:['Watch the Episode','مشاهدة الحلقة'] },
    film:  { watch:['Watch the Film','مشاهدة الفيلم'], sum:['Film Summary','ملخص الفيلم'], stills:['Stills from the Film','صور من الفيلم'], eps:['Episodes','الحلقات'], ep:['Watch the Episode','مشاهدة الحلقة'] }
  };
  function kindOf(p) {
    if (p && p.kind && KINDS[p.kind]) return p.kind;
    var c = ((p && p.category && p.category.en) || '').toLowerCase();
    if (/showreel/.test(c)) return 'reel';
    if (/programme|program|television/.test(c)) return 'prog';
    if (/series/.test(c)) return 'series';
    if (/drama/.test(c)) return 'drama';
    if (/exhibition/.test(c)) return 'exhib';
    if (/commercial|advert/.test(c)) return 'ad';
    if (/corporate/.test(c)) return 'corp';
    if (/short/.test(c)) return 'short';
    if (/documentary/.test(c)) return 'doc';
    return 'film';
  }
  function K(p, key, l) { var v = KINDS[kindOf(p)][key]; return l === 'ar' ? v[1] : v[0]; }
  function projectHref(project, lang) {
    return '/' + lang + '/work/' + encodeURIComponent(project.id);
  }

  function actions(p, l) {
    var href = projectHref(p, l);
    var a = [];
    var add = function (label, to, mode) {
      a.push('<a class="act" href="' + esc(to) + '"' +
             (mode === 'ext' ? ' target="_blank" rel="noopener"' : '') +
             (mode === 'dl' ? ' data-lb' : '') + '>' + label + '</a>');
    };
    if (p.embed || p.watch)                       add(K(p, 'watch', l), href + '#film');
    /* A series earns a way into its episode list; without it a title whose
       films are all in the episodes block would show a single lone button. */
    if ((p.episodes || []).length)                add(K(p, 'eps', l),   href + '#episodes');
    if (p.promo)                                  add(T.aProm[l], p.promo, 'ext');
    if (p.poster)                                 add(T.aPost[l], posterSrc(p.poster, l), 'dl');
    if ((p.synopsis && (p.synopsis[l] || p.synopsis.en)) ||
        (p.desc && (p.desc[l] || p.desc.en)))     add(K(p, 'sum', l),  href + '#summary');
    if (p.soundtrack)                             add(T.aOst[l],  href + '#score');
    if ((p.gallery || []).length)                 add(K(p, 'stills', l), href + '#stills');
    return a.length ? '<div class="acts">' + a.join('') + '</div>' : '';
  }

  function row(p, l) {
    var title = esc(p.title[l] || p.title.en);
    var cat = esc((p.category && (p.category[l] || p.category.en)) || '');
    var role = esc((p.role && (p.role[l] || p.role.en)) || '');
    var desc = esc((p.desc && (p.desc[l] || p.desc.en)) || '');
    var href = projectHref(p, l);
    /* A vertical source frame (Drive posters, shorts) is flagged `portrait` in
       work-data and gets a 9:16 reel preview card instead of a wide 16:9 one,
       so the frame is never pillarboxed or cropped. */
    var reel = !!(p.image && isTall(p));
    var visual = p.image
      ? '<img src="' + esc(p.image) + '" srcset="' + esc(p.image.replace(/\.webp$/, '@sm.webp')) +
        (reel ? ' 450w, ' : ' 800w, ') + esc(p.image) + (reel ? ' 900w" ' : ' 1600w" ') +
        'sizes="' + (reel ? '(max-width:900px) 62vw, 24vw' : '(max-width:900px) 92vw, 46vw') + '" ' +
        'alt="' + title + '" loading="lazy" decoding="async" ' +
        (reel ? 'width="900" height="1600"' : 'width="1600" height="900"') + '>'
      : '<span class="plate" aria-hidden="true">' +
          '<span class="grain"></span><span class="plate-ring"></span>' +
          '<span class="plate-n">' + esc(plateN(p)) + '</span>' +
          (cat ? '<span class="lab plate-cat">' + cat + '</span>' : '') +
          '<span class="plate-mark">Spirit Media Production</span>' +
        '</span>';
    return '' +
      '<article class="work rv' + (reel ? ' work--reel' : '') + '">' +
        '<a class="work-fig" href="' + href + '" aria-label="' + title + '">' +
          visual +
          (reel ? '<span class="reel-play" aria-hidden="true"></span>' : '') +
          (yearOf(p) ? '<span class="work-yr">' + esc(yearOf(p)) + '</span>' : '') +
        '</a>' +
        '<div>' +
          (cat ? '<span class="lab lab--gold work-cat">' + cat + '</span>' : '') +
          '<h3 class="d3">' + title + '</h3>' +
          (desc ? '<p class="body">' + desc + '</p>' : '') +
          (role ? '<div class="work-role"><span>' + role + '</span></div>' : '') +
          actions(p, l) +
          '<div class="work-links">' +
            '<a class="cta" href="' + href + '">' + T.view[l] + ARROW + '</a>' +
            (p.watch ? '<a class="cta cta--gold" href="' + esc(p.watch) + '" target="_blank" rel="noopener">' +
                       T.watch[l] + ARROW + '</a>' : '') +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* The editorial collage the client chose: a small frame low on the left, a
     tall lead frame, the title block through the middle, two frames at the top
     right and one below them — then the six actions in a panel fixed to its
     foot. A frame that has not been supplied yet falls back to the film-leader
     plate, so the shape holds from the day a title is added to the day its
     stills arrive. */
  function collage(p, l) {
    var title = esc(p.title[l] || p.title.en);
    var cat   = esc((p.category && (p.category[l] || p.category.en)) || '');
    var role  = esc((p.role && (p.role[l] || p.role.en)) || '');
    var desc  = esc((p.desc && (p.desc[l] || p.desc.en)) || '');
    var href  = projectHref(p, l);
    /* Normally the collage tiles are stills. حكاية أغنية has none — it is four
       episodes and the client supplied a sheet for each — so `tiles` lets a
       title feed the collage without claiming to have stills. */
    var g     = p.tiles || p.gallery || [];
    /* A wide (16:9) title leads with a full film frame, never a tall crop of
       one: a still not already used in the tiles, or `lead` if set. */
    var lead0 = p.lead || (p.tiles ? (p.gallery || [])[0] : (p.gallery || [])[4]);
    var wide  = !isTall(p) && !isSquare(p) && lead0;
    var leadImg = (!isTall(p) && lead0) || '';

    var plate = function () {
      return '<span class="plate" aria-hidden="true"><span class="grain"></span>' +
             '<span class="plate-ring"></span><span class="plate-n">' +
             esc(plateN(p)) + '</span></span>';
    };
    var tile = function (src, cls) {
      var inner = src
        /* The small variant really is 800px across and the full one 1600 — say so,
           or the browser sizes the tile off a width that was never true. */
        ? '<img src="' + esc(src) + '" srcset="' + esc(src.replace(/\.webp$/, '@sm.webp')) +
          ' 800w, ' + esc(src) + ' 1600w" sizes="(max-width:640px) 50vw, 25vw" ' +
          'alt="" loading="lazy" decoding="async">'
        : plate();
      return '<a class="cg-fig ' + cls + '" href="' + href + '" tabindex="-1" aria-hidden="true">' +
             inner + '</a>';
    };

    return '' +
      '<article class="cg rv' + (isTall(p) ? ' cg--v' : isSquare(p) ? ' cg--v cg--s' : (wide ? ' cg--w' : '')) + '">' +
        tile(g[0], 'cg-a') +
        '<a class="cg-fig cg-main" href="' + href + '" aria-label="' + title + '">' +
          (leadImg
            ? '<img src="' + esc(leadImg) + '" srcset="' + esc(leadImg.replace(/\.webp$/, '@sm.webp')) + ' 800w, ' + esc(leadImg) +
              ' 1600w" sizes="(max-width:1080px) 92vw, 62vw" alt="' + title + '" loading="lazy" decoding="async">'
            : p.image
            ? '<img src="' + esc(p.image) + '" alt="' + title + '" loading="lazy" decoding="async">'
            : plate()) +
        '</a>' +
        '<div class="cg-tx">' +
          '<h3 class="d2 cg-t">' + title + '</h3>' +
          '<p class="lab cg-meta">' + (yearOf(p) ? esc(yearOf(p)) + (cat ? ' &middot; ' : '') : '') + cat + '</p>' +
          '<span class="cg-rule" aria-hidden="true"></span>' +
          (desc ? '<p class="body cg-d">' + desc + '</p>' : '') +
          (role ? '<p class="lab cg-role">' + role + '</p>' : '') +
        '</div>' +
        tile(g[1], 'cg-b') +
        tile(g[2], 'cg-c') +
        tile(g[3], 'cg-d') +
        '<div class="cg-foot">' +
          actions(p, l) +
          /* Same buttons as the list cards (client's pick, Oct 2026). */
          '<div class="work-links">' +
            '<a class="cta" href="' + href + '">' + T.view[l] + ARROW + '</a>' +
            (p.watch ? '<a class="cta cta--gold" href="' + esc(p.watch) + '" target="_blank" rel="noopener">' +
                       T.watch[l] + ARROW + '</a>' : '') +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* The collage is the client's chosen treatment for his own productions, so
     section 01 uses it whether or not the stills have arrived; elsewhere a
     title earns it by having a lead frame and three more. */
  function card(p, l, force) {
    return (force || (p.image && (p.tiles || p.gallery || []).length >= 3)) ? collage(p, l) : row(p, l);
  }

  /* ------------------------------------------------- client panel (Oct 20) */
  /* Omar's own composition ("قالب واجهة إعلامية عربية سينمائية"): the poster in a
     red frame, the title, meta and "about" through the middle, the key frame in
     a slanted, glowing frame, and a row of cards underneath — promo, watch,
     stills, soundtrack — each captioned with an arrow rule. The frame takes the
     project's own shape: 16:9 films, 9:16 reels, 1:1 square spots. */
  var P = {
    about: { en: 'About the Work', ar: 'عن العمل' },
    more:  { en: 'From the Work',  ar: 'من العمل' },
    tracks:{ en: 'tracks', ar: 'مقطوعة' }
  };
  var WAVE = (function () {
    var b = '', h = [6,12,20,9,16,26,14,8,22,30,18,10,24,15,7,19,28,12,9,17,23,11,6,14,21,27,13,8,16,10];
    for (var i = 0; i < h.length; i++) b += '<rect x="' + (i * 6) + '" y="' + (16 - h[i] / 2) + '" width="3" height="' + h[i] + '" rx="1.5"/>';
    return '<svg class="pn-wave" viewBox="0 0 180 32" aria-hidden="true">' + b + '</svg>';
  })();
  function srcset(src, big, small) {
    return esc(src.replace(/\.webp$/, '@sm.webp')) + ' ' + small + 'w, ' + esc(src) + ' ' + big + 'w';
  }
  function panel(p, l) {
    var title = esc(p.title[l] || p.title.en);
    var cat   = esc((p.category && (p.category[l] || p.category.en)) || '');
    var role  = esc((p.role && (p.role[l] || p.role.en)) || '');
    var desc  = esc((p.desc && (p.desc[l] || p.desc.en)) || '');
    var href  = projectHref(p, l);
    var g     = p.gallery || [];
    var tall  = isTall(p), sq = isSquare(p);
    var collageType = !!(p.tiles || g.length >= 3);
    /* key frame: Omar's chosen still, else a full film frame, else the lead */
    var hero  = p.hero || (!tall && !sq && (p.tiles ? g[0] : g[4])) || (sq && g[0]) || p.image || '';
    /* poster slot: the one-sheet, else the portrait lead the collage used */
    var poster = p.pnPoster ? p.pnPoster : p.poster ? posterSrc(p.poster, l) : (collageType && !tall && p.image) || '';
    var used = {}; used[hero] = 1;
    var pick = function (list) { for (var i = 0; i < list.length; i++) if (list[i] && !used[list[i]]) { used[list[i]] = 1; return list[i]; } return ''; };

    var cards = [];
    var card = function (cls, label, to, inner, ext) {
      cards.push('<a class="pn-card ' + cls + '" href="' + esc(to) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' +
        '<span class="pn-thumb">' + inner + '</span>' +
        '<span class="pn-cap"><span>' + label + '</span><i aria-hidden="true"></i></span></a>');
    };
    var plain = function (src) { return '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async">'; };
    var img = function (src) {
      return src ? '<img src="' + esc(src) + '" srcset="' + srcset(src, 1600, 800) + '" sizes="(max-width:900px) 46vw, 22vw" alt="" loading="lazy" decoding="async">' : '<span class="plate" aria-hidden="true"><span class="grain"></span></span>';
    };
    if (p.promo) card('pn-promo', T.aProm[l], p.promo, img(pick(g.slice(1).concat(p.tiles || [], [hero]))) + '<span class="pn-play" aria-hidden="true"></span>', true);
    if (p.embed || p.watch) card('pn-watch', K(p, 'watch', l), href + '#film', p.watchImg ? plain(p.watchImg) : img(pick(g.slice(2).concat(p.tiles || [], [p.image, hero]))) + '<span class="pn-play" aria-hidden="true"></span>');
    if ((p.episodes || []).length) {
      var ep = p.epsImg || (p.episodes.filter(function (e) { return e.poster; })[0] || {}).poster;
      card('pn-eps', K(p, 'eps', l), href + '#episodes', ep ? '<img src="' + esc(ep) + '" alt="" loading="lazy" decoding="async">' : img(''));
    }
    if (g.length || p.stills) {
      var st = p.stills ? p.stills.slice(0, 4) : [];
      if (!p.stills) for (var i = 0; i < g.length && st.length < 4; i++) if (!used[g[i]]) st.push(g[i]);
      if (!p.stills && st.length < 4) for (var j = 0; j < g.length && st.length < 4; j++) if (st.indexOf(g[j]) < 0) st.push(g[j]);
      card('pn-stills pn-n' + st.length, K(p, 'stills', l), href + '#stills',
        st.map(function (s) { return '<img src="' + esc(s.replace(/\.webp$/, '@sm.webp')) + '" alt="" loading="lazy" decoding="async">'; }).join(''));
    }
    if (p.soundtrack) {
      var n = (p.soundtrack.tracks || []).length;
      card('pn-ost', T.aOst[l], href + '#score',
        (p.soundtrack.cover ? '<img src="' + esc(p.soundtrack.cover) + '" alt="" loading="lazy" decoding="async">' : '') +
        '<span class="pn-ost-ui"><span class="pn-play pn-play--big" aria-hidden="true"></span>' + WAVE +
        (n ? '<span class="pn-len">' + n + ' ' + P.tracks[l] + '</span>' : '') + '</span>');
    }

    var meta = [cat, yearOf(p)].filter(Boolean).join(' <span class="pn-dot">&bull;&bull;</span> ');
    return '' +
      '<article class="pn rv' + (tall ? ' pn--v' : sq ? ' pn--s' : '') + (poster ? '' : ' pn--noposter') + '">' +
        (poster ? '<a class="pn-poster" href="' + esc(poster) + '" data-lb aria-label="' + title + ' — ' + T.aPost[l] + '"><img src="' + esc(poster) + '" alt="" loading="lazy" decoding="async"></a>' : '') +
        '<div class="pn-tx">' +
          '<h3 class="pn-t"><a href="' + href + '">' + title + '</a></h3>' +
          '<span class="pn-rule" aria-hidden="true"></span>' +
          (meta ? '<p class="pn-meta">' + meta + '</p>' : '') +
          (desc ? '<h4 class="pn-h">' + P.about[l] + '<i aria-hidden="true"></i></h4><p class="pn-d">' + desc + '</p>' : '') +
          (role ? '<p class="pn-role">' + role + '</p>' : '') +
          '<a class="cta pn-go" href="' + href + '">' + T.view[l] + ARROW + '</a>' +
        '</div>' +
        '<a class="pn-hero" href="' + href + '" tabindex="-1" aria-hidden="true"><span class="pn-hero-in"' + (hero ? ' style="--bg:url(&quot;' + esc(hero.replace(/\.webp$/, '@sm.webp')) + '&quot;)"' : '') + '>' +
          (hero ? '<img src="' + esc(hero) + '"' + (!tall && !sq && /-(hero|0[2-9]|1\d)\.webp$/.test(hero) || hero.indexOf('16x9') > 0 ? ' srcset="' + srcset(hero, 1600, 800) + '" sizes="(max-width:900px) 92vw, 46vw"' : '') + ' alt="" loading="lazy" decoding="async">' : '<span class="plate" aria-hidden="true"><span class="grain"></span></span>') +
        '</span></a>' +
        (cards.length ? '<div class="pn-row"><h4 class="pn-h pn-h--row">' + P.more[l] + '<i aria-hidden="true"></i></h4><div class="pn-cards pn-c' + cards.length + '">' + cards.join('') + '</div></div>' : '') +
      '</article>';
  }

  var teaser = document.getElementById('worksTeaser');
  if (teaser && window.SPIRIT_WORKS) {
    var drawTeaser = function () {
      var l = L();
      /* The front page is the shop window, so two rules apply that the Work
         page does not need: it leads with Spirit's own productions, and it
         only shows titles that have a real still — topping up from the
         co-productions rather than filling it with placeholder cards. */
      var recent = function (a) {
        return a.sort(function (x, y) { return (y.year || 0) - (x.year || 0); });
      };
      var shot = function (d) {
        return recent(window.SPIRIT_WORKS.filter(function (p) {
          return p.division === d && p.image;
        }));
      };
      var pick = shot('full').concat(shot('support')).slice(0, 4);
      if (!pick.length) pick = recent(window.SPIRIT_WORKS.slice()).slice(0, 4);
      teaser.innerHTML = pick.map(function (p) { return card(p, l); }).join('');
      watch([].slice.call(teaser.querySelectorAll('.rv')));
    };
    drawTeaser();
    document.addEventListener('langchange', drawTeaser);
  }

  var grid = document.getElementById('works');
  if (grid && window.SPIRIT_WORKS) {
    /* Oldest first by default. The client's brief reads the section from the
       bottom up — "هنبدا من تحت بفيلم اسمه موتورينو العاصمة" — so Motorino, the
       first production the company made, opens section 01 and the filmography
       runs forward from there. The control still flips it either way. */
    var order = 'oldest';
    try { order = localStorage.getItem('spirit-sort') || 'oldest'; } catch (e) {}

    /* Our Work reads as three separate bodies of work. Each section draws its
       own full-bleed cover carrying its number, title, lead and description,
       then its own list. The sort control at the top reorders all three at
       once, so the reading order never differs between them. A section with no
       titles yet is left out rather than drawn as an empty heading. */
    var band = function (d, items, l) {
      var t    = esc(d.title[l] || d.title.en);
      var lead = esc((d.lead && (d.lead[l] || d.lead.en)) || '');
      var desc = esc((d.desc && (d.desc[l] || d.desc.en)) || '');
      var fig  = d.image
        ? '<img src="' + esc(d.image) + '" srcset="' +
          esc(d.image.replace(/\.webp$/, '@sm.webp')) + ' 1200w, ' + esc(d.image) + ' 2400w" ' +
          'sizes="100vw" alt="" loading="lazy" decoding="async">'
        : '<span class="plate" aria-hidden="true"><span class="grain"></span>' +
          '<span class="plate-ring"></span><span class="plate-n">' + esc(d.n) + '</span>' +
          '<span class="plate-mark">Spirit Media Production</span></span>';
      return '' +
        '<section class="band" id="band-' + esc(d.id) + '">' +
          '<figure class="band-fig rv">' + fig +
            '<span class="band-scrim" aria-hidden="true"></span>' +
            '<figcaption class="band-cap"><span class="wrap">' +
              '<span class="band-box">' +
                '<span class="lab band-n">' + esc(d.n) + '</span>' +
                '<span class="d2 band-t">' + t + '</span>' +
                (lead ? '<span class="lab lab--gold band-lead">' + lead + '</span>' : '') +
                (desc ? '<span class="band-d">' + desc + '</span>' : '') +
              '</span>' +
            '</span></figcaption>' +
          '</figure>' +
          '<div class="wrap"><div class="works">' +
            items.map(function (p) { return panel(p, l); }).join('') +
          '</div></div>' +
        '</section>';
    };

    var draw = function () {
      var l = L();
      var list = window.SPIRIT_WORKS.slice().sort(function (a, b) {
        var ay = a.year || 0, by = b.year || 0;
        return order === 'oldest' ? ay - by : by - ay;
      });
      var bands = window.SPIRIT_DIVISIONS || [];
      var shown = 0;
      grid.innerHTML = bands.length
        ? bands.map(function (d) {
            var items = list.filter(function (p) { return p.division === d.id; });
            shown += items.length;
            return items.length ? band(d, items, l) : '';
          }).join('')
        : '<div class="wrap"><div class="works">' +
          list.map(function (p) { return card(p, l); }).join('') + '</div></div>';
      watch([].slice.call(grid.querySelectorAll('.rv')));
      var c = document.querySelector('[data-work-count]');
      if (c) c.textContent = shown || list.length;
      document.querySelectorAll('.sort-o').forEach(function (o) {
        o.setAttribute('aria-checked', o.getAttribute('data-sort') === order ? 'true' : 'false');
      });
      var lbl = document.querySelector('[data-sort-label]');
      if (lbl) {
        lbl.innerHTML = order === 'oldest'
          ? '<span data-l="en">Oldest First</span><span data-l="ar">القديم أولاً</span>'
          : '<span data-l="en">Newest First</span><span data-l="ar">الحديث أولاً</span>';
      }
    };

    var sb = document.getElementById('sortBtn'), sm = document.getElementById('sortMenu');
    if (sb && sm) {
      sb.addEventListener('click', function (e) {
        e.stopPropagation();
        var o = sm.classList.toggle('open');
        sb.setAttribute('aria-expanded', o ? 'true' : 'false');
      });
      sm.addEventListener('click', function (e) {
        var o = e.target.closest('.sort-o');
        if (!o) return;
        order = o.getAttribute('data-sort');
        try { localStorage.setItem('spirit-sort', order); } catch (err) {}
        draw();
        sm.classList.remove('open');
        sb.setAttribute('aria-expanded', 'false');
      });
      document.addEventListener('click', function (e) {
        if (!e.target.closest('.sorter')) {
          sm.classList.remove('open'); sb.setAttribute('aria-expanded', 'false');
        }
      });
      addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { sm.classList.remove('open'); sb.setAttribute('aria-expanded', 'false'); }
      });
    }
    /* The server already renders the list in English, oldest first. Redrawing
       it on load would discard that HTML and repeat the whole render for no
       visible change, so only draw when the locale or the saved sort differs
       from what the server sent. */
    var serverLang = document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
    if (serverLang !== 'en' || order !== 'oldest') draw();
    document.addEventListener('langchange', draw);
  }

  /* --------------------------------------------------------------- form -- */
  var form = document.getElementById('contactForm');
  if (form) {
    var msg = document.getElementById('formMsg');
    var say = function (kind, en, ar) {
      if (!msg) return;
      msg.className = 'fmsg ' + kind;
      msg.innerHTML = '<span data-l="en">' + en + '</span><span data-l="ar">' + ar + '</span>';
    };
    var ts = document.getElementById('f-ts');
    if (ts) ts.value = Date.now();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      if (!String(fd.get('name') || '').trim() || !String(fd.get('email') || '').trim() ||
          !String(fd.get('message') || '').trim()) {
        say('err', 'Please complete the required fields.', 'يرجى استكمال الحقول المطلوبة.');
        return;
      }
      var btn = form.querySelector('[type="submit"]');
      if (btn) { btn.disabled = true; btn.style.opacity = '.55'; }
      fd.set('lang', L());

      fetch(form.getAttribute('action'), { method: 'POST', body: fd })
        .then(function (r) { return r.json().catch(function () { return { ok: r.ok }; }); })
        .then(function (res) {
          if (res && res.ok) {
            form.reset();
            say('ok', 'Thank you — your message has been sent. We will be in touch shortly.',
                      'شكرًا لك — تم إرسال رسالتك. سنتواصل معك قريبًا.');
          } else {
            say('err', (res && res.error) || 'Something went wrong. Please email us directly.',
                       'حدث خطأ ما. يرجى مراسلتنا عبر البريد الإلكتروني مباشرة.');
          }
        })
        .catch(function () {
          say('err', 'Network error. Please email info@spiritmediaproduction.com.',
                     'خطأ في الشبكة. يرجى مراسلتنا على info@spiritmediaproduction.com.');
        })
        .finally(function () { if (btn) { btn.disabled = false; btn.style.opacity = ''; } });
    });
  }

  /* ---------------------------------------------------------------- map -- */
  var map = document.querySelector('[data-map]');
  if (map && 'IntersectionObserver' in window) {
    var mio = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) {
        var f = document.createElement('iframe');
        f.src = map.getAttribute('data-map');
        f.loading = 'lazy';
        f.title = 'Mokattam City, Cairo';
        f.referrerPolicy = 'no-referrer-when-downgrade';
        map.appendChild(f);
        mio.disconnect();
      }
    }, { rootMargin: '360px' });
    mio.observe(map);
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();


/* Spirit — bridge behaviour for the older pages: back-to-top, and landing on a
   chosen Our Work section (work.html#band-full|post|support) once the page has
   rendered its sections. */
(function(){
  'use strict';
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var b=document.createElement('button');b.className='totop';b.type='button';b.setAttribute('aria-label','Back to top');
  b.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 19V6M6 12l6-6 6 6"/></svg>';document.body.appendChild(b);
  addEventListener('scroll',function(){b.classList.toggle('on',scrollY>innerHeight*.9)},{passive:true});
  b.addEventListener('click',function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'})});

  function land(){
    var h=location.hash; if(!/^#band-/.test(h)) return;
    var id=h.slice(1), user=false, t0=Date.now();
    function off(){var nav=document.getElementById('nav');return nav?nav.offsetHeight:76}
    function stop(){user=true}
    addEventListener('wheel',stop,{passive:true,once:true});addEventListener('touchstart',stop,{passive:true,once:true});addEventListener('keydown',stop,{once:true});
    if(window.ResizeObserver){var w=document.getElementById('works')||document.body;var ro=new ResizeObserver(function(){if(!user&&Date.now()-t0<15000){var el=document.getElementById(id);if(el){var d=el.getBoundingClientRect().top-off();if(Math.abs(d)>3)scrollTo(0,scrollY+d+1)}}else ro.disconnect()});ro.observe(w)}
    (function tick(){
      if(user) return;
      var el=document.getElementById(id);
      if(el){var d=el.getBoundingClientRect().top-off();if(Math.abs(d)>3) scrollTo(0,scrollY+d+1)}
      /* keep it pinned while covers and stills load in and push the layout */
      if(Date.now()-t0<12000) setTimeout(tick,80);
    })();
  }
  if(document.readyState==='complete') land(); else addEventListener('load',land);
  addEventListener('hashchange',land);
  document.addEventListener('click',function(e){var a=e.target.closest('a[href^="work.html#band-"]');if(!a)return;
    if(/work(\.html)?$/.test(location.pathname)){e.preventDefault();history.replaceState(null,'',a.getAttribute('href').replace('work.html',''));land();
      var m=document.getElementById('menu');if(m&&m.classList.contains('open')){var bu=document.getElementById('burger');if(bu)bu.click()}}});

  /* ---- preview images in place (posters, stills): no downloads ---------- */
  var lb=null, list=[], at=0;
  function lbShow(i){at=(i+list.length)%list.length;var im=lb.querySelector('img');im.src=list[at];
    lb.querySelector('.lb-prev').hidden=lb.querySelector('.lb-next').hidden=list.length<2}
  function lbOpen(href,group){
    if(!lb){lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
      lb.innerHTML='<button class="lb-x" type="button" aria-label="Close">&times;</button><button class="lb-prev" type="button" aria-label="Previous">&#8249;</button><img alt=""><button class="lb-next" type="button" aria-label="Next">&#8250;</button>';
      document.body.appendChild(lb);
      lb.addEventListener('click',function(e){
        if(e.target.closest('.lb-prev')){lbShow(at-1);return}
        if(e.target.closest('.lb-next')){lbShow(at+1);return}
        if(e.target.tagName!=='IMG')lbClose()});
      addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;
        if(e.key==='Escape')lbClose();if(e.key==='ArrowRight')lbShow(at+(document.dir==='rtl'?-1:1));if(e.key==='ArrowLeft')lbShow(at+(document.dir==='rtl'?1:-1))});
      var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
      lb.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50&&list.length>1)lbShow(at+(dx<0?1:-1));x0=null},{passive:true});}
    list=group?[].slice.call(document.querySelectorAll('a[data-lb="'+group+'"]')).map(function(a){return a.getAttribute('href')}):[href];
    lbShow(Math.max(0,list.indexOf(href)));lb.classList.add('on');document.documentElement.style.overflow='hidden'}
  function lbClose(){lb.classList.remove('on');document.documentElement.style.overflow='';lb.querySelector('img').removeAttribute('src')}
  document.addEventListener('click',function(e){var a=e.target.closest('a[data-lb]');if(!a)return;e.preventDefault();
    lbOpen(a.getAttribute('href'),a.getAttribute('data-lb')||'')});

  /* ---- phones: the Oldest/Newest switch sits on the page, not in the menu -- */
  function sortBar(){
    var list=document.querySelector('#band-full .works');if(!list||list.previousElementSibling&&list.previousElementSibling.classList.contains('sort-bar'))return;
    var cur=document.querySelector('.sort-o[aria-checked="true"]');var v=cur?cur.getAttribute('data-sort'):'oldest';
    var bar=document.createElement('div');bar.className='sort-bar';bar.setAttribute('role','radiogroup');
    bar.innerHTML=['oldest','newest'].map(function(k){return '<button type="button" role="radio" data-s="'+k+'" aria-checked="'+(k===v)+'">'+
      (k==='oldest'?'<span data-l="en">Oldest First</span><span data-l="ar">القديم أولاً</span>':'<span data-l="en">Newest First</span><span data-l="ar">الحديث أولاً</span>')+'</button>'}).join('');
    bar.addEventListener('click',function(e){var bt=e.target.closest('[data-s]');if(!bt)return;
      var o=document.querySelector('.sort-o[data-sort="'+bt.getAttribute('data-s')+'"]');if(o)o.click()});
    list.parentNode.insertBefore(bar,list)}
  var works=document.getElementById('works');
  if(works){sortBar();new MutationObserver(sortBar).observe(works,{childList:true})}

  /* ---- soundtrack player: load the selected Drive preview in-page --------- */
  function ostPlay(trackButton){var trackList=trackButton.closest('.ost-body');if(!trackList)return;
    var trackFrame=trackList.querySelector('.ost-track-player');if(!trackFrame)return;
    var source=trackButton.getAttribute('data-src');if(!source)return;
    var status=trackList.querySelector('.ost-status');
    trackFrame.title=trackButton.getAttribute('data-track-name')+' player';
    trackFrame.onerror=function(){if(!status)return;var lang=document.documentElement.lang==='ar'?'ar':'en';
      status.textContent=status.getAttribute('data-error-'+lang);status.classList.add('is-error')};
    trackFrame.src=source;trackFrame.hidden=false;
    trackList.querySelectorAll('.ost-has').forEach(function(trackOption){var selected=trackOption===trackButton;
      trackOption.classList.toggle('on',selected);trackOption.setAttribute('aria-current',selected?'true':'false')});
    if(status){status.textContent=document.documentElement.lang==='ar'?'المقطوعة المحددة: ':'Selected track: ';
      status.textContent+=trackButton.getAttribute('data-track-name');status.classList.remove('is-error')}}
  document.addEventListener('click',function(e){var trackButton=e.target.closest('.ost-has');if(trackButton)ostPlay(trackButton)});
})();

/* frames never crop a picture whose shape differs: show it whole over a soft blurred copy */
(function () {
  var fit = function (im) {
    var box = im.parentNode; if (!box || !im.naturalWidth) return;
    if (!box.matches('.pn-thumb,.pn-hero-in')) return;
    var b = im.getBoundingClientRect(); if (!b.width || !b.height) return;
    var d = (im.naturalWidth / im.naturalHeight) / (b.width / b.height);
    if (box.classList.contains('pn-hero-in')) { box.style.aspectRatio = im.naturalWidth + ' / ' + im.naturalHeight; return; }
    if (Math.abs(d - 1) > 0.25) { box.classList.add('fit'); box.style.setProperty('--bg', 'url("' + (im.currentSrc || im.src) + '")'); }
  };
  var shape = function (im) { if (im.naturalWidth && im.parentNode && im.parentNode.classList.contains('pn-poster')) im.style.aspectRatio = im.naturalWidth + ' / ' + im.naturalHeight; };
  document.addEventListener('load', function (e) { if (e.target.tagName === 'IMG') { shape(e.target); fit(e.target); } }, true);
  var scan = function () { document.querySelectorAll('.pn-poster > img').forEach(function (im) { if (im.complete) shape(im); }); document.querySelectorAll('.pn-thumb > img, .pn-hero-in > img').forEach(function (im) { if (im.complete) fit(im); }); };
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('load', scan);
})();
