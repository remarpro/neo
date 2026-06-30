# Neo Project: Web Calculator Prototype Brief

Дата: 2026-05-12
Источник: `_Прайс Eur USA.xlsx`

## Задача калькулятора

Сделать на сайте Neo Project интерактивный калькулятор, который помогает SMB-клиенту быстро собрать примерный пакет услуг вокруг бизнеса: маркетинг, продвижение, CRM, телефония, лендинг и домен.

Калькулятор должен не выглядеть как сухая таблица сметы, а ощущаться как понятный конфигуратор бизнес-инфраструктуры:

> Вы выбираете, что нужно вашему бизнесу. Neo Project собирает систему вокруг.

Важно: часть данных в Excel относится к себестоимости продукта, особенно CRM, телефония и лендинг. В публичном интерфейсе не использовать слово `COGS` и не показывать внутреннюю механику как финальный прайс. Для прототипа использовать формулировки `примерная оценка`, `от`, `ориентировочная стоимость`, `на основе выбранной конфигурации`.

## Основные блоки услуг

### 1. Маркетинг и SMM

#### Контент

| Услуга | Единица | Цена из Excel |
|---|---:|---:|
| Копирайтинг, 8 постов | пакет | 115 |
| Копирайтинг экспертных текстов, 5 постов | пакет | 115 |
| Тексты для Reddit | пакет | 35 |
| Добавление плашек и текста дизайнером, 5 постов | пакет | 60 |
| Motion-дизайн, 1 пост | штука | 60 |
| Отбор фотографий из архивов клиента и составление визуала | пакет | 85 |
| Отбор и приобретение изображений с фотостоков, до 10 изображений | пакет | 50 |
| Простые stories, 40 штук | пакет | 95 |
| Информативные stories, 10 штук | пакет | 72 |
| Интерактивные stories, 10 штук | пакет | 72 |

#### Фото и видео

| Услуга | Единица | Цена из Excel |
|---|---:|---:|
| Работа фотографа на выездной фотосъемке, до 3 часов | съемка | 250 |
| Выезд фотографа на контентную съемку | час | 75 |
| Подбор моделей и съемочных участников | услуга | 55 |
| Гонорары моделей | час | 30 |
| Мейкап и прически | услуга | 35 |
| Подбор и приобретение реквизита | услуга | 25 |
| Скаутинг локаций для съемки | услуга | 30 |
| Аренда съемочной локации или студии | час | 80 |
| Предметная фотосъемка | час | 87 |
| Подготовка сценариев для видеороликов | услуга | 50 |
| Монтаж Reels | штука | 35 |
| Съемка коротких видео на телефон под stories | услуга | 60 |
| Транспортные расходы на съемку | услуга | 20 |
| Продюссирование съемок | коэффициент/процент | 0.1 |

#### Продвижение

| Услуга | Единица | Цена из Excel |
|---|---:|---:|
| Настройка и ведение Google Ads | месяц/пакет | 1000 |
| Настройка и ведение таргетированной рекламы: Facebook, Instagram, TikTok | месяц/пакет | 500 |
| Настройка и ведение таргетированной рекламы: VK, OK, Mail.ru | месяц/пакет | 350 |
| Авито: обновление объявлений и продвижение | месяц/пакет | 350 |
| Работа с лидерами мнений, бюджет отдельно | 1 лидер мнений | 50 |

#### Репутация и администрирование

| Услуга | Единица | Цена из Excel |
|---|---:|---:|
| Публикация отзывов на площадке по запросу, 10 штук | пакет | 200 |
| Администрирование отзывов, обратная связь | месяц/пакет | 170 |
| Администрирование Продокторов, Докту, СберЗдоровье | месяц/пакет | 200 |
| Ответы на комментарии и директ | месяц/пакет | 50 |
| Администрирование проекта | месяц/пакет | 170 |

#### Разовые услуги и запуск

| Услуга | Единица | Цена из Excel |
|---|---:|---:|
| Создание сайта | проект | 300 |
| Разработка визуального стиля аккаунта | проект | 170 |
| Составление облака хештегов | проект | 110 |
| Разработка SMM-стратегии | проект | 330 |
| Оформление карточек Google | проект | 250 |
| Создание и наполнение закрепленных stories, оформление аккаунтов | проект | 110 |

### 2. CRM

Из Excel:

