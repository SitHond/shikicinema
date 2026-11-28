<!-- SITHOND PROJECT README -->

<div align="center">

<sub>SITHOND / PROJECTS</sub>

<br>

<img src="assets/logo.svg" width="96" alt="Логотип ShikiRIP Cinema">

# ShikiRIP Cinema

**Браузерное расширение, которое возвращает просмотр аниме онлайн на Shikimori.**

[![Release](https://img.shields.io/github/v/release/SitHond/shikicinema?style=flat-square&color=A39AF5&label=release)](https://github.com/SitHond/shikicinema/releases)
[![License](https://img.shields.io/github/license/SitHond/shikicinema?style=flat-square&color=A39AF5)](LICENSE)
[![Stars](https://img.shields.io/github/stars/SitHond/shikicinema?style=flat-square&color=A39AF5)](https://github.com/SitHond/shikicinema/stargazers)
![Status](https://img.shields.io/badge/status-active-6FAE83?style=flat-square)

<br>

[![Website](https://img.shields.io/badge/Website-sithond.com-14151B?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://sithond.com)
[![Discord](https://img.shields.io/badge/Join_Community-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/GdQ68QhWaB)
[![Download](https://img.shields.io/badge/Download-Releases-14151B?style=for-the-badge&logo=github&logoColor=white)](https://github.com/SitHond/shikicinema/releases/latest)

<br>

[Обзор](#обзор) ·
[Возможности](#возможности) ·
[Установка](#установка) ·
[FAQ](#faq) ·
[Privacy Policy](#privacy-policy) ·
[Сообщество](#сообщество)

[English](README.md) · [Русский](README.ru.md)

</div>

---

## Обзор

Форк Shikicinema: браузерное расширение, возвращающее возможность смотреть аниме онлайн на сайте [Shikimori](https://shikimori.rip), с поддержкой учёта просмотра и возможностью добавления видео.

> [!NOTE]
> Это форк проекта [`Smarthard/shikicinema`](https://github.com/Smarthard/shikicinema). Исходная лицензия BSD 2-Clause сохранена в [`LICENSE`](LICENSE); отдельная пометка о форке находится в [`FORK_NOTICE.md`](FORK_NOTICE.md).

<div align="center">

<img src="assets/screenshots/player.png" width="900" alt="Плеер на странице аниме">

<sub>Плеер на странице аниме в Shikimori</sub>

</div>

## Возможности

- **Плеер прямо на странице тайтла** в Shikimori и полноценный плеер в интерфейсе расширения.
- **Три архива видео**: собственный архив, перенесённый из дампа базы Shikimori, а также [Smarthard.net](https://smarthard.net) и [Kodik](https://kodik.biz) как дополнительные источники.
- **Учёт просмотра** — прогресс серий отправляется в ваш список на Shikimori.
- **Добавление видео** в основной архив пользователями, как это было раньше на Shikimori.
- **Озвучка, субтитры и оригинал** с выбором команды и плеера.
- **Настройки под себя**: язык, тема, домен Shikimori, фильтр доменов плееров, отображение типа видео.
- **Синхронизация между устройствами** через `storage.sync`, без запроса нового токена.

## Установка

### Загрузка

Если вы просто хотите воспользоваться аддоном:

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-14151B?style=for-the-badge&logo=googlechrome&logoColor=A39AF5)](https://chromewebstore.google.com/detail/lpimjpdjgfjjfpfmgbmdaembghofocdh?utm_source=item-share-cb)
[![Firefox Add-ons](https://img.shields.io/badge/Firefox_Add--ons-14151B?style=for-the-badge&logo=firefoxbrowser&logoColor=A39AF5)](https://addons.mozilla.org/ru/firefox/addon/shikirip-cinema)

Сборки также публикуются на странице [Releases](https://github.com/SitHond/shikicinema/releases/latest).

### Требования

Для тестирования из исходников понадобятся:

- [Node.js и npm](https://nodejs.org/)
- [Angular CLI](https://www.npmjs.com/package/@angular/cli)
- Ваш браузер

### Сборка из исходников

```bash
git clone https://github.com/SitHond/shikicinema.git
cd shikicinema
```

1. Установите зависимости: `npm run install-deps` или `npm install`.
2. Создайте `.env`: скопируйте `.env.example` в `.env` и заполните токены, которые нужны для вашей сборки. Для dev-запуска без авторизации можно оставить OAuth-поля пустыми.
3. Запустите dev-сервер: `npm start`. Он напрямую использует Angular dev server на `http://127.0.0.1:8100/`, потому что `ionic serve` на некоторых системах зависает на проверке connectivity.

Если нужна именно Ionic-обёртка, остался запасной вариант: `npm run start:ionic`.

Полезные команды:

- `npm run set-env` — сгенерировать `src/environments/environment.ts` и `environment.prod.ts` из `.env`;
- `npm run build` — development-сборка расширения;
- `npm run build:prod`, `npm run bundle` или `npm run release` — production-сборка расширения;
- `npm run watch` — сборка UI в watch-режиме.

Для полностью функциональной сборки используются переменные из `.env.example`: `KODIK_API_URI`, `KODIK_AUTH_TOKEN`, `SHIKIMORI_API_URI`, `SHIKIMORI_FALLBACK_API_URI`, `SHIKIMORI_CLIENT_ID`, `SHIKIMORI_CLIENT_SECRET`, `SHIKIMORI_REDIRECT_URI`, `SHIKIMORI_EPISODE_NOTIFICATION_TOKEN`, `SMARTHARD_API_URI`, `SMARTHARD_FALLBACK_API_URI`, `SMARTHARD_CLIENT_ID`, `SMARTHARD_CLIENT_SECRET`, `SITHOND_API_URI`, `SITHOND_CLIENT_ID`, `SITHOND_CLIENT_SECRET`, `PLATFORM_TARGET`.

Для OAuth-приложения Shikimori в UI настроек укажите Redirect URI: `urn:ietf:wg:oauth:2.0:oob`. Такое же значение должно быть в `.env` в `SHIKIMORI_REDIRECT_URI`.

### Загрузка временного плагина в Chrome

1. Перейдите на страницу `chrome://extensions`.
2. Включите режим разработчика.
3. Нажмите «Загрузить распакованное расширение…».
4. Выберите директорию `shikirip-cinema`.

Готово, можно проверять работу.

### Локальный сервер загрузки

Для разработки можно поднять совместимый локальный сервер архива видео:

```sh
npm run server:upload
```

По умолчанию он слушает `http://127.0.0.1:8787` и хранит записи в `data/shikivideos.json`. Чтобы запустить фронт и сервер вместе:

```sh
npm run dev:with-upload
```

Для локального сервера в `.env` используйте:

```env
SITHOND_API_URI=http://127.0.0.1:8787
SITHOND_CLIENT_ID=local-dev
SITHOND_CLIENT_SECRET=local-dev
```

Поддерживаемые endpoint'ы: `PUT /oauth/token`, `GET /api/shikivideos/:animeId`, `GET /api/shikivideos/search`, `POST /api/shikivideos`.

## Использование

<div align="center">

<img src="assets/screenshots/settings.png" width="900" alt="Настройки расширения">

<sub>Настройки расширения: язык, тема, домен Shikimori, фильтр доменов</sub>

</div>

## FAQ

### Почему стоит пользоваться именно Shikicinema

Shikicinema имеет собственный архив видеозаписей, бережно перенесённый из дампа базы Shikimori. Основной архив хранит огромное количество видео, как для старых, так и для новых, ещё выходящих аниме. Основной архив пользователи могут пополнять новыми видео самостоятельно так же, как это было раньше.

Также ShikiRIP Cinema использует базу [Smarthard.net](https://smarthard.net) и [Kodik](https://kodik.biz) как дополнительные источники. База Kodik обновляется самостоятельно и независимо, чем и удобна, например, для просмотра онгоингов.

### Недостатки Shikicinema

У Shikicinema всё ещё есть проблемы с интеграцией базы Kodik — в некоторых ситуациях путаются сезоны для аниме. Разработчики Kodik пообещали внести необходимые изменения, чтобы такого не происходило. До тех пор всё ещё лучшим вариантом остаётся основной архив, который страдает от отсутствия стабильного обновления для онгоингов, что могли бы исправить боты, которые раньше использовались для обновления базы Шикимори.

Переписать ботов под ShikiRIP Cinema (а точнее, под сервер архива видео) не должно быть большой проблемой, поэтому, если вы знаете людей, которые занимались загрузкой видео, можете обратить их внимание на этот проект. Буду очень признателен.

### Куда загружаются видео

На основной сервер проекта: [sithond.com](https://sithond.com).

### Какие видео можно загружать

Те, что относятся к выбранному тайтлу, т. е. содержат видео с озвучкой, субтитрами или оригиналом. Помните, что у всех есть разные ограничения по доступным сайтам. Например, Smotretanime полностью перешёл на платную основу, а Myvi, как оказалось, недавно был заблокирован РКН. Лучшим из вариантов до сих пор остаются Sibnet и YouTube.

### Загрузки с рейтингом Rx

Запретов нет, лишь бы только тайтл имел страницу на Шикимори.

### Какая информация хранится на сервере о пользователях

Прочтите [Privacy Policy](#privacy-policy).

### API для получения списка видео

[Документация](https://api.sithond.com/). Пользоваться можно свободно.

### Получение OAuth2 доступа

Вам в любом случае понадобится аккаунт на нашем сервере, поэтому сначала стоит связаться с нами по почте (указана в футере).

## Дисклеймер

Может содержать материалы 18+.

## Для правообладателей

ShikiRIP Cinema и сайт sithond.com не располагают физическими (или какими-либо другими) копиями предоставляемых видеоматериалов, а лишь являются агрегаторами ссылок из открытых источников, предназначенных для домашнего ознакомительного просмотра. Если вы являетесь правообладателем или его официальным представителем и нашли материалы, нарушающие ваши авторские права, пожалуйста, обратитесь на почтовый ящик fms@shond.ru с приложением заверенных копий документов, подтверждающих ваши права.

## Privacy Policy

- ShikiRIP Cinema **НЕ** собирает информацию о пользователе или его действиях;
- ShikiRIP Cinema может собирать информацию о функционировании плеера для статистики **ТОЛЬКО С РАЗРЕШЕНИЯ** пользователя;
- ShikiRIP Cinema **НЕ** передаёт информацию о пользователях или его действиях сторонним ресурсам;
- В ShikiRIP Cinema используются три архива видео: [основной](https://sithond.com), [Smarthard.net](https://smarthard.net) и база [Kodik](https://kodik.biz);
  - основной архив (sithond.com) является собственностью разработчика ShikiRIP Cinema;
  - Smarthard.net является дополнительным архивом стороннего разработчика;
  - база Kodik является сторонним ресурсом;
- Для загрузки видео в основной архив используется ID пользователя с сайта Шикимори для предотвращения случаев недобросовестного использования данной возможности;
- Для удобства пользователя при работе с нескольких устройств используется браузерное API `storage.sync`, позволяющее синхронизироваться с Шикимори без запроса нового токена доступа;
- На устройстве пользователя хранится информация о просмотрах серий для автоматического учёта его предпочтений;
- Пользовательские запросы к Шикимори или к архивам видео используют шифрование посредством HTTPS-соединения.

## Технологии

![Angular](https://img.shields.io/badge/Angular-14151B?style=flat-square&logo=angular&logoColor=A39AF5)
![Ionic](https://img.shields.io/badge/Ionic-14151B?style=flat-square&logo=ionic&logoColor=A39AF5)
![TypeScript](https://img.shields.io/badge/TypeScript-14151B?style=flat-square&logo=typescript&logoColor=A39AF5)
![Chrome](https://img.shields.io/badge/Chrome-14151B?style=flat-square&logo=googlechrome&logoColor=A39AF5)
![Firefox](https://img.shields.io/badge/Firefox-14151B?style=flat-square&logo=firefoxbrowser&logoColor=A39AF5)

## Сообщество

<div align="center">

### SitHond Community

**All projects. One community.**

Единое сообщество всех проектов SitHond:
экспериментов, программ и игр.

Обсуждайте разработку, предлагайте идеи,
получайте помощь, делитесь отзывами и следите за релизами.

[![Join Discord](https://img.shields.io/badge/Join_the_Community-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/GdQ68QhWaB)

[Сайт](https://sithond.com) ·
[GitHub](https://github.com/SitHond) ·
[Discord](https://discord.gg/GdQ68QhWaB)

</div>

## Участие в разработке

Предложения, отчёты об ошибках и pull request'ы приветствуются.

- Сообщайте об ошибках через [GitHub Issues](https://github.com/SitHond/shikicinema/issues).
- Обсуждайте идеи в Discord-сообществе.
- Присылайте pull request'ы с улучшениями.

## Лицензия

BSD 2-Clause — см. файл [LICENSE](LICENSE). Это форк [`Smarthard/shikicinema`](https://github.com/Smarthard/shikicinema), подробности в [FORK_NOTICE.md](FORK_NOTICE.md).

---

<div align="center">

<sub>PART OF THE SITHOND ECOSYSTEM</sub>

### sithond.

**Simple by design. Built with curiosity.**

[Сайт](https://sithond.com) ·
[GitHub](https://github.com/SitHond) ·
[Discord](https://discord.gg/GdQ68QhWaB)

<sub>Made with curiosity by SitHond.</sub>

</div>
