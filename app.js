/* VK main feed concept — scroll-driven comments + floating reactions, gallery, quick reactions, quick share */
(() => {
  const A = (f) => `assets/${f}`;
  const P = (n) => A(`people/p${n}.jpg`);

  const REACTIONS = [
    { id: 'heart', src: A('r-heart.svg'), label: 'Нравится' },
    { id: 'thumbs', src: A('r-thumbs.svg'), label: 'Класс' },
    { id: 'fire', src: A('r-fire.svg'), label: 'Огонь' },
    { id: 'laugh', src: A('r-laugh.svg'), label: 'Смешно' },
    { id: 'hundred', src: A('r-hundred.svg'), label: 'Сотка' },
  ];

  // reactions other people leave on avatars — «100» stays only in the picker
  const AVATAR_REACTIONS = REACTIONS.filter((r) => r.id !== 'hundred');

  // fictional people with random portrait photos
  const ME = { name: 'Вы', img: P(1) };
  const PEOPLE = [
    { name: 'Игорь Князев', dat: 'Игорю', img: P(3) },
    { name: 'Анна Соколова', dat: 'Анне', img: P(2) },
    { name: 'Георгий Гордый', dat: 'Георгию', img: P(5) },
    { name: 'Лиза Миронова', dat: 'Лизе', img: P(4) },
    { name: 'Дмитрий Волков', dat: 'Дмитрию', img: P(7) },
    { name: 'Катя Орлова', dat: 'Кате', img: P(6) },
    { name: 'Максим Ершов', dat: 'Максиму', img: P(9) },
    { name: 'Вера Лапина', dat: 'Вере', img: P(8) },
  ];

  const COMMENTS = {
    beat: ['В точку', 'Чтож удачи!', 'Спорно, спорно', 'Ждём летом 🩵', 'Где посмотреть?', 'Обожаю Beat', 'Пойду на показ', 'Шикарная подборка', 'Сохранил', 'Кайф', 'Смотрел на прошлом фестивале, до сих пор вспоминаю финальную сцену — зал аплодировал стоя', 'Было бы здорово, если бы показали ещё и в Петербурге, многие бы пришли', 'Документалка года, без преувеличения. Всем советую'],
    eg: ['На репите весь день', 'Обложка 🔥', 'Burial опять сделал это', 'Ждём на дне рождения', 'Залетело в плейлист', 'Звук будущего', 'Спасибо за подборку', 'Сохранил', 'Вот это вайб', 'Наконец-то!', 'Слушаю второй день подряд и каждый раз нахожу что-то новое в звуке', 'Помню, как ставил его ранние треки ночью в машине — это возвращение ждал много лет', 'Обложка идеально попадает в настроение релиза'],
    gorky: ['Уже заказал', 'Добавил в список', 'Отличная рецензия', 'Надо читать', 'Спасибо, Горький', 'Перевод прекрасный', 'Спорно, спорно', 'Где купить?', 'Сохранила', 'Прочитал за вечер', 'Читала эту книгу в оригинале, очень рада, что наконец вышел хороший перевод', 'Спасибо за рецензию — давно искал, с чего начать знакомство с автором', 'Отрывок прекрасный, теперь точно куплю бумажную версию'],
    arzamas: ['В точку', 'Слушаю каждое утро', 'Спорно, спорно', 'Лучший курс', 'Сохранила', 'Вот это да', 'Пересматриваю', 'Чтож, умно', 'Слушаю этот курс по дороге на работу, очень хочется продолжения про XX век', 'Лекторы объясняют так, что сложные вещи становятся понятными с первого раза'],
  };

  const BEAT = { name: 'Beat Film Weekend', ava: A('beat-logo.png'), key: 'beat' };
  const ARZ = { name: 'Arzamas', ava: A('arzamas-ava.jpg'), key: 'arzamas' };
  const EG = { name: 'ethereal grooves', ava: A('eg/ava.jpg'), key: 'eg' };
  const GK = { name: 'Горький. О книгах и чтении', ava: A('gorky/ava.jpg'), key: 'gorky' };
  const KUSOCHEK = { name: 'Кусочек Фильма', ava: A('kusochek/avatar.jpg'), key: 'kusochek' };

  const POSTS = [
    {
      author: BEAT, ratio: [619, 778.944],
      slides: ['beat-post-a.png', 'beat-430-2.jpg', 'beat-430-3.jpg'],
      text: 'Вчера мы открыли приём заявок в «Док Индустрию» 2027, а сегодня вспоминаем один из фильмов-победителей конкурсной программы, который можно посмотреть онлайн на полке Beat на Кинопоиске',
      date: '3 дня назад', likes: 12, comments: 5, shares: 12,
    },
    {
      author: ARZ, ratio: [1456, 946], slides: ['arzamas-post.png'],
      text: 'Новая волна вышла на улицу: лёгкие камеры, живой свет и монтажные склейки, нарушающие все правила. Рассказываем, как молодые французские критики стали режиссёрами и изменили язык кино',
      date: '3 дня назад', likes: 12, comments: 5, shares: 12,
    },
    {
      author: BEAT, ratio: [4, 5], slides: ['beat-offices.jpg', 'beat-offices-2.jpg', 'beat-offices-3.jpg'],
      text: 'Сегодня собрали «офисы», где рождается кино. Именно здесь режиссёры пишут сценарии, придумывают героев и сюжеты, которые потом мы видим на больших экранах 🩵',
      date: 'вчера', likes: 11, comments: 0, shares: 5,
    },
    {
      author: ARZ, ratio: [1456, 946], card: {
        kicker: 'Arzamas · Короткий ответ',
        title: 'Почему на древнерусских иконах «неправильная» перспектива?',
        foot: ['3 минуты чтения', 'arzamas.academy'],
      },
      text: 'Иконописец не ошибался: обратная перспектива — не неумение, а другой взгляд на мир. Разбираемся, откуда смотрит зритель иконы',
      date: '4 дня назад', likes: 48, comments: 3, shares: 21,
    },
    {
      author: BEAT, ratio: [4, 5], slides: ['beat-dokind.jpg', 'beat-dokind-2.jpg', 'beat-dokind-3.jpg'],
      text: 'Открываем приём заявок на участие в «Док Индустрии» — программе Beat Film Festival для российских режиссёров. В 2027-м конкурс разделится на полнометражный и короткометражный',
      date: '4 дня назад', likes: 2, comments: 0, shares: 2,
    },
    {
      author: BEAT, ratio: [4, 5], slides: ['beat-idfa.jpg'],
      text: 'В Амстердаме с 12 по 22 ноября проходил IDFA — один из главных фестивалей документального кино в мире. Привезли оттуда список фильмов, которые хочется показать в Москве',
      date: '5 дней назад', likes: 22, comments: 1, shares: 10,
    },
    {
      author: BEAT, ratio: [4, 5], slides: ['beat-titles.jpg'],
      text: 'Есть особое удовольствие в том, чтобы ещё до первой сцены фильма понять, в какой мир тебя приглашают. Собрали титры, которые стали первой сценой 🩵',
      date: '20 ноября', likes: 32, comments: 2, shares: 5,
    },
    {
      author: BEAT, ratio: [4, 5], slides: ['beat-seeall.jpg'],
      text: 'Сегодня в прокат выходит «Увидеть всё» — фильм, о котором, кажется, говорят вообще все. Рассказываем, как прошла премьера в киноцентре «Октябрь»',
      date: '20 ноября', likes: 34, comments: 4, shares: 16,
    },
  ];

  // ethereal grooves — latest posts (the pinned one skipped), mixed into the feed
  const EG_POSTS = [
    {
      author: EG, ratio: [1, 1], slides: ['eg/burial-1.jpg', 'eg/burial-2.jpg'],
      text: 'Burial «Shy Occult / Laters»\nКультовый британский продюсер Burial возвращается с двумя новыми композициями, в которых снова обращается к эйфорично-меланхоличным эпикам по 14–15 минут. Релиз состоялся на Hyperdub',
      date: '8 часов назад', likes: 24, comments: 2, shares: 8,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/al90.jpg'],
      text: 'AL-90 и Broosnica «51 24»\nКлючевые артисты лейбла Fuselab выпустили совместный двойной сингл: аутсайдер-хаус, брейкбит и пост-рейв',
      date: '5 часов назад', likes: 22, comments: 2, shares: 7,
    },
    {
      author: EG, ratio: [4, 5], slides: ['eg/vyaliyy-1.jpg', 'eg/vyaliyy-2.jpg', 'eg/vyaliyy-3.jpg', 'eg/vyaliyy-4.jpg'],
      text: 'ethereal chat: vyaliyy\nНовым гостем рубрики стал московский продюсер и диджей Егор Вялов. В интервью — о творчестве и визуальном языке, коллаборациях с Kedr Livanskiy и планах на будущее',
      date: '3 часа назад', likes: 4, comments: 0, shares: 1,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/bladee.jpg'],
      text: 'Bladee «Sulfur Surfer 3Dlux»\nДелюкс-издание майского альбома с шестью новыми композициями. Вышло на Trash Island — собственном лейбле Bladee',
      date: '5 часов назад', likes: 11, comments: 1, shares: 6,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/yeule.jpg'],
      text: 'yeule «a+e»\nСингапурская авант-поп-артистка представляет новый пятитрековый мини-альбом. Среди продюсеров — Danny L Harle и Mura Masa',
      date: '2 часа назад', likes: 6, comments: 0, shares: 5,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/denim.jpg'],
      text: 'Dean Blunt и Joanne Robertson «denim & leather»\nБританский мистификатор объединился с давней соратницей в новом сингле. Сопродюсер — F1LTHY',
      date: '2 часа назад', likes: 6, comments: 0, shares: 2,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/lancer.jpg'],
      text: 'Lancer «Giving Up»\nЛондонский артист объединяет британский хип-хоп, инди-рок и поп 80-х с оркестровыми аранжировками в новом мини-альбоме на XL Recordings',
      date: '2 часа назад', likes: 1, comments: 0, shares: 0,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/sentinel.jpg'],
      text: 'serpentwithfeet «sentinel»\nНовый релиз на One Little Independent',
      date: '2 часа назад', likes: 5, comments: 0, shares: 2,
    },
    {
      author: EG, ratio: [1, 1], slides: ['eg/relax.jpg'],
      text: 'Various Artists «Relax Vol. 1»\nСборник лейбла Relaxin',
      date: 'час назад', likes: 4, comments: 0, shares: 0,
    },
  ];
  // Горький — latest posts, mixed in too
  const GK_POSTS = [
    {
      author: GK, ratio: [16, 9], slides: ['gorky/troyanker.jpg'],
      text: 'В 1981 году Аркадий Троянкер возглавил художественный отдел советского издательства «Книга». Вместе с Борисом Трофимовым он разработал его фирменный стиль, а заодно столкнулся с доносами, антисемитизмом и причудами издательского начальства. Публикуем фрагмент воспоминаний Троянкера о восьми годах работы в «Книге».',
      date: '1 час назад', likes: 5, comments: 1, shares: 3,
    },
    {
      author: GK, ratio: [16, 9], slides: ['gorky/reich.jpg'],
      text: 'Спустя более полувека на русском языке наконец издали примечательный артефакт, на Западе уже давно ставший частью культурного архива — тоненькую книжку мемуаров сына Вильгельма Райха, любимого ученика Фрейда и автора термина «сексуальная революция». По просьбе «Горького» об этой книге рассказывает Андрей Гелианов.',
      date: '3 часа назад', likes: 10, comments: 2, shares: 5,
    },
    {
      author: GK, ratio: [16, 9], slides: ['gorky/spices.jpg'],
      text: 'В конце XV века Португалия и Испания поделили между собой весь земной шар, договорившись считать линией отсчета меридиан, проходящий через острова Зеленого мыса. Об этом рассказывается в книге Роджера Кроули «Битва за пряности», о которой для «Горького» написала Мария Болотникова.',
      date: '7 часов назад', likes: 13, comments: 1, shares: 1,
    },
    {
      author: GK, ratio: [16, 9], slides: ['gorky/unamuno.jpg'],
      text: 'В издательстве Des Esseintes Press вышел «Интимный дневник» Мигеля де Унамуно — важнейший текст для понимания зрелых идей испанского мыслителя и писателя. Предлагаем ознакомиться с предисловием к этому изданию.',
      date: '3 дня назад', likes: 46, comments: 4, shares: 26,
    },
    {
      author: GK, ratio: [16, 9], slides: ['gorky/mcneill.jpg'],
      text: 'Чем важны были танцы для первобытных обществ? Как фаланга гоплитов произвела революцию в военном деле и политике? На эти и другие вопросы отвечает классическая книга Уильяма Мак-Нила «В едином ритме: танец и муштра в истории человечества», о которой специально для «Горького» написал Денис Букин.',
      date: '3 дня назад', likes: 30, comments: 3, shares: 6,
    },
    {
      author: GK, ratio: [16, 9], slides: ['gorky/richie.jpg'],
      text: 'В издательстве talweg выходит «Внутреннее море» Дональда Ричи — путевые заметки американского киноведа, который в 1960-х путешествовал по островам между Хонсю, Сикоку и Кюсю. Публикуем отрывок о катании на осьминогах и поисках каменной кошки.',
      date: '4 дня назад', likes: 29, comments: 2, shares: 8,
    },
    {
      author: GK, ratio: [16, 9], slides: ['gorky/bodor.jpg'],
      text: 'Эдуард Лукоянов прочитал роман Адама Бодора «Птицы Верховины» — и почувствовал себя там на своем месте. И вашем.',
      date: '4 дня назад', likes: 11, comments: 1, shares: 5,
    },
    {
      author: GK, ratio: [16, 9], slides: ['gorky/hinojosa.jpg'],
      text: 'В «Издательстве города Хлор» вышел сборник «Кровь на свободе» Хосе Марии Инохосы, одного из первопроходцев испанского сюрреализма. Анна Растворова поговорила с переводчиком Денисом Безносовым о статусе «литературного неудачника» Инохосы и специфике сюрреалистического перевода.',
      date: '4 дня назад', likes: 39, comments: 3, shares: 12,
    },
  ];
  POSTS.push(...GK_POSTS);
  POSTS.push({
    author: KUSOCHEK, ratio: [4, 3], slides: ['kusochek/457477842.jpg'],
    text: 'Чёрный лебедь (2010)', date: 'недавно', likes: 0, comments: 0, shares: 0,
  });

  // interleave: every other post comes from ethereal grooves
  {
    const mixed = [];
    let e = 0;
    POSTS.forEach((p, i) => { mixed.push(p); if (e < EG_POSTS.length) mixed.push(EG_POSTS[e++]); });
    POSTS.splice(0, POSTS.length, ...mixed, ...EG_POSTS.slice(e));
  }
  // a new order on every load (Fisher–Yates)
  for (let i = POSTS.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [POSTS[i], POSTS[j]] = [POSTS[j], POSTS[i]];
  }
  const kusochekIndex = POSTS.findIndex((post) => post.author.key === 'kusochek');
  if (kusochekIndex !== -1 && kusochekIndex !== 1) POSTS.splice(1, 0, POSTS.splice(kusochekIndex, 1)[0]);

  const CHATS = [
    { name: 'Павел Дуров', dat: 'Павлу', status: 'В сети', online: true, img: P(10) },
    { name: 'Игорь Князев', dat: 'Игорю', status: '19 мин назад', img: P(3) },
    { name: 'Георгий Гордый', dat: 'Георгию', status: '4 часа назад', img: P(5) },
  ];

  // ---------- helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const icon = (id) => `<svg><use href="#${id}"/></svg>`;
  // SF Symbols glyphs, same code points / fonts / sizes as the Figma layers
  const SF = { play: '\u{100284}', pause: '\u{100286}', heartFill: '\u{1002B5}', heart: '\u{1002B4}', bubble: '\u{102139}', share: '\u{100250}', more: '\u{100360}', chevL: '\u{100189}', chevR: '\u{10018A}' };
  const heartGlyph = () => `<i class="sf sf-rounded sf-20">${SF.heart}</i>`;
  const likeGlyph = (rid) => rid ? `<img src="${REACTIONS.find((r) => r.id === rid).src}" alt="">` : heartGlyph();
  // the smooth-corner factor from styles.css (1 where corner-shape isn't supported): radii set from here scale with it
  const SM = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sm')) || 1;
  // typography: prepositions, conjunctions and particles never end a line — they stay with the next word;
  // a dash never starts one. Runs twice so chains like «и в» are both glued
  const NB_WORDS = 'в|во|и|й|к|ко|с|со|у|о|об|обо|а|на|по|за|из|изо|от|ото|до|не|ни|но|да|для|без|под|над|при|про|что|как|или|ли|бы|же|то|чем|чтобы|если|через|перед|между|the|a|an|of|in|on|at|to|and|or';
  const NB_RE = new RegExp(`(^|[\\s(«„"\u00A0—–-])(${NB_WORDS}) +`, 'giu');
  const nb = (t) => {
    const glue = (x) => x.replace(NB_RE, '$1$2\u00A0');
    return glue(glue(t)).replace(/ +([—–])/g, '\u00A0$1');
  };
  const esc = (t) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const toastEl = $('#toast');
  let toastT;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 1800);
  };

  // menus open in a row to the right of the icon: the item nearest the icon comes first;
  // --rest = items after this one, so every label lands at the same spot, right after the row
  const colVars = (i, n) => `--o:${i};--rest:${n - 1 - i}`;

  // ---------- static parts ----------
  // stories: the communities of the feed, each with a picture of theirs that has no text on it
  const STORIES = [
    { who: { name: BEAT.name, img: BEAT.ava }, short: 'Beat Film', img: A('stories/c-beat.jpg'), time: '2 часа назад' },
    { who: { name: GK.name, img: GK.ava }, short: 'Горький', img: A('stories/c-gorky.jpg'), time: '4 часа назад' },
    { who: { name: EG.name, img: EG.ava }, short: 'ethereal grooves', img: A('stories/c-eg.jpg'), time: '6 часов назад' },
    { who: { name: ARZ.name, img: ARZ.ava }, short: 'Arzamas', img: A('stories/c-arzamas.jpg'), time: 'вчера' },
  ];
  $('#stories').append(...STORIES.map((st, i) => {
    const cell = el(`<div class="story-cell"><button class="story" aria-label="История: ${st.who.name}"><img src="${st.who.img}" alt=""></button><span class="story__name">${st.short}</span></div>`);
    $('.story', cell).onclick = () => openStory(i);
    return cell;
  }));
  const storyBtn = (i) => $('#stories').querySelectorAll('.story')[i];
  // names that don't fit get a fade on the right (checked again once the web font is in)
  const fitNames = () => document.querySelectorAll('.story__name').forEach((n) => {
    n.classList.remove('is-long');
    n.classList.toggle('is-long', n.scrollWidth > n.clientWidth + 1);
  });
  fitNames();
  document.fonts?.ready.then(fitNames);

  // The fragment keeps section links usable on a static GitHub Pages site.
  const feedLink = $('#feed-link');
  const feedTabs = $('.feed-tabs');
  const communities = $('#communities-view');
  const communityNav = $('.community-nav', communities);
  const communityChannel = $('.community-channel', communities);
  const communityGallery = $('.community-gallery', communities);
  const galleryInteractions = $('.community-gallery__interactions', communities);
  const communityPosts = $('.community-posts', communities);
  const communitySearch = $('.community-search', communities);
  const communitySearchButton = $('.community-search-button', communities);
  const communitySearchInput = $('input', communitySearch);
  const communityCount = $('.community-post-count', communities);
  const communityEmpty = $('.community-no-results', communities);
  const pinnedFilms = [
    'Помни меня (2010)', 'Невидимый гость (2016)', 'Пленницы (2013)',
    'Иллюзия полета (2005)', 'Мальчик в полосатой пижаме (2008)', 'Пассажиры (2008)',
    'Дом грёз (2011)', 'Забирая жизни (2004)', 'Мгла (2007)',
  ];
  const communityEntries = [
    { title: 'Чёрный лебедь (2010)', photos: [457477842, 457477843, 457477844], likes: 22, comments: 3, shares: 5 },
    { title: 'Денежный поезд (1995)', photos: [457477910, 457477911, 457477912], likes: 42, comments: 6, shares: 47 },
    {
      title: '9 фильмов, развязку которых непросто предугадать',
      photos: pinnedFilms.map((title, index) => 457468407 + index), captions: pinnedFilms,
      likes: 3126, comments: 100, shares: 6816,
    },
    { title: "Лаки (2026)", photos: [457477848], likes: 104, comments: 10, shares: 148 },
    { title: "Девять фильмов для вечера", photos: [457477832], likes: 513, comments: 8, shares: 805 },
    { title: "За кадром костюмных драм", photos: [457477889], likes: 1127, comments: 6, shares: 154 },
    { title: "Аллея кошмаров (2021)", photos: [457477796], likes: 45, comments: 0, shares: 79 },
    { title: "Тайное окно (2004)", photos: [457477868], likes: 52, comments: 1, shares: 37 },
    { title: "Страх (1996)", photos: [457477856], likes: 193, comments: 11, shares: 241 },
    { title: "Элла Пернелл на съёмках «Дорогуши»", photos: [457477534], likes: 255, comments: 2, shares: 99 },
    { title: "«V» значит Вендетта (2006)", photos: [457477518], likes: 99, comments: 2, shares: 59 },
    { title: "40 дней и 40 ночей (2002)", photos: [457477523], likes: 405, comments: 14, shares: 519 },
    { title: "Дуэт Райана Гослинга и Эммы Стоун", photos: [457477422], likes: 118, comments: 1, shares: 84 },
    { title: "Клуб «Завтрак» (1985)", photos: [457477492], likes: 409, comments: 30, shares: 332 },
    { title: "Маленькая мисс Счастье (2006)", photos: [457477500], likes: 1042, comments: 21, shares: 1306 },
    { title: "Клыки ночи (2021)", photos: [457477514], likes: 310, comments: 1, shares: 532 },
    { title: "Переполненная комната (2023)", photos: [457477512], likes: 1358, comments: 44, shares: 2148 },
    { title: "На помощь! (2026)", photos: [457477508], likes: 135, comments: 8, shares: 255 },
  ].slice(0, 30);
  const communityPhoto = (id) => A(`kusochek/${id}.jpg`);
  // Interleave the posts so their first images share the opening row of the gallery.
  const maxGallerySlides = Math.max(...communityEntries.map(({ photos }) => photos.length));
  const frames = Array.from({ length: maxGallerySlides }, (_, index) =>
    communityEntries.flatMap((entry, postIndex) => entry.photos[index] ? [{
      photo: entry.photos[index],
      postIndex, slideIndex: index,
      title: entry.captions?.[index] ?? entry.title,
      slide: !entry.captions && entry.photos.length > 1 ? index + 1 : null,
    }] : []),
  ).flat();
  const galleryCards = frames.map(({ photo, title, slide }, index) => {
    const label = slide ? `${title}, кадр ${slide}` : title;
    return el(`<a class="community-gallery__tile" href="#communities/posts/${photo}" aria-label="Открыть пост: ${esc(label)}">
      <img src="${communityPhoto(photo)}" alt="${label}" ${index > 5 ? 'loading="lazy"' : ''}>
    </a>`);
  });
  const postCards = [];
  communityGallery.append(...galleryCards);
  let previewTile = null;
  let previewTimer;
  const closeGalleryPreview = () => {
    clearTimeout(previewTimer);
    galleryInteractions.hidden = true;
    previewTile = null;
  };
  const showGalleryPreview = (tile) => {
    if (previewTile !== tile || document.documentElement.classList.contains('is-dragging')) return;
    const frame = frames[galleryCards.indexOf(tile)];
    const post = frame && postCards[frame.postIndex];
    if (!post?._comments?.length) { closeGalleryPreview(); return; }
    galleryInteractions.style.top = `${tile.offsetTop}px`;
    const comments = post._comments.filter(({ el }) => el.querySelector('.c__text')).slice(0, MAX_COMMENTS - 1);
    const reactions = post._comments.filter(({ el }) => el.classList.contains('c--rx')).slice(0, MAX_COMMENTS - comments.length);
    const rows = [...comments, ...reactions].map(({ el }) => {
      const row = el.cloneNode(true);
      row.classList.remove('is-on');
      return row;
    });
    $('.clist', galleryInteractions).replaceChildren(...rows);
    galleryInteractions.hidden = false;
    const revealRow = (index) => {
      if (previewTile !== tile || galleryInteractions.hidden) return;
      rows[index].classList.add('is-on');
      if (index + 1 < rows.length) {
        previewTimer = setTimeout(() => revealRow(index + 1), STEP_MS);
      }
    };
    if (rows.length) requestAnimationFrame(() => requestAnimationFrame(() => revealRow(0)));
  };
  for (const [enter, leave] of [['pointerover', 'pointerout'], ['focusin', 'focusout']]) {
    communityGallery.addEventListener(enter, (event) => {
      const tile = event.target.closest('.community-gallery__tile');
      if (!tile || tile === previewTile || document.documentElement.classList.contains('is-dragging')) return;
      closeGalleryPreview();
      previewTile = tile;
      if (enter === 'pointerover') previewTimer = setTimeout(() => showGalleryPreview(tile), 2000);
      else showGalleryPreview(tile);
    });
    communityGallery.addEventListener(leave, (event) => {
      if (!previewTile?.contains(event.relatedTarget) && !event.relatedTarget?.closest('.community-gallery__tile')) closeGalleryPreview();
    });
  }
  const postForms = { one: 'пост', few: 'поста', many: 'постов', other: 'поста' };
  const totalPosts = communityEntries.length;
  communityCount.textContent = `${totalPosts} ${postForms[new Intl.PluralRules('ru').select(totalPosts)]}`;

  const filterCommunity = () => {
    closeGalleryPreview();
    const query = communitySearchInput.value.trim().toLocaleLowerCase('ru');
    let matches = 0;
    const cards = communityPosts.hidden ? galleryCards : postCards;
    for (const [index, card] of cards.entries()) {
      const text = communityPosts.hidden
        ? frames[index].title
        : [communityEntries[index].title, ...(communityEntries[index].captions ?? [])].join(' ');
      card.hidden = !text.toLocaleLowerCase('ru').includes(query);
      if (!card.hidden) matches++;
    }
    communityEmpty.hidden = matches > 0;
    communityCount.hidden = Boolean(query) || matches === 0;
  };
  communitySearchInput.addEventListener('input', filterCommunity);
  const toggleCommunitySearch = () => {
    communitySearch.hidden = !communitySearch.hidden;
    communitySearchButton.setAttribute('aria-expanded', String(!communitySearch.hidden));
    if (!communitySearch.hidden) {
      communitySearchInput.focus();
    } else {
      communitySearchInput.value = '';
      filterCommunity();
      communitySearchButton.focus();
    }
  };
  communitySearchButton.addEventListener('click', toggleCommunitySearch);
  communitySearchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      toggleCommunitySearch();
    }
  });

  const revealCommunity = () => {
    communities.classList.add('ld-on');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const visibleCards = communityPosts.hidden ? galleryCards.filter((card) => {
      if (card.hidden) return false;
      const bounds = card.getBoundingClientRect();
      return bounds.bottom > 0 && bounds.top < innerHeight;
    }) : [];
    const blocks = [
      [$('.community-profile', communities)],
      [communityChannel],
      [$('.community-nav__row', communityNav), ...visibleCards],
    ];
    blocks.forEach((elements, index) => {
      elements.forEach((element) => animateEntrance(element, {
        duration: 500, delay: index * 45, distance: 8, blur: 6,
      }));
    });
  };

  let openedTile = -1;
  const renderSection = (animateEntry = false) => {
    const tile = galleryCards.findIndex((card) => card.hash === location.hash);
    const showPosts = location.hash === '#communities/posts' || tile >= 0;
    const showCommunities = showPosts || location.hash === '#communities';
    const switchedSection = showCommunities === communities.hidden;
    const switchedTab = showCommunities && !switchedSection && communityPosts.hidden === showPosts;
    const channelEnd = switchedTab ? communityChannel.getBoundingClientRect().bottom + scrollY : 0;
    document.documentElement.classList.toggle('is-community', showCommunities);
    communities.hidden = !showCommunities;
    feedTabs.hidden = showCommunities;
    $('#stories').hidden = showCommunities;
    $('#posts').hidden = showCommunities;
    if (showCommunities) feedLink.removeAttribute('aria-current');
    else feedLink.setAttribute('aria-current', 'page');
    feedLink.parentElement.classList.toggle('is-active', !showCommunities);
    document.title = showCommunities ? 'Кусочек Фильма — VK' : 'VK — лента';
    communityGallery.hidden = showPosts;
    communityPosts.hidden = !showPosts;
    for (const tab of communityNav.querySelectorAll('.community-nav__row a')) {
      const active = tab.hash === (showPosts ? '#communities/posts' : '#communities');
      if (active) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    }
    filterCommunity();
    if (!showCommunities) fitNames();
    if (switchedSection) {
      scrollTo(0, 0);
      if (showCommunities && animateEntry) revealCommunity();
    } else if (switchedTab && scrollY > channelEnd) {
      scrollTo(0, channelEnd);
    }
    if (tile >= 0) {
      openedTile = tile;
      const { postIndex, slideIndex } = frames[tile];
      const post = postCards[postIndex];
      if (post.hidden) {
        communitySearchInput.value = '';
        filterCommunity();
      }
      post.selectSlide?.(slideIndex);
      post.scrollIntoView({ block: 'start' });
    } else if (showCommunities && !showPosts && openedTile >= 0) {
      const previous = galleryCards[openedTile];
      openedTile = -1;
      previous.scrollIntoView({ block: 'center' });
      previous.focus({ preventScroll: true });
    } else if (!showCommunities) openedTile = -1;
  };
  addEventListener('hashchange', () => renderSection(true));

  $('#chats').append(...CHATS.map((c, i) => el(`<li data-i="${i}" aria-label="${c.name}" title="${c.name}"><img src="${c.img}" alt=""><span class="chats__label" aria-hidden="true"><span class="chats__x"><i>Отправить</i></span> ${c.dat}</span></li>`)));

  // The global controls stay fixed. Scroll direction only changes the page header.
  {
    const bar = $('.topbar');
    const bg = $('.topbar-bg');
    const tabs = $('.feed-tabs');
    const compact = $('.community-compact', communities);
    const navAnchor = $('.community-nav-anchor', communities);
    let lastY = scrollY, upRun = 0, pageHeaderHidden = false;
    const hide = (on) => {
      pageHeaderHidden = on;
      bg.classList.toggle('is-hidden', on);
      tabs.classList.toggle('is-hidden', on);
    };
    const syncHeader = () => {
      const y = Math.max(0, scrollY);
      const dy = y - lastY;
      lastY = y;
      const inCommunity = !communities.hidden;
      const navTop = inCommunity ? navAnchor.getBoundingClientRect().top : Infinity;
      const navPinned = navTop <= 64;
      const readingSearch = communitySearchInput === document.activeElement;
      const keyboardFocus = inCommunity && (
        communityNav.matches(':focus-within') && document.activeElement.matches(':focus-visible')
        || compact.matches(':focus-within') && document.activeElement.matches(':focus-visible')
      );

      bg.classList.toggle('is-top', y < 8);
      if (y === 0) { hide(false); upRun = 0; }
      else if (bar.contains(document.activeElement) || readingSearch || keyboardFocus) { /* keep focused controls in view */ }
      else if (dy > 0) { hide(true); upRun = 0; }
      else if (dy < 0 && (upRun -= dy) > 6) hide(false);

      const showCompact = inCommunity && y >= 105 && !pageHeaderHidden;
      if (inCommunity) {
        communities.style.setProperty('--profile-progress', Math.min(1, y / 165));
        communities.style.setProperty('--channel-progress', Math.max(0, Math.min(1, (250 - navTop) / 185)));
      }
      compact.classList.toggle('is-visible', showCompact);
      compact.inert = !showCompact;
      communityNav.classList.toggle('is-pinned', navPinned);
      communityNav.classList.toggle('is-scrolling-away', pageHeaderHidden && !readingSearch && !keyboardFocus);
      // The drag preview follows the full-width header backdrop.
      document.documentElement.classList.toggle('head-on', y >= 8 && !pageHeaderHidden);
    };
    let scheduled = false;
    const scheduleHeader = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => { scheduled = false; syncHeader(); });
    };
    addEventListener('scroll', scheduleHeader, { passive: true });
    addEventListener('resize', scheduleHeader);
    addEventListener('hashchange', scheduleHeader);
    addEventListener('pageshow', scheduleHeader);
    scheduleHeader();
  }

  // ---------- VK logo: glides back to the top (like #top, but smooth and without touching the address) ----------
  $('.logo').addEventListener('click', (e) => {
    if (!communities.hidden) return;
    e.preventDefault();
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  });

  // ---------- dead ends: everything that looks clickable but leads nowhere answers with an «error» ----------
  // text-like things shake left-right (like the left menu); square things turn back and forth around their centre
  const DEAD = [
    ['.menu li:not(.menu__route)', 'is-shake'],
    ['.nav__foot a', 'is-shake'],
    ['.create-menu__panel button', 'is-shake'],
    ['.communities .community-button--icon[aria-disabled="true"]', 'is-wiggle'],
    ['.communities button[aria-disabled="true"], .community-stats > div, .community-compact__identity', 'is-shake'],
    ['.community-profile .community-avatar, .community-channel__card', 'is-soft-nudge'],
    ['.post__who:not(.post__who--link)', 'is-shake'],
    ['.player__track', 'is-shake'],
    ['.c.is-on', 'is-shake'],
    ['.me', 'is-wiggle'],
    ['.icon-btn', 'is-wiggle'],          // notifications, all messages
    ['.post__more', 'is-wiggle'],
    ['.chats li', 'is-wiggle'],
    ['.act--comment > .act__icon', 'is-wiggle'],
  ];
  const nope = (node, cls) => { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); };
  document.addEventListener('click', (e) => {
    if (e.target.closest('.player__ctrl, .pc, .pop')) return;     // the player's own buttons and the menus do work
    for (const [sel, cls] of DEAD) {
      const node = e.target.closest(sel);
      if (!node) continue;
      if (node.matches('a[href="#"]')) e.preventDefault();       // «#» would jump to the top
      nope(node, cls);
      return;
    }
  });
  document.addEventListener('animationend', (e) => {
    if (['shake', 'wiggle', 'soft-nudge'].includes(e.animationName)) {
      e.target.classList.remove(`is-${e.animationName}`);
    }
  });

  // ---------- posts ----------
  const postsRoot = $('#posts');
  const SHARE_TO = PEOPLE.slice(0, 6);
  const counterFormat = new Intl.NumberFormat('ru', { maximumFractionDigits: 1 });
  const counterUnits = ['', 'К', 'М', 'Млрд', 'Т'];

  function formatCounter(value) {
    if (value < 1000) return String(value);
    let scaled = value / 1000;
    let unit = 1;
    while (unit < counterUnits.length - 1 && Math.round(scaled * 10) >= 10000) {
      scaled /= 1000;
      unit++;
    }
    return counterFormat.format(scaled) + counterUnits[unit];
  }

  const renderCounter = (value) => `<span class="act__num" data-value="${value}" title="${value}">${formatCounter(value)}</span>`;
  const feedModes = [...document.querySelectorAll('[data-feed-mode]')];
  const durov = { name: CHATS[0].name, ava: CHATS[0].img, key: 'durov' };
  const friendsPosts = [
    {
      author: durov, ratio: [1456, 946],
      card: { kicker: 'Павел Дуров', title: 'Telegram исполнилось 12 лет', foot: ['14 августа 2025', ''] },
      text: 'В честь годовщины Telegram Павел Дуров вспомнил совет отца: подавать пример, радовать людей и оставаться верным своим принципам.',
      date: '14 августа 2025', likes: 0, comments: 0, shares: 0,
    },
    {
      author: durov, ratio: [1456, 946],
      card: { kicker: 'Павел Дуров', title: 'Пять подарков ко дню рождения Telegram', foot: ['14 августа 2025', ''] },
      text: 'Дуров анонсировал лимитированную серию подарков: очки, собаку, замок из песка, доску для сёрфинга и розового фламинго.',
      date: '14 августа 2025', likes: 0, comments: 0, shares: 0,
    },
  ];

  const setFeedMode = (mode) => {
    feedModes.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.feedMode === mode)));
    postsRoot.querySelectorAll('.post').forEach((post) => {
      post.hidden = post.dataset.mode !== mode;
    });
  };
  feedModes.forEach((button) => button.addEventListener('click', () => {
    setFeedMode(button.dataset.feedMode);
    update();
  }));

  for (const [mode, posts] of [['all', POSTS], ['friends', friendsPosts]]) {
    posts.forEach((post) => postsRoot.append(renderPost(post, mode)));
  }
  setFeedMode('all');
  communityEntries.forEach(({ title, photos, likes, comments, shares }) => {
    const post = renderPost({
      author: KUSOCHEK, ratio: [4, 3], slides: photos.map((photo) => `kusochek/${photo}.jpg`),
      text: title, likes, comments, shares,
    }, 'community');
    postCards.push(post);
    communityPosts.append(post);
  });
  renderSection();

  function renderPost(p, mode) {
    const slides = p.slides || [];
    const many = slides.length > 1;
    const ratio = p.ratio.join(' / ');
    const communityPost = mode === 'community';
    const linksToCommunity = p.author.key === 'kusochek' && !communityPost;
    const frame = p.card
      ? `<div class="media__frame card-text">
           <span class="card-text__kicker">${p.card.kicker}</span>
           <span class="card-text__title">${p.card.title}</span>
           <span class="card-text__foot"><span>${p.card.foot[0]}</span><span>${p.card.foot[1]}</span></span>
         </div>`
      : `<div class="media__frame"><div class="media__track" style="--ratio:${ratio}">${slides.map((s) => `<img src="${A(s)}" alt=""${communityPost ? ' loading="lazy"' : ''}>`).join('')}</div></div>`;

    const node = el(`
      <article class="post" data-key="${p.author.key}" data-mode="${mode}">
        <header class="post__head">
          ${linksToCommunity ? `<a class="post__who post__who--link" href="#communities" aria-label="Открыть сообщество Кусочек Фильма"><img class="post__ava" src="${p.author.ava}" alt=""><span class="post__author">${p.author.name}</span></a>` : `<span class="post__who"><img class="post__ava" src="${p.author.ava}" alt=""><span class="post__author">${p.author.name}</span></span>`}
          <button class="post__more" aria-label="Ещё"><i class="sf sf-more">${SF.more}</i></button>
        </header>
        <div class="post__body">
          <div class="media">
            ${frame}
            ${many ? `
              <button class="media__nav media__nav--prev" aria-label="Назад" disabled><i class="sf sf-chev">${SF.chevL}</i></button>
              <button class="media__nav media__nav--next" aria-label="Вперёд"><i class="sf sf-chev">${SF.chevR}</i></button>
              <span class="media__count">1 / ${slides.length}</span>` : ''}
          </div>
          <div class="rail">
            <div class="rail__inner">
              <div class="rail__group">
                <div class="act act--like ${p.liked ? 'is-on' : ''}" style="--n:${REACTIONS.length}">
                  <div class="pop"><div class="pop__box">
                    ${REACTIONS.map((r, i) => `<button class="pop__item reaction" style="${colVars(i, REACTIONS.length)}" data-r="${r.id}" aria-label="${r.label}"><span class="pop__face"><img src="${r.src}" alt=""></span><span class="pop__label">${r.label}</span></button>`).join('')}
                  </div></div>
                  <span class="act__icon">${likeGlyph(p.liked)}</span>
                  <span class="act__label">${p.liked ? 'Не нравится' : 'Нравится'}</span>
                  ${renderCounter(p.likes)}
                </div>
                <div class="act act--comment">
                  <span class="act__icon"><i class="sf sf-rounded sf-20">${SF.bubble}</i></span>
                  <span class="act__label">Комментарии</span>
                  ${renderCounter(p.comments)}
                </div>
              </div>
              <div class="act act--share" style="--n:${SHARE_TO.length + 1}">
                <div class="pop"><div class="pop__box">
                  ${SHARE_TO.map((u, i) => `<button class="pop__item peer" style="${colVars(i, SHARE_TO.length + 1)}" data-u="${i}" aria-label="Отправить ${u.dat}"><span class="pop__face"><img src="${u.img}" alt=""><span class="peer__ok">${icon('i-check')}</span></span><span class="pop__label">Отправить ${u.dat}</span></button>`).join('')}
                  <button class="pop__item peer peer--more" style="${colVars(SHARE_TO.length, SHARE_TO.length + 1)}" aria-label="Отправить другим"><span class="pop__face">${icon('i-dots')}</span><span class="pop__label">Отправить другим</span></button>
                </div></div>
                <span class="act__icon"><i class="sf sf-rounded sf-20">${SF.share}</i></span>
                <span class="act__label">Поделиться</span>
                ${renderCounter(p.shares)}
              </div>
            </div>
          </div>
          <div class="cside"><ul class="clist"></ul></div>
        </div>
        <div class="post__text">
          <p>${nb(p.text)}</p>
          ${p.date ? `<span class="post__date">${p.date}</span>` : ''}
        </div>
      </article>`);

    node._post = p;
    node._state = { likes: p.likes, comments: p.comments, shares: p.shares, reaction: p.liked || null };
    wireGallery(node, slides.length);
    wireActions(node);
    return node;
  }

  // ---------- gallery ----------
  function wireGallery(node, n) {
    if (n < 2) return;
    const track = $('.media__track', node);
    const prev = $('.media__nav--prev', node), next = $('.media__nav--next', node);
    const count = $('.media__count', node);
    let i = 0;
    node.selectSlide = (index) => {
      i = Math.max(0, Math.min(n - 1, index));
      track.style.transform = `translateX(${-i * 100}%)`;
      prev.disabled = i === 0;
      next.disabled = i === n - 1;
      count.textContent = `${i + 1} / ${n}`;
    };
    prev.onclick = (e) => { e.stopPropagation(); node.selectSlide(i - 1); };
    next.onclick = (e) => { e.stopPropagation(); node.selectSlide(i + 1); };
  }

  // ---------- actions ----------
  // only the digits that actually change roll in (12 → 13 moves just the «3»; 19 → 20 moves both);
  // up rolls in from below, down from above
  function setNum(numEl, v) {
    const was = numEl.textContent.trim(), now = formatCounter(v);
    const up = v >= Number(numEl.dataset.value);
    numEl.dataset.value = v;
    numEl.title = v;
    if (was === now) return;
    const pad = Math.max(was.length, now.length);
    const a = was.padStart(pad, ' '), b = now.padStart(pad, ' ');
    numEl.innerHTML = [...b].map((ch, i) => (ch === ' ' ? '' :
      `<span class="d${ch !== a[i] ? (up ? ' bump' : ' bump bump--down') : ''}">${ch}</span>`)).join('');
  }

  // a menu label is centred over its item; if that would run past the start of the row (left of the first
  // picture's edge + 3px) it sticks to that start instead
  function placeLabel(item) {
    const lab = $('.pop__label', item);
    if (!lab) return;
    const first = [...item.parentElement.children].find((c) => !c.classList.contains('is-taken')) || item;
    const centred = (item.offsetWidth - lab.offsetWidth) / 2;
    const start = first.offsetLeft + 3 - item.offsetLeft;
    lab.style.left = `${Math.max(centred, start)}px`;
    lab.style.translate = '0 0';
  }

  function wireActions(node) {
    const state = node._state;
    node.querySelectorAll('.pop__item').forEach((it) => it.addEventListener('pointerenter', () => placeLabel(it)));

    node.querySelectorAll('.act').forEach((act) => {
      let t;
      if (!act.querySelector('.pop')) return;
      act.addEventListener('mouseenter', () => {
        clearTimeout(t); closeAll(act);
        if (act.classList.contains('is-picking')) return;
        act.classList.add('is-open');
      });

      act.addEventListener('mouseleave', () => {
        t = setTimeout(() => act.classList.remove('is-open'), 380);   // forgiving: brief slips off the row don't close it
      });
    });

    // like + quick reactions
    const like = $('.act--like', node);
    const likeIcon = $('.act__icon', like);
    const likeNum = $('.act__num', like);
    const randomTilt = () => (Math.random() < 0.5 ? -1 : 1) * rand(7, 16);
    // flown = the reaction arrived by flight already at its final size and tilt — no extra bounce on landing
    // the like count only moves when a reaction is added or removed — swapping one reaction for another keeps it
    const countFor = (rid) => state.likes + (rid && !state.reaction ? 1 : !rid && state.reaction ? -1 : 0);
    const showLikes = (v) => { if (v === state.likes) return; state.likes = v; setNum(likeNum, v); };
    const applyReaction = (rid, { tilt = rid ? randomTilt() : 0, flown = false, counted = false } = {}) => {
      if (!counted) showLikes(countFor(rid));
      state.reaction = rid;
      likeIcon.innerHTML = likeGlyph(rid);
      like.classList.toggle('is-on', !!rid);
      likeIcon.style.setProperty('--tilt', `${tilt.toFixed(1)}deg`);
      if (rid) addMine(node, { reaction: rid });
      likeIcon.classList.remove('is-landed');
      if (!flown) { void likeIcon.offsetWidth; likeIcon.classList.add('is-landed'); }
    };
    // a plain click on the like behaves like the reactions: liking flies the heart down out of the row,
    // un-liking sends whatever reaction was set back up into its place in the row
    // the reaction that is set isn't offered again: its item folds away in the row. instant = no animation
    // (used while the row is closed, so nothing slides under the pointer)
    let fromIcon = false;   // the heart was taken by clicking the like itself, not picked in the row
    const syncTaken = (instant = true) => like.querySelectorAll('.reaction').forEach((b) => {
      const on = b.dataset.r === state.reaction;
      if (on === b.classList.contains('is-taken')) return;
      if (instant) b.style.transition = 'none';
      b.classList.toggle('is-taken', on);
      if (instant) { void b.offsetWidth; b.style.transition = ''; }
    });
    syncTaken();
    likeIcon.addEventListener('click', () => {
      if (like.classList.contains('is-picking') || like.classList.contains('is-flying')) return;
      if (!state.reaction) { fromIcon = true; $('.reaction[data-r="heart"]', like).click(); fromIcon = false; return; }
      unpick();
    });
    // the reaction leaving the slot stays on top: the empty heart under it isn't there at once (its crisp outline
    // read as lying over the fading reaction) — it blurs in only as the reaction is mostly gone
    const revealUnder = (delay = 140) => {
      likeIcon.style.transition = 'none';
      likeIcon.classList.add('is-waiting');
      void likeIcon.offsetWidth;
      likeIcon.style.transition = '';
      clearTimeout(likeIcon._reveal);
      likeIcon._reveal = setTimeout(() => {
        likeIcon.style.transition = 'opacity .25s ease, filter .3s ease';
        likeIcon.classList.remove('is-waiting');
        setTimeout(() => { likeIcon.style.transition = ''; }, 320);
      }, delay);
    };
    function unpick() {
      const rid = state.reaction;
      const face = $(`.reaction[data-r="${rid}"] .pop__face`, like);
      const target = $('img', face);
      const glyph = $('img', likeIcon);
      if (!glyph || !target) { applyReaction(null); return; }
      // the row is closed (e.g. right after liking with the heart): nothing to fly to — the reaction just changes
      // back to the empty heart on the spot, the old one blurring away right where it is, no slide
      if (!like.classList.contains('is-open')) {
        const tilt = parseFloat(likeIcon.style.getPropertyValue('--tilt')) || 0;
        glyph.style.rotate = '0deg';
        const r = glyph.getBoundingClientRect();
        glyph.style.rotate = '';
        const gone = glyph.cloneNode();
        gone.className = 'fly-old';
        Object.assign(gone.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, margin: '0', rotate: `${tilt}deg` });
        document.body.append(gone);
        gone.animate([{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(6px)' }], { duration: 200, easing: 'ease', fill: 'forwards' })
          .onfinish = () => gone.remove();
        applyReaction(null);
        revealUnder();
        syncTaken();
        return;
      }
      // anything but the heart doesn't fly back: it melts away to the right with a blur, and its place in the
      // row unfolds with it coming in like the menu opening does — from blur and fade, in turn after the others
      if (rid !== 'heart') {
        const tilt = parseFloat(likeIcon.style.getPropertyValue('--tilt')) || 0;
        glyph.style.rotate = '0deg';
        const r = glyph.getBoundingClientRect();
        glyph.style.rotate = '';
        const gone = glyph.cloneNode();
        gone.className = 'fly-old';
        Object.assign(gone.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, margin: '0', rotate: `${tilt}deg` });
        document.body.append(gone);
        gone.animate([
          { opacity: 1, filter: 'blur(0px)', translate: '0 0' },
          { opacity: 0, filter: 'blur(8px)', translate: '14px 0' },
        ], { duration: 280, easing: 'ease-out', fill: 'forwards' }).onfinish = () => gone.remove();
        const item = face.closest('.reaction');
        face.style.transition = 'none';
        face.classList.add('is-enter');
        void face.offsetWidth;
        face.style.transition = '';
        applyReaction(null);
        revealUnder();
        item.classList.remove('is-taken');
        setTimeout(() => face.classList.remove('is-enter'), 140);
        return;
      }
      // start: the reaction as it sits in the slot — untilted box, the tilt is carried separately
      const tilt = parseFloat(likeIcon.style.getPropertyValue('--tilt')) || 0;
      glyph.style.rotate = '0deg';
      const from = glyph.getBoundingClientRect();
      glyph.style.rotate = '';
      const item = face.closest('.reaction');
      item.style.transition = 'none';
      item.classList.remove('is-taken');
      const to = target.getBoundingClientRect();
      item.classList.add('is-taken');
      void item.offsetWidth;
      item.style.transition = '';
      const fly = glyph.cloneNode();
      fly.className = 'fly';
      Object.assign(fly.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`, transform: `rotate(${tilt}deg)` });
      document.body.append(fly);
      face.classList.add('is-away');            // its place in the row stays empty until it is back
      applyReaction(null);                       // the slot turns into the empty heart under it
      revealUnder();
      item.classList.remove('is-taken');         // its place opens up in the row as it flies back
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const sc = to.width / from.width;
        fly.style.transform = `translate(${to.left + to.width / 2 - (from.left + from.width / 2)}px, ${to.top + to.height / 2 - (from.top + from.height / 2)}px) rotate(0deg) scale(${sc})`;
      }));
      const home = () => {
        if (!fly.isConnected) return;
        face.style.transition = 'none';          // hand-over in one frame: the face is just there, no fade-in
        face.classList.remove('is-away');
        void face.offsetWidth;
        face.style.transition = '';
        if (like.classList.contains('is-open')) { fly.remove(); return; }
        // the row closed meanwhile: the flight melts away where it stopped
        fly.animate([{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(8px)' }], { duration: 200, fill: 'forwards' }).onfinish = () => fly.remove();
      };
      fly.addEventListener('transitionend', home, { once: true });
      setTimeout(home, 650);
    }
    const likeLabel = $('.act__label', like);
    like.addEventListener('mouseenter', () => { likeLabel.textContent = state.reaction ? 'Не нравится' : 'Нравится'; });
    // picking: the others blur out, the chosen one flies down into the like slot
    like.querySelectorAll('.reaction').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (like.classList.contains('is-picking') || like.classList.contains('is-flying')) return;
      // a click on the like itself keeps the row open and still: only the heart leaves it (its place closes up),
      // instead of the whole row blurring away and replaying its opening under the pointer — that was the glitch
      const quiet = fromIcon;
      clearTimeout(likeIcon._reveal);   // a reveal still pending from a removal must not unhide the slot mid-flight
      const img = $('.pop__face img', b);
      const from = img.getBoundingClientRect();
      const fly = img.cloneNode();
      fly.className = 'fly';
      Object.assign(fly.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
      document.body.append(fly);
      const bFace = $('.pop__face', b);
      if (quiet) {
        bFace.classList.add('is-away');
        like.classList.add('is-flying');
      } else {
        b.classList.add('is-chosen');
        like.classList.add('is-picking');
      }
      // the old glyph fades out as a loose copy; the slot itself hides at once — it already holds the new
      // reaction (set below), and fading the slot showed that reaction for a moment before the flight landed
      const prevGlyph = likeIcon.firstElementChild;
      if (prevGlyph) {
        const old = prevGlyph.cloneNode(true);
        old.classList.add('fly-old');
        const ps = getComputedStyle(prevGlyph);
        // same tilt, colour and box as the glyph in the slot (its box is measured untilted, then tilted again)
        prevGlyph.style.rotate = '0deg';
        const pr0 = prevGlyph.getBoundingClientRect();
        prevGlyph.style.rotate = '';
        Object.assign(old.style, { left: `${pr0.left}px`, top: `${pr0.top}px`, width: `${pr0.width}px`, height: `${pr0.height}px`, margin: '0', rotate: ps.rotate, color: getComputedStyle(likeIcon).color });
        document.body.append(old);
        old.animate([{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(6px)' }], { duration: 200, easing: 'ease', fill: 'forwards' })
          .onfinish = () => old.remove();
      }
      likeIcon.style.transition = 'none';
      likeIcon.classList.add('is-waiting');
      void likeIcon.offsetWidth;
      likeIcon.style.transition = '';
      // the tilt is decided up front: the reaction turns to it in flight and lands already settled
      const tilt = randomTilt();
      // the reaction (and the count, in parallel) is set right away under the hidden slot, so the flight can
      // aim at the exact spot and size of the final picture — the hand-over on landing is then seamless
      applyReaction(b.dataset.r, { tilt, flown: true });
      if (quiet) syncTaken(false);              // its place in the row closes up while it flies
      const finalImg = $('img', likeIcon);
      const prevRot = finalImg.style.rotate;
      finalImg.style.rotate = '0deg';            // measure the untilted box; the flight adds the tilt itself
      const to = finalImg.getBoundingClientRect();
      finalImg.style.rotate = prevRot;
      const land = () => {
        if (!fly.isConnected) return;
        likeIcon.style.transition = 'none';     // swap in a single frame: no fade, no blur, no jump
        likeIcon.classList.remove('is-waiting');
        void likeIcon.offsetWidth;
        likeIcon.style.transition = '';
        fly.remove();
      };
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const sc = to.width / from.width;
        // rotate after translating, so the tilt turns the reaction itself, not its flight path
        fly.style.transform = `translate(${to.left + to.width / 2 - (from.left + from.width / 2)}px, ${to.top + to.height / 2 - (from.top + from.height / 2)}px) rotate(${tilt}deg) scale(${sc})`;
      }));
      fly.addEventListener('transitionend', land, { once: true });
      setTimeout(land, 650);   // fallback if the transition event is missed
      if (quiet) {
        // liked: the reactions are done with — the row closes and stays closed until the pointer comes back
        setTimeout(() => like.classList.remove('is-open'), 120);
        setTimeout(() => {
          bFace.style.transition = 'none';
          bFace.classList.remove('is-away');    // folded away by now: is-taken keeps it out of sight
          void bFace.offsetWidth;
          bFace.style.transition = '';
          like.classList.remove('is-flying');
        }, 650);
        return;
      }
      setTimeout(() => like.classList.remove('is-open'), 120);
      setTimeout(() => {
        syncTaken();                             // row is closed now: fold the set reaction, unfold the old one
        like.classList.remove('is-picking');
        b.classList.remove('is-chosen');
        // the pointer came back to the like while the pick played out (its hover was ignored then): open now
        if (likeIcon.matches(':hover')) like.classList.add('is-open');
      }, 900);
    }));

    // quick share
    const share = $('.act--share', node);
    const shareNum = $('.act__num', share);
    $('.peer--more', share).addEventListener('click', (e) => e.stopPropagation());   // no snackbar
    share.querySelectorAll('.peer:not(.peer--more)').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (b.classList.contains('is-sent')) return;
      b.classList.add('is-sent');
      const u = SHARE_TO[b.dataset.u];
      const lab = $('.pop__label', b);
      lab.classList.add('is-swap');
      setTimeout(() => { lab.textContent = `Отправлено ${u.dat}`; placeLabel(b); lab.classList.remove('is-swap'); }, 180);
      state.shares++;
      setNum(shareNum, state.shares);
    }));
    $('.act__icon', share).addEventListener('click', () => toast('Ссылка скопирована'));
  }

  function closeAll(except) {
    document.querySelectorAll('.act.is-open').forEach((a) => { if (a !== except) a.classList.remove('is-open'); });
  }
  // «outside» is judged by the path the click took, not by e.target: clicking the like swaps its picture
  // mid-click, the target is then detached, closest('.act') found nothing and the open menu slammed shut
  document.addEventListener('click', (e) => {
    if (!e.composedPath().some((n) => n.classList?.contains('act'))) closeAll();
  });

  // ---------- live layer: comment list (right of the image) + levitating reactions (bottom-left) ----------
  const MAX_COMMENTS = 4;     // how many rows (comments + reactions) the column shows at once
  const STEP_MS = 1100;       // at most one comment change per this interval, so each can be read
  const communityCommentSamples = [
    'Добавлю в список на выходные', 'Какой кадр!', 'Хочется пересмотреть', 'Сохранила, спасибо за подборку',
  ];

  function seed(node) {
    node._comments = [];
    const p = node._post;
    const communityPost = node.dataset.mode === 'community';
    const H = 556 * p.ratio[1] / p.ratio[0];
    const n = Math.max(3, Math.min(5, Math.round(H / 140)));
    const pool = communityPost ? communityCommentSamples : (COMMENTS[node.dataset.key] || []);
    const shuffled = pool.slice().sort(() => Math.random() - 0.5);
    const commentSlots = communityPost ? Math.min(n, p.comments, shuffled.length) : n;
    for (let i = 0; i < commentSlots && shuffled.length; i++) {
      addComment(node, {
        who: pick(PEOPLE), text: shuffled[i % shuffled.length], at: 0.04 + (0.46 * i) / n,
        rx: Math.random() < 0.75 ? pick(AVATAR_REACTIONS) : null, counted: communityPost,
      });
    }
    // then reactions: rows styled exactly like the comment rows (avatar + reaction micro label), after the comments
    const people = PEOPLE.slice().sort(() => Math.random() - 0.5);
    const reactionSlots = Math.max(2, Math.min(4, n - 1));
    const k = communityPost ? Math.min(p.likes, reactionSlots) : reactionSlots;
    for (let i = 0; i < k; i++) {
      addComment(node, { who: people[i], react: pick(AVATAR_REACTIONS), at: 0.56 + (0.34 * i) / k });
    }
  }

  // comments are revealed by scroll progress: each one has its own threshold `at`
  function addComment(node, { who, text, at, mine, rx, react, counted = false }) {
    const li = document.createElement('li');
    li.className = 'c' + (mine ? ' is-mine' : '') + (react ? ' c--rx' : '');
    // each badge leans its own way: random side, random amount
    const lean = `style="--rxr:${((Math.random() < 0.5 ? -1 : 1) * rand(6, 18)).toFixed(1)}deg"`;
    li.innerHTML = react
      ? `<span class="c__ava"><img src="${who.img}" alt=""><img class="c__rx" ${lean} src="${react.src}" alt="${react.label}"></span>`
      : `<span class="c__ava"><img src="${who.img}" alt="">${rx ? `<img class="c__rx" ${lean} src="${rx.src}" alt="${rx.label}">` : ''}</span><span class="c__text">${esc(nb(text))}</span>`;
    const list = $('.clist', node);
    // reaction rows never touch the comment counter
    const item = { el: li, at, shown: false, counted: counted || !!mine || !!react };
    const after = node._comments.findIndex((c) => c.at > at);
    if (after === -1) { list.append(li); node._comments.push(item); }
    else { list.insertBefore(li, node._comments[after].el); node._comments.splice(after, 0, item); }
    return item;
  }

  function addMine(node, opts) {
    if (opts.reaction) {
      if (node._mine) { node._mine.el.remove(); node._comments.splice(node._comments.indexOf(node._mine), 1); }
      const r = REACTIONS.find((x) => x.id === opts.reaction);
      node._mine = addComment(node, { who: ME, react: r, at: progress(node) - 0.0001, mine: true });
      node._lastStep = 0;   // the viewer's own reaction shows right away
      update();
      return;
    }
  }

  // 0 → image just entered the lower part of the window, 1 → image almost gone above
  function progress(node) {
    const r = $('.media', node).getBoundingClientRect();
    const span = innerHeight * 0.9 + r.height * 0.7;
    return Math.max(0, Math.min(1, (innerHeight * 0.9 - r.top) / span));
  }

  // comments change one at a time, no faster than STEP_MS — the list catches up calmly instead of flickering
  function stepComments(node, p) {
    const target = new Set(node._comments.filter((c) => c.at <= p).slice(-MAX_COMMENTS));
    const toShow = node._comments.filter((c) => target.has(c) && !c.shown);
    const toHide = node._comments.filter((c) => !target.has(c) && c.shown);
    if (!toShow.length && !toHide.length) return;
    const wait = (node._lastStep || 0) + STEP_MS - performance.now();
    if (wait > 0) {
      if (!node._stepT) node._stepT = setTimeout(() => { node._stepT = 0; stepComments(node, progress(node)); }, wait);
      return;
    }
    node._lastStep = performance.now();
    if (toShow.length) {
      const c = toShow.find((x) => x === node._mine) || (p > (node._lastP ?? 0) ? toShow[0] : toShow[toShow.length - 1]);
      c.shown = true; c.el.classList.add('is-on');
      if (!c.counted) { c.counted = true; node._state.comments++; setNum($('.act--comment .act__num', node), node._state.comments); }
      // keep the list short: drop the oldest shown beyond the limit
      const on = node._comments.filter((x) => x.shown);
      on.slice(0, Math.max(0, on.length - MAX_COMMENTS)).forEach((x) => { x.shown = false; x.el.classList.remove('is-on'); });
    } else {
      toHide.forEach((x) => { x.shown = false; x.el.classList.remove('is-on'); });
    }
    node._lastP = p;
    if (toShow.length > 1 && !node._stepT) node._stepT = setTimeout(() => { node._stepT = 0; stepComments(node, progress(node)); }, STEP_MS);
  }

  function update() {
    const root = communities.hidden ? postsRoot : communityPosts;
    if (root.hidden) return;
    root.querySelectorAll('.post:not([hidden])').forEach((node) => {
      const p = progress(node);
      stepComments(node, p);
    });
  }

  let raf = 0;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; update(); closeAll(document.activeElement?.closest?.('.act')); });
  };

  // post reveal (also scroll-driven)
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
    });
  }, { threshold: 0.1 });

  // first load: each part blurs in, rising a little, as soon as its own content is in — no set delays. Order:
  // top bar → left menu → feed (stories, then the posts on screen) → right column (chats, video); a part never
  // comes before the one ahead of it, at most a frame later. "Content" = the fonts (the SF Symbols are SF Pro
  // glyphs: without them the icons would land after their labels) and the part's pictures on screen; capped, so
  // a slow file never stalls the page
  const fontsIn = document.fonts
    ? Promise.all(['"SFPro Web"', '"SFPro Rounded Web"', '"SFPro Display Web"']
        .map((f) => document.fonts.load(`500 16px ${f}`, '\u{10039F}A'))).then(() => document.fonts.ready).catch(() => {})
    : Promise.resolve();
  const capped = (p) => Promise.race([p, new Promise((ok) => setTimeout(ok, 2500))]);
  const picsIn = (els) => Promise.all(els.flatMap((n) => (n.tagName === 'IMG' ? [n] : [...n.querySelectorAll('img')]))
    .filter((im) => { const r = im.getBoundingClientRect(); return !im.complete && r.width && r.bottom > 0 && r.top < innerHeight; })
    .map((im) => new Promise((ok) => { im.addEventListener('load', ok, { once: true }); im.addEventListener('error', ok, { once: true }); })));
  const frame = () => new Promise((ok) => requestAnimationFrame(ok));
  const animateEntrance = (element, { duration = 700, delay = 0, distance = 12, blur = 10 } = {}) => {
    element.animate([
      { opacity: 0, filter: `blur(${blur}px)`, translate: `0 ${distance}px` },
      { opacity: 1, filter: 'blur(0px)', translate: '0 0' },
    ], { duration, delay, fill: 'backwards', easing: 'cubic-bezier(.22, 1, .36, 1)' });
  };
  const blurIn = (els) => els.forEach((element) => {
    element.classList.add('ld-on');
    animateEntrance(element);
  });
  // logo hover: the glint turns after the cursor. The angle is kept continuous (no jump across 0°/360°), so the
  // streaks always take the short way round
  {
    const logo = $('.logo');
    let ang = null;
    const aim = (e) => {
      const r = logo.getBoundingClientRect();
      const a = Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180 / Math.PI - 70;
      ang = ang === null ? a : ang + ((((a - ang) % 360) + 540) % 360 - 180);
      logo.style.setProperty('--glint-to', `${ang}deg`);
    };
    logo.addEventListener('pointerenter', (e) => {
      if (logo.classList.contains('is-loading') || logo.classList.contains('is-loaded')) return;
      ang = null; aim(e);
      getComputedStyle(logo, '::after').opacity;   // lands on the cursor's side at once; only later moves glide
      logo.classList.add('is-hover');
    });
    logo.addEventListener('pointermove', (e) => { if (logo.classList.contains('is-hover')) aim(e); });
    logo.addEventListener('pointerleave', () => logo.classList.remove('is-hover'));
  }
  const loadIn = () => {
    const sel = (q) => [...document.querySelectorAll(q)];
    const onScreen = (n) => { const r = n.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    const posts = sel('.post').filter(onScreen);
    const parts = [
      { els: sel('.search, .player, .create, .me, .side__top .icon-btn') },
      { els: sel('.menu li, .nav__foot') },
      { els: sel('.story-cell'), extra: posts, show: () => {
        posts.forEach((p) => p.classList.add('is-in'));
        if (!communities.hidden && !communities.classList.contains('ld-on')) revealCommunity();
      },
        after: () => sel('.post').forEach((node) => io.observe(node)) },
      { els: sel('.chats li, .chats__all, .pip') },
    ];
    // the logo goes first, as soon as its own picture is in, and its edge glints until the last part is shown
    const logo = $('.logo');
    const logoIn = capped(picsIn([logo])).then(() => {
      blurIn([logo]);
      logo.classList.add('is-loading');
    });
    let prev = logoIn.then(frame);
    parts.forEach((part) => {
      const ready = capped(Promise.all([fontsIn, picsIn([...part.els, ...(part.extra || [])])]));
      prev = Promise.all([prev, ready]).then(() => {
        blurIn(part.els);
        part.show?.();
        part.after?.();
      }).then(frame);
    });
    prev.then(() => document.documentElement.classList.remove('ld'));
    // the glint always makes at least one full lap (counted from the logo's arrival), then the whole line fades
    // out while still running — it never jumps back or freezes mid-edge. The rest doesn't wait for the lap
    Promise.all([prev, logoIn.then(() => new Promise((ok) => setTimeout(ok, 1100)))]).then(() => {
      logo.classList.replace('is-loading', 'is-loaded');
      setTimeout(() => logo.classList.remove('is-loaded'), 700);
    });
  };

  const start = () => {
    document.querySelectorAll('.post').forEach((node) => seed(node));
    loadIn();
    // nothing appears on load — comments and reactions start once the user scrolls
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
  };
  // ---------- drag to share: post pictures, the video and the music go into a chat ----------
  // the thing shrinks under the cursor and leaves a dashed placeholder behind; the avatar under the cursor
  // grows, and on release the thing flies into it — no captions anywhere
  {
    const chats = $('.chats');
    let drag = null;

    // what can be dragged, and how it looks while carried
    const SOURCES = [
      { sel: '.community-gallery__tile', lift: 1, over: 1,
        ghost: (src) => $('img', src).cloneNode() },
      { sel: '.community-posts .post__text', lift: 1, over: 1, chip: true,
        ghost: (src, node) => {
          const chip = document.createElement('div');
          chip.className = 'drag-chip';
          chip.append($('.post__ava', node).cloneNode(), Object.assign(document.createElement('span'), { textContent: src.textContent.trim() }));
          return chip;
        } },
      { sel: '.media__frame', lift: 1, over: 1,   // taken at its own size: it only shrinks on the way (see move)
        ghost: (src, node) => {
          const slides = src.querySelectorAll('.media__track img');
          const idx = slides.length > 1 ? (parseInt($('.media__count', node)?.textContent, 10) || 1) - 1 : 0;
          return slides.length ? slides[idx].cloneNode() : src.cloneNode(true);
        } },
      // the video travels exactly as it was taken — same frame, paused or playing, with its progress — just without controls
      { sel: '#pip', lift: 1, over: 1,
        ghost: (src) => {
          const wrap = document.createDocumentFragment();
          wrap.append($('.pip__media', src).cloneNode());
          const paused = src.classList.contains('is-paused');
          if (src.classList.contains('is-own')) {
            // the gif is played frame by frame on the canvas: the ghost gets its own canvas, kept in step
            // by the same player loop (still while paused), and a progress bar it moves too
            const f = $('.pip__freeze', src), c = document.createElement('canvas');
            c.width = f.width; c.height = f.height;
            c.getContext('2d').drawImage(f, 0, 0);
            c.classList.add('pip-live');
            const bar = $('.pip__bar', src).cloneNode(true);
            $('i', bar).classList.add('pip-live-bar');
            wrap.append(c, bar);
            return wrap;
          }
          if (paused) {
            const f = $('.pip__freeze', src), c = document.createElement('canvas');
            c.width = f.width; c.height = f.height;
            c.getContext('2d').drawImage(f, 0, 0);
            wrap.append(c);
          }
          const bar = $('.pip__bar', src).cloneNode(true), bi = $('i', bar);
          const run = $('.pip__bar i', src).getAnimations()[0];
          if (run) bi.style.animationDelay = `${-(run.currentTime || 0)}ms`;
          if (paused) bi.style.animationPlayState = 'paused';
          wrap.append(bar);
          return wrap;
        } },
      { sel: '.player__track', lift: 1, over: .9, chip: true,
        ghost: (src) => {
          const chip = document.createElement('div');
          chip.className = 'drag-chip';
          chip.append($('.player__cover img', src).cloneNode(), Object.assign(document.createElement('span'), { textContent: $('.player__title span', src).textContent }));
          return chip;
        } },
      // an author travels as a chip with their avatar and name, like the music
      { sel: '.post .post__who', lift: 1, over: 1, chip: true, noCount: true,
        ghost: (src) => {
          const chip = document.createElement('div');
          chip.className = 'drag-chip';
          chip.append($('.post__ava', src).cloneNode(), Object.assign(document.createElement('span'), { textContent: $('.post__author', src).textContent }));
          return chip;
        } },
      // a story travels whole — its picture inside its ring
      { sel: '.story', lift: 1, over: 1, noCount: true, cls: 'drag-ghost--story', ghost: (src) => src.cloneNode(true) },
    ];

    const startDrag = (e, d) => {
      const r = d.src.getBoundingClientRect();
      const ghost = document.createElement('div');
      ghost.className = 'drag-ghost' + (d.kind.chip ? ' drag-ghost--chip' : '') + (d.kind.cls ? ` ${d.kind.cls}` : '');
      const inner = d.kind.ghost(d.src, d.node);
      if (inner.tagName === 'IMG') inner.draggable = false;
      ghost.append(inner);
      // light falling on it as it tilts (see move)
      ghost.append(Object.assign(document.createElement('span'), { className: 'drag-sheen' }));
      ghost.querySelectorAll('img').forEach((im) => { im.draggable = false; });
      if (!d.kind.chip) ghost.style.setProperty('--r', getComputedStyle(d.src).borderRadius);
      // the grab point, as a fraction of the box: it stays under the pointer while the box changes shape
      // (taken where the button went down, not where the drag threshold was crossed)
      const fx = Math.min(1, Math.max(0, (d.x - r.left) / r.width)), fy = Math.min(1, Math.max(0, (d.y - r.top) / r.height));
      Object.assign(ghost.style, {
        width: d.kind.chip ? 'auto' : `${r.width}px`, height: d.kind.chip ? 'auto' : `${r.height}px`,
        left: '0px', top: '0px',
      });
      // carried by translate (--px/--py), not left/top: no layout on every pointer move (Safari stuttered)
      ghost.style.setProperty('--px', `${e.clientX}px`); ghost.style.setProperty('--py', `${e.clientY}px`);
      const anchor = (x, y) => {
        ghost.style.setProperty('--tx', `${-x * 100}%`); ghost.style.setProperty('--ty', `${-y * 100}%`);
        ghost.style.setProperty('--ox', `${x * 100}%`); ghost.style.setProperty('--oy', `${y * 100}%`);
      };
      anchor(fx, fy);
      ghost.style.setProperty('--lift', d.kind.lift);
      ghost.style.setProperty('--over', d.kind.over);
      document.body.append(ghost);
      document.documentElement.classList.add('is-dragging', 'is-carrying');
      headOver();
      d.src.classList.add('is-drag-source');   // grey placeholder in its place
      chats.classList.add('is-armed');
      const gr = ghost.getBoundingClientRect();
      Object.assign(d, { ghost, r, gw: gr.width, gh: gr.height, fy, anchor, over: false, active: true });
      measureDock(d);
      // the distance from where it was picked up to the dock: the whole way the size is spread over
      d.d0 = Math.max(1, Math.hypot(Math.max(d.dock.l - d.x, 0, d.x - d.dock.r), Math.max(d.dock.t - d.y, 0, d.y - d.dock.b)));
      d.s = d.kind.lift; d.sNow = null; d.rs = null;
      requestAnimationFrame(() => ghost.classList.add('is-lifted'));
      // the size follows the pointer through a per-frame ease from the start (no CSS transition restarted on every
      // move — that is what made Safari stutter); nothing shrinks on pickup, it is taken at its own size
      setTimeout(() => {
        if (drag !== d) return;
        ghost.classList.add('is-tracking');
        d.sNow = parseFloat(getComputedStyle(ghost).scale) || d.kind.lift;
        const tick = () => {
          if (drag !== d) return;
          d.sNow += (d.s - d.sNow) * .28;
          ghost.style.setProperty('--s', d.sNow.toFixed(4));
          // corners: only re-set when the size has changed noticeably — a new radius means repainting the picture
          if (!d.rs || Math.abs(d.sNow / d.rs - 1) > .15) { d.rs = d.sNow; ghost.style.setProperty('--rs', d.rs.toFixed(4)); }
          fadeUnderHead(d);
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, 0);
    };

    // Copies of the logo and bell, laid over the header while something is carried under it
    // (the originals sit in the side columns' own layers and can't rise above the carried picture)
    const over = document.createElement('div');
    over.className = 'head-over'; over.setAttribute('aria-hidden', 'true');
    document.body.append(over);
    const headOver = () => {
      over.replaceChildren(...['.logo', '.side__top'].map((sel) => {
        const src = $(sel), r = src.getBoundingClientRect(), c = src.cloneNode(true);
        Object.assign(c.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
        return c;
      }));
    };
    const doneCarrying = () => document.documentElement.classList.remove('is-carrying');

    // under the header, the picture fades out exactly as the header's white covers things: a mask on the picture
    // itself, in screen terms (no extra layer over the page, nothing switching places — those made the header blink)
    const HEAD = 104, SOLID = 41.6, A = .92;   // the header's height, its solid part, its white
    const headStops = [[0, 1 - A], [SOLID, 1 - A]];
    for (let i = 1; i <= 10; i++) {
      const t = i / 10;
      headStops.push([SOLID + (HEAD - SOLID) * t, 1 - A * (1 + Math.cos(Math.PI * t)) / 2]);
    }
    // …and it blurs the way the header blurs: blurred copies of the picture inside it, each shown over a band of the
    // header (strong at the top, none at the bottom) — the picture blurs itself, so no live backdrop blur has to
    // follow a moving, resizing picture (that is what flickered)
    const BLURS = [   // radius on screen, and the band of the header (screen px) where it shows
      { r: 8, stops: [[0, 1], [48, 1], [70, 0]] },
      { r: 3, stops: [[44, 0], [62, 1], [80, 1], [102, 0]] },
    ];
    const toLocal = (stops, top, s, alpha) => `linear-gradient(to bottom, ${stops.map(([y, a]) =>
      `rgba(0,0,0,${(alpha ? a : a).toFixed(3)}) ${((y - top) / s).toFixed(1)}px`).join(', ')})`;
    const setMask = (n, m) => { n.style.maskImage = n.style.webkitMaskImage = m; };
    const fadeUnderHead = (d) => {
      const g = d.ghost, s = d.sNow, py = d.ly ?? d.y;
      const top = py - d.fy * d.gh * s;   // the picture's top edge on screen (it scales about the grab point)
      const on = document.documentElement.classList.contains('head-on') && top < HEAD;
      if (!on) {
        if (d.masked) { setMask(g, ''); d.blurs?.forEach((b) => { b.el.hidden = true; }); d.masked = false; }
        return;
      }
      setMask(g, toLocal(headStops, top, s));
      // the blurred copies: made once (not for live video — a second and third playing copy would cost too much)
      if (d.blurs === undefined) {
        const src = g.firstElementChild;
        d.blurs = src && !g.querySelector('video, canvas') ? BLURS.map((b) => {
          const el = document.createElement('div');
          el.className = 'ghost-blur';
          el.append(src.cloneNode(true));
          g.append(el);
          return { ...b, el, at: 0 };
        }) : null;
      }
      d.blurs?.forEach((b) => {
        b.el.hidden = false;
        // the radius is set in the picture's own pixels, so it reads the same on screen whatever its size;
        // only re-set when the size has moved on noticeably (a new radius means a new blur)
        if (!b.at || Math.abs(s / b.at - 1) > .1) { b.at = s; b.el.style.filter = `blur(${(b.r / s).toFixed(2)}px)`; }
        setMask(b.el, toLocal(b.stops, top, s));
      });
      d.masked = true;
    };

    // the dock and its avatars, measured once per drag (and again after a scroll) instead of on every move
    const measureDock = (d) => {
      const box = (n) => { const r = n.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
      d.dock = box(chats);
      d.rows = [...chats.querySelectorAll('li')].map((li) => ({ li, ...box(li) }));
    };
    const dockAt = (d, x, y) => {
      const c = d.dock, inside = (q) => x >= q.l && x <= q.r && y >= q.t && y <= q.b;
      return { inChats: inside(c), row: d.rows.find(inside)?.li || null };
    };
    addEventListener('scroll', () => { if (drag?.active) measureDock(drag); }, { passive: true });

    const targetAt = (x, y) => {
      const hit = document.elementFromPoint(x, y);
      return { inChats: !!hit?.closest('.chats'), row: hit?.closest('.chats li') || null };
    };

    const move = (e) => {
      if (!drag) return;
      if (!drag.active) {
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
        startDrag(e, drag);
      }
      drag.lx = e.clientX; drag.ly = e.clientY;
      drag.ghost.style.setProperty('--px', `${e.clientX}px`);
      drag.ghost.style.setProperty('--py', `${e.clientY}px`);
      const { inChats, row } = dockAt(drag, e.clientX, e.clientY);
      if (inChats !== drag.over) {
        drag.over = inChats;
        chats.classList.toggle('is-drop', inChats);
        drag.ghost.classList.toggle('is-over', inChats);
      }
      // the size follows the way travelled, in proportion: where it was picked up it has its carried size,
      // at the dock it is 36px tall — halfway there, halfway between (so the avatars stay in view while you aim)
      const cr = drag.dock;
      const dist = Math.hypot(Math.max(cr.l - e.clientX, 0, e.clientX - cr.r), Math.max(cr.t - e.clientY, 0, e.clientY - cr.b));
      // pulled further away than where it was picked up, it grows at the same rate (up to 1.3× its own size)
      const small = 36 / drag.gh;               // gh = its height before lifting
      const grow = 1.3 * drag.kind.lift, kMin = (grow - drag.kind.lift) / (small - drag.kind.lift);
      const k = Math.min(1, Math.max(kMin, 1 - dist / drag.d0));
      drag.s = inChats ? small : drag.kind.lift + (small - drag.kind.lift) * k;   // eased toward per frame (see startDrag)
      // perspective: on the way it turns away from you, toward the dock, as if going deeper into a room —
      // the edge facing the chats recedes; the turn peaks mid-way and flattens out on arrival
      const vx = (cr.l + cr.r) / 2 - e.clientX, vy = (cr.t + cr.b) / 2 - e.clientY;
      const len = Math.hypot(vx, vy) || 1;
      // pulled further away than where it was picked up, it turns more as it grows (full turn at full growth)
      const turn = inChats ? 0 : k >= 0 ? Math.sin(Math.PI * k) * 32 : Math.min(1, k / kMin) * 32;
      drag.ghost.style.setProperty('--ry', `${(vx / len) * turn}deg`);
      drag.ghost.style.setProperty('--rx', `${(-vy / len) * turn}deg`);
      // light falling on it: a soft white glare on the side that turns toward you, stronger the more it is turned
      // (own names — --tx/--ty already place the ghost)
      drag.ghost.style.setProperty('--lx', ((vx / len) * turn / 32).toFixed(3));
      drag.ghost.style.setProperty('--ly', ((-vy / len) * turn / 32).toFixed(3));
      drag.ghost.style.setProperty('--sheen', (turn / 32).toFixed(3));
      if (row !== drag.row) {
        drag.row?.classList.remove('is-target');
        row?.classList.add('is-target');
        drag.row = row;
      }
    };

    const finish = (e) => {
      if (!drag) return;
      const d = drag; drag = null;
      removeEventListener('pointermove', move);
      if (!d.active) return;
      // a drag is not a click: swallow the click that follows the release
      const eat = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
      addEventListener('click', eat, { capture: true, once: true });
      setTimeout(() => removeEventListener('click', eat, true), 0);   // only the click of this very release
      document.documentElement.classList.remove('is-dragging');
      chats.classList.remove('is-drop', 'is-armed');
      // rows stay unlit until the pointer actually moves on its own again
      chats.classList.add('is-quiet');
      // — the row it was dropped on stays unlit until the pointer has left it
      const under = document.elementFromPoint(e.clientX, e.clientY)?.closest('.chats li') || null;
      const wake = (ev) => {
        const now = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.chats li') || null;
        if (under && now === under) return;
        chats.classList.remove('is-quiet');
        removeEventListener('pointermove', wake);
      };
      setTimeout(() => addEventListener('pointermove', wake), 0);
      const { inChats, row } = targetAt(e.clientX, e.clientY);
      const to = row || (inChats ? [...chats.querySelectorAll('li')].sort((a, b) =>
        Math.abs(a.getBoundingClientRect().top + 20 - e.clientY) - Math.abs(b.getBoundingClientRect().top + 20 - e.clientY))[0] : null);
      // the row it lands on keeps its label lit without a gap (is-sending before is-target goes), or the label
      // dropped to its unlit place for a frame and slid back
      if (to) { to.classList.remove('is-fading'); to.classList.add('is-sending'); }
      chats.querySelectorAll('li.is-target').forEach((li) => li.classList.remove('is-target'));
      const g = d.ghost;
      // back from translate to left/top at the very same spot (no transition on either), then land as before
      g.style.left = `${d.lx ?? e.clientX}px`; g.style.top = `${d.ly ?? e.clientY}px`;
      g.style.setProperty('--px', '0px'); g.style.setProperty('--py', '0px');
      g.style.removeProperty('--rs');
      // the turn it had when let go: sent, it squares up as it lands; not sent, the original flies home from it
      const turnedX = parseFloat(g.style.getPropertyValue('--rx')) || 0, turnedY = parseFloat(g.style.getPropertyValue('--ry')) || 0;
      if (to) { g.style.setProperty('--ry', '0deg'); g.style.setProperty('--rx', '0deg'); g.style.setProperty('--sheen', '0'); }
      g.style.maskImage = g.style.webkitMaskImage = '';
      g.querySelectorAll('.ghost-blur').forEach((b) => b.remove());
      void g.offsetWidth;
      g.classList.remove('is-tracking');
      g.classList.add('is-landing');
      if (to) {
        // sent: it goes into the avatar exactly the way a closing story does — collapsing into a blurred,
        // white-lit round orb that dissolves on the avatar (the same morphKeys, run backwards)
        const cs = getComputedStyle(g);
        const sc = parseFloat(cs.scale) || 1;
        const gr = g.getBoundingClientRect();
        const w0 = d.kind.chip ? gr.width : g.offsetWidth * sc, h0 = d.kind.chip ? gr.height : g.offsetHeight * sc;
        const cx = gr.left + gr.width / 2, cy = gr.top + gr.height / 2;
        const orb = document.createElement('div');
        orb.className = 'send-orb' + (d.kind.chip ? ' send-orb--chip' : '');
        // the ghost's own content moves over (a canvas would come out blank as a copy)
        orb.append(...[...g.children].filter((c) => !c.matches('.drag-sheen, .ghost-blur')));
        const shade = document.createElement('div');
        shade.className = 'sv__shade';
        orb.append(shade);
        document.body.append(orb);
        g.remove();
        const a = $('img', to).getBoundingClientRect();
        // it doesn't just melt at the avatar's size: it keeps shrinking into a small orb in the avatar's middle
        // (a fifth of it), and its blur scales down with it, so the shrinking stays visible to the end
        const end = a.width * .2;
        const sink = { left: a.left + a.width / 2 - end / 2, top: a.top + a.height / 2 - end / 2, width: end, height: end };
        const keys = morphKeys(sink, { left: cx - w0 / 2, top: cy - h0 / 2, width: w0, height: h0 }, true).map((k) => {
          const b = parseFloat(/blur\(([\d.]+)px\)/.exec(k.filter)?.[1] || 0);
          return { ...k, filter: `blur(${Math.min(b, parseFloat(k.width) * .2)}px)` };
        });
        const opts = { duration: 460, easing: 'linear', fill: 'both', direction: 'reverse' };
        orb.animate(keys, opts)
          .finished.then(() => { orb.remove(); doneCarrying(); });
        shade.animate([{ opacity: 1 }, { opacity: 1, offset: .4 }, { opacity: 0, offset: .8 }, { opacity: 0 }], opts);
        // the avatar's label says it went: «Отправлено …» stays up for the whole flight, then fades
        // only the word changes: «Отправить» blurs out, «Отправлено» blurs in, its box easing to the new width
        // (the label is pinned to the avatar on its right, so the name stays put)
        const x = $('.chats__x', to);
        const swapEnding = (text) => {
          const old = x.lastElementChild;
          if (old?.textContent === text) return;
          x.style.width = `${x.offsetWidth}px`;
          x.querySelectorAll('i.is-out').forEach((i) => i.remove());
          if (old) old.classList.add('is-out');
          const neu = document.createElement('i');
          neu.textContent = text;
          neu.className = 'is-in is-new';   // pinned to the right edge (by the name) until the box has grown
          x.append(neu);
          const w1 = neu.offsetWidth;
          void x.offsetWidth;
          x.style.width = `${w1}px`;
          requestAnimationFrame(() => requestAnimationFrame(() => neu.classList.remove('is-in')));
          clearTimeout(x._done);
          x._done = setTimeout(() => {
            x.querySelectorAll('i.is-out').forEach((i) => i.remove());
            neu.classList.remove('is-new');
            x.style.width = '';
          }, 450);
        };
        to.classList.add('is-sending');
        swapEnding('Отправлено');
        clearTimeout(to._sentT);
        to._sentT = setTimeout(() => {
          // it fades out where it stands (is-fading), instead of jumping to the unlit spot 6px aside first
          to.classList.add('is-fading');
          to.classList.remove('is-sending');
          // back to «Отправить» unseen, once the label has faded
          setTimeout(() => {
            to.classList.remove('is-fading');
            if (to.classList.contains('is-sending')) return;
            clearTimeout(x._done);
            x.style.width = '';
            x.innerHTML = '<i>Отправить</i>';
          }, 350);
        }, 1100);
        setTimeout(() => {
          // the avatar takes it in with a small gulp
          to.classList.remove('is-got'); void to.offsetWidth; to.classList.add('is-got');
          if (d.node && !d.kind.noCount) { d.node._state.shares++; setNum($('.act--share .act__num', d.node), d.node._state.shares); }
        }, 300);
        // the original grows back out of its centre like a story the moment it is let go
        appear(d.src);
      } else {
        // not sent: the original itself flies home from the exact spot it was let go, lit with white on the way
        const gr = g.getBoundingClientRect();
        const cs = getComputedStyle(g);
        const sc = parseFloat(cs.scale) || 1, rot = parseFloat(cs.rotate) || 0;
        const r0 = d.src.getBoundingClientRect();
        // from the ghost's square back into its own proportions (the music chip just moves)
        const sx = d.kind.chip ? 1 : g.offsetWidth * sc / r0.width, sy = d.kind.chip ? 1 : g.offsetHeight * sc / r0.height;
        g.remove(); doneCarrying();
        appear(d.src, { x: gr.left + gr.width / 2, y: gr.top + gr.height / 2, sx, sy, rot, rx: turnedX, ry: turnedY });
      }
    };

    const appear = (src, from) => {
      const r = src.getBoundingClientRect();
      const track = src.matches('.player__track');
      const frame = document.createElement('div');
      frame.className = 'drag-frame';
      Object.assign(frame.style, {
        left: `${r.left - (track ? 8 : 0)}px`, top: `${r.top - (track ? 5 : 0)}px`,
        width: `${r.width + (track ? 16 : 0)}px`, height: `${r.height + (track ? 10 : 0)}px`,
        borderRadius: track ? `${10 * SM()}px` : getComputedStyle(src).borderRadius,
      });
      document.body.append(frame);
      src.classList.remove('is-drag-source');
      src.classList.add('is-settling');
      clearTimeout(src._settle);
      src._settle = setTimeout(() => src.classList.remove('is-settling'), 600);
      frame.animate([{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(8px)' }],
        { duration: 420, easing: 'ease', fill: 'forwards' }).onfinish = () => frame.remove();
      if (from) {
        const dx = from.x - (r.left + r.width / 2), dy = from.y - (r.top + r.height / 2);
        src.style.zIndex = 60;
        src.animate([
          // from exactly how it was let go — size, place and its turn in depth — back to flat in its spot;
          // its own corners all the way (they scale with it)
          { transform: `translate(${dx}px, ${dy}px) perspective(900px) rotateX(${from.rx || 0}deg) rotateY(${from.ry || 0}deg) rotate(${from.rot}deg) scale(${from.sx}, ${from.sy})`, filter: 'blur(0px)' },
          { filter: 'blur(10px)', offset: .35 },
          { transform: 'translate(0px, 0px) perspective(900px) rotateX(0deg) rotateY(0deg) rotate(0deg) scale(1, 1)', filter: 'blur(0px)' },
        ], { duration: 560, easing: 'cubic-bezier(.22, 1, .36, 1)' }).onfinish = () => { src.style.zIndex = ''; };
      } else {
        src.animate([
          { scale: .5, opacity: 0, filter: 'blur(22px)' },
          { opacity: 1, offset: .35 },
          { scale: 1, opacity: 1, filter: 'blur(0px)' },
        ], { duration: 560, easing: 'cubic-bezier(.22, 1, .36, 1)' });
      }
      const glow = document.createElement('span');
      glow.className = 'drag-glow';
      src.append(glow);
      glow.animate([{ opacity: 1 }, { opacity: 1, offset: .3 }, { opacity: 0 }],
        { duration: 600, easing: 'ease-out', fill: 'forwards' }).onfinish = () => glow.remove();
    };

    document.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.target.closest('button:not(.story)')) return;   // a story is a button, and draggable
      if (e.target.closest('a.post__who--link')) return;   // this community header navigates on click
      const kind = SOURCES.find((k) => e.target.closest(k.sel));
      if (!kind) return;
      const src = e.target.closest(kind.sel);
      if (src.classList.contains('is-closing') || src.classList.contains('is-closed')) return;
      e.preventDefault();
      const tile = galleryCards.indexOf(src);
      const node = tile >= 0 ? postCards[frames[tile].postIndex] : src.closest('.post');
      drag = { kind, src, node, x: e.clientX, y: e.clientY, active: false, row: null };
      addEventListener('pointermove', move);
      addEventListener('pointerup', finish, { once: true });
      addEventListener('pointercancel', finish, { once: true });
    });
    document.addEventListener('dragstart', (e) => { if (e.target.closest?.('.community-gallery__tile, .media__frame, #pip, .player__track, .post__who, .story')) e.preventDefault(); });
  }

  // ---------- story viewer: grows out of the avatar with a blur, vertical, centred ----------
  const sv = el(`
    <div class="sv" aria-hidden="true">
      <div class="sv__bg"></div>
      <header class="sv__head"><span class="post__who"><img class="post__ava" alt=""><span class="post__author"></span></span><span class="sv__time"></span></header>
      <div class="sv__frame">
        <img class="sv__img" alt="">
        <img class="sv__ava" alt="">
        <span class="sv__shade"></span>
        <div class="sv__bar"><i></i></div>
        <button class="sv__nav sv__nav--prev" aria-label="Назад"></button>
        <button class="sv__nav sv__nav--next" aria-label="Дальше"></button>
      </div>
      <button class="sv__close" aria-label="Закрыть"><i class="sf">${'\u{100184}'}</i></button>
    </div>`);
  document.body.append(sv);
  const svFrame = $('.sv__frame', sv), svImg = $('.sv__img', sv), svHead = $('.sv__head', sv), svBar = $('.sv__bar i', sv);
  let svIndex = -1;

  const storyTarget = () => {
    const h = Math.min(innerHeight - 120, 820);
    const w = Math.round(h * 9 / 16);
    return { left: (innerWidth - w) / 2, top: (innerHeight - h) / 2 + 18, width: w, height: h };
  };
  const place = (r, radius) => Object.assign(svFrame.style, {
    left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: `${radius * SM()}px`,
  });
  // the avatar the story grows from / shrinks back into; if it has scrolled away, use a small square in the centre
  // the story comes out of, and goes back into, the exact element it was opened from
  let svOrigin = null, svOriginRect = null;
  const originRect = () => {
    const r = svOrigin?.getBoundingClientRect();
    if (r && r.width && r.bottom > 0 && r.top < innerHeight) return r;
    return svOriginRect;   // fall back to where it was at the moment of opening
  };

  function fillStory(i) {
    const st = STORIES[i];
    svImg.src = st.img;
    $('.post__ava', svHead).src = st.who.img;
    $('.post__author', svHead).textContent = st.who.name;
    $('.sv__time', svHead).textContent = st.time;
    storyBtn(i).classList.add('is-seen');
    svBar.style.animation = 'none'; void svBar.offsetWidth; svBar.style.animation = '';
  }

  // the story grows and changes shape at the same time: size follows a fast ease-out, while the
  // aspect ratio goes square → 9:16 on a softer curve — sampled into keyframes so both run in parallel
  const easeOut = (u) => 1 - Math.pow(1 - u, 3.2);
  const easeInOut = (u) => (u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  // u = 0 is the avatar end. Opening lifts off the avatar exactly; closing (orb = true) collapses
  // the story into a blurred, white-lit round orb that dissolves into the avatar.
  const morphKeys = (from, t, orb, radius = 16) => {
    const fc = { x: from.left + from.width / 2, y: from.top + from.height / 2 };
    const tc = { x: t.left + t.width / 2, y: t.top + t.height / 2 };
    const keys = [];
    for (let i = 0; i <= 24; i++) {
      const u = i / 24, p = easeOut(u), q = easeInOut(u);
      const w = from.width + (t.width - from.width) * p;
      const ratio = from.height / from.width;
      const h = w * (ratio + (t.height / t.width - ratio) * q);
      const cx = fc.x + (tc.x - fc.x) * p, cy = fc.y + (tc.y - fc.y) * p;
      keys.push({
        left: `${cx - w / 2}px`, top: `${cy - h / 2}px`, width: `${w}px`, height: `${h}px`,
        ...(orb ? {
          // rounds into a circle on the last stretch, stays blurred, and dissolves on the avatar
          borderRadius: `${radius * SM() + (w / 2 - radius * SM()) * Math.pow(1 - Math.min(1, u / 0.6), 0.6)}px`,
          filter: `blur(${Math.max(14 * (1 - Math.min(1, u / 0.4)), 80 * Math.pow(1 - u, 1.2) * Math.min(1, w / 300))}px)`,
          opacity: Math.min(1, u / 0.16),
        } : {
          // blur is zero exactly on the avatar, heavy mid-flight, zero again in place
          borderRadius: `${(11.2 + (radius - 11.2) * p) * SM()}px`,
          filter: `blur(${80 * Math.pow(1 - u, 1.2) * Math.min(1, w / 300) * Math.min(1, u / 0.14)}px)`,
          opacity: 1,
        }),
      });
    }
    return keys;
  };
  let svAnims = [];
  const morphTiming = (reverse) => ({
    duration: reverse ? 420 : 520, easing: 'linear', fill: 'both', direction: reverse ? 'reverse' : 'normal',
  });
  const runMorph = (from, t, reverse) => {
    svAnims.forEach((a) => a.cancel());
    const opts = morphTiming(reverse);
    const soft = { ...opts, easing: 'cubic-bezier(.4, 0, .2, 1)' };
    svAnims = [
      svFrame.animate(morphKeys(from, t, reverse), opts),
      // white inner light: on the way in it fades before the story settles; on the way back it fills the orb
      $('.sv__shade', sv).animate(reverse
        ? [{ opacity: 1 }, { opacity: 1, offset: .4 }, { opacity: 0, offset: .8 }, { opacity: 0 }]
        : [{ opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .3 }, { opacity: 0, offset: .75 }, { opacity: 0 }], opts),
      // opening starts from the avatar picture itself, so it lifts off a pixel-identical spot
      $('.sv__ava', sv).animate(reverse ? [{ opacity: 0 }, { opacity: 0 }] : [{ opacity: 1 }, { opacity: 0, offset: .2 }, { opacity: 0 }], opts),
      $('.sv__bar', sv).animate([{ opacity: 0 }, { opacity: 0, offset: .5 }, { opacity: 1 }], opts),
      // backdrop blur and dim ramp together with the morph, both ways
      $('.sv__bg', sv).animate([
        { backgroundColor: 'rgba(0, 0, 0, 0)', backdropFilter: 'blur(0px) saturate(1) brightness(1)' },
        { backgroundColor: 'rgba(0, 0, 0, .5)', backdropFilter: 'blur(64px) saturate(1.3) brightness(.65)' },
      ], soft),
    ];
    return svAnims[0].finished;
  };

  function openStory(i) {
    svIndex = i;
    svOrigin = storyBtn(i).querySelector('img');
    svOriginRect = svOrigin.getBoundingClientRect();
    $('.sv__ava', sv).src = svOrigin.src;
    svOrigin.classList.add('is-lifted');   // the avatar picture becomes the story; the ring stays
    fillStory(i);
    const t = storyTarget();
    place(t, 16);
    Object.assign(svHead.style, { left: `${t.left}px`, top: `${t.top - 38}px`, width: `${t.width}px` });
    sv.classList.add('is-open');
    runMorph(svOriginRect, t, false);
  }

  function switchStory(i) {
    if (i < 0 || i >= STORIES.length) { closeStory(); return; }
    svIndex = i;
    sv.classList.add('is-swap');
    setTimeout(() => { fillStory(i); sv.classList.remove('is-swap'); }, 220);
  }

  function closeStory() {
    if (!sv.classList.contains('is-open')) return;
    sv.classList.remove('is-open');
    sv.classList.add('is-closing');
    const back = svOrigin;
    // the avatar fades back in under the dissolving orb
    setTimeout(() => back?.classList.replace('is-lifted', 'is-returning'), 300);
    runMorph(originRect(), storyTarget(), true).then(() => {
      setTimeout(() => back?.classList.remove('is-returning'), 300);
      sv.classList.remove('is-closing');
      svAnims.forEach((a) => a.cancel());
    }).catch(() => {});
  }

  $('.sv__nav--next', sv).onclick = () => switchStory(svIndex + 1);
  $('.sv__nav--prev', sv).onclick = () => switchStory(Math.max(0, svIndex - 1));
  $('.sv__bg', sv).onclick = closeStory;
  sv.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
  $('.sv__close', sv).onclick = closeStory;
  svBar.addEventListener('animationend', () => switchStory(svIndex + 1));
  addEventListener('keydown', (e) => {
    if (!sv.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeStory();
    if (e.key === 'ArrowRight') switchStory(svIndex + 1);
    if (e.key === 'ArrowLeft') switchStory(Math.max(0, svIndex - 1));
  });
  addEventListener('resize', () => {
    if (!sv.classList.contains('is-open')) return;
    const t = storyTarget();
    svAnims[0]?.cancel();   // only the frame geometry; the backdrop keeps its blur
    place(t, 16);
    Object.assign(svHead.style, { left: `${t.left}px`, top: `${t.top - 38}px`, width: `${t.width}px` });
  });

  // The Create menu shares the story viewer's origin-to-target morph.
  {
    const create = $('.topbar .create');
    const items = [['story', 'История'], ['post', 'Пост'], ['clip', 'Клип'], ['video', 'Видео'], ['draft', 'Черновики'], ['scheduled', 'Отложенные']];
    const divider = '<img class="create-menu__divider" src="assets/create/divider.svg" alt="">';
    const menu = el(`<div class="create-menu" hidden role="dialog" aria-modal="true" aria-label="Создать">
      <div class="create-menu__backdrop"></div>
      <img class="create-menu__logo" src="assets/vk-logo.svg" width="40" height="40" alt="">
      <button class="create create-menu__trigger" aria-label="Закрыть меню создания">${create.innerHTML}</button>
      <div class="create-menu__panel" id="create-options">
        <div class="create-menu__items">
          <div class="create-menu__account"><img src="${ME.img}" width="20" height="20" alt="">Валентина<img src="assets/create/account.svg" alt=""></div>
          ${divider}
          ${items.map(([id, label]) => `${id === 'draft' ? divider : ''}<button type="button" aria-disabled="true"><img src="assets/create/${id}.svg" alt="">${label}</button>`).join('')}
        </div>
      </div>
    </div>`);
    document.body.append(menu);
    create.setAttribute('aria-haspopup', 'dialog');
    create.setAttribute('aria-expanded', 'false');
    const panel = $('.create-menu__panel', menu);
    const trigger = $('.create-menu__trigger', menu);
    const backdrop = $('.create-menu__backdrop', menu);
    const background = [$('.app'), $('.topbar')];
    let animations = [], closing = false;
    const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

    function placeMenu() {
      const origin = create.getBoundingClientRect();
      const width = panel.offsetWidth;
      const height = panel.offsetHeight;
      const target = { left: Math.max(8, origin.left - width), top: origin.bottom, width, height };
      Object.assign(panel.style, { left: `${target.left}px`, top: `${target.top}px` });
      Object.assign(trigger.style, { left: `${origin.left}px`, top: `${origin.top}px`, width: `${origin.width}px` });
      return { origin, target };
    }

    function animateMenu(reverse) {
      animations.forEach((animation) => animation.cancel());
      const { origin, target } = placeMenu();
      if (reduced()) return Promise.resolve();
      const timing = morphTiming(reverse);
      animations = [
        panel.animate(morphKeys(origin, target, reverse, 11), timing),
        $('.create-menu__items', panel).animate([{ opacity: 0 }, { opacity: 0, offset: .48 }, { opacity: 1 }], timing),
        backdrop.animate([{ opacity: 0 }, { opacity: 1 }], { ...timing, easing: 'ease-out' }),
      ];
      return animations[0].finished;
    }

    function closeMenu() {
      if (menu.hidden || closing) return;
      closing = true;
      animateMenu(true).then(() => {
        menu.hidden = true;
        background.forEach((element) => { element.inert = false; });
        create.setAttribute('aria-expanded', 'false');
        create.focus({ preventScroll: true });
        closing = false;
      });
    }

    create.addEventListener('click', () => {
      menu.hidden = false;
      create.setAttribute('aria-expanded', 'true');
      background.forEach((element) => { element.inert = true; });
      trigger.focus({ preventScroll: true });
      animateMenu(false).then(() => animations.forEach((animation) => animation.cancel())).catch(() => {});
    });
    trigger.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);
    menu.addEventListener('wheel', (event) => event.preventDefault(), { passive: false });
    menu.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
      if (event.key === 'Tab') event.preventDefault();
    });
    addEventListener('resize', () => {
      if (!menu.hidden && !closing) {
        animations.forEach((animation) => animation.cancel());
        placeMenu();
      }
    });
  }

  // play ⇄ pause: the old glyph blurs out, the new one blurs in
  const swapGlyph = (btn, glyph) => {
    const i = $('.sf', btn);
    if (i.textContent === glyph) return;
    clearTimeout(btn._swapT);
    i.classList.add('is-out');
    btn._swapT = setTimeout(() => {
      i.textContent = glyph;
      i.classList.remove('is-out');
      i.classList.add('is-in');
      void i.offsetWidth;
      i.classList.remove('is-in');
    }, +(btn.dataset.swapMs || 140));
  };

  // ---------- music: ping-pong title, pause, next ----------
  {
    const player = $('#player').closest('.player');
    const box = $('.player__title');
    const span = $('.player__title span');
    const cover = $('.player__cover img');
    const toggle = $('.pc--toggle');
    const TRACKS = [
      { title: 'Гимн ВКонтакте — Директор Всего', img: P(3) },
      { title: 'Burial — Shy Occult', img: A('eg/burial-1.jpg') },
      { title: 'yeule — a+e', img: A('eg/yeule.jpg') },
      { title: 'Bladee — Sulfur Surfer 3Dlux', img: A('eg/bladee.jpg') },
      { title: 'AL-90, Broosnica — 51 24', img: A('eg/al90.jpg') },
    ];
    let ti = 0;
    // travel = how far the text overflows its box
    const measure = () => {
      const over = span.offsetWidth - box.clientWidth;
      // only titles that do not fit glide back and forth
      span.style.setProperty('--anim', over > 0 ? 'pingpong' : 'none');
      span.style.setProperty('--shift', `${-Math.max(0, over)}px`);
      span.style.setProperty('--dur', `${Math.max(3, over / 14)}s`);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(box); ro.observe(span);   // the span re-measures once the web font has loaded
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const paused = player.classList.toggle('is-paused');
      swapGlyph(toggle, paused ? SF.play : SF.pause);
      toggle.setAttribute('aria-label', paused ? 'Играть' : 'Пауза');
    });
    $('.pc--next').addEventListener('click', (e) => {
      e.stopPropagation();
      ti = (ti + 1) % TRACKS.length;
      span.classList.add('is-swap'); cover.style.opacity = 0;
      setTimeout(() => {
        span.textContent = TRACKS[ti].title; cover.src = TRACKS[ti].img;
        span.style.animation = 'none'; void span.offsetWidth; span.style.animation = '';
        measure();
        span.classList.remove('is-swap'); cover.style.opacity = 1;
      }, 250);
    });
  }

  // ---------- picture-in-picture preview ----------
  {
    const pip = $('#pip');
    const media = $('.pip__media', pip);
    const freeze = $('.pip__freeze', pip);
    const toggle = $('.pip__toggle', pip);
    // the gif is decoded into its frames and played on the canvas by hand, so a pause stops on the very frame
    // that is showing and play goes on from it (a plain <img> gif can't be paused; drawing it gives frame one)
    let frames = null, total = 0, at = 0, prev = 0, ownPaused = false, dir = 1;
    // ping-pong →←→←: at the ends it turns round instead of jumping back to the start. It turns in the middle of
    // the first and last frames, so those show for their own length once, not twice — no hold at the turn
    const lo = () => frames[0].dur / 2, hi = () => total - frames[frames.length - 1].dur / 2;
    const barI = $('.pip__bar i', pip);
    const frameAt = (t) => { let acc = 0; for (const f of frames) { acc += f.dur; if (t < acc) return f; } return frames[frames.length - 1]; };
    const tick = (now) => {
      const dt = Math.min(now - (prev || now), 100);   // a hidden tab doesn't fast-forward
      prev = now;
      if (!ownPaused) {
        at += dt * dir;
        // reflect off the ends (the overshoot goes on the way back, so the pace never stutters)
        for (let k = 0; k < 4 && (at > hi() || at < lo()); k++) {
          if (at > hi()) { at = 2 * hi() - at; dir = -1; } else { at = 2 * lo() - at; dir = 1; }
        }
      }
      const bmp = frameAt(at).bmp, p = at / total;
      freeze.getContext('2d').drawImage(bmp, 0, 0);
      barI.style.transform = `scaleX(${p})`;
      document.querySelectorAll('canvas.pip-live').forEach((c) => c.getContext('2d').drawImage(bmp, 0, 0));
      document.querySelectorAll('.pip-live-bar').forEach((b) => { b.style.transform = `scaleX(${p})`; });
      requestAnimationFrame(tick);
    };
    (async () => {
      if (!('ImageDecoder' in window)) return;   // old browsers keep the plain gif and the frame-one freeze
      try {
        const data = await (await fetch(media.currentSrc || media.src)).arrayBuffer();
        const dec = new ImageDecoder({ data, type: 'image/gif' });
        await dec.tracks.ready;
        const n = dec.tracks.selectedTrack.frameCount, list = [];
        for (let i = 0; i < n; i++) {
          const { image } = await dec.decode({ frameIndex: i });
          const ms = (image.duration || 0) / 1000;
          list.push({ bmp: await createImageBitmap(image), dur: ms > 10 ? ms : 100 });   // 0/1-tick delays play at 100ms, as browsers do
          image.close();
        }
        dec.close();
        frames = list; total = list.reduce((a, f) => a + f.dur, 0);
        freeze.width = list[0].bmp.width; freeze.height = list[0].bmp.height;
        ownPaused = pip.classList.contains('is-paused');
        barI.style.animation = 'none';
        pip.classList.add('is-own');
        requestAnimationFrame(tick);
      } catch (err) { /* keep the plain gif */ }
    })();
    // scrubbing: the strip along the bottom drags the gif to any moment, forwards or backwards, frame by frame;
    // it holds the picture while held and plays on (or stays paused) from there when let go
    const scrub = $('.pip__scrub', pip);
    let scrubbing = false, heldPaused = false;
    const seek = (x) => {
      const r = pip.getBoundingClientRect();
      at = Math.min(hi(), Math.max(lo(), (x - r.left) / r.width * total));
    };
    scrub.addEventListener('pointerdown', (e) => {
      if (!frames || e.button !== 0) return;
      e.stopPropagation();   // not a drag of the whole video
      e.preventDefault();
      scrubbing = true;
      heldPaused = ownPaused;
      ownPaused = true;
      seek(e.clientX);
      pip.classList.add('is-scrubbing');
      try { scrub.setPointerCapture(e.pointerId); } catch (err) { /* no live pointer to hold: moves still arrive over the strip */ }
    });
    scrub.addEventListener('pointermove', (e) => { if (scrubbing) seek(e.clientX); });
    const endScrub = () => {
      if (!scrubbing) return;
      scrubbing = false;
      ownPaused = heldPaused;
      pip.classList.remove('is-scrubbing');
    };
    scrub.addEventListener('pointerup', endScrub);
    scrub.addEventListener('pointercancel', endScrub);
    scrub.addEventListener('click', (e) => e.stopPropagation());   // not a play/pause click
    const setPaused = (paused) => {
      if (frames) ownPaused = paused;
      else if (paused) {
        // freeze the current frame of the gif on a canvas
        freeze.width = media.naturalWidth; freeze.height = media.naturalHeight;
        freeze.getContext('2d').drawImage(media, 0, 0);
      }
      pip.classList.toggle('is-paused', paused);
      swapGlyph(toggle, paused ? SF.play : SF.pause);
      toggle.setAttribute('aria-label', paused ? 'Играть' : 'Пауза');
    };
    pip.addEventListener('click', () => setPaused(!pip.classList.contains('is-paused')));
    // closes like a story: collapses into a blurred, white-lit orb that sinks into its bottom-right corner,
    // while the space it took folds away so the chats dock slides down into the corner
    $('.pip__close', pip).addEventListener('click', (e) => {
      e.stopPropagation();
      const r = pip.getBoundingClientRect();
      const end = 22;                                  // orb diameter when it reaches the corner
      const ox = r.width - end / 2, oy = r.height - end / 2;   // orb centre at the end, local
      pip.style.transformOrigin = `${ox}px ${oy}px`;
      const sx = end / r.width, sy = end / r.height;   // non-uniform, so the 50% radius ends as a circle
      // scaling about the corner point leaves the box centre slightly off it — shift so the orb centres there
      const at = (kx, ky) => `translate(${-(r.width / 2 - ox) * kx}px, ${-(r.height / 2 - oy) * ky}px) scale(${kx}, ${ky})`;
      const mx = (1 + sx) / 2.4, my = (1 + sy) / 2.4;
      const opts = { duration: 480, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' };
      pip.classList.add('is-closing');
      pip.animate([
        { transform: 'none', borderRadius: `${11 * SM()}px`, filter: 'blur(0px)', opacity: 1 },
        { transform: at(mx, my), borderRadius: '40%', filter: 'blur(40px)', opacity: 1, offset: .5 },
        { transform: at(sx, sy), borderRadius: '50%', filter: 'blur(160px)', opacity: 0 },
      ], opts).finished.then(() => {
        pip.classList.replace('is-closing', 'is-closed');
      });
      $('.pip__shade', pip).animate([{ opacity: 0 }, { opacity: 1, offset: .35 }, { opacity: 1 }], opts);
      // the room kept for the video folds away and the dock glides down into the corner
      reserve.disconnect();
      dock.classList.remove('has-pip');   // the frame opens onto the bottom of the screen too
      dock.animate([{ marginBottom: dock.style.getPropertyValue('--pip-room') }, { marginBottom: '0px' }],
        { duration: 560, delay: 140, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'forwards' });
    });
    // the video is pinned to the bottom-right corner; the chats dock keeps room for it right above
    const dock = $('.chats');
    // 16 = 8 between the video and the drop frame + the frame's own 8px around the dock
    const keepRoom = () => { dock.style.setProperty('--pip-room', `${pip.offsetHeight + 16}px`); };
    dock.classList.add('has-pip');
    const reserve = new ResizeObserver(keepRoom);
    reserve.observe(pip);
    keepRoom();
  }

  start();
})();
