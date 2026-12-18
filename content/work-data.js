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
       image:    'media/stills/my-film.webp', // 3:4 lead frame for the collage.
                                              // Leave '' and a film-leader
                                              // plate is drawn instead.
       portrait: true,                        // OPTIONAL, row cards only: a 9:16
                                              // source renders as a reel preview.
       watch:    'https://…',                 // the public link people click
       embed:    'https://…/embed/…',          // in-page player, see note below
       gallery:  ['media/stills/my-film-02.webp', '…'],
       bts:      ['media/bts/my-film-01.webp'],

       // THE SIX BLOCKS THE CLIENT ASKED EVERY FILM TO CARRY.
       // Each is optional, and the action button for it is only drawn when
       // there is something behind it — so a film with no promo, or no score,
       // shows five buttons and still reads as finished rather than broken.
       synopsis: { en: 'The full summary.', ar: 'الملخص الكامل.' },  // 4
       promo:    'https://…',                  // 2
       poster:   'media/posters/my-film.webp', // 3 — offered as a download
       soundtrack: {                           // 5
         cover:    'media/ost/my-film.webp',   //     the composer's poster
         composer: { en: 'Composer name', ar: 'اسم مؤلف الموسيقى' },
         listen:   'https://…',
         tracks:   [{ t: { en: 'Main Title', ar: 'التتر' }, len: '2:41', src: 'media/ost/my-film/01-main-title.mp3' }]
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

export const SPIRIT_WORKS = [

  /* =======================================================================
     01 — FULL PRODUCTION & EXECUTION
     Source: the client's "صفحة our work" brief, in his order, oldest first.
     ======================================================================= */
  // motorino-the-capital
  {
    id: 'motorino-the-capital',
    /* Omar's chosen key frame (thump folder, Oct 2026), resize only */
    hero: 'media/stills/motorino-the-capital-hero.webp',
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
    image: 'media/stills/motorino-frame.webp',
    watch: 'https://drive.google.com/file/d/1H-jftYPGVE1UVdj3kHdWYjKyIBjhln9h/view',
    embed: 'https://drive.google.com/file/d/1H-jftYPGVE1UVdj3kHdWYjKyIBjhln9h/preview',
    promo: 'https://drive.google.com/file/d/1BQESneEurljarXQEXU9CNCNHfXekuupE/view',
    poster: 'media/posters/motorino.webp',
    soundtrack: {
      cover: 'media/ost/motorino.webp',
      /* 16:9 crop of the cover for the wide soundtrack card thumbnail on the work list. */
      card: 'media/ost/motorino-card.webp',
      /* Read off the composer's poster inside the ost folder — the file is
         named "Visba Poster", which is not the composer. */
      composer: { en: 'Mark Milad Boshry', ar: 'مارك ميلاد بشري' },
      tracks: [
        { t: { en: 'Intro', ar: 'Intro' }, src: 'media/ost/motorino-the-capital/01-intro.mp3' },
        { t: { en: 'Dina Hegab', ar: 'Dina Hegab' }, src: 'media/ost/motorino-the-capital/02-dina-hegab.mp3' },
        { t: { en: 'Mohamed Abd El Wahed', ar: 'Mohamed Abd El Wahed' }, src: 'media/ost/motorino-the-capital/03-mohamed-abd-el-wahed.mp3' },
        { t: { en: 'Islam Zogmar Intro', ar: 'Islam Zogmar Intro' }, src: 'media/ost/motorino-the-capital/04-islam-zogmar-intro.mp3' },
        { t: { en: 'Basma El Gabry', ar: 'Basma El Gabry' }, src: 'media/ost/motorino-the-capital/05-basma-el-gabry.mp3' },
        { t: { en: 'Scooter Passion', ar: 'Scooter Passion' }, src: 'media/ost/motorino-the-capital/06-scooter-passion.mp3' },
        { t: { en: 'Mohamed Abd El Wahed — Reprise', ar: 'Mohamed Abd El Wahed — Reprise' }, src: 'media/ost/motorino-the-capital/07-mohamed-abd-el-wahed-reprise.mp3' },
        { t: { en: 'Islam Zogmar', ar: 'Islam Zogmar' }, src: 'media/ost/motorino-the-capital/08-islam-zogmar.mp3' },
        { t: { en: 'Islam Zogmar — Reprise', ar: 'Islam Zogmar — Reprise' }, src: 'media/ost/motorino-the-capital/09-islam-zogmar-reprise.mp3' },
        { t: { en: 'Girls Go Wheels', ar: 'Girls Go Wheels' }, src: 'media/ost/motorino-the-capital/10-girls-go-wheels.mp3' },
        { t: { en: 'Girls Go Wheels — Reprise', ar: 'Girls Go Wheels — Reprise' }, src: 'media/ost/motorino-the-capital/11-girls-go-wheels-reprise.mp3' },
        { t: { en: 'Cairo Scooter Club', ar: 'Cairo Scooter Club' }, src: 'media/ost/motorino-the-capital/12-cairo-scooter-club.mp3' },
        { t: { en: 'Cairo Scooter Club — Reprise', ar: 'Cairo Scooter Club — Reprise' }, src: 'media/ost/motorino-the-capital/13-cairo-scooter-club-reprise.mp3' },
        { t: { en: 'Scooter Passion — Reprise', ar: 'Scooter Passion — Reprise' }, src: 'media/ost/motorino-the-capital/14-scooter-passion-reprise.mp3' },
        { t: { en: 'Intro — Reprise', ar: 'Intro — Reprise' }, src: 'media/ost/motorino-the-capital/15-intro-reprise.mp3' },
        { t: { en: 'Outro', ar: 'Outro' }, src: 'media/ost/motorino-the-capital/16-outro.mp3' }
      ]
    },
    gallery: [
      'media/stills/motorino/motorino-02.webp','media/stills/motorino/motorino-03.webp','media/stills/motorino/motorino-04.webp',
      'media/stills/motorino/motorino-05.webp','media/stills/motorino/motorino-06.webp','media/stills/motorino/motorino-07.webp',
      'media/stills/motorino/motorino-08.webp','media/stills/motorino/motorino-09.webp','media/stills/motorino/motorino-10.webp',
      'media/stills/motorino/motorino-11.webp','media/stills/motorino/motorino-12.webp','media/stills/motorino/motorino-13.webp',
      'media/stills/motorino/motorino-14.webp','media/stills/motorino/motorino-15.webp','media/stills/motorino/motorino-16.webp',
      'media/stills/motorino/motorino-17.webp','media/stills/motorino/motorino-18.webp'
    ],
    bts: []
    /* drive 1hhIMXhOjwpzpM9UwKL-4fORPScHabLvK — the feature is 1.93 GB; see the
       hosting note before putting it on the server. */
  },
  // yashmak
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
    image: 'media/stills/yashmak/yashmak-01.jpg', hero: 'media/stills/yashmak/yashmak-01.jpg',
    poster: 'media/stills/yashmak/poster.jpg',
    watch: 'https://drive.google.com/file/d/18_2bQFHlPPYEFlHfhzf5j0XQ5n-BA4Or/view',
    embed: 'https://drive.google.com/file/d/18_2bQFHlPPYEFlHfhzf5j0XQ5n-BA4Or/preview',
    gallery: [
      'media/stills/yashmak/yashmak-01.jpg','media/stills/yashmak/yashmak-02.jpg','media/stills/yashmak/yashmak-03.jpg','media/stills/yashmak/yashmak-04.jpg',
      'media/stills/yashmak/yashmak-05.jpg','media/stills/yashmak/yashmak-06.jpg','media/stills/yashmak/yashmak-07.jpg',
      'media/stills/yashmak/yashmak-08.jpg',
    ],
    bts: []
    /* drive 1_vbctkHZ3ebjMcWFNU7paomsZdSvg1YI */
  },
  // ghareeb-el-dar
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
    image: 'media/stills/ghareeb-el-dar-frame.webp',
    poster: 'media/posters/ghareeb-el-dar.webp',
    /* From the client's "Gharib el Dar OST" Drive folder (1b4aWXpEVYHD2Mjkm5Awas_uC_wlkzzSG,
       inside the film folder): 20 numbered WAVs + the Piano variant, converted to mp3.
       The folder's "Gharib al Dar (Full OST).wav" is the whole score in one file, so it is
       not listed. */
    soundtrack: {
      cover: 'media/ost/ghareeb-el-dar.webp',
      /* 16:9 crop of the cover for the wide soundtrack card thumbnail on the work list. */
      card: 'media/ost/ghareeb-el-dar-card.webp',
      /* Credited at the foot of the cover art: "Music by مارك ميلاد بشري". */
      composer: { en: 'Mark Milad Bushra', ar: 'مارك ميلاد بشري' },
      tracks: [
        { t: { en: 'Intro', ar: 'Intro' }, src: 'media/ost/ghareeb-el-dar/01-intro.mp3' },
        { t: { en: 'Fouad Abd el Meguid (Title)', ar: 'Fouad Abd el Meguid (Title)' }, src: 'media/ost/ghareeb-el-dar/02-fouad-abd-el-meguid-title.mp3' },
        { t: { en: 'Filling the Spaces', ar: 'Filling the Spaces' }, src: 'media/ost/ghareeb-el-dar/03-filling-the-spaces.mp3' },
        { t: { en: 'Main Theme Under Speech (Full)', ar: 'Main Theme Under Speech (Full)' }, src: 'media/ost/ghareeb-el-dar/04-main-theme-under-speech-full.mp3' },
        { t: { en: 'Passionate Child', ar: 'Passionate Child' }, src: 'media/ost/ghareeb-el-dar/05-passionate-child.mp3' },
        { t: { en: 'Out into the World', ar: 'Out into the World' }, src: 'media/ost/ghareeb-el-dar/06-out-into-the-world.mp3' },
        { t: { en: 'Full Glamour', ar: 'Full Glamour' }, src: 'media/ost/ghareeb-el-dar/07-full-glamour.mp3' },
        { t: { en: 'Conflict', ar: 'Conflict' }, src: 'media/ost/ghareeb-el-dar/08-conflict.mp3' },
        { t: { en: 'Glamour (Long Version)', ar: 'Glamour (Long Version)' }, src: 'media/ost/ghareeb-el-dar/09-glamour-long-version.mp3' },
        { t: { en: 'Ras el Sana', ar: 'Ras el Sana' }, src: 'media/ost/ghareeb-el-dar/10-ras-el-sana.mp3' },
        { t: { en: 'Glamour Under Speech', ar: 'Glamour Under Speech' }, src: 'media/ost/ghareeb-el-dar/11-glamour-under-speech.mp3' },
        { t: { en: 'Glamour', ar: 'Glamour' }, src: 'media/ost/ghareeb-el-dar/12-glamour.mp3' },
        { t: { en: 'Remembering the Glamour', ar: 'Remembering the Glamour' }, src: 'media/ost/ghareeb-el-dar/13-remembering-the-glamour.mp3' },
        { t: { en: 'Suffocated Talent', ar: 'Suffocated Talent' }, src: 'media/ost/ghareeb-el-dar/14-suffocated-talent.mp3' },
        { t: { en: 'The Bitterness of Failure', ar: 'The Bitterness of Failure' }, src: 'media/ost/ghareeb-el-dar/15-the-bitterness-of-failure.mp3' },
        { t: { en: 'Unexpected Loss', ar: 'Unexpected Loss' }, src: 'media/ost/ghareeb-el-dar/16-unexpected-loss.mp3' },
        { t: { en: 'Photo Montage', ar: 'Photo Montage' }, src: 'media/ost/ghareeb-el-dar/17-photo-montage.mp3' },
        { t: { en: 'Loneliness', ar: 'Loneliness' }, src: 'media/ost/ghareeb-el-dar/18-loneliness.mp3' },
        { t: { en: 'Dying', ar: 'Dying' }, src: 'media/ost/ghareeb-el-dar/19-dying.mp3' },
        { t: { en: 'Memory of a Unique Artist', ar: 'Memory of a Unique Artist' }, src: 'media/ost/ghareeb-el-dar/20-memory-of-a-unique-artist.mp3' },
        { t: { en: 'Main Theme Under Speech (Piano)', ar: 'Main Theme Under Speech (Piano)' }, src: 'media/ost/ghareeb-el-dar/21-main-theme-under-speech-piano.mp3' }
      ]
    },
    watch: 'https://www.youtube.com/watch?v=QESqpHQxNaY',
    embed: 'https://www.youtube-nocookie.com/embed/QESqpHQxNaY',
    gallery: [
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-01.png','media/stills/ghareeb-el-dar/ghareeb-el-dar-02.png',
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-03.png','media/stills/ghareeb-el-dar/ghareeb-el-dar-04.png',
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-05.png','media/stills/ghareeb-el-dar/ghareeb-el-dar-06.png',
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-07.png','media/stills/ghareeb-el-dar/ghareeb-el-dar-08.png',
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-09.png','media/stills/ghareeb-el-dar/ghareeb-el-dar-10.png',
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-11.png','media/stills/ghareeb-el-dar/ghareeb-el-dar-12.png',
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-13.png',
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-14.png','media/stills/ghareeb-el-dar/ghareeb-el-dar-15.png',
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-16.png','media/stills/ghareeb-el-dar/ghareeb-el-dar-17.png',
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-18.png','media/stills/ghareeb-el-dar/ghareeb-el-dar-19.png',
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-20.png','media/stills/ghareeb-el-dar/ghareeb-el-dar-21.png',
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-22.png','media/stills/ghareeb-el-dar/ghareeb-el-dar-23.png',
      'media/stills/ghareeb-el-dar/ghareeb-el-dar-01.png',
    ],
    bts: []
    /* drive 1emIg_2J6w-8_2krJELqeFzc1C2JeWoNd
       The client states there is NO PROMO for this title, so no promo button. */
  },
  // al-khidr-hussein
  {
    id: 'al-khidr-hussein',
    /* Omar's chosen key frame (thumbnial folder, Oct 2026), resize only */ hero: 'media/stills/al-khidr-hussein-hero.webp',
    year: 2019,                    // the client's own summary file is named "…٢٠١٩" — agrees with the brief
    division: 'full',
    title:    { en: 'Al-Khidr Hussein: Between Light and Shadow', ar: 'الخضر حسين بين الأضواء والظلال' },
    category: { en: 'Documentary', ar: ' وثائقي' },
    /* Read off the film's own poster: إنتاج الجزيرة الوثائقية top left, the Spirit
       mark bottom right under منتج منفذ, عمر خضير as منتج فني and as مشرف عام على
       الشريط الوثائقي, and حسن البلاسي as مخرج الدراما. Stated as the poster states it. */
    role:     { en: 'Executive Production · Artistic Producer and General Supervisor, Omar Khodier — for Al Jazeera Documentary',
                ar: 'منتج منفذ · منتج فني ومشرف عام: عمر خضير — لصالح الجزيرة الوثائقية' },
    note:     { en: 'directed by Hassan El Belasy.', ar: 'مخرج: حسن البلاسي.' },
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
    image: 'media/stills/al-khidr-hussein-frame.webp',
    /* The client's poster file is 7680x4320 key art, not a portrait one-sheet;
       kept at its own ratio rather than cropped to look like the others. */
    poster: 'media/posters/al-khidr-hussein.webp',
    watch: 'https://www.youtube.com/watch?v=C0oukCj3Luc',
    embed: 'https://www.youtube-nocookie.com/embed/C0oukCj3Luc',
    promo: 'https://drive.google.com/file/d/1-z4aFDfGezfkmBIJhVP8T3JfIAtO75VZ/view',
    gallery: [
      'media/stills/al-khidr-hussein/al-khidr-hussein-01.jpg','media/stills/al-khidr-hussein/al-khidr-hussein-02.jpg',
      'media/stills/al-khidr-hussein/al-khidr-hussein-03.jpg','media/stills/al-khidr-hussein/al-khidr-hussein-04.jpg',
      'media/stills/al-khidr-hussein/al-khidr-hussein-05.jpg','media/stills/al-khidr-hussein/al-khidr-hussein-06.jpg',
      'media/stills/al-khidr-hussein/al-khidr-hussein-07.jpg','media/stills/al-khidr-hussein/al-khidr-hussein-08.jpg',
      'media/stills/al-khidr-hussein/al-khidr-hussein-09.jpg','media/stills/al-khidr-hussein/al-khidr-hussein-10.jpg',
      'media/stills/al-khidr-hussein/al-khidr-hussein-11.jpg','media/stills/al-khidr-hussein/al-khidr-hussein-12.jpg',
      'media/stills/al-khidr-hussein/al-khidr-hussein-13.jpg',
      'media/stills/al-khidr-hussein/al-khidr-hussein-14.jpg','media/stills/al-khidr-hussein/al-khidr-hussein-15.jpg',
      'media/stills/al-khidr-hussein/al-khidr-hussein-16.jpg','media/stills/al-khidr-hussein/al-khidr-hussein-17.jpg',
      'media/stills/al-khidr-hussein/al-khidr-hussein-18.jpg','media/stills/al-khidr-hussein/al-khidr-hussein-19.jpg',
      'media/stills/al-khidr-hussein/al-khidr-hussein-20.jpg'
    ],
    bts: []
    /* drive 1pgttLhKx3Ft5lLCQ_uOGLInII1aB1Wxu — feature is 1.99 GB; no soundtrack
       folder in the client's material, so no soundtrack button. */
  },
  // ali-ismail
  {
    id: 'ali-ismail',
    /* Omar's chosen key frame (thump folder, Oct 2026), resize only */ hero: 'media/stills/ali-ismail-hero.webp',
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
    image: 'media/stills/ali-ismail/ali-ismail-24.jpg',
    /* Two one-sheets, Arabic and English, both 4125x5597. Each reader gets their own. */
    poster: { en: 'media/posters/ali-ismail-en.webp', ar: 'media/posters/ali-ismail-ar.webp' },
    watch: 'https://www.youtube.com/watch?v=fM2QMhlQE0c',
    embed: 'https://www.youtube-nocookie.com/embed/fM2QMhlQE0c',
    promo: 'https://drive.google.com/file/d/181mhwv7I23ckAOKTDsqI1uCKjpJtqORC/view',
    soundtrack: {
      cover: 'media/ost/ali-ismail.webp',
      /* 16:9 crop of the cover for the wide soundtrack card thumbnail on the work list. */
      card: 'media/ost/ali-ismail-card.webp',
      /* Credited on the poster as Composer. */
      composer: { en: 'Mark Milad Bushra', ar: 'مارك ميلاد بشري' },
      /* Track names exactly as the client named the files; he has not supplied
         Arabic titles, so both languages carry his own spelling. */
      tracks: [
        { t: { en: 'Leih Tetsha2em', ar: 'Leih Tetsha2em' }, src: 'media/ost/ali-ismail/01-leih-tetsha2em.mp3' },
        { t: { en: 'Ali Ismail (Main Theme)', ar: 'Ali Ismail (Main Theme)' }, src: 'media/ost/ali-ismail/02-ali-ismail-main-theme.mp3' },
        { t: { en: 'Archive', ar: 'Archive' }, src: 'media/ost/ali-ismail/03-archive.mp3' },
        { t: { en: 'Albi Tabb', ar: 'Albi Tabb' }, src: 'media/ost/ali-ismail/04-albi-tabb.mp3' },
        { t: { en: 'Falling in Love', ar: 'Falling in Love' }, src: 'media/ost/ali-ismail/05-falling-in-love.mp3' },
        { t: { en: 'Autumn Leaves', ar: 'Autumn Leaves' }, src: 'media/ost/ali-ismail/06-autumn-leaves.mp3' },
        { t: { en: 'Andrea Rider', ar: 'Andrea Rider' }, src: 'media/ost/ali-ismail/07-andrea-rider.mp3' },
        { t: { en: 'Sawret 23 Yolio', ar: 'Sawret 23 Yolio' }, src: 'media/ost/ali-ismail/08-sawret-23-yolio.mp3' },
        { t: { en: 'Patriot', ar: 'Patriot' }, src: 'media/ost/ali-ismail/09-patriot.mp3' },
        { t: { en: 'Mohamed el Shoga3i', ar: 'Mohamed el Shoga3i' }, src: 'media/ost/ali-ismail/10-mohamed-el-shoga3i.mp3' },
        { t: { en: '3edwan 56', ar: '3edwan 56' }, src: 'media/ost/ali-ismail/11-3edwan-56.mp3' },
        { t: { en: 'El Solasi el Mare7', ar: 'El Solasi el Mare7' }, src: 'media/ost/ali-ismail/12-el-solasi-el-mare7.mp3' },
        { t: { en: 'El Solasi el Mare7 Continued', ar: 'El Solasi el Mare7 Continued' }, src: 'media/ost/ali-ismail/13-el-solasi-el-mare7-continued.mp3' },
        { t: { en: 'Nakset 67', ar: 'Nakset 67' }, src: 'media/ost/ali-ismail/14-nakset-67.mp3' },
        { t: { en: 'Sot el moqawma', ar: 'Sot el moqawma' }, src: 'media/ost/ali-ismail/15-sot-el-moqawma.mp3' },
        { t: { en: '5etab Abd el Nasser', ar: '5etab Abd el Nasser' }, src: 'media/ost/ali-ismail/16-5etab-abd-el-nasser.mp3' },
        { t: { en: 'Naksa Se7eya', ar: 'Naksa Se7eya' }, src: 'media/ost/ali-ismail/17-naksa-se7eya.mp3' },
        { t: { en: "Andrea's Death", ar: "Andrea's Death" }, src: 'media/ost/ali-ismail/18-andrea-s-death.mp3' },
        { t: { en: 'October 73', ar: 'October 73' }, src: 'media/ost/ali-ismail/19-october-73.mp3' },
        { t: { en: 'Finale', ar: 'Finale' }, src: 'media/ost/ali-ismail/20-finale.mp3' },
        { t: { en: 'Sax Ending', ar: 'Sax Ending' }, src: 'media/ost/ali-ismail/21-sax-ending.mp3' }
      ]
    },
    gallery: [
      'media/stills/ali-ismail/ali-ismail-01.jpg','media/stills/ali-ismail/ali-ismail-02.jpg',
      'media/stills/ali-ismail/ali-ismail-03.jpg','media/stills/ali-ismail/ali-ismail-04.jpg',
      'media/stills/ali-ismail/ali-ismail-05.jpg','media/stills/ali-ismail/ali-ismail-06.jpg',
      'media/stills/ali-ismail/ali-ismail-07.jpg','media/stills/ali-ismail/ali-ismail-08.jpg',
      'media/stills/ali-ismail/ali-ismail-09.jpg','media/stills/ali-ismail/ali-ismail-10.jpg',
      'media/stills/ali-ismail/ali-ismail-11.jpg','media/stills/ali-ismail/ali-ismail-12.jpg',
      'media/stills/ali-ismail/ali-ismail-13.jpg','media/stills/ali-ismail/ali-ismail-14.jpg',
      'media/stills/ali-ismail/ali-ismail-15.jpg','media/stills/ali-ismail/ali-ismail-16.jpg',
      'media/stills/ali-ismail/ali-ismail-17.jpg','media/stills/ali-ismail/ali-ismail-18.jpg',
      'media/stills/ali-ismail/ali-ismail-19.jpg','media/stills/ali-ismail/ali-ismail-20.jpg',
      'media/stills/ali-ismail/ali-ismail-21.jpg','media/stills/ali-ismail/ali-ismail-22.jpg',
      'media/stills/ali-ismail/ali-ismail-23.jpg','media/stills/ali-ismail/ali-ismail-24.jpg',
      'media/stills/ali-ismail/ali-ismail-25.jpg','media/stills/ali-ismail/ali-ismail-26.jpg',
      'media/stills/ali-ismail/ali-ismail-27.jpg','media/stills/ali-ismail/ali-ismail-28.jpg',
      'media/stills/ali-ismail/ali-ismail-29.jpg','media/stills/ali-ismail/ali-ismail-30.jpg',
      'media/stills/ali-ismail/ali-ismail-31.jpg',
    ],
    bts: []
    /* drive 1dV94WHD21lkT0g1GnLuj7QZGdP8wkqEe — feature is 1.99 GB. */
  },
  // wah-ya-abd-el-wadoud 
  {
    id: 'wah-ya-abd-el-wadoud',
    /* Standalone since Dec 2026: was episode 1 of the 'The Story of a Song'
       series entry. Poster is the episode's own sheet; hero is a frame
       grabbed from its promo (the letter). */
    hero: 'media/stills/abd-el-wadoud/hero.jpg',
    year: 2021,
    division: 'full',
    title:    { en: 'Wah Ya Abd El-Wadoud', ar: 'واه يا عبد الودود' },
    category: { en: 'Documentary', ar: 'فيلم وثائقي' },
    role:     { en: 'Executive Production — for Al Jazeera Documentary', ar: 'منتج منفذ — لصالح الجزيرة الوثائقية' },
    desc: {
      en: 'Negm wrote it, Sheikh Imam sang it — a father on the Nile writing to his son at the front after 1967.',
      ar: 'كتبها نجم وغنّاها الشيخ إمام — رسالة أب صعيدي إلى ابنه على الجبهة بعد نكسة 1967.'
    },
    synopsis: {
      en: `The documentary “Wah Ya Abd El-Wadoud” tells the story of a song born out of the shock of the 1967 defeat, which went on to become a powerful popular voice of resistance and hope during one of the most difficult periods in modern Egyptian history.
          The film explores how poet Ahmed Fouad Negm wrote the lyrics, while Sheikh Imam composed and performed the song as a moving message from a father in Upper Egypt to his son stationed at the front, urging him to stand firm, remain resilient, and never surrender. As the song spread, its story transcended the father and son, becoming a symbol of every Egyptian soldier who continued to resist despite defeat.
          Through archival materials and testimonies, the documentary reveals how the song evolved into a popular statement of solidarity, expressing the unity between the Egyptian people and their soldiers. It also explores how Sheikh Imam’s melody created a distinctive blend of the tenderness of Upper Egyptian tradition and the spirit of defiance and resistance.
          With the War of Attrition and later the October Victory, “Wah Ya Abd El-Wadoud” became more than just a song. It became the voice of a generation that refused to let defeat define its future, remaining alive in Arab cultural memory as a story of resistance, resilience, and renewed hope.
          `,
      ar:`يتناول الفيلم الوثائقي <<واه يا عبد الودود>> حكاية أغنية وُلدت من رحم صدمة نكسة 1967، وتحولت إلى صوت شعبي للمقاومة واستعادة الأمل في واحدة من أصعب اللحظات في التاريخ المصري.
          يرصد الفيلم كيف صاغ الشاعر أحمد فؤاد نجم كلمات الأغنية، ولحنها وأداها الشيخ إمام، في صورة رسالة مؤثرة من أب صعيدي إلى ابنه المرابط على الجبهة، تحثه على الثبات والصمود ورفض الاستسلام. ومع انتشارها، تجاوزت الأغنية حكاية الأب والابن لتصبح رمزًا لكل جندي مصري يواصل مقاومته رغم الهزيمة.
          ومن خلال شهادات ومواد أرشيفية، يكشف الفيلم كيف تحولت الأغنية إلى بيان شعبي يعبر عن تلاحم المصريين مع جنودهم، وكيف منحها لحن الشيخ إمام مزيجًا فريدًا من الحنان الصعيدي وروح التحدي والمقاومة.
          ومع حرب الاستنزاف ثم انتصار أكتوبر، أصبحت <<واه يا عبد الودود>>أكثر من مجرد أغنية؛ تحولت إلى صوت لجيل رفض أن تكون الهزيمة نهايته، وظلت حاضرة في الوجدان العربي بوصفها حكاية عن المقاومة والصمود وتجدد الأمل.
          .`
    },
    image: 'media/stills/abd-el-wadoud/hero.jpg',
    poster: 'media/stills/abd-el-wadoud/poster.png',
    watch: 'https://www.youtube.com/watch?v=Tffjs7RU4fQ',
    embed: 'https://www.youtube-nocookie.com/embed/Tffjs7RU4fQ',
    promo: 'https://drive.google.com/file/d/1Ud00WXgrfKk-EWYhDHEeRD5MZRWjF0X-/view',
    promoImg: 'media/stills/abd-el-wadoud/wah-ya-abd-el-wadoud-hero.webp', /* frame from its promo */
    gallery: [
      'media/stills/abd-el-wadoud/abd-el-wadoud-01.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-02.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-03.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-04.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-05.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-06.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-07.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-08.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-09.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-10.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-11.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-12.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-13.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-14.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-15.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-16.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-17.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-18.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-19.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-20.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-21.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-22.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-23.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-24.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-25.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-26.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-27.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-28.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-29.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-30.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-31.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-32.jpg',
      'media/stills/abd-el-wadoud/abd-el-wadoud-33.jpg','media/stills/abd-el-wadoud/abd-el-wadoud-34.jpg',

    ], bts: []
  },
  // zeina-zeina
  {
    id: 'zeina-zeina',
    /* Standalone since Dec 2026: was episode 2 of the series entry. No
       published full episode — promo only. Thumbnails are frames grabbed
       from that promo; gallery stills are the series' own frames from
       this episode (Nubian henna, interview). */
    hero: 'media/stills/zeina-zeina/hero.png',
    year: 2021,
    division: 'full',
    title:    { en: 'Zeina Zeina', ar: 'زينة زينة' },
    category: { en: 'Documentary', ar: 'فيلم وثائقي' },
    role:     { en: 'Executive Production — for Al Jazeera Documentary', ar: 'منتج منفذ — لصالح الجزيرة الوثائقية' },
    desc: {
      en: 'Written in 1956 because “Enta Habibi” came up short on film stock — Farid Al Atrash, Youssef Chahine and a Nubian wedding.',
      ar: 'كُتبت عام 1956 لأن «إنت حبيبي» لم يحقق الوزن المطلوب لشريط السينما — فريد الأطرش ويوسف شاهين وفرح نوبي.'
    },
    synopsis: {
      en: `The documentary takes audiences behind the scenes of the unusual and inspiring story behind the creation of “Zeina Zeina,” one of the timeless songs in Egyptian cinema—born unexpectedly as a creative solution to an unforeseen production crisis.
          The film explores the making of “Enta Habibi” (You Are My Love) in 1956 and how its producer and star, Farid Al Atrash, faced a problem when he discovered that the film did not reach the required weight of film stock. To resolve the issue, the idea of adding a new song emerged, transforming a technical setback into an extraordinary creative opportunity.
          Through archival materials and behind-the-scenes accounts, the documentary reveals how Farid Al Atrash, lyricist Mahmoud Fahmy Ibrahim, and director Youssef Chahine came together to create the song and seamlessly integrate it into the film’s narrative, set during a Nubian wedding celebration featuring Shadia.
          Through Farid Al Atrash’s musical vision and Youssef Chahine’s bold visual direction, the song evolved from a simple production fix into a timeless artistic work, transcending the circumstances of its creation and becoming one of the most memorable elements of the film and Egyptian cinema.
          “Zeina Zeina” is more than the story of a song; it is a story of how an unexpected production crisis can become a moment of creativity that creates something timeless.`,
      ar:`يأخذك الفيلم الوثائقي في رحلة إلى الكواليس الغريبة والمُلهمة وراء ولادة أغنية "زينة زينة"، إحدى الأغاني الخالدة في ذاكرة السينما المصرية، والتي وُلدت في الأساس كحل مبتكر لأزمة إنتاجية غير متوقعة.
          يروي الفيلم كواليس إنتاج فيلم "إنت حبيبي" عام 1956، وكيف واجه المنتج وبطل الفيلم فريد الأطرش أزمة بعد اكتشاف أن مدة الفيلم لم تحقق الوزن المطلوب لشريط السينما. ولإنقاذ الموقف، جاءت فكرة إضافة أغنية جديدة، لتتحول الأزمة التقنية إلى لحظة إبداع استثنائية.
          من خلال شهادات ومواد أرشيفية، يكشف الفيلم كيف اجتمع فريد الأطرش مع الشاعر محمود فهمي إبراهيم والمخرج يوسف شاهين لصناعة الأغنية ودمجها داخل الأحداث، في مشهد فرح نوبي جمع بين الأجواء الشعبية واللحن الحزين، بمشاركة شادية.
          وبفضل رؤية فريد الأطرش الموسيقية وجرأة يوسف شاهين البصرية، خرجت الأغنية من مجرد حل لإنقاذ الفيلم إلى عمل فني خالد تجاوز ظروف ولادته، وأصبح واحدًا من أبرز ما بقي في ذاكرة الفيلم والسينما المصرية.
          زينة زينة  ليست فقط حكاية أغنية، بل قصة كيف يمكن لأزمة إنتاجية عابرة أن تتحول إلى لحظة إبداع تصنع الخلود.`
    },
    image: 'media/stills/zeina-zeina/01.jpg',
    poster: 'media/stills/zeina-zeina/poster.jpg',
    promo: 'https://drive.google.com/file/d/1UBEbQqVXhIgN6tVqbgFV2tc_5YyofZsM/view',
    promoImg: 'media/stills/zeina-zeina-promo.webp', /* frame from its promo */
    gallery: [
      'media/stills/zeina-zeina/01.jpg','media/stills/zeina-zeina/02.jpg',
      'media/stills/zeina-zeina/03.jpg','media/stills/zeina-zeina/04.jpg',
      'media/stills/zeina-zeina/05.jpg','media/stills/zeina-zeina/06.jpg',
      'media/stills/zeina-zeina/07.jpg','media/stills/zeina-zeina/08.jpg',
      'media/stills/zeina-zeina/09.jpg','media/stills/zeina-zeina/10.jpg',
      'media/stills/zeina-zeina/11.jpg','media/stills/zeina-zeina/12.jpg',
      'media/stills/zeina-zeina/13.jpg','media/stills/zeina-zeina/14.jpg',
      'media/stills/zeina-zeina/15.jpg','media/stills/zeina-zeina/16.jpg',
      'media/stills/zeina-zeina/17.jpg','media/stills/zeina-zeina/18.jpg',
      'media/stills/zeina-zeina/19.jpg','media/stills/zeina-zeina/20.jpg',
      'media/stills/zeina-zeina/21.jpg',
    ], bts: []
  },
  // ma-tezawqini-ya-mama
  {
    id: 'ma-tezawqini-ya-mama',
    /* Standalone since Dec 2026: was episode 3 of the series entry.
       Thumbnails are frames grabbed from its promo; gallery still is the
       series' own frame from this episode. */
    hero: 'media/stills/ma-tezawqini/hero.png',
    year: 2021,
    division: 'full',
    title:    { en: 'Ma Tezawqini Ya Mama', ar: 'ما تزوقيني يا ماما' },
    category: { en: 'Documentary', ar: 'فيلم وثائقي' },
    role:     { en: 'Executive Production — for Al Jazeera Documentary', ar: 'منتج منفذ — لصالح الجزيرة الوثائقية' },
    desc: {
      en: 'Maha Sabry, a young Baligh Hamdi and the poet Abdel Rahman El-Khamissy — a song that arrived by accident.',
      ar: 'مها صبري وبليغ حمدي الشاب والشاعر عبد الرحمن الخميسي — أغنية جاءت بالمصادفة.'
    },
    synopsis: {
      en: `The documentary tells the story behind one of Maha Sabry’s most famous songs, exploring the unusual and fascinating circumstances surrounding its creation—a meeting that brought together Maha Sabry’s distinctive voice, the talent of then-young composer Baligh Hamdi, and the words of poet Abdel Rahman El-Khamissy.
          The film explores the different accounts surrounding the song’s creation, including a spontaneous recording session that began with an unexpected encounter, as well as another version in which the lyrics reached Maha Sabry in a surprising moment at the nightclub where she was performing, offering her exactly what she needed for the wedding songs her growing audience frequently requested.
          Through archival materials, testimonies, and historical accounts, the documentary recreates the atmosphere of Egypt’s artistic scene at the time and traces how a simple coincidence brought together three remarkable talents, resulting in a song that became part of Egypt’s musical memory.
          A documentary about a song born from coincidence and spontaneity, ultimately becoming one of the defining moments in the artistic journeys of Maha Sabry and Baligh Hamdi.
          `,
      ar:`يتناول الفيلم التسجيلي حكاية واحدة من أشهر أغاني الفنانة مها صبري، ويرصد الظروف الطريفة والاستثنائية التي أحاطت بولادتها، في لقاء جمع بين صوت مها صبري وموهبة الملحن الشاب آنذاك بليغ حمدي وكلمات الشاعر عبد الرحمن الخميسي.
        يكشف الفيلم الروايات المتداولة حول ميلاد الأغنية، بين جلسة ارتجالية سريعة بدأت بموقف عفوي، ورواية أخرى تروي كيف جاءت الكلمات إلى مها صبري في لحظة مفاجئة داخل الملهى الذي كانت تعمل به، لتجد فيها ضالتها لأغاني الأفراح التي كان الجمهور يطلبها منها بكثرة.
        ومن خلال شهادات ووثائق ومواد أرشيفية، يستعيد الفيلم أجواء الوسط الفني المصري في تلك الفترة، ويتتبع كيف تحولت مصادفة بسيطة إلى تعاون فني جمع ثلاثة أسماء بارزة، وأسهم في ولادة أغنية بقيت حاضرة في الذاكرة المصرية.
        فيلم يوثق حكاية أغنية وُلدت من الصدفة والارتجال، لتتحول إلى واحدة من العلامات المميزة في مسيرة مها صبري وبليغ حمدي.
        `
    },
    image: 'media/stills/ma-tezawqini/01.jpg',
    poster: 'media/stills/ma-tezawqini/poster.png',
    watch: 'https://www.youtube.com/watch?v=cwYXiFgBdWM',
    embed: 'https://www.youtube-nocookie.com/embed/cwYXiFgBdWM',
    promo: 'https://drive.google.com/file/d/1bsK8yOBD9mNRPr_Mwf-8tw46G8mAN-Ts/view',
    promoImg: 'media/stills/ma-tezawqini/ma-tezawqini-ya-mama-promo.webp', /* frame from its promo */
    gallery: [
      'media/stills/ma-tezawqini/01.jpg','media/stills/ma-tezawqini/02.jpg',
      'media/stills/ma-tezawqini/03.jpg','media/stills/ma-tezawqini/04.jpg',
      'media/stills/ma-tezawqini/05.jpg','media/stills/ma-tezawqini/06.jpg',
      'media/stills/ma-tezawqini/07.jpg','media/stills/ma-tezawqini/08.jpg',
      'media/stills/ma-tezawqini/09.jpg','media/stills/ma-tezawqini/10.jpg',
      'media/stills/ma-tezawqini/11.jpg','media/stills/ma-tezawqini/12.jpg',
      'media/stills/ma-tezawqini/13.jpg','media/stills/ma-tezawqini/14.jpg',
      'media/stills/ma-tezawqini/15.jpg','media/stills/ma-tezawqini/16.jpg',
      'media/stills/ma-tezawqini/17.jpg','media/stills/ma-tezawqini/18.jpg',
      'media/stills/ma-tezawqini/19.jpg','media/stills/ma-tezawqini/20.jpg',
      'media/stills/ma-tezawqini/21.jpg','media/stills/ma-tezawqini/22.jpg',
      'media/stills/ma-tezawqini/23.jpg','media/stills/ma-tezawqini/24.jpg',
      'media/stills/ma-tezawqini/25.jpg','media/stills/ma-tezawqini/26.jpg',
    ], bts: []
  },
  // el-postagiyya-eshtakou
  {
    id: 'el-postagiyya-eshtakou',
    /* Standalone since Dec 2026: was episode 4 of the series entry.
       Thumbnails are frames grabbed from its promo; gallery still is the
       series' own frame from this episode (Abdel Wahab portraits wall). */
    hero: 'media/stills/el-postagiyya/hero.png',
    year: 2021,
    division: 'full',
    title:    { en: 'El-Postagiyya Eshtakou', ar: 'البوسطجية اشتكوا' },
    category: { en: 'Documentary', ar: 'فيلم وثائقي' },
    role:     { en: 'Executive Production — for Al Jazeera Documentary', ar: 'منتج منفذ — لصالح الجزيرة الوثائقية' },
    desc: {
      en: 'Abdel Wahab’s melody, Raga’a Abdo’s voice, and a postman’s complaint about the mail piling up for Badi’a Masabni.',
      ar: 'لحن عبد الوهاب وصوت رجاء عبده، وشكوى ساعي بريد من رسائل بديعة مصابني.'
    },
    synopsis: {
      en: `The documentary explores the inspiring story behind the timeless Egyptian song “El-Postagiyya Eshtakou” (The Postmen Complained), composed by legendary musician Mohamed Abdel Wahab and performed by singer Raga’a Abdo in the mid-1940s.
          The film reveals how the idea for the song emerged from an ordinary, spontaneous incident witnessed by writer Abou El-Soud El-Ebiary, who was inspired by the complaint of a real postal worker overwhelmed by the large number of letters addressed to the legendary “Queen of the Theaters,” Badi’a Masabni.
          The documentary also explores the challenges the song initially faced. Both the film’s leading actress and producer objected to it, believing its popular style was too unconventional and did not fit the film. Abdel Wahab, however, remained convinced of the melody. His determination ultimately turned the song into a major artistic phenomenon—one that became more famous than the film in which it originally appeared, “El-Hob El-Awwal” (First Love).
          The film also sheds light on the political challenges the song faced following the 1952 Egyptian Revolution, when it was temporarily banned from radio broadcasts after its lyrics were misinterpreted and used by opponents of the regime to mock President Gamal Abdel Nasser.
          Ultimately, the documentary explores the secret behind the song’s enduring presence in Arab cultural memory for more than eighty years: its simple, street-inspired language and its sincere expression of universal human emotions that continue to resonate with audiences across generations.`,
      ar:`يتناول الفيلم الوثائقي القصة الملهمة وراء الأغنية المصرية الخالدة "البوسطجية اشتكوا"، التي لحنها الموسيقار محمد عبد الوهاب وشدت بها الفنانة رجا عبده في منتصف الأربعينيات. ويكشف الفيلم كيف بدأت فكرة العمل من موقف عفوي رصده الكاتب أبو السعود الإبياري، حيث استلهم الكلمات من تذمر ساعي بريد حقيقي بسبب كثرة الرسائل الموجهة إلى  ملكة المسارح" بديعة مصابني".
          كما يستعرض الفيلم الصعوبات الأولى التي واجهت الأغنية، حيث اعترضت عليها المطربة بطلة العمل والمنتج لظنهم أنها ذات طابع شعبي أكثر من اللازم ولا تتناسب مع الفيلم، إلا أن إصرار عبد الوهاب وإيمانه باللحن جعلها ظاهرة فنية كبرى تجاوزت شهرة فيلمها الأصلي "الحب الأول."
          ولا يغفل الفيلم الوثائقي تسليط الضوء على التحديات السياسية التي واجهتها الأغنية بعد ثورة يوليو 1952، إذ مُنعت من البث الإذاعي لفترة نتيجة سوء تأويل كلماتها واستغلالها من قِبل معارضي النظام للسخرية من الرئيس جمال عبد الناصر. وفي الختام، يبرز الفيلم سر استمرارية هذه الأغنية لأكثر من ثمانين عاماً في الوجدان العربي بفضل بساطة مفرداتها المستوحاة من الشارع المصري، وصدق تعبيرها عن المشاعر الإنسانية التي تلامس الروح
          `
    },
    image: 'media/stills/el-postagiyya/01.jpg',
    poster: 'media/stills/el-postagiyya/poster.jpg',
    watch: 'https://www.youtube.com/watch?v=-HvkAfGZ0po',
    embed: 'https://www.youtube-nocookie.com/embed/-HvkAfGZ0po',
    promo: 'https://drive.google.com/file/d/1JynHak9ztdurB5TQFi7FMpczwtBBRu02/view',
    promoImg: 'media/stills/el-postagiyya/28.jpg', /* frame from its promo */
    gallery: [
      'media/stills/el-postagiyya/01.jpg','media/stills/el-postagiyya/02.jpg',
      'media/stills/el-postagiyya/03.jpg','media/stills/el-postagiyya/04.jpg',
      'media/stills/el-postagiyya/05.jpg','media/stills/el-postagiyya/06.jpg',
      'media/stills/el-postagiyya/07.jpg','media/stills/el-postagiyya/08.jpg',
      'media/stills/el-postagiyya/09.jpg','media/stills/el-postagiyya/10.jpg',
      'media/stills/el-postagiyya/11.jpg','media/stills/el-postagiyya/12.jpg',
      'media/stills/el-postagiyya/13.jpg','media/stills/el-postagiyya/14.jpg',
      'media/stills/el-postagiyya/15.jpg','media/stills/el-postagiyya/16.jpg',
      'media/stills/el-postagiyya/17.jpg','media/stills/el-postagiyya/18.jpg',
      'media/stills/el-postagiyya/19.jpg','media/stills/el-postagiyya/20.jpg',
      'media/stills/el-postagiyya/21.jpg','media/stills/el-postagiyya/22.jpg',
      'media/stills/el-postagiyya/23.jpg','media/stills/el-postagiyya/24.jpg',
      'media/stills/el-postagiyya/25.jpg','media/stills/el-postagiyya/26.jpg',
      'media/stills/el-postagiyya/27.jpg','media/stills/el-postagiyya/28.jpg',
      'media/stills/el-postagiyya/29.jpg','media/stills/el-postagiyya/30.jpg',
      'media/stills/el-postagiyya/31.jpg','media/stills/el-postagiyya/32.jpg',
      'media/stills/el-postagiyya/33.jpg','media/stills/el-postagiyya/34.jpg',
      'media/stills/el-postagiyya/35.jpg','media/stills/el-postagiyya/36.jpg',
      'media/stills/el-postagiyya/37.jpg','media/stills/el-postagiyya/38.jpg',



    ], bts: []
  },
  // otsuka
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
      en: 'The film “The Story of Otsuka Egypt – Are We Ready for the Challenge?” offers a comprehensive overview of the history and founding of the Japanese pharmaceutical company Otsuka, its journey of expansion into Egypt, and how it has navigated industrial and economic challenges to achieve a leading position in the pharmaceutical industry, particularly in the manufacturing of medicines and intravenous solutions.',
      ar:'يقدم الفيلم "قصة مصر أوتسوكا - وازاي احنا جاهزين للتحدي؟" استعراضاً شاملاً لتاريخ ونشأة شركة أوتسوكا (Otsuka) اليابانية، ورحلة توسعها في مصر، بالإضافة إلى كيفية مواجهتها للتحديات الصناعية والاقتصادية للوصول إلى الريادة في مجال صناعة الدواء والمحاليل الوريدية'
    },
    image: 'media/stills/otsuka/01.jpg', hero: 'media/stills/otsuka/01.jpg',
    poster: 'media/stills/otsuka/poster.webp',
    /* English cut on the English page, the Arabic cut on the Arabic page (both on YouTube). */
    watch:   'https://www.youtube.com/watch?v=5oPeUAmmVRY',
    embed:   'https://www.youtube-nocookie.com/embed/5oPeUAmmVRY',
    watchAr: 'https://www.youtube.com/watch?v=STjYvFp7ZQ0',
    embedAr: 'https://www.youtube-nocookie.com/embed/STjYvFp7ZQ0',
    gallery: [
      'media/stills/otsuka/01.jpg','media/stills/otsuka/02.jpg',
      'media/stills/otsuka/03.jpg','media/stills/otsuka/04.jpg',
      'media/stills/otsuka/05.jpg','media/stills/otsuka/06.jpg',
      'media/stills/otsuka/07.jpg','media/stills/otsuka/08.jpg',
      'media/stills/otsuka/09.jpg','media/stills/otsuka/10.jpg',
      'media/stills/otsuka/11.jpg','media/stills/otsuka/12.jpg',
      'media/stills/otsuka/13.jpg','media/stills/otsuka/14.jpg',
      'media/stills/otsuka/15.jpg','media/stills/otsuka/16.jpg',
      'media/stills/otsuka/17.jpg','media/stills/otsuka/18.jpg',
      'media/stills/otsuka/19.jpg','media/stills/otsuka/20.jpg',
      'media/stills/otsuka/21.jpg','media/stills/otsuka/22.jpg',
      'media/stills/otsuka/23.jpg','media/stills/otsuka/24.jpg',
      'media/stills/otsuka/25.jpg','media/stills/otsuka/26.jpg',
    ],
    bts: []
    /* drive 1rn3sPyVojHsYmz9aEme9i7EeZuv_HmnV */
  },
  // helm-baqa-el-seera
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
      en: `The documentary “The Dream of a Lasting Legacy” takes audiences on a journey through the life of Dr. Mona El-Sabban, one of the pioneers of film education in the Arab world, who dedicated her career to transforming cinematic knowledge into an opportunity for anyone with a dream of becoming a filmmaker.
          From her early passion for editing and her studies at the Cinema Institute to working alongside some of Egypt’s leading directors, the film traces a professional journey that began behind the editing table and later took her to Beirut and Palestinian cinema, where she worked, taught, and helped nurture a new generation of filmmakers.
          Upon returning to Egypt, Mona El-Sobban embraced the future, championing the introduction of video and digital technologies into film education and working to modernize curricula and create an educational environment capable of keeping pace with technological change.
          But her greatest dream extended far beyond the walls of the institute. Through her vision and determination, she founded the Arab School for Cinema and Television, a pioneering initiative that made film education available online in Arabic, opening its doors to thousands of students across Egypt and the Arab world—including those whose circumstances or disabilities prevented them from accessing traditional education.
          Through testimonies, archival materials, and moments from her personal and professional journey, the film portrays a woman who saw education not simply as a profession, but as a mission and a means of shaping the future.
          “The Dream of a Lasting Legacy” is a film about an unstoppable passion and a woman who believed that the greatest legacy one can leave behind is knowledge that continues long after them—a legacy that refuses to end because its creator still believes she has so much more to give.`,
      ar:`يأخذ الفيلم الوثائقي "حلم بقاء السيرة" المشاهد في رحلة داخل حياة الدكتورة منى الصبان، إحدى أبرز رائدات تعليم السينما في العالم العربي، والتي كرّست مسيرتها لتحويل المعرفة السينمائية إلى فرصة متاحة لكل من يحلم بأن يصبح صانع أفلام.
          من شغفها المبكر بالمونتاج ودراستها في معهد السينما، إلى عملها مع كبار المخرجين، يرصد الفيلم محطات رحلة مهنية بدأت خلف طاولة المونتاج، ثم امتدت إلى بيروت والسينما الفلسطينية، حيث عملت ودرّست وأسهمت في صناعة جيل جديد من السينمائيين.
          وبعودتها إلى مصر، تدخل منى الصبان في مواجهة مع المستقبل، فتدفع نحو إدخال الفيديو والتقنيات الرقمية إلى تعليم السينما، وتعمل على تطوير المناهج وتأسيس بيئة تعليمية تواكب التحولات التكنولوجية.
          لكن حلمها الأكبر كان أبعد من جدران المعهد. فمن خلال رؤيتها وإصرارها، ولدت المدرسة العربية للسينما والتلفزيون، لتصبح تجربة رائدة أتاحت تعلم فنون السينما عن بُعد باللغة العربية، وفتحت أبوابها لآلاف الدارسين في مصر والعالم العربي، بمن فيهم من حالت ظروفهم أو إعاقتهم دون الوصول إلى التعليم التقليدي.
          ومن خلال شهادات ومواد أرشيفية ومحطات من حياتها الشخصية والمهنية، يكشف الفيلم عن امرأة لم ترَ التعليم مجرد مهنة، بل رسالة وأداة لصناعة المستقبل.
          "حلم بقاء السيرة"  هو فيلم عن الشغف الذي لا يهدأ، وعن امرأة آمنت بأن أفضل ما يمكن أن يتركه الإنسان وراءه هو المعرفة التي تستمر بعده؛ سيرة لا تريد أن تنتهي، لأن صاحبَتها ما زالت تؤمن بأن لديها الكثير لتقدمه.`
    },
    /* The client's own stills from the film's Drive folder, resized only —
       no grade, no retouch. */
    hero: 'media/stills/helm-baqa-el-seera/hero.png',
    image: 'media/stills/helm-baqa-el-seera/hero.png',
    /* The client's sheet is 3840x2160 key art rather than a portrait one-sheet;
       kept at its own ratio. */
    poster: 'media/stills/helm-baqa-el-seera/poster.jpg',
    watch: 'https://www.youtube.com/watch?v=RYyEdfoVtJQ',
    embed: 'https://www.youtube-nocookie.com/embed/RYyEdfoVtJQ',
    /* No promo button: the only other video in the folder is "Sequence 04.mp4",
       which the client has not named as a promo — confirm before linking it. */
    gallery: [
      'media/stills/helm-baqa-el-seera/01.jpg','media/stills/helm-baqa-el-seera/02.jpg',
      'media/stills/helm-baqa-el-seera/03.jpg','media/stills/helm-baqa-el-seera/04.jpg',
      'media/stills/helm-baqa-el-seera/05.jpg','media/stills/helm-baqa-el-seera/06.jpg',
      'media/stills/helm-baqa-el-seera/07.jpg','media/stills/helm-baqa-el-seera/08.jpg',
      'media/stills/helm-baqa-el-seera/09.jpg','media/stills/helm-baqa-el-seera/10.jpg',
      'media/stills/helm-baqa-el-seera/11.jpg','media/stills/helm-baqa-el-seera/12.jpg',
      'media/stills/helm-baqa-el-seera/13.jpg','media/stills/helm-baqa-el-seera/14.jpg',
      'media/stills/helm-baqa-el-seera/15.jpg','media/stills/helm-baqa-el-seera/16.jpg',
      'media/stills/helm-baqa-el-seera/17.jpg','media/stills/helm-baqa-el-seera/18.jpg',
      'media/stills/helm-baqa-el-seera/19.jpg','media/stills/helm-baqa-el-seera/20.jpg',
      'media/stills/helm-baqa-el-seera/21.jpg','media/stills/helm-baqa-el-seera/22.jpg',
      'media/stills/helm-baqa-el-seera/23.jpg','media/stills/helm-baqa-el-seera/24.jpg',
      'media/stills/helm-baqa-el-seera/25.jpg','media/stills/helm-baqa-el-seera/26.jpg',
      'media/stills/helm-baqa-el-seera/27.jpg','media/stills/helm-baqa-el-seera/28.jpg',
      'media/stills/helm-baqa-el-seera/29.jpg','media/stills/helm-baqa-el-seera/30.jpg',
      'media/stills/helm-baqa-el-seera/31.jpg','media/stills/helm-baqa-el-seera/32.jpg',
      'media/stills/helm-baqa-el-seera/33.jpg','media/stills/helm-baqa-el-seera/34.jpg',
      'media/stills/helm-baqa-el-seera/35.jpg','media/stills/helm-baqa-el-seera/36.jpg',
      'media/stills/helm-baqa-el-seera/37.jpg','media/stills/helm-baqa-el-seera/38.jpg',
      'media/stills/helm-baqa-el-seera/39.jpg','media/stills/helm-baqa-el-seera/40.jpg',

    ],
    bts: []
    /* drive 1Jze6FHOPdern0JL4bwqLZl533MLJXdHy */
  },
  // matbakh-om-el-hana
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
      en: `Om Al-Hana is a Saudi television program that takes viewers on an engaging journey through the rich culinary heritage of Saudi Arabia. From the heart of the Saudi desert, where simplicity, generosity, and traditional cooking customs shape everyday life, to the dining table where family and guests come together.
          The program explores traditional Saudi dishes, their preparation methods, the stories behind them, and their deep connection to the Kingdom’s cultural heritage and social traditions. Through a warm and authentic atmosphere, it brings together food, storytelling, and collective memory.
          Om Al-Hana: From the Desert to the Dining Table — A Nation’s Story Told Through the Taste of Authenticity`,
      ar: `أم الهنا برنامج سعودي يأخذ المشاهد في رحلة ممتعة عبر المطبخ السعودي الأصيل ، من قلب البادية السعودية حيث البساطة والكرم وعادات إعداد الطعام، وصولًا إلى السفرة التي تجمع العائلة والضيوف.
          يتعرف المشاهد على الأكلات الشعبية السعودية ، طرق إعدادها، قصصها وارتباطها بالتراث والعادات الاجتماعية ، في أجواء دافئة تجمع بين الطعام والحكاية والذاكرة.
          أم الهنا من البادية إلى السفرة، حكاية وطن تُروى بطعم الأصالة`
    },
    /* The client's own stills from the programme's Drive folder, resized only —
       no grade, no retouch. */
    image: 'media/stills/matbakh-om-el-hana-frame.webp',
    /* The client's sheet is 16:9 key art rather than a portrait one-sheet; kept
       at its own ratio. */
    hero: 'media/stills/matbakh-om-el-hana/hero.webp',
    poster: 'media/stills/matbakh-om-el-hana/poster.png',
    watch: 'https://drive.google.com/file/d/11bbUbgfml8B1xmvt1j8mfxT2H__Vnz6E/view?usp=sharing',
    embed: 'https://drive.google.com/file/d/11bbUbgfml8B1xmvt1j8mfxT2H__Vnz6E/preview',
    gallery: [
      'media/stills/matbakh-om-el-hana/01.jpg','media/stills/matbakh-om-el-hana/02.jpg',
      'media/stills/matbakh-om-el-hana/03.jpg','media/stills/matbakh-om-el-hana/04.jpg',
      'media/stills/matbakh-om-el-hana/05.jpg','media/stills/matbakh-om-el-hana/06.jpg',
      'media/stills/matbakh-om-el-hana/07.jpg','media/stills/matbakh-om-el-hana/08.jpg',
      'media/stills/matbakh-om-el-hana/09.jpg','media/stills/matbakh-om-el-hana/10.jpg',
      'media/stills/matbakh-om-el-hana/11.jpg','media/stills/matbakh-om-el-hana/12.jpg',
      'media/stills/matbakh-om-el-hana/13.jpg','media/stills/matbakh-om-el-hana/14.jpg',
      'media/stills/matbakh-om-el-hana/15.jpg','media/stills/matbakh-om-el-hana/16.jpg',
      'media/stills/matbakh-om-el-hana/17.jpg','media/stills/matbakh-om-el-hana/18.jpg',
      'media/stills/matbakh-om-el-hana/19.jpg','media/stills/matbakh-om-el-hana/20.jpg',
      'media/stills/matbakh-om-el-hana/21.jpg','media/stills/matbakh-om-el-hana/22.jpg',
      'media/stills/matbakh-om-el-hana/23.jpg','media/stills/matbakh-om-el-hana/24.jpg',
      'media/stills/matbakh-om-el-hana/25.jpg','media/stills/matbakh-om-el-hana/26.jpg',
      'media/stills/matbakh-om-el-hana/27.jpg','media/stills/matbakh-om-el-hana/28.jpg',
      'media/stills/matbakh-om-el-hana/29.jpg','media/stills/matbakh-om-el-hana/30.jpg',
      'media/stills/matbakh-om-el-hana/31.jpg','media/stills/matbakh-om-el-hana/32.jpg',
      'media/stills/matbakh-om-el-hana/33.jpg','media/stills/matbakh-om-el-hana/34.jpg',
      'media/stills/matbakh-om-el-hana/35.jpg','media/stills/matbakh-om-el-hana/36.jpg',
      'media/stills/matbakh-om-el-hana/37.jpg','media/stills/matbakh-om-el-hana/38.jpg',
      'media/stills/matbakh-om-el-hana/39.jpg','media/stills/matbakh-om-el-hana/40.jpg',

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
    image: 'media/stills/ghariban-wa-laila-01.webp',
    poster: 'media/stills/ghariban-wa-laila-01.webp',
    txHero: true, /* panel layout: details (left) + film frame (right) only, no poster tile, no "From the Work" cards */
    watchImg: 'media/stills/ghariban-wa-laila-02.webp',
    watch: 'https://vimeo.com/411160692',
    embed: 'https://player.vimeo.com/video/411160692',
    note: { en: 'Teaser.', ar: 'برومو.' },
    gallery: [
      'media/stills/ghariban-wa-laila-01.webp',
      'media/stills/ghariban-wa-laila-02.webp',
      'media/stills/ghariban-wa-laila-03.webp'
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
    image: 'media/stills/qatar-charity-lead.webp', hero: 'media/stills/qatar-charity-hero.webp',
    poster: 'media/posters/qatar-charity-showreel.webp', /* frame from the showreel (aid workers at a tent) */
    txHero: true, /* panel layout: details (left) + film frame (right) only, no poster tile */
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
    image: 'media/stills/pringles-01.webp',
    watch: 'https://drive.google.com/file/d/1Qf1R0Pg5e7WtNrK0N6JDf9x-8DE_WQEN/view?usp=sharing',
    embed: 'https://drive.google.com/file/d/1Qf1R0Pg5e7WtNrK0N6JDf9x-8DE_WQEN/preview',
    pnPoster: 'media/stills/pringles-06.webp',
    stills: ['media/stills/pringles-05.webp','media/stills/pringles-04.webp','media/stills/pringles-03.webp','media/stills/pringles-t3.webp'],
    tiles: [
      'media/stills/pringles-t1.webp','media/stills/pringles-t2.webp',
      'media/stills/pringles-t3.webp','media/stills/pringles-t4.webp'
    ],
    /* Square, because the master is — this cut was made for social. */
    gallery: [
      'media/stills/pringles-02.webp','media/stills/pringles-03.webp',
      'media/stills/pringles-04.webp','media/stills/pringles-05.webp',
      'media/stills/pringles-06.webp'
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
    image: 'media/stills/qatar-museums-hero.webp',
    poster: 'media/stills/qatar-museums-ep3.webp',
    hero: 'media/stills/qatar-museums-hero.webp', epsImg: 'media/stills/qatar-museums-ep3.webp',
    episodeReels: true, /* panel cards: one reel per episode, side by side (no combined Episodes/Watch card) */
    tiles: [
      'media/stills/qatar-museums-t1.webp','media/stills/qatar-museums-t2.webp',
      'media/stills/qatar-museums-t3.webp','media/stills/qatar-museums-t4.webp'
    ],
    episodes: [
      { title: { en: 'The Written Word', ar: 'الكلمة المخطوطة' },
        desc:  { en: 'Hassan Massoudy, who spent eight years in advertising before the Arabic letter became his subject — for Mathaf’s “Baghdad: Apple of My Eye”.',
                 ar: 'حسن المسعود، الذي عمل ثماني سنوات في الدعاية والإعلان قبل أن يصبح الحرف العربي موضوعه — لمعرض «بغداد قُرَّةُ العين» بالمتحف العربي للفن الحديث.' },
        poster: 'media/stills/qatar-museums-ep1-frame.webp',
        watch:  'https://drive.google.com/file/d/14B1LwfO2dNWn91OGeKdbxPKYCevT3jXJ/view' },
      { title: { en: 'Portrait of a Lady', ar: 'صورة سيدة' },
        desc:  { en: 'How photography preserved the evolution of Palestinian embroidery — for “Labour of Love: Embroidering Palestinian History”.',
                 ar: 'كيف حفظت الفوتوغرافيا تطوّر التطريز الفلسطيني — لمعرض «غَزْل العروق: حياكة تاريخ فلسطين».' },
        poster: 'media/stills/qatar-museums-ep2-frame.webp',
        watch:  'https://drive.google.com/file/d/13ivCTZE13r4NKXrBl_N1lBA-op4EtEh9/view' },
      { title: { en: 'Baghdadiyat (Two Women)', ar: 'بغداديات (امرأتان)' },
        desc:  { en: 'Jewad Selim — Paris, Rome and Baghdad, the Fine Arts Institute’s sculpture department, and the Baghdad Modern Art Group.',
                 ar: 'جواد سليم — باريس وروما وبغداد، وقسم النحت في معهد الفنون الجميلة، وجماعة بغداد للفن الحديث.' },
        poster: 'media/stills/qatar-museums-ep3.webp',
        watch:  'https://drive.google.com/file/d/1Y2LajJD_zvBUKD9QzeYtu9EJ3vZfOLgD/view' },
      { title: { en: 'Etel Adnan — Simone Fattal', ar: 'إيتيل عدنان — سيمون فاتال' },
        desc:  { en: 'The Arabic edition of the pair’s exhibition film.',
                 ar: 'النسخة العربية من فيلم معرض الفنانتين.' },
        poster: 'media/stills/qatar-museums-ep4-frame.webp', /* frame grabbed from the film itself */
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
    image: 'media/stills/ahl-taybah-hero.webp',
    poster: 'media/posters/ahl-taybah.webp', /* frame from the film (Prophet's Mosque) */
    watchImg: 'media/stills/ahl-taybah-watch.webp', hero: 'media/stills/ahl-taybah-hero.webp',
    tiles: [
      'media/stills/ahl-taybah-t1.webp','media/stills/ahl-taybah-t2.webp',
      'media/stills/ahl-taybah-t3.webp','media/stills/ahl-taybah-t4.webp'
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
    image: 'media/stills/palestinian-cinema-hero.webp', portrait: true,
    poster: 'media/posters/palestinian-cinema.webp', /* frame from the film (archive book) */
    watchImg: 'media/stills/palestinian-cinema-watch.webp', hero: 'media/stills/palestinian-cinema-hero.webp',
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
    image: 'media/stills/the-traveler-hero.webp', hero: 'media/stills/the-traveler-hero.webp',
    poster: 'media/posters/the-traveler.webp', /* frame from the film */
    watchImg: 'media/stills/the-traveler-watch.webp',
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
    image: 'media/stills/less-than-147-hero.webp', hero: 'media/stills/less-than-147-hero.webp',
    poster: 'media/posters/less-than-147.webp', /* frame from the film */
    watchImg: 'media/stills/less-than-147-watch.webp',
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
    image: 'media/stills/pension-lead.webp',
    poster: 'media/posters/pension-poster.webp', /* frame from the film */
    hero: 'media/stills/pension-hero.webp', watchImg: 'media/stills/pension-watch.webp',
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
    image: 'media/stills/al-sadanah-01.webp',
    gallery: [
      'media/stills/al-sadanah-02.webp',
      'media/stills/al-sadanah-03.webp',
      'media/stills/al-sadanah-04.webp'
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
    image: 'media/stills/abu-siraj-01.webp',
    gallery: [
      'media/stills/abu-siraj-02.webp',
      'media/stills/abu-siraj-03.webp',
      'media/stills/abu-siraj-04.webp'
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
export const SPIRIT_DIVISIONS = [
  {
    id: 'full',
    n:  '01',
    title: { en: 'Full Production & Execution', ar: 'الإنتاج والتنفيذ الكامل' },
    lead:  { en: 'End-to-End Production Services', ar: 'إنتاج وتنفيذ متكامل' },
    desc: {
      en: 'We manage the entire project from concept to final delivery, including planning, pre-production, filming, crew and equipment management, and full supervision across every stage of production.',
      ar: 'نتولى المشروع بالكامل من الفكرة وحتى التسليم النهائي، بما يشمل التخطيط، والـPre-production، والتصوير، وإدارة الطاقم والمعدات، والإشراف على جميع مراحل التنفيذ.'
    },
    image: 'assets/img/div/01-full.webp'
  },
  {
    id: 'support',
    n:  '02',
    title: { en: 'PRODUCTION PARTNERSHIP', ar: 'شراكة في التنفيذ' },
    lead:  { en: 'Production & Execution Partnership', ar: 'شراكة الإنتاج والتنفيذ' },
    desc: {
      en: 'We collaborate as a production partner to execute specific parts or stages of the project, working closely with the client or lead production company. We provide the required crews, equipment, locations, and production services tailored to the specific needs of each project.',
      ar:'ندخل كشريك إنتاجي لتنفيذ جزء أو أكثر من المشروع بالتعاون مع العميل أو شركة الإنتاج الرئيسية، مع توفير الطواقم، المعدات، المواقع، والخدمات الإنتاجية المطلوبة حسب احتياج كل مشروع.'
    },
    image: 'assets/img/div/01-full.webp'
  },
  {
    id: 'post',
    n:  '03',
    title: { en: 'Post-Production & Creative Solutions', ar: 'ما بعد الإنتاج والحلول الإبداعية' },
    lead:  { en: 'From Raw Footage to Powerful Stories.', ar: 'من المادة الخام إلى قصص مؤثرة.' },
    desc: {
      en: 'The creative process doesn’t end when filming wraps. We manage every stage of post-production and creative development — editing, colour, motion graphics, visual effects, sound design and final mastering — turning raw footage into polished content ready for delivery across platforms.',
      ar: 'لا تتوقف عملية صناعة المحتوى بانتهاء التصوير. ندير جميع مراحل ما بعد الإنتاج والحلول الإبداعية — المونتاج، وتصحيح الألوان، والرسوم المتحركة، والمؤثرات البصرية، وتصميم ومزج الصوت، والمعالجة النهائية — لتحويل المادة المصورة إلى محتوى متكامل جاهز للعرض على مختلف المنصات.'
    },
    image: 'assets/img/div/01-full.webp'
  }
];
