// Place warm bulbs along each draped wire.
const bulbLayer = document.querySelector('.bulbs');
const haloLayer = document.querySelector('.bulb-halos');
const svgNamespace = 'http://www.w3.org/2000/svg';
document.querySelectorAll('.light-wire path').forEach((strand, strandIndex) => {
  const length = strand.getTotalLength();
  const bulbCount = 24;
  for (let i = 0; i < bulbCount; i++) {
    const point = strand.getPointAtLength(length * (i + 0.5) / bulbCount);
    const halo = document.createElementNS(svgNamespace, 'ellipse');
    const bulb = document.createElementNS(svgNamespace, 'ellipse');
    [halo, bulb].forEach(circle => {
      circle.setAttribute('cx', point.x);
      circle.setAttribute('cy', point.y + 4);
    });
    halo.setAttribute('ry', '15');
    bulb.setAttribute('ry', '6');
    haloLayer.append(halo);
    bulbLayer.append(bulb);
  }
});
// The wire stretches to fit the viewport; compensate so each bulb stays round.
function sizeRoundBulbs() {
  const bounds = document.querySelector('.light-string').getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const correction = (bounds.height / 210) / (bounds.width / 1440);
  haloLayer.querySelectorAll('ellipse').forEach(halo => halo.setAttribute('rx', 15 * correction));
  bulbLayer.querySelectorAll('ellipse').forEach(bulb => bulb.setAttribute('rx', 6 * correction));
}
sizeRoundBulbs();
window.addEventListener('resize', sizeRoundBulbs);

// Decorative flakes are distributed across the screen with varied speeds.
const snowfall = document.querySelector('.snowfall');
for (let i = 0; i < 30; i++) {
  const flake = document.createElement('span');
  flake.className = 'snowflake';
  flake.textContent = '❄';
  flake.style.setProperty('--left', `${(i * 37 + 3) % 100}%`);
  flake.style.setProperty('--size', `${8 + (i % 3) * 2}px`);
  flake.style.setProperty('--opacity', `${0.3 + (i % 4) * 0.1}`);
  flake.style.setProperty('--duration', `${12 + (i * 7) % 12}s`);
  flake.style.setProperty('--delay', `${-((i * 11) % 24)}s`);
  flake.style.setProperty('--drift', `${(i % 2 ? 1 : -1) * (15 + (i * 13) % 40)}px`);
  snowfall.append(flake);
}

