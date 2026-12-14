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
  $('#chats').append(...CHATS.map((c, i) => el(`<li data-i="${i}" aria-label="${c.name}" title="${c.name}"><img src="${c.img}" alt=""><span class="chats__label" aria-hidden="true">Отправить ${c.dat}</span></li>`)));

  // ---------- top bar: gone the moment you scroll down, back on the way up ----------
  {
    const bar = $('.topbar');
    const bg = $('.topbar-bg');
    let lastY = scrollY, upRun = 0;
    const hide = (on) => { bar.classList.toggle('is-hidden', on); bg.classList.toggle('is-hidden', on); };
    const onScroll = () => {
      const y = scrollY, dy = y - lastY;
      lastY = y;
      bg.classList.toggle('is-top', y < 8);
      if (y <= 0) { hide(false); upRun = 0; }
      else if (bar.contains(document.activeElement)) { /* never while typing a search */ }
      else if (dy > 0) { hide(true); upRun = 0; }                // any step down: away at once
      else if (dy < 0 && (upRun -= dy) > 6) hide(false);    // a deliberate step up brings it back
      // the blurred header is showing: something carried passes under it (see the drag code)
      document.documentElement.classList.toggle('head-on', y >= 8 && !bg.classList.contains('is-hidden'));
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- scrolling back up: a post's actions, stuck to the bottom of the screen, climb over its comments.
  // While they are over them, that post's comments (and their reactions) are hidden; scrolling down or the actions
  // settling back at the bottom of the post brings them back. Only that post — never all of them at once ----------
  {
    let lastY = scrollY;
    const check = () => {
      const y = scrollY, up = y < lastY, down = y > lastY;
      lastY = y;
      document.querySelectorAll('.post').forEach((p) => {
        const side = p.querySelector('.cside'), inner = p.querySelector('.rail__inner'), body = p.querySelector('.post__body');
        if (!side || !inner || !body) return;
        if (down) { side.classList.remove('is-covered'); return; }
        if (!up) return;
        const r = inner.getBoundingClientRect(), b = body.getBoundingClientRect();
        if (b.bottom < 0 || b.top > innerHeight) return;
        const list = side.querySelector('.clist').getBoundingClientRect();
        const stuck = r.bottom < b.bottom - 1;            // pinned to the screen, not resting at the post's bottom
        const over = list.height > 0 && r.top < list.bottom;   // …and already up over the comments
        side.classList.toggle('is-covered', stuck && over);
      });
    };
    addEventListener('scroll', check, { passive: true });
  }

  // ---------- VK logo: glides back to the top (like #top, but smooth and without touching the address) ----------
  $('.logo').addEventListener('click', (e) => {
    e.preventDefault();
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  });

  // ---------- dead ends: everything that looks clickable but leads nowhere answers with an «error» ----------
  // text-like things shake left-right (like the left menu); square things turn back and forth around their centre
  const DEAD = [
    ['.menu li', 'is-shake'],
    ['.nav__foot a', 'is-shake'],
    ['.create', 'is-shake'],
    ['.post__who', 'is-shake'],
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
    if (e.animationName === 'shake' || e.animationName === 'wiggle') e.target.classList.remove('is-shake', 'is-wiggle');
  });

  // ---------- posts ----------
  const postsRoot = $('#posts');
  const SHARE_TO = PEOPLE.slice(0, 6);

  POSTS.forEach((p) => {
    const slides = p.slides || [];
    const many = slides.length > 1;
    const ratio = `${p.ratio[0]} / ${p.ratio[1]}`;
    const frame = p.card
      ? `<div class="media__frame card-text">
           <span class="card-text__kicker">${p.card.kicker}</span>
           <span class="card-text__title">${p.card.title}</span>
           <span class="card-text__foot"><span>${p.card.foot[0]}</span><span>${p.card.foot[1]}</span></span>
         </div>`
      : `<div class="media__frame"><div class="media__track" style="--ratio:${ratio}">${slides.map((s) => `<img src="${A(s)}" alt="">`).join('')}</div></div>`;

    const node = el(`
      <article class="post" data-key="${p.author.key}">
        <header class="post__head">
          <span class="post__who"><img class="post__ava" src="${p.author.ava}" alt=""><span class="post__author">${p.author.name}</span></span>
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
                  <span class="act__num">${p.likes}</span>
                </div>
                <div class="act act--comment">
                  <span class="act__icon"><i class="sf sf-rounded sf-20">${SF.bubble}</i></span>
                  <span class="act__label">Комментарии</span>
                  <span class="act__num">${p.comments}</span>
                </div>
              </div>
              <div class="act act--share" style="--n:${SHARE_TO.length + 1}">
                <div class="pop"><div class="pop__box">
                  ${SHARE_TO.map((u, i) => `<button class="pop__item peer" style="${colVars(i, SHARE_TO.length + 1)}" data-u="${i}" aria-label="Отправить ${u.dat}"><span class="pop__face"><img src="${u.img}" alt=""><span class="peer__ok">${icon('i-check')}</span></span><span class="pop__label">Отправить ${u.dat}</span></button>`).join('')}
                  <button class="pop__item peer peer--more" style="${colVars(SHARE_TO.length, SHARE_TO.length + 1)}" aria-label="Отправить другим"><span class="pop__face">${icon('i-dots')}</span><span class="pop__label">Отправить другим</span></button>
                </div></div>
                <span class="act__icon"><i class="sf sf-rounded sf-20">${SF.share}</i></span>
                <span class="act__label">Поделиться</span>
                <span class="act__num">${p.shares}</span>
              </div>
            </div>
          </div>
          <div class="cside"><ul class="clist"></ul></div>
        </div>
        <div class="post__text">
          <p>${nb(p.text)}</p>
          <span class="post__date">${p.date}</span>
        </div>
      </article>`);

    postsRoot.append(node);
    node._post = p;
    node._state = { likes: p.likes, comments: p.comments, shares: p.shares, reaction: p.liked || null };
    wireGallery(node, slides.length);
    wireActions(node);
  });

  // ---------- gallery ----------
  function wireGallery(node, n) {
    if (n < 2) return;
    const track = $('.media__track', node);
    const prev = $('.media__nav--prev', node), next = $('.media__nav--next', node);
    const count = $('.media__count', node);
    let i = 0;
    const go = (d) => {
      i = Math.max(0, Math.min(n - 1, i + d));
      track.style.transform = `translateX(${-i * 100}%)`;
      prev.disabled = i === 0;
      next.disabled = i === n - 1;
      count.textContent = `${i + 1} / ${n}`;
    };
    prev.onclick = (e) => { e.stopPropagation(); go(-1); };
    next.onclick = (e) => { e.stopPropagation(); go(1); };
  }

  // ---------- actions ----------
  function setNum(numEl, v) {
    numEl.textContent = v;
    numEl.classList.remove('bump');
    void numEl.offsetWidth;
    numEl.classList.add('bump');
  }

  function wireActions(node) {
    const state = node._state;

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
    likeIcon.addEventListener('click', () => applyReaction(state.reaction ? null : 'heart'));
    const likeLabel = $('.act__label', like);
    like.addEventListener('mouseenter', () => { likeLabel.textContent = state.reaction ? 'Не нравится' : 'Нравится'; });
    // picking: the others blur out, the chosen one flies down into the like slot
    like.querySelectorAll('.reaction').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (like.classList.contains('is-picking')) return;
      const img = $('.pop__face img', b);
      const from = img.getBoundingClientRect();
      const fly = img.cloneNode();
      fly.className = 'fly';
      Object.assign(fly.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
      document.body.append(fly);
      b.classList.add('is-chosen');
      like.classList.add('is-picking');
      likeIcon.classList.add('is-waiting');
      // the tilt is decided up front: the reaction turns to it in flight and lands already settled
      const tilt = randomTilt();
      // the reaction (and the count, in parallel) is set right away under the hidden slot, so the flight can
      // aim at the exact spot and size of the final picture — the hand-over on landing is then seamless
      applyReaction(b.dataset.r, { tilt, flown: true });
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
      setTimeout(() => like.classList.remove('is-open'), 120);
      setTimeout(() => {
        like.classList.remove('is-picking');
        b.classList.remove('is-chosen');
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
      setTimeout(() => { lab.textContent = `Отправлено ${u.dat}`; lab.classList.remove('is-swap'); }, 180);
      state.shares++;
      setNum(shareNum, state.shares);
    }));
    $('.act__icon', share).addEventListener('click', () => toast('Ссылка скопирована'));
  }

  function closeAll(except) {
    document.querySelectorAll('.act.is-open').forEach((a) => { if (a !== except) a.classList.remove('is-open'); });
  }
  document.addEventListener('click', (e) => { if (!e.target.closest('.act')) closeAll(); });

  // ---------- live layer: comment list (right of the image) + levitating reactions (bottom-left) ----------
  const MAX_COMMENTS = 4;     // how many rows (comments + reactions) the column shows at once
  const STEP_MS = 1100;       // at most one comment change per this interval, so each can be read
  function seed(node) {
    const p = node._post;
    const H = 556 * p.ratio[1] / p.ratio[0];
    const n = Math.max(3, Math.min(5, Math.round(H / 140)));
    const pool = COMMENTS[node.dataset.key].slice().sort(() => Math.random() - 0.5);
    node._comments = [];
    for (let i = 0; i < n; i++) {
      addComment(node, { who: pick(PEOPLE), text: pool[i % pool.length], at: 0.04 + (0.46 * i) / n, rx: Math.random() < 0.75 ? pick(AVATAR_REACTIONS) : null });
    }
    // then reactions: rows styled exactly like the comment rows (avatar + reaction micro label), after the comments
    const people = PEOPLE.slice().sort(() => Math.random() - 0.5);
    const k = Math.max(2, Math.min(4, n - 1));
    for (let i = 0; i < k; i++) {
      addComment(node, { who: people[i], react: pick(AVATAR_REACTIONS), at: 0.56 + (0.34 * i) / k });
    }
  }

  // comments are revealed by scroll progress: each one has its own threshold `at`
  function addComment(node, { who, text, at, mine, rx, react }) {
    const li = document.createElement('li');
    li.className = 'c' + (mine ? ' is-mine' : '') + (react ? ' c--rx' : '');
    // each badge leans its own way: random side, random amount
    const lean = `style="--rxr:${((Math.random() < 0.5 ? -1 : 1) * rand(6, 18)).toFixed(1)}deg"`;
    li.innerHTML = react
      ? `<span class="c__ava"><img src="${who.img}" alt=""><img class="c__rx" ${lean} src="${react.src}" alt="${react.label}"></span>`
      : `<span class="c__ava"><img src="${who.img}" alt="">${rx ? `<img class="c__rx" ${lean} src="${rx.src}" alt="${rx.label}">` : ''}</span><span class="c__text">${esc(nb(text))}</span>`;
    const list = $('.clist', node);
    // reaction rows never touch the comment counter
    const item = { el: li, at, shown: false, counted: !!mine || !!react };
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
    document.querySelectorAll('.post').forEach((node) => {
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
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('is-in'); });
  }, { threshold: 0.1 });

  const start = () => {
    document.querySelectorAll('.post').forEach((node) => { seed(node); io.observe(node); });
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

    // copies of the logo and the avatar/bell, laid over the header while something is carried under it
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
        // into the avatar: the centre glides onto the avatar while it shrinks into a lit, blurred orb
        const a = $('img', to).getBoundingClientRect();
        // the scale stays put and the box itself squares up, so the shrink is straight, with no swelling mid-way
        const sc = parseFloat(getComputedStyle(g).scale) || 1;
        d.anchor(.5, .5);
        const end = a.width * .7;   // a lit orb a little smaller than the avatar it sinks into
        if (d.kind.chip) g.style.setProperty('--s', end / Math.max(d.gw, d.gh));
        else {
          g.style.setProperty('--s', sc);
          g.style.width = g.style.height = `${end / sc}px`;
          g.style.borderRadius = `${end / 2 / sc}px`;   // px → px, so the corners round smoothly into a circle
        }
        g.classList.add('is-sent');
        g.style.left = `${a.left + a.width / 2}px`;
        g.style.top = `${a.top + a.height / 2}px`;
        setTimeout(() => {
          // the avatar takes it in with a small gulp
          to.classList.remove('is-got'); void to.offsetWidth; to.classList.add('is-got');
          if (d.node && !d.kind.noCount) { d.node._state.shares++; setNum($('.act--share .act__num', d.node), d.node._state.shares); }
        }, 300);
      }
      if (to) {
        // sent: the original grows back out of its centre like a story the moment it is let go
        appear(d.src);
        setTimeout(() => { g.remove(); doneCarrying(); }, 470);   // the layers settle only once it is gone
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
      const kind = SOURCES.find((k) => e.target.closest(k.sel));
      if (!kind) return;
      const src = e.target.closest(kind.sel);
      if (src.classList.contains('is-closing') || src.classList.contains('is-closed')) return;
      e.preventDefault();
      drag = { kind, src, node: src.closest('.post'), x: e.clientX, y: e.clientY, active: false, row: null };
      addEventListener('pointermove', move);
      addEventListener('pointerup', finish, { once: true });
      addEventListener('pointercancel', finish, { once: true });
    });
    document.addEventListener('dragstart', (e) => { if (e.target.closest?.('.media__frame, #pip, .player__track, .post__who, .story')) e.preventDefault(); });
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
  const morphKeys = (from, t, orb) => {
    const fc = { x: from.left + from.width / 2, y: from.top + from.height / 2 };
    const tc = { x: t.left + t.width / 2, y: t.top + t.height / 2 };
    const keys = [];
    for (let i = 0; i <= 24; i++) {
      const u = i / 24, p = easeOut(u), q = easeInOut(u);
      const w = from.width + (t.width - from.width) * p;
      const h = w * (1 + (t.height / t.width - 1) * q);
      const cx = fc.x + (tc.x - fc.x) * p, cy = fc.y + (tc.y - fc.y) * p;
      keys.push({
        left: `${cx - w / 2}px`, top: `${cy - h / 2}px`, width: `${w}px`, height: `${h}px`,
        ...(orb ? {
          // rounds into a circle on the last stretch, stays blurred, and dissolves on the avatar
          borderRadius: `${16 * SM() + (w / 2 - 16 * SM()) * Math.pow(1 - Math.min(1, u / 0.6), 0.6)}px`,
          filter: `blur(${Math.max(14 * (1 - Math.min(1, u / 0.4)), 80 * Math.pow(1 - u, 1.2) * Math.min(1, w / 300))}px)`,
          opacity: Math.min(1, u / 0.16),
        } : {
          // blur is zero exactly on the avatar, heavy mid-flight, zero again in place
          borderRadius: `${(11.2 + (16 - 11.2) * p) * SM()}px`,
          filter: `blur(${80 * Math.pow(1 - u, 1.2) * Math.min(1, w / 300) * Math.min(1, u / 0.14)}px)`,
          opacity: 1,
        }),
      });
    }
    return keys;
  };
  let svAnims = [];
  const runMorph = (from, t, reverse) => {
    svAnims.forEach((a) => a.cancel());
    const opts = { duration: reverse ? 420 : 520, easing: 'linear', fill: 'both', direction: reverse ? 'reverse' : 'normal' };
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
    const setPaused = (paused) => {
      if (paused) {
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
      dock.animate([{ marginBottom: `${dock.style.marginBottom}` }, { marginBottom: '0px' }],
        { duration: 560, delay: 140, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'forwards' });
    });
    // the video is pinned to the bottom-right corner; the chats dock keeps room for it right above
    const dock = $('.chats');
    // 16 = 8 between the video and the drop frame + the frame's own 8px around the dock
    const keepRoom = () => { dock.style.marginBottom = `${pip.offsetHeight + 16}px`; };
    dock.classList.add('has-pip');
    const reserve = new ResizeObserver(keepRoom);
    reserve.observe(pip);
    keepRoom();
  }

  (document.fonts?.ready || Promise.resolve()).then(start);
})();