| Параметр | Значение |
|---|---:|
| CRM-платформа | monday CRM Pro |
| Цена за пользователя в месяц | 28 USD |
| Минимальное количество пользователей | 3 |
| Базовый срок расчета | 6 месяцев |
| Базовая настройка CRM | 8 часов |
| Дополнительная настройка на пользователя | 0.1 часа |
| Опциональная миграция из Excel | 8 часов |
| Ставка внедрения | 50 USD/час |
| Легкая поддержка CRM | 4 часа/месяц + 0.03 часа на пользователя в месяц |
| Ставка поддержки | 40 USD/час |

Пользовательские настройки для калькулятора:

- количество CRM-пользователей;
- нужна ли миграция из Excel;
- нужен ли лендинг вместе с CRM;
- нужен ли домен.

### 3. Телефония

Из Excel:

| Параметр | Значение |
|---|---:|
| Телефония | CloudTalk Essential |
| Цена за пользователя в месяц | 29 USD |
| Минимальное количество пользователей | 1 |
| Номер США, ежемесячно | 7.0782 USD |
| Активация номера США | 0 USD |
| Porting request fee | 35.391 USD |
| Porting fee per number | 2.3594 USD |
| Базовая настройка телефонии | 6 часов |
| Дополнительная настройка на пользователя | 0.1 часа |
| Настройка на номер | 0.5 часа |
| Администрирование porting-запроса | 2 часа на batch |
| Обработка porting на номер | 0.2 часа на номер |
| Легкая поддержка телефонии | 2 часа/месяц + 0.02 часа на пользователя + 0.03 часа на номер |

Пользовательские настройки для калькулятора:

- включить телефонию;
- количество пользователей телефонии;
- количество телефонных номеров;
- нужен ли перенос номеров;
- количество porting-запросов/batches.

### 4. Лендинг и домен

Из Excel:

| Пакет | Без домена, в месяц | С доменом, в месяц |
|---|---:|---:|
| Лендинг для пакета CRM only | 60.5495 USD | 62.2153 USD |
| Лендинг для пакета CRM + telephony | 73.8828 USD | 75.5487 USD |

Внутренние assumptions:

| Параметр | Значение |
|---|---:|
| Срок расчета | 6 месяцев |
| Ставка | 40 USD/час |
| Reusable template + form setup | 2 часа |
| База амортизации шаблона | 20 клиентов |
| Client-specific design/build | 5 часов |
| Integration hours, CRM only | 3 часа |
| Integration hours, CRM + telephony | 5 часов |
| Support hours per month per client | 0.15 |
| Hostinger Business renewal | 10.99 USD/месяц |
| Clients on shared hosting plan | 20 |
| Domain annual renewal | 19.99 USD/год |

Пользовательские настройки:

- нужен ли лендинг;
- нужен ли домен;
- пакет зависит от того, включена ли телефония.

## Рекомендуемая структура веб-калькулятора

### Первый экран калькулятора

Калькулятор должен открываться сразу как рабочий интерфейс, без длинной маркетинговой заставки.

Верхняя строка:

- название: `Neo Project Calculator`;
- короткая подпись: `Соберите примерный пакет маркетинга, CRM, телефонии и веб-инфраструктуры`;
- переключатель валюты можно заложить в дизайн, но в прототипе основной расчет вести в USD;
- CTA: `Получить точную смету`.

Основной layout:

- слева или сверху: конфигуратор услуг;
- справа на desktop: sticky summary с итогом;
- на mobile: sticky bottom bar с итогом и кнопкой раскрытия деталей.

### Шаг 1. Размер бизнеса

Поля:

- количество сотрудников: slider/input, диапазон 0-200;
- количество CRM-пользователей: stepper/input;
- количество пользователей телефонии: stepper/input;
- количество телефонных номеров: stepper/input.

Логика:

- CRM minimum seats = 3;
- telephony minimum seats = 1, если телефония включена;
- если CRM-пользователей 40+, показывать бейдж `custom quote`.

### Шаг 2. Выбор модулей

Сделать как набор module cards с toggle:

1. `Marketing & SMM`
   - контент;
   - съемки;
   - продвижение;
   - репутация;
   - запуск.

2. `CRM`
   - monday CRM;
   - внедрение;
   - поддержка;
   - миграция из Excel.

3. `Telephony`
   - CloudTalk;
   - пользователи;
   - номера;
   - porting.

4. `Landing`
   - лендинг;
   - интеграция с CRM;
   - домен;
   - хостинг и поддержка.

### Шаг 3. Детальная настройка услуг

Для Marketing & SMM использовать каталог услуг с группами:

- Content;
- Photo & Video;
- Promotion;
- Reputation;
- One-time Launch.

Каждая услуга:

- чекбокс включения;
- название;
- короткое описание или единица;
- quantity stepper;
- цена за единицу;
- subtotal.

Для CRM:

- toggle `CRM included`;
- input `CRM users`;
- toggle `Excel migration`;
- readonly assumptions: `monday CRM Pro`, `$28/user/month`, `minimum 3 seats`.

Для телефонии:

- toggle `Telephony included`;
- input `Telephony users`;
- input `US phone numbers`;
- toggle `Number porting`;
- input `Porting batches`, активен только если включен porting.

Для лендинга:

- toggle `Landing included`;
- toggle `Domain included`;
- readonly package type: `CRM only` или `CRM + telephony`;
- показывать monthly add-on estimate.

### Шаг 4. Итог

Sticky summary должен показывать:

- `Monthly estimate`;
- `One-time setup`;
- `6-month estimate`;
- выбранные модули;
- количество пользователей;
- дисклеймер: `Финальная стоимость зависит от объема работ, рекламного бюджета, интеграций и выбранных платформ`.

Не показывать:

- `COGS`;
- внутреннюю амортизацию;
- внутренние support hours как себестоимость;
- слово `себестоимость`.

## Расчетная логика для прототипа

Прототип может считать упрощенно, но должен быть связан с данными из Excel.

### Marketing & SMM

```text
serviceSubtotal = quantity * unitPrice
marketingMonthly = sum(selected recurring marketing services)
marketingOneTime = sum(selected launch/project services)
```

Разделить услуги на:

- recurring monthly: контент, продвижение, репутация, администрирование;
- one-time/project: стратегия, запуск, визуальный стиль, сайт, оформление карточек, съемки.

### CRM

```text
crmBilledSeats = max(crmUsers, 3)
crmLicenseMonthly = crmBilledSeats * 28
crmSetupHours = 8 + crmUsers * 0.1 + (excelMigration ? 8 : 0)
crmSetupCost = crmSetupHours * 50
crmSupportMonthly = (4 + crmUsers * 0.03) * 40
crmMonthlyEstimate = crmLicenseMonthly + crmSupportMonthly
```

### Telephony

```text
telephonyBilledSeats = telephonyEnabled ? max(telephonyUsers, 1) : 0
telephonyLicenseMonthly = telephonyBilledSeats * 29
phoneNumbersMonthly = phoneNumbers * 7.0782
portingFees = portingEnabled ? portingBatches * 35.391 + phoneNumbers * 2.3594 : 0
telephonySetupHours = 6 + telephonyUsers * 0.1 + phoneNumbers * 0.5 + (portingEnabled ? portingBatches * 2 + phoneNumbers * 0.2 : 0)
telephonySetupCost = telephonySetupHours * 50 + portingFees
telephonySupportMonthly = (2 + telephonyUsers * 0.02 + phoneNumbers * 0.03) * 40
telephonyMonthlyEstimate = telephonyLicenseMonthly + phoneNumbersMonthly + telephonySupportMonthly
```

### Landing

```text
if landingEnabled and telephonyEnabled and domainEnabled:
  landingMonthly = 75.5487
if landingEnabled and telephonyEnabled and !domainEnabled:
  landingMonthly = 73.8828
if landingEnabled and !telephonyEnabled and domainEnabled:
  landingMonthly = 62.2153
if landingEnabled and !telephonyEnabled and !domainEnabled:
  landingMonthly = 60.5495
if !landingEnabled:
  landingMonthly = 0
```

### Total

```text
monthlyEstimate = marketingMonthly + crmMonthlyEstimate + telephonyMonthlyEstimate + landingMonthly
oneTimeSetup = marketingOneTime + crmSetupCost + telephonySetupCost
sixMonthEstimate = monthlyEstimate * 6 + oneTimeSetup
```

## UX и визуальное направление

Тон: футуристичный, дружелюбный, экспертный.

Визуально:

- чистый B2B SaaS-интерфейс;
- плотная, но не перегруженная компоновка;
- module cards с ясными состояниями `selected`, `recommended`, `custom quote`;
- аккуратные sliders, steppers, toggles и checkboxes;
- live summary без перезагрузки;
- не делать лендинг с огромным hero вместо инструмента;
- первый экран должен сразу давать возможность считать пакет.

Цветовое ощущение:

- технологично, но не холодно;
- можно использовать темный/графитовый фон с контрастными светлыми панелями или светлый интерфейс с темными акцентами;
- избегать однотонной фиолетовой или синей заливки всего интерфейса;
- акцентный цвет использовать точечно для выбранных модулей, итогов и CTA.

Компоненты:

- segmented control для переключения `Monthly / 6 months`;
- toggles для модулей;
- steppers для количества;
- sliders для размера команды;
- expandable groups для длинного списка marketing services;
- sticky estimate panel;
- CTA button `Получить точную смету`;
- secondary action `Сохранить конфигурацию`.