// Чтобы изменить игру, отредактируйте темы и вопросы в этом списке.
// Для вопроса с картинкой добавьте image: 'путь/к/файлу.jpg' и imageAlt.
const categories = [
  {
    "name": "В лесу родилась ЕЛЬ",
    "questions": [
      {
        "q": "Его не загадывают под бой курантов и не приглашают в гости, но утром первого января оно всё равно может прийти.",
        "a": "Похмелье"
      },
      {
        "q": "В народе этот день называют тяжёлым, а у братьев Стругатских он в субботу.",
        "a": "Понедельник"
      },
      {
        "q": "«Что?!» — всего 3 буквы, однако здесь спрятались целых 2 «ели», назовите оба слова.",
        "a": "Вопросительный и восклицательный знак"
      },
      {
        "q": "Во Франции её сочетают с морской солью, в парфюмерии её аромат относят к гурманским нотам, а кондитеры используют её для создания съедобных нитей и прозрачных скульптур.",
        "a": "Карамель"
      },
      {
        "q": "В итальянской сказке он скрывал внутри себя прекрасную принцессу, в английском романе приобрёл свойства часового механизма, а в произведении советского писателя помог ушастому герою попасть в незнакомую страну.",
        "a": "Апельсин"
      }
    ]
  },
  {
    "name": "Жуайё Ноэль, Ари! Кала Христуенна, Хари!",
    "questions": [
      {
        "q": "В Англии он Джон, во Франции — Жан, в Италии — Джованни. Под каким именем он встречается в русских сказках и среди знати, и среди простых крестьян?",
        "a": "Иван"
      },
      {
        "q": "Полька Катажина, испанка Каталина и француженка Катрин вполне могли бы считать своими тёзками сразу двух российских императриц. Как звали этих императриц?",
        "a": "Екатерина"
      },
      {
        "q": "Он же Гога, он же Гоша. Если взять первые 4 буквы полного имени и переставить их местами, получится ещё одно самостоятельное слово того же происхождения.",
        "a": "Егор"
      },
      {
        "q": "Сербский изобретатель, прославившийся своими экспериментами с электричеством, итальянский автор трактата «Государь», добрый седобородый дед с Северного полюса и герой рекламы кваса в некотором смысле тёзки. Как звучит их русская версия?",
        "a": "Николай"
      },
      {
        "q": "Мореплаватель Джеймс Кук, президент Жак Ширак и композитор Джакомо Пуччини в некотором смысле тёзки. У их русского тёзки в имени по паспорту четыре буквы, а для друзей — всего три. Назовите обе формы имени.",
        "a": "Яков, Яша"
      }
    ]
  },
  {
    "name": "Делу время деньги",
    "questions": [
      {
        "q": "Старый друг лучше, чем сто друзей.",
        "a": "Старый друг лучше новых двух. Не имей сто рублей, а имей сто друзей."
      },
      {
        "q": "Поспешишь — ни одного не поймаешь.",
        "a": "Поспешишь — людей насмешишь. За двумя зайцами погонишься — ни одного не поймаешь."
      },
      {
        "q": "Не в деньгах, нечего и начинать.",
        "a": "Не в деньгах счастье. Не жили богато — нечего и начинать."
      },
      {
        "q": "Долг пирогами красен.",
        "a": "Долг платежом красен. Не красна изба углами, а красна пирогами."
      },
      {
        "q": "Мал золотник, а весь свет обойдёт.",
        "a": "Мал золотник, да дорог. Денежка без ног, а весь свет обойдёт."
      }
    ]
  },
  {
    "name": "Гарри Повар",
    "questions": [
      {
        "q": "В XIX веке он готовил для посетителей московского ресторана «Эрмитаж». А сегодня 31 декабря миллионы россиян готовят его самого. Назовите его фамилию.",
        "a": "Оливье"
      },
      {
        "q": "Если разобрать название этого блюда на составляющие, то в коми и удмуртском языках обнаружатся два слова, означающие «ухо» и «хлеб». Что это за блюдо?",
        "a": "Пельмень"
      },
      {
        "q": "Название этого десерта происходит от французского слова, означающего «поцелуй». Любопытно, что для его приготовления достаточно всего двух ингредиентов. Назовите десерт.",
        "a": "Безе"
      },
      {
        "q": "Если дословно перевести с итальянского названия двух видов макаронных изделий, получится, что на ужин у нас сегодня «верёвочки» и «червячки». Назовите оба продукта.",
        "a": "Спагетти и вермишель"
      },
      {
        "q": "Буквально моё имя переводится с итальянского как «тяни меня вверх», но на деле я прошу совсем о другом: «взбодри меня», «подними мне настроение». Чтобы выполнить эту просьбу, я объединяю в себе нежные и сухие, сладкие и даже горькие ингредиенты.",
        "a": "Тирамису"
      }
    ]
  },
  {
    "name": "Переспросить постеснялся",
    "questions": [
      {
        "q": "Попросили украсить ёлку. Сверху Тродос, а что под ним?",
        "a": "Серпантин",
        "image": "images/question-1.webp",
        "imageAlt": "Иллюстрация к вопросу"
      },
      {
        "q": "Просили что-то вкусненькое к чаю, а что получили?",
        "a": "Полено",
        "image": "images/question-2.webp",
        "imageAlt": "Иллюстрация к вопросу"
      },
      {
        "q": "К празднику просили два килограмма. Но взвешивать столь почтенных господ Дед Мороз постеснялся и принёс троих. Что было в заказе?",
        "a": "Мандарины",
        "image": "images/question-3.webp",
        "imageAlt": "Иллюстрация к вопросу"
      },
      {
        "q": "Один из ингредиентов перепутали, так что получился целый кукольный спектакль. Назовите ингредиент.",
        "a": "Петрушка",
        "image": "images/question-4.webp",
        "imageAlt": "Иллюстрация к вопросу"
      },
      {
        "q": "К празднику попросили украсить ёлку. Теперь на ней решают, куда вкладывать деньги, а какие проекты закрывать. Чем изначально просили украсить?",
        "a": "Большие шишки",
        "image": "images/question-5.webp",
        "imageAlt": "Иллюстрация к вопросу"
      }
    ]
  },
  {
    "name": "Спасибо локалажаторы",
    "questions": [
      {
        "q": "В оригинальном названии этой американской комедии речь идёт о физиологическом состоянии, наступающем после бурной вечеринки. Российские прокатчики решили назвать не последствие, а его причину, заодно уточнив место действия.",
        "a": "Мальчишник в Вегасе"
      },
      {
        "q": "Чтобы передать особенности речи жителей севера Франции, локализаторы этой французской комедии взяли привычное русское приветствие, заменили в нём одну букву и добавили ещё одну. В результате в начале первого слова спрятался грызун, а в начале второго — его реакция на удачную шутку.",
        "a": "Бобро поржаловать"
      },
      {
        "q": "Если верить оригинальному названию этой комедии с Мэрилин Монро, некоторые предпочитают погорячее. В советском прокате температурные предпочтения уступили место музыкальному жанру и весьма строгому условию приёма в оркестр.",
        "a": "В джазе только девушки"
      },
      {
        "q": "В оригинальном названии этого британского фильма обыгрывается английская идиома со значением «целиком и полностью». В ней перечислены три части ружья. Для названия фильма одну из этих частей удвоили и заставили дымиться. Как называется фильм в российском прокате?",
        "a": "Карты, деньги, 2 ствола"
      },
      {
        "q": "По пути из Франции в российский прокат героиня этого фильма лишилась и фамилии Пулен, и «сказочной судьбы». От оригинального названия осталось только имя официантки с Монмартра. Какое?",
        "a": "Амели"
      }
    ]
  }
];

