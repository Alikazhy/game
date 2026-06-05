/**
 * ============================================================
 *  ШПИОН — script.js
 *  Полная логика игры: настройки, роли, таймер, статистика
 * ============================================================
 */

'use strict';

// ============================================================
// ДАННЫЕ: категории со словами и подсказками для шпиона
// Формат: { word: "Основное слово", hint: "Подсказка для шпиона" }
// ============================================================
const CATEGORIES = {
  "Повседневная жизнь": {
    icon: "🏠",
    words: [
      { word: "Будильник", hint: "Таймер" }, { word: "Зубная щётка", hint: "Расчёска" },
      { word: "Кровать", hint: "Диван" }, { word: "Холодильник", hint: "Морозильник" },
      { word: "Стиральная машина", hint: "Посудомойка" }, { word: "Зеркало", hint: "Окно" },
      { word: "Ключи от дома", hint: "Пропуск" }, { word: "Паспорт", hint: "Права" },
      { word: "Кошелёк", hint: "Сумка" }, { word: "Зонт", hint: "Плащ" },
      { word: "Наушники", hint: "Колонки" }, { word: "Очки", hint: "Линзы" },
      { word: "Перчатки", hint: "Варежки" }, { word: "Шарф", hint: "Платок" },
      { word: "Шапка", hint: "Кепка" }, { word: "Ремень", hint: "Подтяжки" },
      { word: "Носки", hint: "Тапочки" }, { word: "Пижама", hint: "Халат" },
      { word: "Фен", hint: "Утюг для волос" }, { word: "Мыло", hint: "Гель для душа" },
      { word: "Шампунь", hint: "Бальзам" }, { word: "Полотенце", hint: "Простыня" },
      { word: "Зубная паста", hint: "Ополаскиватель" }, { word: "Расчёска", hint: "Щётка для волос" },
      { word: "Крем", hint: "Лосьон" }, { word: "Духи", hint: "Дезодорант" },
      { word: "Мусорное ведро", hint: "Мусорный пакет" }, { word: "Пылесос", hint: "Швабра" },
      { word: "Утюг", hint: "Отпариватель" }, { word: "Свеча", hint: "Лампа" },
      { word: "Подушка", hint: "Одеяло" }, { word: "Занавеска", hint: "Жалюзи" },
      { word: "Ковёр", hint: "Паркет" }, { word: "Картина", hint: "Фотография" },
      { word: "Часы", hint: "Секундомер" }, { word: "Календарь", hint: "Ежедневник" },
      { word: "Пульт", hint: "Кнопка" }, { word: "Зарядка", hint: "Провод" },
      { word: "Кресло", hint: "Табуретка" }, { word: "Стол", hint: "Тумбочка" },
      { word: "Лестница", hint: "Лифт" }, { word: "Дверной коврик", hint: "Половица" },
      { word: "Детектор дыма", hint: "Термометр" }, { word: "Почтовый ящик", hint: "Посылка" },
      { word: "Домофон", hint: "Звонок" }, { word: "Цветочный горшок", hint: "Ваза" },
      { word: "Аквариум", hint: "Клетка для птиц" }, { word: "Термос", hint: "Бутылка" },
      { word: "Аптечка", hint: "Аптека" }, { word: "Фонарик", hint: "Прожектор" }
    ]
  },
  "Базовые слова": {
    icon: "🔤",
    words: [
      { word: "Огонь", hint: "Лёд" }, { word: "Вода", hint: "Молоко" },
      { word: "Воздух", hint: "Ветер" }, { word: "Земля", hint: "Камень" },
      { word: "Солнце", hint: "Луна" }, { word: "Звезда", hint: "Планета" },
      { word: "День", hint: "Ночь" }, { word: "Свет", hint: "Тень" },
      { word: "Цвет", hint: "Оттенок" }, { word: "Звук", hint: "Голос" },
      { word: "Запах", hint: "Вкус" }, { word: "Тепло", hint: "Прохлада" },
      { word: "Большой", hint: "Огромный" }, { word: "Маленький", hint: "Крошечный" },
      { word: "Быстрый", hint: "Стремительный" }, { word: "Медленный", hint: "Неторопливый" },
      { word: "Высокий", hint: "Низкий" }, { word: "Широкий", hint: "Узкий" },
      { word: "Круглый", hint: "Овальный" }, { word: "Острый", hint: "Тупой" },
      { word: "Твёрдый", hint: "Мягкий" }, { word: "Гладкий", hint: "Шершавый" },
      { word: "Новый", hint: "Свежий" }, { word: "Старый", hint: "Древний" },
      { word: "Сильный", hint: "Мощный" }, { word: "Слабый", hint: "Хрупкий" },
      { word: "Добрый", hint: "Злой" }, { word: "Умный", hint: "Мудрый" },
      { word: "Красивый", hint: "Привлекательный" }, { word: "Страшный", hint: "Жуткий" },
      { word: "Тихий", hint: "Громкий" }, { word: "Далёкий", hint: "Близкий" },
      { word: "Пустой", hint: "Полный" }, { word: "Чистый", hint: "Грязный" },
      { word: "Сухой", hint: "Влажный" }, { word: "Лёгкий", hint: "Тяжёлый" },
      { word: "Дорогой", hint: "Дешёвый" }, { word: "Живой", hint: "Мёртвый" },
      { word: "Правда", hint: "Ложь" }, { word: "Начало", hint: "Конец" },
      { word: "Верх", hint: "Низ" }, { word: "Лево", hint: "Право" },
      { word: "Перед", hint: "Зад" }, { word: "Внутри", hint: "Снаружи" },
      { word: "Один", hint: "Два" }, { word: "Много", hint: "Мало" },
      { word: "Всегда", hint: "Иногда" }, { word: "Сейчас", hint: "Потом" },
      { word: "Здесь", hint: "Там" }, { word: "Да", hint: "Нет" }
    ]
  },
  "Спорт": {
    icon: "⚽",
    words: [
      { word: "Футбол", hint: "Баскетбол" }, { word: "Теннис", hint: "Бадминтон" },
      { word: "Плавание", hint: "Дайвинг" }, { word: "Бег", hint: "Ходьба" },
      { word: "Тяжёлая атлетика", hint: "Пауэрлифтинг" }, { word: "Гимнастика", hint: "Акробатика" },
      { word: "Борьба", hint: "Дзюдо" }, { word: "Боксёр", hint: "Боец MMA" },
      { word: "Хоккей", hint: "Кёрлинг" }, { word: "Волейбол", hint: "Пляжный волейбол" },
      { word: "Лыжи", hint: "Сноуборд" }, { word: "Велосипед", hint: "Самокат" },
      { word: "Гольф", hint: "Крикет" }, { word: "Регби", hint: "Американский футбол" },
      { word: "Дартс", hint: "Стрельба из лука" }, { word: "Шахматы", hint: "Шашки" },
      { word: "Фигурное катание", hint: "Конькобежный спорт" }, { word: "Марафон", hint: "Спринт" },
      { word: "Прыжок в длину", hint: "Прыжок в высоту" }, { word: "Триатлон", hint: "Декатлон" },
      { word: "Тренажёрный зал", hint: "Стадион" }, { word: "Стартовый пистолет", hint: "Свисток" },
      { word: "Медаль", hint: "Кубок" }, { word: "Тренер", hint: "Спортсмен" },
      { word: "Судья", hint: "Рефери" }, { word: "Пенальти", hint: "Штрафной бросок" },
      { word: "Ворота", hint: "Корзина" }, { word: "Мяч", hint: "Шайба" },
      { word: "Ракетка", hint: "Клюшка" }, { word: "Финишная лента", hint: "Стартовая линия" },
      { word: "Чемпионат", hint: "Турнир" }, { word: "Олимпиада", hint: "Кубок мира" },
      { word: "Табло", hint: "Счёт" }, { word: "Фанат", hint: "Болельщик" },
      { word: "Скамейка запасных", hint: "Трибуна" }, { word: "Раздевалка", hint: "Душевая" },
      { word: "Разминка", hint: "Растяжка" }, { word: "Форма", hint: "Кроссовки" },
      { word: "Стратегия", hint: "Тактика" }, { word: "Командный дух", hint: "Мотивация" },
      { word: "Каратэ", hint: "Тхэквондо" }, { word: "Серфинг", hint: "Вейкборд" },
      { word: "Паркур", hint: "Скейтборд" }, { word: "Фехтование", hint: "Бокс" },
      { word: "Биатлон", hint: "Лыжные гонки" }, { word: "Синхронное плавание", hint: "Водное поло" },
      { word: "Перекладина", hint: "Брусья" }, { word: "Беговая дорожка", hint: "Велотренажёр" },
      { word: "Личный рекорд", hint: "Мировой рекорд" }, { word: "Допинг-тест", hint: "Медкомиссия" }
    ]
  },
  "Местность": {
    icon: "🗺️",
    words: [
      { word: "Пляж", hint: "Берег озера" }, { word: "Лес", hint: "Роща" },
      { word: "Горы", hint: "Холмы" }, { word: "Пустыня", hint: "Степь" },
      { word: "Болото", hint: "Топь" }, { word: "Пещера", hint: "Грот" },
      { word: "Водопад", hint: "Ручей" }, { word: "Остров", hint: "Полуостров" },
      { word: "Джунгли", hint: "Тропический лес" }, { word: "Тундра", hint: "Арктика" },
      { word: "Долина", hint: "Ущелье" }, { word: "Плоскогорье", hint: "Плато" },
      { word: "Коралловый риф", hint: "Морское дно" }, { word: "Вулкан", hint: "Гейзер" },
      { word: "Глубокое море", hint: "Мелководье" }, { word: "Поляна", hint: "Луг" },
      { word: "Овраг", hint: "Обрыв" }, { word: "Берег реки", hint: "Берег моря" },
      { word: "Поле", hint: "Огород" }, { word: "Сад", hint: "Парк" },
      { word: "Бульвар", hint: "Набережная" }, { word: "Площадь", hint: "Улица" },
      { word: "Переулок", hint: "Тупик" }, { word: "Мост", hint: "Тоннель" },
      { word: "Перекрёсток", hint: "Развязка" }, { word: "Рынок", hint: "Базар" },
      { word: "Ферма", hint: "Ранчо" }, { word: "Деревня", hint: "Хутор" },
      { word: "Пригород", hint: "Окраина" }, { word: "Промышленный район", hint: "Деловой квартал" },
      { word: "Стройка", hint: "Склад" }, { word: "Свалка", hint: "Полигон" },
      { word: "Природный заповедник", hint: "Нацпарк" }, { word: "Кладбище", hint: "Мемориал" },
      { word: "Пустырь", hint: "Пустошь" }, { word: "Ледник", hint: "Снежная вершина" },
      { word: "Арктика", hint: "Антарктида" }, { word: "Тропики", hint: "Субтропики" },
      { word: "Материк", hint: "Архипелаг" }, { word: "Канал", hint: "Пролив" },
      { word: "Залив", hint: "Фьорд" }, { word: "Дюны", hint: "Бархан" },
      { word: "Трясина", hint: "Зыбучий песок" }, { word: "Мангры", hint: "Камышовые заросли" },
      { word: "Каньон", hint: "Ущелье" }, { word: "Саванна", hint: "Прерия" },
      { word: "Лавовое поле", hint: "Геотермальная зона" }, { word: "Прибрежные скалы", hint: "Крутой мыс" },
      { word: "Гейзер", hint: "Горячий источник" }, { word: "Болото с торфом", hint: "Заросший пруд" }
    ]
  },
  "Еда": {
    icon: "🍕",
    words: [
      { word: "Пицца", hint: "Кальцоне" }, { word: "Суши", hint: "Роллы" },
      { word: "Бургер", hint: "Хот-дог" }, { word: "Борщ", hint: "Щи" },
      { word: "Паста", hint: "Лапша" }, { word: "Ризотто", hint: "Плов" },
      { word: "Стейк", hint: "Отбивная" }, { word: "Курица-гриль", hint: "Утка по-пекински" },
      { word: "Рыба и чипсы", hint: "Рыбный суп" }, { word: "Тако", hint: "Буррито" },
      { word: "Карри", hint: "Тикка-масала" }, { word: "Шаурма", hint: "Дёнер" },
      { word: "Хлеб", hint: "Лаваш" }, { word: "Круассан", hint: "Рогалик" },
      { word: "Блины", hint: "Вафли" }, { word: "Оладьи", hint: "Сырники" },
      { word: "Торт", hint: "Кекс" }, { word: "Пирожное", hint: "Конфета" },
      { word: "Мороженое", hint: "Сорбет" }, { word: "Шоколад", hint: "Карамель" },
      { word: "Яблоко", hint: "Груша" }, { word: "Арбуз", hint: "Дыня" },
      { word: "Клубника", hint: "Малина" }, { word: "Апельсин", hint: "Мандарин" },
      { word: "Банан", hint: "Манго" }, { word: "Авокадо", hint: "Гуакамоле" },
      { word: "Помидор", hint: "Перец" }, { word: "Огурец", hint: "Кабачок" },
      { word: "Морковь", hint: "Редиска" }, { word: "Картофель", hint: "Батат" },
      { word: "Грибы", hint: "Трюфели" }, { word: "Сыр", hint: "Творог" },
      { word: "Яйцо", hint: "Омлет" }, { word: "Бекон", hint: "Ветчина" },
      { word: "Колбаса", hint: "Сосиска" }, { word: "Йогурт", hint: "Кефир" },
      { word: "Кофе", hint: "Какао" }, { word: "Чай", hint: "Травяной настой" },
      { word: "Лимонад", hint: "Газировка" }, { word: "Смузи", hint: "Фреш" },
      { word: "Суп", hint: "Крем-суп" }, { word: "Салат", hint: "Рагу" },
      { word: "Гречка", hint: "Рис" }, { word: "Макароны", hint: "Спагетти" },
      { word: "Жаркое", hint: "Тушёное мясо" }, { word: "Соус", hint: "Маринад" },
      { word: "Специи", hint: "Пряности" }, { word: "Мёд", hint: "Варенье" },
      { word: "Орехи", hint: "Семечки" }
    ]
  },
  "Профессии": {
    icon: "💼",
    words: [
      { word: "Врач", hint: "Медсестра" }, { word: "Учитель", hint: "Профессор" },
      { word: "Программист", hint: "Системный администратор" }, { word: "Полицейский", hint: "Охранник" },
      { word: "Пожарный", hint: "Спасатель" }, { word: "Повар", hint: "Кондитер" },
      { word: "Лётчик", hint: "Бортпроводник" }, { word: "Шофёр", hint: "Машинист" },
      { word: "Строитель", hint: "Прораб" }, { word: "Архитектор", hint: "Дизайнер" },
      { word: "Журналист", hint: "Редактор" }, { word: "Фотограф", hint: "Оператор" },
      { word: "Актёр", hint: "Режиссёр" }, { word: "Певец", hint: "Музыкант" },
      { word: "Художник", hint: "Скульптор" }, { word: "Писатель", hint: "Поэт" },
      { word: "Юрист", hint: "Нотариус" }, { word: "Судья", hint: "Прокурор" },
      { word: "Бухгалтер", hint: "Финансист" }, { word: "Экономист", hint: "Аналитик" },
      { word: "Маркетолог", hint: "PR-менеджер" }, { word: "Продавец", hint: "Кассир" },
      { word: "Официант", hint: "Бармен" }, { word: "Парикмахер", hint: "Визажист" },
      { word: "Стоматолог", hint: "Ортопед" }, { word: "Ветеринар", hint: "Зоолог" },
      { word: "Фармацевт", hint: "Биохимик" }, { word: "Астроном", hint: "Астрофизик" },
      { word: "Биолог", hint: "Генетик" }, { word: "Химик", hint: "Физик" },
      { word: "Математик", hint: "Статистик" }, { word: "Психолог", hint: "Психиатр" },
      { word: "Социолог", hint: "Антрополог" }, { word: "Историк", hint: "Археолог" },
      { word: "Переводчик", hint: "Лингвист" }, { word: "Дипломат", hint: "Посол" },
      { word: "Политик", hint: "Депутат" }, { word: "Военный", hint: "Офицер" },
      { word: "Пилот дрона", hint: "Авиадиспетчер" }, { word: "Блогер", hint: "Инфлюенсер" },
      { word: "Стример", hint: "Видеомонтажёр" }, { word: "Геймдизайнер", hint: "Тестировщик игр" },
      { word: "Моряк", hint: "Рыбак" }, { word: "Фермер", hint: "Агроном" },
      { word: "Шахтёр", hint: "Взрывник" }, { word: "Электрик", hint: "Слесарь" },
      { word: "Сантехник", hint: "Отопленщик" }, { word: "Лесник", hint: "Эколог" },
      { word: "Суперзлодей", hint: "Супергерой" }, { word: "Шпион", hint: "Разведчик" }
    ]
  },
  "Технологии": {
    icon: "💻",
    words: [
      { word: "Смартфон", hint: "Планшет" }, { word: "Ноутбук", hint: "Ультрабук" },
      { word: "Клавиатура", hint: "Мышь" }, { word: "Монитор", hint: "Телевизор" },
      { word: "Принтер", hint: "Сканер" }, { word: "Роутер", hint: "Модем" },
      { word: "Жёсткий диск", hint: "Флешка" }, { word: "Облако", hint: "Сервер" },
      { word: "Интернет", hint: "Wi-Fi" }, { word: "Блютус", hint: "NFC" },
      { word: "Приложение", hint: "Программа" }, { word: "Операционная система", hint: "Браузер" },
      { word: "Искусственный интеллект", hint: "Машинное обучение" }, { word: "Нейросеть", hint: "Алгоритм" },
      { word: "Чат-бот", hint: "Голосовой помощник" }, { word: "Дрон", hint: "Квадрокоптер" },
      { word: "Робот", hint: "Андроид" }, { word: "3D-принтер", hint: "ЧПУ-станок" },
      { word: "Виртуальная реальность", hint: "Дополненная реальность" }, { word: "Умные часы", hint: "Фитнес-браслет" },
      { word: "Электромобиль", hint: "Гибрид" }, { word: "Солнечная батарея", hint: "Ветряная турбина" },
      { word: "Криптовалюта", hint: "NFT" }, { word: "Блокчейн", hint: "Смарт-контракт" },
      { word: "Социальная сеть", hint: "Мессенджер" }, { word: "Стриминг", hint: "Подкаст" },
      { word: "Видеозвонок", hint: "Конференция онлайн" }, { word: "QR-код", hint: "Штрихкод" },
      { word: "Цифровая подпись", hint: "Сертификат" }, { word: "Антивирус", hint: "Файрвол" },
      { word: "Хакер", hint: "Программист" }, { word: "База данных", hint: "Хранилище данных" },
      { word: "API", hint: "SDK" }, { word: "Фронтенд", hint: "Бэкенд" },
      { word: "Пиксель", hint: "Разрешение" }, { word: "Гигабайт", hint: "Терабайт" },
      { word: "Процессор", hint: "Видеокарта" }, { word: "Оперативная память", hint: "Кэш" },
      { word: "Зарядное устройство", hint: "Аккумулятор" }, { word: "Сенсорный экран", hint: "Стилус" },
      { word: "Лазер", hint: "Светодиод" }, { word: "Сканер лица", hint: "Отпечаток пальца" },
      { word: "Умный дом", hint: "Умная колонка" }, { word: "Интернет вещей", hint: "Сенсор" },
      { word: "Кибербезопасность", hint: "Конфиденциальность" }, { word: "Big Data", hint: "Аналитика" },
      { word: "Автопилот", hint: "Круиз-контроль" }, { word: "GPS", hint: "Карты" },
      { word: "Спутник", hint: "Телескоп" }, { word: "Суперкомпьютер", hint: "Квантовый компьютер" }
    ]
  },
  "Школа и учёба": {
    icon: "📚",
    words: [
      { word: "Учебник", hint: "Хрестоматия" }, { word: "Тетрадь", hint: "Блокнот" },
      { word: "Ручка", hint: "Карандаш" }, { word: "Линейка", hint: "Угольник" },
      { word: "Доска", hint: "Проектор" }, { word: "Мел", hint: "Маркер" },
      { word: "Дневник", hint: "Журнал" }, { word: "Оценка", hint: "Балл" },
      { word: "Контрольная", hint: "Экзамен" }, { word: "Домашнее задание", hint: "Реферат" },
      { word: "Урок", hint: "Лекция" }, { word: "Перемена", hint: "Каникулы" },
      { word: "Класс", hint: "Аудитория" }, { word: "Учитель", hint: "Преподаватель" },
      { word: "Директор", hint: "Декан" }, { word: "Одноклассник", hint: "Однокурсник" },
      { word: "Школьная форма", hint: "Студенческий билет" }, { word: "Портфель", hint: "Рюкзак" },
      { word: "Столовая", hint: "Буфет" }, { word: "Библиотека", hint: "Читальный зал" },
      { word: "Спортзал", hint: "Актовый зал" }, { word: "Коридор", hint: "Вестибюль" },
      { word: "Математика", hint: "Физика" }, { word: "Литература", hint: "Русский язык" },
      { word: "История", hint: "Обществознание" }, { word: "Биология", hint: "Химия" },
      { word: "География", hint: "Астрономия" }, { word: "Музыка", hint: "Изобразительное искусство" },
      { word: "Физкультура", hint: "Ритмика" }, { word: "Информатика", hint: "Технология" },
      { word: "Иностранный язык", hint: "Латынь" }, { word: "Философия", hint: "Логика" },
      { word: "Дипломная работа", hint: "Курсовая" }, { word: "Диссертация", hint: "Монография" },
      { word: "Диплом", hint: "Аттестат" }, { word: "Стипендия", hint: "Грант" },
      { word: "Студенческий", hint: "Зачётка" }, { word: "Сессия", hint: "Зачёт" },
      { word: "Семинар", hint: "Практикум" }, { word: "Конспект", hint: "Шпаргалка" },
      { word: "Калькулятор", hint: "Логарифмическая линейка" }, { word: "Циркуль", hint: "Транспортир" },
      { word: "Глобус", hint: "Атлас" }, { word: "Микроскоп", hint: "Телескоп" },
      { word: "Колба", hint: "Пробирка" }, { word: "Второй год", hint: "Отчисление" },
      { word: "Олимпиада", hint: "Конкурс" }, { word: "Факультет", hint: "Кафедра" },
      { word: "Зачётная неделя", hint: "Экзаменационная сессия" }, { word: "Абитуриент", hint: "Первокурсник" }
    ]
  },
  "Путешествия": {
    icon: "✈️",
    words: [
      { word: "Аэропорт", hint: "Железнодорожный вокзал" }, { word: "Самолёт", hint: "Вертолёт" },
      { word: "Чемодан", hint: "Рюкзак туриста" }, { word: "Паспорт", hint: "Виза" },
      { word: "Отель", hint: "Хостел" }, { word: "Туристическая карта", hint: "GPS-навигатор" },
      { word: "Экскурсия", hint: "Самостоятельный тур" }, { word: "Гид", hint: "Аудиогид" },
      { word: "Достопримечательность", hint: "Памятник" }, { word: "Музей", hint: "Галерея" },
      { word: "Сувенир", hint: "Магнит" }, { word: "Обменный пункт", hint: "Банкомат" },
      { word: "Бронирование", hint: "Регистрация" }, { word: "Страховка", hint: "Медпомощь за рубежом" },
      { word: "Пограничник", hint: "Таможенник" }, { word: "Досмотр", hint: "Рентген багажа" },
      { word: "Посадка", hint: "Взлёт" }, { word: "Рейс", hint: "Маршрут" },
      { word: "Пересадка", hint: "Стыковка" }, { word: "Задержка рейса", hint: "Отмена рейса" },
      { word: "Круиз", hint: "Яхтинг" }, { word: "Паром", hint: "Катамаран" },
      { word: "Автобусный тур", hint: "Велотур" }, { word: "Кемпинг", hint: "Глэмпинг" },
      { word: "Пляжный отдых", hint: "Горнолыжный курорт" }, { word: "Экотуризм", hint: "Сафари" },
      { word: "Гастрономический тур", hint: "Винный тур" }, { word: "Фестиваль", hint: "Карнавал" },
      { word: "Трансфер", hint: "Такси в аэропорт" }, { word: "Аренда авто", hint: "Каршеринг" },
      { word: "Туристический автобус", hint: "Рикша" }, { word: "Мотоцикл напрокат", hint: "Байк-тур" },
      { word: "Обратный билет", hint: "Билет в одну сторону" }, { word: "Визовый центр", hint: "Посольство" },
      { word: "Хайкинг", hint: "Треккинг" }, { word: "Баньи", hint: "Онсен" },
      { word: "Турбаза", hint: "Горная хижина" }, { word: "Морское путешествие", hint: "Речной круиз" },
      { word: "Фотоальбом", hint: "Путевой дневник" }, { word: "Языковой барьер", hint: "Разговорник" },
      { word: "Джетлаг", hint: "Акклиматизация" }, { word: "Дорожная карта", hint: "Путеводитель" },
      { word: "Бюджетный рейс", hint: "Бизнес-класс" }, { word: "Оазис", hint: "Заправка" },
      { word: "Пограничный переход", hint: "КПП" }, { word: "Дьюти-фри", hint: "Беспошлинный магазин" },
      { word: "Международный вылет", hint: "Внутренний рейс" }, { word: "Апартаменты", hint: "Вилла" },
      { word: "Аниматор", hint: "Ресепшионист" }, { word: "All inclusive", hint: "Завтрак включён" }
    ]
  },
  "Фильмы и развлечения": {
    icon: "🎬",
    words: [
      { word: "Кино", hint: "Театр" }, { word: "Режиссёр", hint: "Продюсер" },
      { word: "Актёр", hint: "Актриса" }, { word: "Сценарий", hint: "Книга" },
      { word: "Боевик", hint: "Триллер" }, { word: "Комедия", hint: "Сатира" },
      { word: "Ужасы", hint: "Мистика" }, { word: "Мультфильм", hint: "Аниме" },
      { word: "Документальный", hint: "Репортаж" }, { word: "Сериал", hint: "Мини-сериал" },
      { word: "Трейлер", hint: "Тизер" }, { word: "Постер", hint: "Баннер" },
      { word: "Попкорн", hint: "Начос" }, { word: "3D-фильм", hint: "IMAX" },
      { word: "Субтитры", hint: "Дублировка" }, { word: "Оскар", hint: "Пальмовая ветвь" },
      { word: "Концерт", hint: "Фестиваль" }, { word: "Стендап", hint: "Импровизация" },
      { word: "Цирк", hint: "Шапито" }, { word: "Фокусник", hint: "Иллюзионист" },
      { word: "Видеоигра", hint: "Настольная игра" }, { word: "Квест-комната", hint: "Лазертаг" },
      { word: "Боулинг", hint: "Бильярд" }, { word: "Карусель", hint: "Американские горки" },
      { word: "Зоопарк", hint: "Аквариум" }, { word: "Парк развлечений", hint: "Луна-парк" },
      { word: "Дискотека", hint: "Клуб" }, { word: "Барбекю", hint: "Пикник" },
      { word: "Квиз", hint: "Викторина" }, { word: "Escape Room", hint: "Детективная игра" },
      { word: "Стриминг", hint: "Загрузка" }, { word: "Подписка", hint: "Пробный период" },
      { word: "Обзор", hint: "Критика" }, { word: "Рейтинг", hint: "Топ-10" },
      { word: "Антракт", hint: "Пауза" }, { word: "Аплодисменты", hint: "Крики браво" },
      { word: "Закулисье", hint: "Сцена" }, { word: "Гримёрка", hint: "Костюмерная" },
      { word: "Суфлёр", hint: "Телесуфлёр" }, { word: "Световое шоу", hint: "Лазерное шоу" },
      { word: "Фейерверк", hint: "Бенгальский огонь" }, { word: "Карнавал", hint: "Маскарад" },
      { word: "Реалити-шоу", hint: "Ток-шоу" }, { word: "Ведущий", hint: "Модератор" },
      { word: "Зрители", hint: "Болельщики" }, { word: "Фан-зона", hint: "Backstage" },
      { word: "Спецэффекты", hint: "Компьютерная графика" }, { word: "Саундтрек", hint: "Музыкальная тема" },
      { word: "Съёмочная площадка", hint: "Студия" }, { word: "Дубль", hint: "Репетиция" }
    ]
  },
  "Животные": {
    icon: "🐾",
    words: [
      { word: "Кошка", hint: "Собака" }, { word: "Лев", hint: "Тигр" },
      { word: "Медведь", hint: "Волк" }, { word: "Слон", hint: "Носорог" },
      { word: "Жираф", hint: "Зебра" }, { word: "Обезьяна", hint: "Горилла" },
      { word: "Крокодил", hint: "Аллигатор" }, { word: "Змея", hint: "Ящерица" },
      { word: "Орёл", hint: "Сокол" }, { word: "Попугай", hint: "Колибри" },
      { word: "Пингвин", hint: "Тупик" }, { word: "Страус", hint: "Эму" },
      { word: "Кит", hint: "Дельфин" }, { word: "Акула", hint: "Скат" },
      { word: "Осьминог", hint: "Кальмар" }, { word: "Медуза", hint: "Морская звезда" },
      { word: "Черепаха", hint: "Игуана" }, { word: "Хамелеон", hint: "Геккон" },
      { word: "Лягушка", hint: "Жаба" }, { word: "Саламандра", hint: "Тритон" },
      { word: "Кролик", hint: "Заяц" }, { word: "Белка", hint: "Бурундук" },
      { word: "Ёж", hint: "Дикобраз" }, { word: "Бобёр", hint: "Выдра" },
      { word: "Лиса", hint: "Шакал" }, { word: "Рысь", hint: "Гепард" },
      { word: "Леопард", hint: "Ягуар" }, { word: "Гиена", hint: "Дикая собака" },
      { word: "Верблюд", hint: "Лама" }, { word: "Як", hint: "Бизон" },
      { word: "Зубр", hint: "Буйвол" }, { word: "Лось", hint: "Олень" },
      { word: "Косуля", hint: "Антилопа" }, { word: "Кабан", hint: "Бородавочник" },
      { word: "Бегемот", hint: "Тапир" }, { word: "Панда", hint: "Коала" },
      { word: "Кенгуру", hint: "Валлаби" }, { word: "Утконос", hint: "Ехидна" },
      { word: "Летучая мышь", hint: "Крылан" }, { word: "Сова", hint: "Филин" },
      { word: "Ворона", hint: "Сорока" }, { word: "Соловей", hint: "Жаворонок" },
      { word: "Лебедь", hint: "Цапля" }, { word: "Фламинго", hint: "Ибис" },
      { word: "Бабочка", hint: "Стрекоза" }, { word: "Пчела", hint: "Шмель" },
      { word: "Муравей", hint: "Термит" }, { word: "Паук", hint: "Скорпион" },
      { word: "Краб", hint: "Рак" }
    ]
  },
  "Транспорт": {
    icon: "🚗",
    words: [
      { word: "Автомобиль", hint: "Микроавтобус" }, { word: "Мотоцикл", hint: "Скутер" },
      { word: "Велосипед", hint: "Самокат" }, { word: "Автобус", hint: "Троллейбус" },
      { word: "Трамвай", hint: "Монорельс" }, { word: "Метро", hint: "Электричка" },
      { word: "Поезд", hint: "Скоростной поезд" }, { word: "Самолёт", hint: "Вертолёт" },
      { word: "Корабль", hint: "Паром" }, { word: "Яхта", hint: "Катер" },
      { word: "Лодка", hint: "Каноэ" }, { word: "Подводная лодка", hint: "Батискаф" },
      { word: "Ракета", hint: "Шаттл" }, { word: "Дирижабль", hint: "Воздушный шар" },
      { word: "Параплан", hint: "Дельтаплан" }, { word: "Скейтборд", hint: "Ролики" },
      { word: "Снегоход", hint: "Ратрак" }, { word: "Квадроцикл", hint: "Вездеход" },
      { word: "Трактор", hint: "Комбайн" }, { word: "Экскаватор", hint: "Кран" },
      { word: "Пожарная машина", hint: "Скорая помощь" }, { word: "Полицейская машина", hint: "Инкассаторская машина" },
      { word: "Такси", hint: "Каршеринг" }, { word: "Лимузин", hint: "Кабриолет" },
      { word: "Кабриолет", hint: "Родстер" }, { word: "Внедорожник", hint: "Кроссовер" },
      { word: "Пикап", hint: "Грузовик" }, { word: "Фура", hint: "Прицеп" },
      { word: "Бензовоз", hint: "Молоковоз" }, { word: "Эвакуатор", hint: "Автокран" },
      { word: "Электромобиль", hint: "Гибридный автомобиль" }, { word: "Водородный автомобиль", hint: "Газомобиль" },
      { word: "Сегвей", hint: "Гироскутер" }, { word: "Электросамокат", hint: "Электровелосипед" },
      { word: "Монорельс", hint: "Подвесная дорога" }, { word: "Канатная дорога", hint: "Фуникулёр" },
      { word: "Лыжный подъёмник", hint: "Кресельный подъёмник" }, { word: "Паровоз", hint: "Локомотив" },
      { word: "Трамплин", hint: "Стартовая рампа" }, { word: "Пункт технического осмотра", hint: "Автосервис" },
      { word: "Заправочная станция", hint: "Зарядная станция" }, { word: "Автостоянка", hint: "Паркинг" },
      { word: "Развязка", hint: "Тоннель" }, { word: "Светофор", hint: "Знак" },
      { word: "Пешеходный переход", hint: "Велодорожка" }, { word: "Мост", hint: "Виадук" },
      { word: "Шлюз", hint: "Дамба" }, { word: "Взлётно-посадочная полоса", hint: "Ангар" },
      { word: "Причал", hint: "Пирс" }
    ]
  },
  "Природа": {
    icon: "🌿",
    words: [
      { word: "Дождь", hint: "Морось" }, { word: "Снег", hint: "Град" },
      { word: "Гроза", hint: "Ураган" }, { word: "Радуга", hint: "Гало" },
      { word: "Туман", hint: "Облака" }, { word: "Роса", hint: "Иней" },
      { word: "Ветер", hint: "Бриз" }, { word: "Буря", hint: "Шторм" },
      { word: "Засуха", hint: "Жара" }, { word: "Наводнение", hint: "Паводок" },
      { word: "Землетрясение", hint: "Цунами" }, { word: "Извержение", hint: "Лавина" },
      { word: "Северное сияние", hint: "Полярный день" }, { word: "Затмение", hint: "Метеоритный дождь" },
      { word: "Закат", hint: "Рассвет" }, { word: "Полнолуние", hint: "Новолуние" },
      { word: "Млечный путь", hint: "Созвездие" }, { word: "Комета", hint: "Метеор" },
      { word: "Дуб", hint: "Клён" }, { word: "Берёза", hint: "Осина" },
      { word: "Сосна", hint: "Ель" }, { word: "Кедр", hint: "Пихта" },
      { word: "Пальма", hint: "Баобаб" }, { word: "Бамбук", hint: "Тростник" },
      { word: "Роза", hint: "Пион" }, { word: "Ромашка", hint: "Василёк" },
      { word: "Подсолнух", hint: "Нарцисс" }, { word: "Тюльпан", hint: "Лилия" },
      { word: "Папоротник", hint: "Мох" }, { word: "Гриб", hint: "Лишайник" },
      { word: "Коралл", hint: "Водоросль" }, { word: "Лотос", hint: "Кувшинка" },
      { word: "Ягода", hint: "Плод" }, { word: "Семена", hint: "Споры" },
      { word: "Корень", hint: "Клубень" }, { word: "Лист", hint: "Хвоя" },
      { word: "Ствол", hint: "Ветвь" }, { word: "Кора", hint: "Смола" },
      { word: "Почва", hint: "Гумус" }, { word: "Чернозём", hint: "Суглинок" },
      { word: "Озеро", hint: "Пруд" }, { word: "Река", hint: "Ручей" },
      { word: "Океан", hint: "Море" }, { word: "Болото", hint: "Трясина" },
      { word: "Ледник", hint: "Айсберг" }, { word: "Вечная мерзлота", hint: "Вечный снег" },
      { word: "Экосистема", hint: "Биосфера" }, { word: "Опыление", hint: "Фотосинтез" },
      { word: "Пищевая цепочка", hint: "Круговорот веществ" }, { word: "Климат", hint: "Погода" }
    ]
  },
  "Города и страны": {
    icon: "🌍",
    words: [
      { word: "Москва", hint: "Санкт-Петербург" }, { word: "Нью-Йорк", hint: "Лос-Анджелес" },
      { word: "Лондон", hint: "Дублин" }, { word: "Париж", hint: "Лион" },
      { word: "Берлин", hint: "Мюнхен" }, { word: "Рим", hint: "Милан" },
      { word: "Мадрид", hint: "Барселона" }, { word: "Токио", hint: "Осака" },
      { word: "Пекин", hint: "Шанхай" }, { word: "Дубай", hint: "Абу-Даби" },
      { word: "Стамбул", hint: "Анкара" }, { word: "Каир", hint: "Александрия" },
      { word: "Буэнос-Айрес", hint: "Сан-Паулу" }, { word: "Мехико", hint: "Богота" },
      { word: "Сидней", hint: "Мельбурн" }, { word: "Торонто", hint: "Ванкувер" },
      { word: "Сингапур", hint: "Гонконг" }, { word: "Сеул", hint: "Пусан" },
      { word: "Мумбай", hint: "Дели" }, { word: "Найроби", hint: "Лагос" },
      { word: "Россия", hint: "Казахстан" }, { word: "США", hint: "Канада" },
      { word: "Китай", hint: "Япония" }, { word: "Германия", hint: "Австрия" },
      { word: "Франция", hint: "Бельгия" }, { word: "Италия", hint: "Греция" },
      { word: "Испания", hint: "Португалия" }, { word: "Бразилия", hint: "Аргентина" },
      { word: "Австралия", hint: "Новая Зеландия" }, { word: "Индия", hint: "Пакистан" },
      { word: "Египет", hint: "Марокко" }, { word: "Турция", hint: "Иран" },
      { word: "Норвегия", hint: "Швеция" }, { word: "Финляндия", hint: "Эстония" },
      { word: "Польша", hint: "Чехия" }, { word: "Украина", hint: "Беларусь" },
      { word: "Таиланд", hint: "Вьетнам" }, { word: "Индонезия", hint: "Малайзия" },
      { word: "Южная Корея", hint: "Северная Корея" }, { word: "Мексика", hint: "Куба" },
      { word: "Колумбия", hint: "Венесуэла" }, { word: "Перу", hint: "Чили" },
      { word: "Нигерия", hint: "Гана" }, { word: "ЮАР", hint: "Зимбабве" },
      { word: "Саудовская Аравия", hint: "Катар" }, { word: "Израиль", hint: "Иордания" },
      { word: "Куала-Лумпур", hint: "Джакарта" }, { word: "Варшава", hint: "Краков" },
      { word: "Прага", hint: "Вена" }, { word: "Амстердам", hint: "Брюссель" }
    ]
  }
};