## Состояния интерфейса

1. Empty state
   - выбран базовый CRM-пакет или ничего не выбрано;
   - summary показывает `Начните с выбора модулей`.

2. Normal configured state
   - пользователь выбрал несколько модулей;
   - итог обновляется в реальном времени.

3. Custom quote state
   - CRM users >= 40;
   - сложная конфигурация с большим количеством номеров или услуг;
   - показывать бейдж `Нужна точная смета`.

4. Mobile state
   - каталог идет одним столбцом;
   - итог закреплен снизу;
   - детали раскрываются bottom sheet.

## Готовый промпт для системы веб-прототипирования

Создай интерактивный веб-прототип калькулятора для продукта Neo Project. Это B2B SaaS/productized service для SMB-компаний 0-200 человек. Калькулятор помогает собрать пакет услуг вокруг бизнеса: маркетинг и SMM, продвижение, CRM, телефония, лендинг и домен.

Первый экран должен быть сразу рабочим калькулятором, а не маркетинговой посадочной страницей. Сделай чистый футуристичный, дружелюбный и экспертный интерфейс. Основная зона - конфигуратор модулей и услуг, справа на desktop - sticky summary с итоговой стоимостью, на mobile - sticky bottom summary.

Добавь модули: Marketing & SMM, CRM, Telephony, Landing. Каждый модуль выбирается toggle/card. Для Marketing & SMM сделай раскрываемый каталог услуг с группами Content, Photo & Video, Promotion, Reputation, One-time Launch. У каждой услуги должны быть checkbox, quantity stepper, unit price и subtotal. Для CRM добавь поля CRM users, Excel migration toggle, monday CRM Pro, $28/user/month, minimum 3 seats. Для Telephony добавь telephony users, US phone numbers, number porting toggle, porting batches, CloudTalk Essential, $29/user/month. Для Landing добавь landing toggle, domain toggle, package type CRM only или CRM + telephony.

Summary должен показывать Monthly estimate, One-time setup, 6-month estimate, selected modules и дисклеймер: "Финальная стоимость зависит от объема работ, рекламного бюджета, интеграций и выбранных платформ." Не используй слово COGS и не показывай внутреннюю себестоимость.

Используй эти примерные услуги и цены для каталога:

- Копирайтинг, 8 постов: 115
- Экспертные тексты, 5 постов: 115
- Тексты для Reddit: 35
- Дизайн-плашки для 5 постов: 60
- Motion-дизайн, 1 пост: 60
- Отбор фото из архивов клиента: 85
- Stock images, до 10: 50
- Simple stories, 40: 95
- Informative stories, 10: 72
- Interactive stories, 10: 72
- Фотограф до 3 часов: 250
- Фотограф, 1 час: 75
- Мейкап и прически: 35
- Локация/студия, 1 час: 80
- Предметная фотосъемка, 1 час: 87
- Сценарии для видео: 50
- Монтаж Reels: 35
- Google Ads setup/management: 1000
- Target ads Facebook/Instagram/TikTok: 500
- VK/OK/Mail.ru ads: 350
- Avito продвижение: 350
- Influencer work, per creator: 50
- Публикация отзывов, 10: 200
- Администрирование отзывов: 170
- Ответы на комментарии и директ: 50
- Администрирование проекта: 170
- Создание сайта: 300
- Визуальный стиль аккаунта: 170
- SMM-стратегия: 330
- Оформление карточек Google: 250
- Highlights/account setup: 110

Расчетная логика:

- marketing line subtotal = quantity * unit price;
- CRM monthly = max(CRM users, 3) * 28 + (4 + CRM users * 0.03) * 40;
- CRM setup = (8 + CRM users * 0.1 + (Excel migration ? 8 : 0)) * 50;
- Telephony monthly = telephony enabled ? max(telephony users, 1) * 29 + phone numbers * 7.0782 + (2 + telephony users * 0.02 + phone numbers * 0.03) * 40 : 0;
- Telephony setup = telephony enabled ? (6 + telephony users * 0.1 + phone numbers * 0.5) * 50 + optional porting fees : 0;
- Landing monthly = 60.55 CRM only without domain, 62.22 CRM only with domain, 73.88 CRM + telephony without domain, 75.55 CRM + telephony with domain;
- 6-month estimate = monthly estimate * 6 + one-time setup.

Сделай интерфейс responsive, с понятными selected states, recommended badges, custom quote state для CRM users >= 40 и кнопкой "Получить точную смету".