const storageKey = 'svoya-igra-answered-2027';
let answered = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) answered = new Set(saved.filter(id => typeof id === 'string'));
} catch (_) { /* Игра остаётся доступной, даже если хранилище недоступно. */ }
let current = null;
const $ = id => document.getElementById(id);
function saveProgress() { try { localStorage.setItem(storageKey, JSON.stringify([...answered])); } catch (_) {} }
function drawBoard() {
  const board = $('board');
  board.replaceChildren();
  categories.forEach((category, row) => {
    const line = document.createElement('div'); line.className = 'board-row';
    const title = document.createElement('div'); title.className = 'category';
    const number = document.createElement('span'); number.className = 'category-number'; number.textContent = String(row + 1).padStart(2, '0');
    const name = document.createElement('span'); name.textContent = category.name;
    title.append(number, name); line.append(title);
    category.questions.forEach((question, col) => {
      const button = document.createElement('button'); const value = (col + 1) * 100;
      button.className = 'cell'; button.type = 'button'; button.textContent = value;
      button.disabled = answered.has(`${row}-${col}`);
      button.setAttribute('aria-label', `${category.name}, ${value}${button.disabled ? ', ответ просмотрен' : ''}`);
      button.addEventListener('click', () => openQuestion(row, col)); line.append(button);
    });
    board.append(line);
  });
  const count = categories.reduce((n, category, row) => n + category.questions.filter((_, col) => answered.has(`${row}-${col}`)).length, 0);
  $('answered-count').textContent = count; $('progress-fill').style.width = `${count / 30 * 100}%`;
}
function openQuestion(row, col) {
  current = { row, col }; const category = categories[row]; const question = category.questions[col];
  $('question-category').textContent = category.name.toUpperCase(); $('question-value').textContent = `${(col + 1) * 100} ОЧКОВ`;
  $('question-text').textContent = question.q; $('question-text').classList.toggle('long-question', question.q.length > 150); $('answer-text').textContent = question.a;
  $('answer-box').hidden = true; $('reveal').disabled = false; $('reveal').textContent = 'Показать ответ';
  const image = $('question-image'); image.hidden = !question.image;
  if (question.image) { image.src = question.image; image.alt = question.imageAlt || ''; } else { image.removeAttribute('src'); image.alt = ''; }
  $('board-view').hidden = true; $('question-view').hidden = false; document.title = `${category.name} — Своя игра`; window.scrollTo(0, 0);
}
function backToBoard() { current = null; $('question-view').hidden = true; $('board-view').hidden = false; document.title = 'Своя игра — игровое поле'; drawBoard(); window.scrollTo(0, 0); }
$('reveal').addEventListener('click', () => { if (!current) return; $('answer-box').hidden = false; $('reveal').disabled = true; $('reveal').textContent = 'Ответ открыт'; answered.add(`${current.row}-${current.col}`); saveProgress(); });
$('back-top').addEventListener('click', backToBoard);
drawBoard();

$('reset').addEventListener('click', () => {
  if (confirm('Сбросить прогресс и снова открыть все вопросы?')) {
    answered.clear();
    saveProgress();
    drawBoard();
  }
});