// ============================================================
// СОСТОЯНИЕ ПРИЛОЖЕНИЯ
// ============================================================
const State = {
  // Настройки
  settings: {
    players: 6,
    spies: 1,
    hints: false,
    timer: 0,
    categories: []
  },
  // Текущая игра
  game: {
    roles: [],          // массив ролей: { isSpy, word, hint }
    currentPlayer: 0,   // индекс текущего игрока при раздаче
    word: '',           // загаданное слово
    spyHint: '',        // подсказка для шпиона
    playerOrder: []     // перемешанный порядок игроков
  },
  // Таймер
  timer: {
    interval: null,
    remaining: 0,
    total: 0,
    running: false
  },
  // Статистика
  stats: {
    games: 0,
    spyTimes: 0,
    totalPlayers: 0
  }
};

// ============================================================
// ОСНОВНОЕ ПРИЛОЖЕНИЕ
// ============================================================
const App = {

  // --- Инициализация ---
  init() {
    this.loadSettings();
    this.loadStats();
    this.renderCategories();
    this.restoreSettingsUI();
    this.registerSW();
    this.initInstallPrompt();
    this.showScreen('screen-menu');
  },

  // --- Регистрация Service Worker ---
  registerSW() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('service-worker.js')
        .catch(err => console.warn('SW регистрация не удалась:', err));
    }
  },

  // --- PWA Install prompt ---
  initInstallPrompt() {
    let deferredPrompt;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      document.getElementById('install-hint').style.display = 'block';
    });
    document.getElementById('install-btn')?.addEventListener('click', () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(() => {
          deferredPrompt = null;
          document.getElementById('install-hint').style.display = 'none';
        });
      }
    });
  },

  // --- Навигация между экранами ---
  showScreen(id) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(s => {
      if (s.id === id) {
        s.classList.add('active');
        s.classList.remove('exit');
      } else if (s.classList.contains('active')) {
        s.classList.add('exit');
        setTimeout(() => s.classList.remove('active', 'exit'), 400);
      }
    });
  },

  goToMenu()     { this.stopTimer(); this.showScreen('screen-menu'); },
  goToSettings() { this.showScreen('screen-settings'); },
  goToStats()    { this.updateStatsUI(); this.showScreen('screen-stats'); },

  // --- Рендер категорий ---
  renderCategories() {
    const grid = document.getElementById('categories-grid');
    grid.innerHTML = '';
    Object.entries(CATEGORIES).forEach(([name, data]) => {
      const chip = document.createElement('button');
      chip.className = 'cat-chip' + (State.settings.categories.includes(name) ? ' selected' : '');
      chip.innerHTML = `<span class="cat-chip-icon">${data.icon}</span><span>${name}</span>`;
      chip.addEventListener('click', () => {
        const idx = State.settings.categories.indexOf(name);
        if (idx >= 0) {
          State.settings.categories.splice(idx, 1);
          chip.classList.remove('selected');
        } else {
          State.settings.categories.push(name);
          chip.classList.add('selected');
        }
        this.saveSettings();
      });
      grid.appendChild(chip);
    });
  },

  selectAllCategories() {
    State.settings.categories = Object.keys(CATEGORIES);
    document.querySelectorAll('.cat-chip').forEach(c => c.classList.add('selected'));
    this.saveSettings();
  },

  clearCategories() {
    State.settings.categories = [];
    document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('selected'));
    this.saveSettings();
  },

  // --- Счётчики ---
  changeCount(field, delta) {
    const limits = {
      players: { min: 3, max: 20 },
      spies:   { min: 1, max: 5 }
    };
    const lim = limits[field];
    let val = State.settings[field] + delta;
    val = Math.min(lim.max, Math.max(lim.min, val));

    // Шпионов не может быть ≥ игроков
    if (field === 'spies')   val = Math.min(val, State.settings.players - 1);
    if (field === 'players') State.settings.spies = Math.min(State.settings.spies, val - 1);

    State.settings[field] = val;
    document.getElementById('val-players').textContent = State.settings.players;
    document.getElementById('val-spies').textContent   = State.settings.spies;
    this.saveSettings();
  },

  // --- Сохранение/загрузка настроек ---
  saveSettings() {
    // Читаем UI только если элементы существуют и видимы
    const hintsEl = document.getElementById('toggle-hints');
    const timerEl = document.getElementById('select-timer');
    if (hintsEl) State.settings.hints = hintsEl.checked;
    if (timerEl) State.settings.timer = parseInt(timerEl.value, 10) || 0;
    localStorage.setItem('spy_settings', JSON.stringify(State.settings));
  },

  loadSettings() {
    const saved = localStorage.getItem('spy_settings');
    if (saved) {
      try {
        const s = JSON.parse(saved);
        // Мержим аккуратно, не перетираем дефолты
        if (s.players)    State.settings.players    = s.players;
        if (s.spies)      State.settings.spies      = s.spies;
        if (s.hints != null) State.settings.hints   = s.hints;
        if (s.timer != null) State.settings.timer   = s.timer;
        // Категории: берём из localStorage только если они валидны
        if (Array.isArray(s.categories) && s.categories.length > 0) {
          // Фильтруем — оставляем только существующие категории
          const valid = s.categories.filter(c => CATEGORIES[c]);
          State.settings.categories = valid.length > 0 ? valid : Object.keys(CATEGORIES);
        } else {
          State.settings.categories = Object.keys(CATEGORIES);
        }
      } catch {
        State.settings.categories = Object.keys(CATEGORIES);
      }
    } else {
      // Первый запуск — все категории выбраны
      State.settings.categories = Object.keys(CATEGORIES);
    }
  },

  restoreSettingsUI() {
    document.getElementById('val-players').textContent = State.settings.players;
    document.getElementById('val-spies').textContent   = State.settings.spies;
    document.getElementById('toggle-hints').checked    = State.settings.hints;
    document.getElementById('select-timer').value      = String(State.settings.timer);
  },

  // --- НАЧАТЬ ИГРУ ---
  startGame() {
    // Синхронизируем UI → State перед стартом
    const hintsEl = document.getElementById('toggle-hints');
    const timerEl = document.getElementById('select-timer');
    if (hintsEl) State.settings.hints = hintsEl.checked;
    if (timerEl) State.settings.timer = parseInt(timerEl.value, 10) || 0;

    const { players, spies, categories } = State.settings;

    // Валидация
    if (categories.length === 0) {
      this.toast('Выбери хотя бы одну категорию!'); return;
    }
    if (spies >= players) {
      this.toast('Шпионов должно быть меньше игроков!'); return;
    }

    // Собрать все слова из выбранных категорий
    const allWords = [];
    categories.forEach(cat => {
      if (CATEGORIES[cat] && CATEGORIES[cat].words) {
        allWords.push(...CATEGORIES[cat].words);
      }
    });

    if (allWords.length === 0) {
      this.toast('Нет слов в выбранных категориях!'); return;
    }

    // Выбрать случайное слово
    const picked = allWords[Math.floor(Math.random() * allWords.length)];
    State.game.word     = picked.word;
    State.game.spyHint  = picked.hint;

    // Создать и перемешать порядок игроков
    State.game.playerOrder = this.shuffle([...Array(players).keys()].map(i => i + 1));

    // Определить шпионов (первые N из перемешанного массива индексов)
    const spySlots = new Set(this.shuffle([...Array(players).keys()]).slice(0, spies));

    // Назначить роли
    State.game.roles = State.game.playerOrder.map((_, idx) => ({
      isSpy: spySlots.has(idx)
    }));

    State.game.currentPlayer = 0;

    // Статистика
    State.stats.games++;
    State.stats.spyTimes  += spies;
    State.stats.totalPlayers += players;
    this.saveStats();

    this.showScreen('screen-role');
    this.showPassPhase();
  },

  // --- ЭКРАН ПЕРЕДАЧИ ---
  showPassPhase() {
    const { currentPlayer, playerOrder } = State.game;
    document.getElementById('role-player-num').textContent =
      `Игрок №${playerOrder[currentPlayer]}`;
    document.getElementById('phase-pass').classList.remove('hidden');
    document.getElementById('phase-reveal').classList.add('hidden');
    document.getElementById('role-card').classList.remove('is-spy');

    // Показываем cover-screen на время передачи (кроме первого)
    if (currentPlayer > 0) {
      const cover = document.getElementById('cover-screen');
      cover.classList.remove('hidden');
      setTimeout(() => cover.classList.add('hidden'), 1200);
    }
  },

  // --- ПОКАЗАТЬ РОЛЬ ---
  revealRole() {
    const { currentPlayer, roles } = State.game;
    const role = roles[currentPlayer];

    document.getElementById('phase-pass').classList.add('hidden');
    document.getElementById('phase-reveal').classList.remove('hidden');

    const card = document.getElementById('role-card');

    if (role.isSpy) {
      card.classList.add('is-spy');
      document.getElementById('role-badge').textContent = '🕵️';

      if (State.settings.hints && State.game.spyHint) {
        document.getElementById('role-word').textContent = State.game.spyHint;
        document.getElementById('role-desc').textContent = 'Подсказка шпиона — ты в теме, но немного не так';
      } else {
        document.getElementById('role-word').textContent = 'Вы шпион';
        document.getElementById('role-desc').textContent = 'Слушай, наблюдай, не выдавай себя!';
      }
    } else {
      card.classList.remove('is-spy');
      document.getElementById('role-badge').textContent = '👤';
      document.getElementById('role-word').textContent  = State.game.word;
      document.getElementById('role-desc').textContent  = 'Это твоё слово. Никому не говори!';
    }

    // Текст кнопки
    const isLast = currentPlayer >= State.game.roles.length - 1;
    document.getElementById('next-btn-text').textContent = isLast
      ? 'Начать игру 🎮'
      : 'Передать следующему →';
  },

  // --- СЛЕДУЮЩИЙ ИГРОК ---
  nextPlayer() {
    const isLast = State.game.currentPlayer >= State.game.roles.length - 1;
    if (isLast) {
      this.goToGameScreen();
    } else {
      State.game.currentPlayer++;
      this.showPassPhase();
    }
  },

  // --- ИГРОВОЙ ЭКРАН ---
  goToGameScreen() {
    const { players, spies, timer } = State.settings;
    document.getElementById('game-players-count').textContent = players;
    document.getElementById('game-spies-count').textContent   = spies;
    document.getElementById('revealed-word').textContent      = State.game.word;
    document.getElementById('revealed-word').classList.add('hidden');

    // Таймер
    const timerWrap = document.getElementById('timer-wrap');
    if (timer > 0) {
      timerWrap.style.display = 'flex';
      this.setupTimer(timer);
    } else {
      timerWrap.style.display = 'none';
    }

    document.getElementById('reveal-word-wrap').style.display = 'flex';
    document.getElementById('btn-start-discuss').style.display = 'block';
    this.showScreen('screen-game');
  },

  // --- НАЧАТЬ ОБСУЖДЕНИЕ (таймер) ---
  startDiscussion() {
    document.getElementById('btn-start-discuss').style.display = 'none';
    if (State.settings.timer > 0) {
      this.startTimer();
    }
  },

  // --- ПЕРЕЗАПУСТИТЬ ИГРУ (те же настройки) ---
  restartGame() {
    this.stopTimer();
    this.startGame();
  },

  // --- РАСКРЫТИЕ СЛОВА ---
  toggleRevealWord() {
    const el = document.getElementById('revealed-word');
    el.classList.toggle('hidden');
  },

  // ============================================================
  // ТАЙМЕР
  // ============================================================
  setupTimer(seconds) {
    State.timer.total     = seconds;
    State.timer.remaining = seconds;
    State.timer.running   = false;
    this.renderTimer();
    document.getElementById('timer-status').textContent = 'Нажми "Начать обсуждение"';
  },

  startTimer() {
    State.timer.running = true;
    document.getElementById('timer-status').textContent = 'Время идёт...';
    State.timer.interval = setInterval(() => this.tickTimer(), 1000);
  },

  tickTimer() {
    if (!State.timer.running) return;
    State.timer.remaining--;

    if (State.timer.remaining <= 0) {
      State.timer.remaining = 0;
      this.stopTimer();
      this.renderTimer();
      document.getElementById('timer-status').textContent = '⚠️ Время вышло!';
      this.playBeep();
      return;
    }

    this.renderTimer();

    const pct = State.timer.remaining / State.timer.total;
    const ring = document.querySelector('.timer-ring');
    ring.classList.toggle('timer-warn',   pct <= 0.5 && pct > 0.2);
    ring.classList.toggle('timer-danger', pct <= 0.2);
  },

  stopTimer() {
    clearInterval(State.timer.interval);
    State.timer.running = false;
  },

  renderTimer() {
    const { remaining, total } = State.timer;
    const mins = Math.floor(remaining / 60).toString().padStart(2, '0');
    const secs = (remaining % 60).toString().padStart(2, '0');
    document.getElementById('timer-text').textContent = `${mins}:${secs}`;

    // SVG прогресс (длина окружности r=54: 2π×54 ≈ 339.29)
    const circumference = 2 * Math.PI * 54;
    const offset = circumference * (1 - remaining / (total || 1));
    document.getElementById('timer-circle').style.strokeDashoffset = offset;
  },

  // --- Звуковой сигнал (Web Audio API) ---
  playBeep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const playTone = (freq, start, duration) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = freq;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.4, ctx.currentTime + start);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
        osc.start(ctx.currentTime + start);
        osc.stop(ctx.currentTime + start + duration);
      };
      playTone(880, 0,    0.3);
      playTone(660, 0.35, 0.3);
      playTone(440, 0.7,  0.5);
    } catch {}
  },

  // ============================================================
  // СТАТИСТИКА
  // ============================================================
  loadStats() {
    const saved = localStorage.getItem('spy_stats');
    if (saved) {
      try { Object.assign(State.stats, JSON.parse(saved)); } catch {}
    }
  },

  saveStats() {
    localStorage.setItem('spy_stats', JSON.stringify(State.stats));
  },

  updateStatsUI() {
    document.getElementById('stat-games').textContent = State.stats.games;
    document.getElementById('stat-spy-times').textContent = State.stats.spyTimes;
    const avg = State.stats.games > 0
      ? (State.stats.totalPlayers / State.stats.games).toFixed(1)
      : 0;
    document.getElementById('stat-avg-players').textContent = avg;
  },

  resetStats() {
    State.stats = { games: 0, spyTimes: 0, totalPlayers: 0 };
    this.saveStats();
    this.updateStatsUI();
    this.toast('Статистика сброшена');
  },

  // ============================================================
  // УТИЛИТЫ
  // ============================================================

  /** Перемешивание массива (Fisher-Yates) */
  shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  },

  /** Показать всплывающее уведомление */
  toast(msg, duration = 2500) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(this._toastTimeout);
    this._toastTimeout = setTimeout(() => t.classList.remove('show'), duration);
  }
};

// ============================================================
// ЗАПУСК
// ============================================================
document.addEventListener('DOMContentLoaded', () => App.init());
