/**
 * Русский (Russian).
 *
 * Four plural forms: `_one` (1, 21, 31…), `_few` (2 to 4, 22 to 24…), `_many`
 * (0, 5 to 20…) and `_other`, which Intl.PluralRules picks between. Anything
 * missing here falls back to en.js.
 */
export default {
  /* ---- Shared words ---- */
  "common.allFiles": "Все файлы",
  "common.apply": "Применить",
  "common.cancel": "Отмена",
  "common.change": "Изменить",
  "common.changeEllipsis": "Изменить…",
  "common.clear": "Очистить",
  "common.close": "Закрыть",
  "common.filter": "Фильтр",
  "common.filtered": "Отфильтровано.",
  "common.keepCurrentColors": "Ничего (оставить текущие цвета)",
  "common.left": "Слева",
  "common.loading": "Загрузка…",
  "common.noFilterMatches": "Ничего не подходит под эти фильтры.",
  "common.noMatches": "Ничего не найдено по запросу «{query}»",
  "common.noMatchesTitle": "Ничего не найдено",
  "common.off": "Выключено",
  "common.remove": "Удалить",
  "common.reset": "Сбросить",
  "common.right": "Справа",
  "common.save": "Сохранить",
  "common.saveAndApply": "Сохранить и применить",
  "common.startFrom": "Взять за основу",
  "common.working": "Выполняется…",

  /* ---- Sidebar ---- */
  "nav.hosts": "Хосты",
  "nav.keychain": "Ключи",
  "nav.proxies": "Прокси",
  "nav.snippets": "Сниппеты",
  "nav.bookmarks": "Закладки путей",
  "nav.logs": "Журнал",
  "nav.settings": "Настройки",

  /* ---- Hosts ---- */
  "hosts.count_one": "{count} хост",
  "hosts.count_few": "{count} хоста",
  "hosts.count_many": "{count} хостов",
  "hosts.count_other": "{count} хоста",
  "hosts.folderCount_one": "{count} папка",
  "hosts.folderCount_few": "{count} папки",
  "hosts.folderCount_many": "{count} папок",
  "hosts.folderCount_other": "{count} папки",
  "hosts.empty": "Хостов пока нет",
  "hosts.emptyNote": "Добавьте сервер, чтобы начать.",
  "hosts.emptyFolder": "Здесь пока пусто",
  "hosts.layout": "Вид карточек",
  "hosts.newFolder": "Новая папка",
  "hosts.newHost": "Новый хост",
  "hosts.search": "Поиск по хостам",
  "hosts.viewGrid": "Сетка",
  "hosts.viewList": "Список",

  "hosts.editor.titleNew": "Новый хост",
  "hosts.editor.titleEdit": "Изменить хост",
  "hosts.editor.subtitle":
    "Куда подключаться, как входить и что делать после входа.",
  "hosts.editor.thisHostIs": "Этот хост —",
  "hosts.kind.ssh": "SSH",
  "hosts.kind.telnet": "Telnet",
  "hosts.kind.serial": "Последовательный порт",
  "hosts.kind.desktop": "Рабочий стол",
  "hosts.kind.ipmi": "IPMI",
  "hosts.editor.telnetWarning":
    "Telnet не шифруется. Всё, что по нему передаётся, включая ввод на экране входа, может прочитать любой на пути. Используйте только для устройств, у которых нет ничего лучше.",
  "hosts.editor.hostname": "Имя хоста / IP",
  "hosts.editor.hostnameDesktopHint":
    "Где находится рабочий стол. Используется, если в разделе «Рабочий стол» ниже не указан другой адрес.",
  "hosts.editor.desktopAddressHint": "Где находится рабочий стол.",
  "hosts.editor.hostnameIpmiHint":
    "Где находится контроллер управления. Используется, если в разделе IPMI ниже не указан другой адрес.",
  "hosts.editor.port": "Порт",
  "hosts.editor.username": "Имя пользователя",
  "hosts.editor.authMethod": "Способ входа",
  "hosts.editor.auth.password": "Пароль",
  "hosts.editor.auth.passwordHint": "Отправить сохранённый пароль",
  "hosts.editor.auth.keychain": "Связка ключей",
  "hosts.editor.auth.keychainHint": "Использовать ключ из связки приложения",
  "hosts.editor.auth.key": "Ключ",
  "hosts.editor.auth.keyHint": "Вставить закрытый ключ только для этого хоста",
  "hosts.editor.auth.agent": "Агент",
  "hosts.editor.auth.agentHint": "Использовать ключи из SSH-агента",
  "hosts.editor.sshKey": "SSH-ключ",
  "hosts.editor.noKeysInKeychain":
    "SSH-ключей нет. Сначала добавьте их на странице «Связка ключей».",
  "hosts.editor.selectKey": "Выберите ключ…",
  "hosts.editor.password": "Пароль",
  "hosts.editor.passwordPlaceholderStored":
    "Сохранён, оставьте пустым, чтобы не менять",
  "hosts.editor.passwordPlaceholder": "••••••••",
  "hosts.editor.showPassword": "Показать пароль",
  "hosts.editor.hidePassword": "Скрыть пароль",
  "hosts.editor.storedPasswordHint": "Для этого хоста сохранён пароль.",
  "hosts.editor.privateKey": "Закрытый ключ",
  "hosts.editor.privateKeyPlaceholderStored":
    "Сохранён, оставьте пустым, чтобы не менять",
  "hosts.editor.privateKeyPlaceholder": "-----BEGIN OPENSSH PRIVATE KEY-----…",
  "hosts.editor.storedPrivateKeyHint":
    "Для этого хоста сохранён закрытый ключ.",
  "hosts.editor.keyPassphrase": "Фраза ключа",
  "hosts.editor.keyPassphrasePlaceholder":
    "Оставьте пустым, если у ключа нет фразы",
  "hosts.editor.chooseKeyFile": "Выбрать файл ключа…",
  "hosts.editor.optional": "Необязательно",
  "hosts.editor.disclosure.nameAndTags": "Имя и метки",
  "hosts.editor.displayName": "Отображаемое имя",
  "hosts.editor.displayNameHint":
    "Если пусто, хост показывается как имя хоста / IP.",
  "hosts.editor.displayNamePlaceholder": "например, Production Server",
  "hosts.editor.tags": "Метки",
  "hosts.editor.tagsHint":
    "Метки не зависят от папок: хост лежит в одной папке и может иметь сколько угодно меток.",
  "hosts.editor.disclosure.connectThrough": "Подключаться через",
  "hosts.editor.connectDirectly": "Подключаться напрямую",
  "hosts.editor.jumpHintWith":
    "Сначала набор на этот хост; целевой затем достигается по каналу на нём. Сессия внутри остаётся зашифрованной от конца до конца, поэтому релей несёт байты, которые не может прочитать.",
  "hosts.editor.jumpHintWithout":
    "Для хоста, до которого с этой машины нет маршрута, укажите бастион, у которого он есть.",
  "hosts.editor.disclosure.proxies": "Прокси",
  "hosts.editor.proxyHintWith":
    "Сокет открывается через прокси, которому поручается достичь адреса выше. Всё, что несёт сессия, идёт внутри него: файлы, проброс портов и напрямую набранный рабочий стол.",
  "hosts.editor.proxyHintWithout":
    "Для сети, доступной только через SOCKS или HTTP-прокси. Сохранённые прокси управляются на странице «Прокси».",
  "hosts.editor.noProxiesSaved":
    "Прокси не сохранены. Сначала добавьте один на странице «Прокси».",
  "hosts.editor.dialStraightOut": "Набирать напрямую",
  "hosts.editor.proxyJumpNote":
    "Доступ через {jump}; единственное исходящее соединение с этой машины — к {jump}, поэтому его собственный прокси и открывает его. Прокси, выбранный здесь, используется, когда этот хост набирается без релея.",
  "hosts.editor.disclosure.runOnConnect": "Выполнить при подключении",
  "hosts.editor.initHintSsh":
    "Отправляется в оболочку сразу после открытия и снова после переподключения. Одна команда на строку.",
  "hosts.editor.initHintOther":
    "Отправляется в момент открытия сессии, ничего не ожидая. Здесь нет определения приглашения, поэтому на устройстве с экраном входа это будет набрано на нём.",
  "hosts.editor.initPlaceholderSsh": "cd /srv/app && tmux attach",
  "hosts.editor.initPlaceholderOther": "terminal length 0",
  "hosts.editor.disclosure.monitoring": "Мониторинг",
  "hosts.editor.watchThisHost": "Следить за этим хостом",
  "hosts.editor.watchDesc":
    "Пока приложение открыто, по таймеру проверять, что здесь ещё кто-то отвечает. Хост, который перестал отвечать, поднимает уведомление один раз, а его карточка помечается, пока он не вернётся.",
  "hosts.editor.checkPort": "Порт проверки",
  "hosts.editor.checkPortHint":
    "Укажите, чтобы следить за чем-то другим на той же машине — веб-сервером или базой, а не за портом входа этого хоста.",
  "hosts.editor.checkPortHintDefault":
    "Если пусто, хост проверяется на том порту, по которому к нему подключаются.",
  "hosts.editor.checkPortHintDefaultOn":
    "Если пусто, хост проверяется на порту {port}, по которому к нему подключаются.",
  "hosts.editor.monitorSummary": "Под наблюдением",
  "hosts.editor.monitorSummaryWithPort": "Под наблюдением на порту {port}",
  "hosts.editor.advancedSummary": "Разрешены устаревшие алгоритмы",
  "hosts.editor.desktopRdp": "RDP",
  "hosts.editor.desktopVnc": "VNC",
  "hosts.editor.bmcSameHost": "Тот же, что у хоста",
  "hosts.editor.aJumpHost": "прыжковый хост",
  "hosts.editor.monitoringOffForApp":
    "Мониторинг для приложения выключен, поэтому этот хост будет настроен, но пока не проверяться.",
  "hosts.editor.turnItOn": "Включить",
  "hosts.editor.disclosure.portForwarding": "Проброс портов",
  "hosts.editor.disclosure.remoteDesktop": "Удалённый рабочий стол",
  "hosts.editor.disclosure.ipmi": "IPMI",
  "hosts.editor.disclosure.advanced": "Дополнительно",
  "hosts.editor.allowLegacy": "Разрешить устаревшие алгоритмы",
  "hosts.editor.allowLegacyDesc":
    "Включает SHA-1, CBC и 3DES для старых серверов. Ослабляет соединение — оставляйте выключенным, пока рукопожатие не начнёт сбоить.",
  "hosts.editor.cancel": "Отмена",
  "hosts.editor.save": "Сохранить хост",
  "hosts.editor.create": "Создать хост",

  /* ---- Keychain ---- */
  "keychain.count_one": "{count} ключ",
  "keychain.count_few": "{count} ключа",
  "keychain.count_many": "{count} ключей",
  "keychain.count_other": "{count} ключа",
  "keychain.empty": "Ключей пока нет",
  "keychain.emptyNote": "Создайте или импортируйте ключ, чтобы начать.",
  "keychain.helloAdd": "Добавить ключ Windows Hello, хранящийся в TPM этого ПК",
  "keychain.helloWaiting": "Ожидание Windows Hello…",
  "keychain.import":
    "Импортировать существующий ключ из файла или вставить текстом",
  "keychain.newKey": "Новый ключ",
  "keychain.search": "Поиск по ключам",
  "keychain.editor.titleHello": "Ключ Windows Hello",
  "keychain.editor.titleEdit": "Изменить SSH-ключ",
  "keychain.editor.titleGenerate": "Создать SSH-ключ",
  "keychain.editor.titleImport": "Импортировать SSH-ключ",
  "keychain.editor.subtitleHello":
    "Закрытый ключ находится в TPM этого ПК. Отсюда его не прочитает никто, включая это приложение.",
  "keychain.editor.subtitle":
    "Ключи хранятся в связке приложения и не покидают главный процесс.",
  "keychain.editor.save": "Сохранить ключ",
  "keychain.editor.name": "Имя ключа",
  "keychain.editor.namePlaceholder": "например, Мой ключ GitHub",
  "keychain.editor.helloHeld": "Хранится в Windows Hello",
  "keychain.editor.helloBody":
    "Закрытый ключ живёт в TPM этого ПК и его нельзя экспортировать, скопировать или сохранить в резервной копии — ни этим приложением, ни вами. Каждое подключение спрашивает Windows Hello.",
  "keychain.editor.helloWarn":
    "Он работает только с этой машины. Переустановка в другом месте или сброс Windows Hello уничтожит его навсегда. Держите на серверах другой ключ, чтобы не остаться снаружи.",
  "keychain.editor.publicKey": "Открытый ключ",
  "keychain.editor.publicKeyOptional": "Открытый ключ (необязательно)",
  "keychain.editor.publicKeyHelloHint":
    "Поместите эту строку в ~/.ssh/authorized_keys на серверах, к которым хотите подключаться.",
  "keychain.editor.publicKeyImportHint":
    "Вставьте, чтобы записать отпечаток и алгоритм.",
  "keychain.editor.publicKeyCopied": "Открытый ключ скопирован",
  "keychain.editor.copy": "Копировать",
  "keychain.editor.fingerprint": "Отпечаток",
  "keychain.editor.keyType": "Тип ключа",
  "keychain.editor.typeEd25519":
    "Современный, быстрый, безопасный (рекомендуется)",
  "keychain.editor.typeEcdsa": "Эллиптическая кривая DSA",
  "keychain.editor.typeRsa": "Традиционный ключ RSA",
  "keychain.editor.curveSize": "Размер эллиптической кривой (бит)",
  "keychain.editor.keySize": "Размер ключа (бит)",
  "keychain.editor.keySizeHint":
    "Необязательно. Если не выбирать, ssh-keygen возьмёт своё значение по умолчанию.",
  "keychain.editor.comment": "Комментарий",
  "keychain.editor.commentHint": "Необязательно. Записывается в сам ключ.",
  "keychain.editor.commentPlaceholder": "например, user@example.com",
  "keychain.editor.passphrase": "Парольная фраза",
  "keychain.editor.passphraseGenerateHint":
    "Необязательно. Созданный ключ шифруется ею.",
  "keychain.editor.passphraseGeneratePlaceholder":
    "Оставьте пустым, если фраза не нужна",
  "keychain.editor.generating": "Создание…",
  "keychain.editor.generate": "Создать пару ключей",
  "keychain.editor.importFromFile": "Импорт из файла",
  "keychain.editor.importFromFileHint":
    "Выберите ключ вроде id_ed25519. Лежащие рядом .pub или -cert.pub подхватятся сами, и ключ будет прочитан, не проходя через это окно.",
  "keychain.editor.choosing": "Выбор…",
  "keychain.editor.chooseFile": "Выбрать файл",
  "keychain.editor.chooseAnother": "Выбрать другой файл",
  "keychain.editor.pasteInstead": "Вставить текстом",
  "keychain.editor.privateKey": "Закрытый ключ",
  "keychain.editor.privateKeyFromFile": "Закрытый ключ прочитан из {file}",
  "keychain.editor.privateKeyGenerated": "Закрытый ключ создан",
  "keychain.editor.privateKeyHeld":
    "Его хранит приложение и при сохранении зашифрует хранилищем ОС.",
  "keychain.editor.privateKeyStoredPlaceholder":
    "Сохранён, оставьте пустым, чтобы не менять",
  "keychain.editor.hidePrivate": "Скрыть закрытый ключ",
  "keychain.editor.showPrivate": "Показать закрытый ключ",
  "keychain.editor.hidePassphrase": "Скрыть фразу",
  "keychain.editor.showPassphrase": "Показать фразу",
  "keychain.editor.certificate": "Сертификат (необязательно)",
  "keychain.editor.certHintEmpty":
    "Подписан УЦ и предъявляется вместо голого ключа. Вставьте *-cert.pub.",
  "keychain.editor.certNeverExpires": "не истекает",
  "keychain.editor.certExpired": "ИСТЁК {date}",
  "keychain.editor.certValidUntil": "действует до {date}",
  "keychain.editor.certLogsInAs": "входит как {names}",
  "keychain.editor.certAnyUser": "действует для любого имени пользователя",
  "keychain.editor.certSummary": "{who} · {expiry} · УЦ {ca}",
  "keychain.editor.passphraseFileEncrypted":
    "{file} зашифрован. Без фразы ключ не подключится.",
  "keychain.editor.passphraseStoredHint":
    "Для этого ключа сохранена фраза. Оставьте пустым, чтобы не менять.",
  "keychain.editor.passphraseImportHint":
    "Только если закрытый ключ выше зашифрован.",
  "keychain.editor.passphraseStoredPlaceholder":
    "Сохранена, оставьте пустым, чтобы не менять",
  "keychain.editor.passphraseNonePlaceholder":
    "Оставьте пустым, если у ключа нет фразы",
  "keychain.editor.dangerZone": "Опасная зона",
  "keychain.editor.dangerZoneDesc":
    "После удаления ключа вернуть его нельзя. Будьте уверены.",
  "keychain.editor.delete": "Удалить этот ключ",

  /* ---- Proxies ---- */
  "proxies.empty": "Прокси пока нет",
  "proxies.emptyNote":
    "Добавьте прокси SOCKS или HTTP, и через него сможет подключаться любой " +
    "хост: сеансы терминала, SFTP, проброс портов и удалённые рабочие столы.",
  "proxies.newProxy": "Новый прокси",
  "proxies.search": "Поиск по прокси",
  "proxies.editor.titleNew": "Новый прокси",
  "proxies.editor.titleEdit": "Изменить прокси",
  "proxies.editor.subtitle":
    "Сервер, через который набирают. Хосты указывают на него, каким бы протоколом они ни говорили после подключения.",
  "proxies.editor.check": "Проверить, отвечает ли",
  "proxies.editor.checking": "Проверка…",
  "proxies.editor.create": "Создать прокси",
  "proxies.editor.save": "Сохранить прокси",
  "proxies.editor.speaks": "Этот прокси говорит",
  "proxies.editor.address": "Адрес прокси",
  "proxies.editor.port": "Порт",
  "proxies.editor.name": "Имя",
  "proxies.editor.nameHint":
    "Необязательно. Если пусто, прокси показывается как его адрес.",
  "proxies.editor.namePlaceholder": "например, Офисный бастион",
  "proxies.editor.username": "Имя пользователя",
  "proxies.editor.usernamePlaceholder": "Оставьте пустым, если не требуется",
  "proxies.editor.password": "Пароль",
  "proxies.editor.passwordStored": "Сохранён, оставьте пустым, чтобы не менять",
  "proxies.editor.passwordStoredHint": "Для этого прокси сохранён пароль.",
  "proxies.editor.showPassword": "Показать пароль",
  "proxies.editor.hidePassword": "Скрыть пароль",
  "proxies.editor.ident": "Ident",
  "proxies.editor.identHint":
    "Отправляется открытым текстом как идентификатор пользователя SOCKS4. Большинство прокси его игнорируют; оставляйте пустым, пока ваш его не проверяет.",
  "proxies.editor.identPlaceholder": "Обычно ничего",
  "proxies.editor.opening": "Открытие соединения с прокси…",
  "proxies.editor.optional": "Необязательно",
  "proxies.editor.reachedThrough": "Достигается через",
  "proxies.editor.viaHintWith":
    "Сначала набор на него; этот прокси затем достигается через него. Каждый знает только о следующем, поэтому дальний конец видит последний прокси в маршруте.",
  "proxies.editor.viaHintWithout":
    "Для прокси, недоступного с этой машины напрямую, укажите прокси, который его видит.",
  "proxies.editor.dialFromHere": "Набирать с этой машины",
  "proxies.editor.advanced": "Дополнительно",
  "proxies.editor.remoteDns": "Пусть прокси разрешает имена",
  "proxies.editor.remoteDnsSocks4":
    "Отправляет имя, а не адрес — это добавил SOCKS4a. Выключайте только для слишком старого прокси, который имя не принимает.",
  "proxies.editor.remoteDnsDesc":
    "Держит DNS вне этой машины, поэтому здесь не узнают, к какому хосту вы идёте, а разделённые сети разрешаются на той стороне, где это возможно. Выключайте для прокси, который отказывается от имён.",
  "proxies.editor.timeout": "Сдаться через",
  "proxies.editor.timeoutHint":
    "Сколько прокси даётся, чтобы принять соединение и ответить. Сама сессия этим не обрывается.",
  "proxies.editor.seconds": "секунд",

  /* ---- Snippets ---- */
  "snippets.count_one": "{count} сниппет",
  "snippets.count_few": "{count} сниппета",
  "snippets.count_many": "{count} сниппетов",
  "snippets.count_other": "{count} сниппета",
  "snippets.empty": "Сниппетов пока нет",
  "snippets.emptyNote":
    "Сохраните команды, которые набираете заново на каждой машине.",
  "snippets.newPackage": "Новый пакет",
  "snippets.newSnippet": "Новый сниппет",

  /* ---- Path bookmarks ---- */
  "bookmarks.toolbarTitle": "Закладки путей",
  "bookmarks.count_other": "{count} закладок путей",
  "bookmarks.dialog.titleNew": "Новая закладка пути",
  "bookmarks.dialog.titleEdit": "Изменить закладку пути",
  "bookmarks.dialog.subtitle": "Удалённый путь, куда файловый браузер переходит одним щелчком и куда терминал переходит командой cd.",
  "bookmarks.dialog.path": "Путь",
  "bookmarks.dialog.pathHint": "Абсолютный путь на удалённом хосте.",
  "bookmarks.dialog.name": "Название",
  "bookmarks.dialog.nameHint": "Показывается в меню. Без него используется конец пути.",
  "bookmarks.dialog.namePlaceholder": "Необязательно",
  "bookmarks.dialog.scope": "Доступно на",
  "bookmarks.dialog.scopeAll": "Всех хостах",
  "bookmarks.dialog.scopeHost": "Только этом хосте",
  "bookmarks.dialog.add": "Добавить закладку",
  "bookmarks.error.required": "Укажите путь",
  "bookmarks.menu.heading": "Закладки путей",
  "bookmarks.menu.empty": "Закладок пока нет. Сохраните текущий путь или добавьте новый.",
  "bookmarks.menu.bookmarkCurrent": "Добавить текущий путь",
  "bookmarks.menu.new": "Добавить закладку…",
  "bookmarks.menu.delete": "Удалить закладку",
  "bookmarks.toast.saved": "Добавлено «{name}»",
  "bookmarks.toast.removed": "Закладка «{name}» удалена",
  "bookmarks.palette.title": "Закладки путей",
  "bookmarks.palette.connectHint": "Подключитесь, чтобы перейти к пути",
  "bookmarks.palette.search": "Поиск по закладкам",
  "bookmarks.palette.searchHost": "Закладки для {host}",
  "bookmarks.palette.bookmarkCurrentShort": "Текущий",
  "bookmarks.palette.scoped": "выбранные хосты",
  "bookmarks.palette.emptyTitle": "Закладок путей пока нет",
  "bookmarks.palette.emptyNote": "Сохраняйте пути, куда часто переходите: они появятся здесь и в файловом браузере.",
  "bookmarks.palette.noMatchesNote": "На этом хосте нет подходящих закладок.",
  "snippets.nothingShown": "Ничего не показано",
  "snippets.search": "Поиск по сниппетам",
  "snippets.showing": "Показано: {kind}",
  "snippets.kind.all": "Всё",
  "snippets.kind.command": "Только команды",
  "snippets.kind.package": "Только пакеты",
  "snippets.editor.titleNew": "Новый сниппет",
  "snippets.editor.titleEdit": "Изменить сниппет",
  "snippets.editor.titleNewPackage": "Новый пакет",
  "snippets.editor.titleEditPackage": "Изменить пакет",
  "snippets.editor.subtitle":
    "Команда, которую храните и вставляете в сеанс из палитры.",
  "snippets.editor.subtitlePackage":
    "Серия команд, отправляемых в сеанс по порядку.",
  "snippets.editor.add": "Добавить сниппет",
  "snippets.editor.addPackage": "Добавить пакет",
  "snippets.editor.kind": "Вид",
  "snippets.editor.kindCommand": "Команда",
  "snippets.editor.kindPackage": "Пакет",
  "snippets.editor.kindCommandHint":
    "Один фрагмент текста, который кладётся в приглашение.",
  "snippets.editor.kindPackageHint":
    "Шаги выполняются в заданном порядке. Шаг можно написать здесь или взять из библиотеки.",
  "snippets.editor.name": "Имя",
  "snippets.editor.namePlaceholder": "например, Хвост ошибок nginx",
  "snippets.editor.namePlaceholderPackage":
    "например, Развернуть и перезапустить",
  "snippets.editor.command": "Команда",
  "snippets.editor.commandHint":
    "То, о чём нужно спросить, оберните двойными фигурными скобками, например {{service}}.",
  "snippets.editor.willAskFor": "Спросит",
  "snippets.editor.description": "Описание",
  "snippets.editor.descriptionHint": "Необязательно. Ищется вместе с именем.",
  "snippets.editor.descriptionPlaceholder":
    "Что делает или когда к нему тянуться",
  "snippets.editor.tags": "Метки",
  "snippets.editor.tagsHint": "Через запятую.",
  "snippets.editor.availableOn": "Доступен на",
  "snippets.editor.allHosts": "Все хосты",
  "snippets.editor.specificHosts": "Выбранные хосты",
  "snippets.editor.noHostWarning":
    "Без выбранного хоста этот сниппет нигде не появится.",
  "snippets.editor.runImmediately": "Запускать сразу после вставки",
  "snippets.editor.runImmediatelyCommand":
    "Нажимает Enter за вас. Выключите, чтобы положить команду в приглашение и прочитать перед запуском.",
  "snippets.editor.runImmediatelyPackage":
    "Нажимает Enter за вас и запускает всю серию. Выключите, чтобы сначала положить шаги в приглашение.",
  "folders.editor.titleNew": "Новая папка",
  "folders.editor.titleEdit": "Изменить папку",
  "folders.editor.subtitle":
    "Папки группируют хосты. Удаление папки не удаляет то, что внутри.",
  "folders.editor.create": "Создать папку",
  "folders.editor.save": "Сохранить папку",
  "folders.editor.name": "Имя папки",
  "folders.editor.namePlaceholder": "например, Серверы AWS",

  /* ---- Logs ---- */
  "logs.blurbStart":
    "Каждое установленное соединение и каждая изменённая запись на этой машине, " +
    "сначала самые новые. Записывается вместе с учётной записью ОС, под которой выполнен вход",
  "logs.blurbEnd":
    ", и отмечается в строке только тогда, когда это был кто-то другой. Пароли и " +
    "содержимое ключей не записываются никогда.",
  "logs.categoryConnection": "Соединения",
  "logs.categoryData": "Изменения",
  "logs.categoryFiles": "Файлы",
  "logs.categorySecurity": "Безопасность",
  "logs.empty": "Пока ничего не записано",
  "logs.emptyNote":
    "Соединения и изменения появятся здесь по мере того, как вы их совершаете.",
  "logs.export": "Экспорт в JSON",
  "logs.filterAll": "Все",
  "logs.filterAria": "Фильтровать журнал действий",
  "logs.noMatches": "Ничего не подходит под эти фильтры",
  "logs.noMatchesNote":
    "Попробуйте другую категорию или очистите поле фильтра.",
  "logs.problemsOnly": "Только проблемы",
  "logs.reading": "Чтение журнала…",
  "logs.refresh": "Обновить",

  /* ---- New session tab ---- */
  "newTab.title": "Новый сеанс",
  "newTab.subtitle":
    "Выберите хост или введите адрес, чтобы подключиться напрямую.",
  "newTab.searchPlaceholder": "Найдите хост или введите адрес…",
  "newTab.recent": "Недавние",
  "newTab.allHosts": "Все хосты",
  "newTab.notSaved": "Не сохранено",
  "newTab.notSavedNote":
    "Не сохранено. Данные для входа будут запрошены при подключении.",
  "newTab.connectTo": "Подключиться к",
  "newTab.localTerminal": "Локальный терминал",
  "newTab.hintNavigate": "перемещение",
  "newTab.hintConnect": "подключиться",
  "newTab.hintClose": "закрыть вкладку",

  /* ---- Local terminal ---- */
  "local.title": "Локальный терминал",

  /* ---- Title bar ---- */
  "titleBar.reload": "Перезагрузить",
  "titleBar.devTools": "Инструменты разработчика",
  "titleBar.minimize": "Свернуть",
  "titleBar.maximize": "Развернуть",
  "titleBar.exit": "Выход",
  "titleBar.rename": "Переименовать…",
  "titleBar.renameAria": "Переименовать {name}",
  "titleBar.renameGroup": "Переименовать группу…",
  "titleBar.renameGroupAria": "Переименовать группу {name}",
  "titleBar.useHostName": "Снова использовать имя хоста",
  "titleBar.colour": "Цвет",
  "titleBar.removeFromGroup": "Убрать из группы",
  "titleBar.newGroup": "Новая группа из этой вкладки",
  "titleBar.moveToGroup": "Переместить в «{group}»",
  "titleBar.duplicate": "Дублировать",
  "titleBar.reconnect": "Переподключиться",
  "titleBar.reconnectAll": "Переподключить все",
  "titleBar.disconnect": "Отключиться",
  "titleBar.disconnectAll": "Отключить все",
  "titleBar.closeTab": "Закрыть вкладку",
  "titleBar.closeOthers": "Закрыть другие",
  "titleBar.closeRight": "Закрыть вкладки справа",
  "titleBar.ungroup": "Разгруппировать",
  "titleBar.closeGroupTabs_one": "Закрыть вкладку",
  "titleBar.closeGroupTabs_few": "Закрыть все {count} вкладки",
  "titleBar.closeGroupTabs_many": "Закрыть все {count} вкладок",
  "titleBar.closeGroupTabs_other": "Закрыть все {count} вкладки",

  /* ---- Monitoring vocabulary ---- */
  "monitor.every30s": "30 с",
  "monitor.every1min": "1 мин",
  "monitor.every5min": "5 мин",
  "monitor.every15min": "15 мин",
  "monitor.wait5s": "5 с",
  "monitor.wait10s": "10 с",
  "monitor.wait20s": "20 с",
  "monitor.wait30s": "30 с",
  "monitor.onceFailed": "Один раз",
  "monitor.twiceFailed": "Два раза",
  "monitor.thriceFailed": "3 раза",
  "monitor.stateOnline": "Отвечает",
  "monitor.stateOffline": "Не отвечает",
  "monitor.stateProblem": "Проверка невозможна",
  "monitor.stateUnknown": "Ещё не проверялся",
  "monitor.unsupportedSerial":
    "У последовательной консоли нет сетевого адреса, который можно " +
    "было бы проверить.",
  "monitor.unsupportedJump":
    "Этот хост доступен через промежуточный хост, поэтому с этой машины " +
    "до него нет маршрута для проверки. Наблюдайте вместо него за промежуточным хостом.",
  "monitor.justNow": "только что",
  "monitor.minutesAgo": "{count} мин назад",
  "monitor.hoursAgo": "{count} ч назад",
  "monitor.daysAgo": "{count} дн назад",
  "monitor.notAnswering": "не отвечает",
  "monitor.describeOffline": "{reason}, с {when}",
  "monitor.describeOnline": "ответил, проверен {when}",
  "monitor.describeOnlineLatency": "ответил за {latency} мс, проверен {when}",
  "monitor.describeUnknown": "ещё не проверялся",

  /* ---- App palette editor ---- */
  "appColors.subtitle":
    "Шесть поверхностей, из которых собрано приложение. Выберите цвет окна, и " +
    "остальное подстроится, либо задайте каждый уровень сами.",
  "appColors.surfaces": "Поверхности",
  "appColors.derive": "Построить из одного цвета",
  "appColors.deriveHint":
    "Перезаписывает все шесть уровней, сохраняя принятые в приложении " +
    "расстояния между ними",
  "appColors.base": "Окно",
  "appColors.baseHint": "То, на чём лежит вся оболочка",
  "appColors.raised": "Панели",
  "appColors.raisedHint": "Карточки, диалоги, боковая панель",
  "appColors.control": "Элементы управления",
  "appColors.controlHint": "Кнопки, поля ввода и их границы",
  "appColors.hover": "Наведение",
  "appColors.hoverHint": "Элемент под указателем",
  "appColors.active": "Нажатие",
  "appColors.activeHint": "Элемент в момент использования, а также линии",
  "appColors.muted": "Второстепенный текст",
  "appColors.mutedHint": "Вспомогательные подписи и подсказки в полях",

  /* ---- Terminal palette editor ---- */
  "termColors.title": "Своя тема терминала",
  "termColors.subtitle":
    "Выберите каждый цвет сами или возьмите встроенную тему за основу и " +
    "измените то, что нужно.",
  "termColors.groupBase": "Основные",
  "termColors.groupAnsi": "Цвета ANSI",
  "termColors.background": "Фон",
  "termColors.foreground": "Текст",
  "termColors.cursor": "Курсор",
  "termColors.selection": "Выделение",
  "termColors.black": "Чёрный",
  "termColors.red": "Красный",
  "termColors.green": "Зелёный",
  "termColors.yellow": "Жёлтый",
  "termColors.blue": "Синий",
  "termColors.magenta": "Пурпурный",
  "termColors.cyan": "Голубой",
  "termColors.white": "Белый",

  /* ---- OpenSSH import ---- */
  "import.title": "Из OpenSSH",
  "import.desc":
    "Читает ~/.ssh/config и ~/.ssh/known_hosts и переносит сюда хосты, их проброс " +
    "портов и доверенные ключи.",
  "import.nothingFound":
    "В {dir} ничего не найдено. Файл всё равно можно выбрать вручную.",
  "import.scan": "Просмотреть ~/.ssh",
  "import.scanning": "Поиск…",
  "import.scanFailed": "Не удалось прочитать конфигурацию SSH: {reason}",
  "import.chooseConfigTitle": "Выберите файл конфигурации SSH",
  "import.trustedKeys": "Доверенные ключи хостов",
  "import.statusPresent": "уже добавлено",
  "import.statusConflict": "отличается от сохранённого ключа",
  "import.selectedOf": "Выбрано {selected} из {count}",
  "import.keyNote": "ключ {name}",
  "import.keyNoteState": "ключ {name} ({state})",
  "import.included": "ещё {count} включённых файлов",
  "import.nothingToImport": "В этих файлах нечего импортировать.",
  "import.copyKeys":
    "Скопировать закрытые ключи, на которые ссылаются эти хосты",
  "import.copyKeysDesc":
    "Каждый IdentityFile считывается в хранилище ключей и шифруется " +
    "хранилищем ОС. Без этого импортированные хосты будут использовать ваш SSH-агент.",
  "import.importing": "Импорт…",
  "import.importSelected": "Импортировать выбранное ({count})",
  "import.nothingSelected": "Ничего не выбрано",
  "import.imported": "Импортировано: {what}",
  "import.nothingNew": "Импортировать нечего",
  "import.failed": "Импорт не удался: {reason}",
  "import.hostKeyCount_one": "{count} ключ хоста",
  "import.hostKeyCount_few": "{count} ключа хостов",
  "import.hostKeyCount_many": "{count} ключей хостов",
  "import.hostKeyCount_other": "{count} ключа хостов",
  "import.report":
    "Импортировано: хостов {hosts}, ключей {keys}, ключей хостов {hostKeys}.",
  "import.reportSkipped": "Уже было: {count}.",
  "import.reportRelayed":
    "Настроено на подключение через промежуточный хост: {count}.",
  "import.skipHashed": "{count} с хешированием",
  "import.skipPatterns": "{count} с подстановочными знаками",
  "import.skipMarkers": "{count} сертификатов или отозванных",
  "import.skipMalformed": "{count} нечитаемых",
  "import.skipped": "пропущено: {what}",

  /* ---- Import from other apps ---- */
  "appImport.title": "Из других программ",
  "appImport.desc":
    "Переносятся хосты, проброс портов, папки, а также настройки " +
    "последовательного порта и удалённого рабочего стола. Пароли остаются на месте: каждая " +
    "программа шифрует их по-своему.",
  "appImport.checking": "Проверка…",
  "appImport.notFound": "Не найдено",
  "appImport.sessionCount_one": "{count} сохранённый сеанс",
  "appImport.sessionCount_few": "{count} сохранённых сеанса",
  "appImport.sessionCount_many": "{count} сохранённых сеансов",
  "appImport.sessionCount_other": "{count} сохранённых сеанса",
  "appImport.import": "Импортировать",
  "appImport.chooseFile": "Выбрать файл MobaXterm…",
  "appImport.choosePortable": "Портативная установка? Выберите файл MobaXterm…",
  "appImport.chooseFileHint":
    "Портативный MobaXterm.ini или экспорт .mxtsessions",
  "appImport.chooseFileTitle": "Выберите файл MobaXterm.ini или .mxtsessions",
  "appImport.fileKind": "Сеансы MobaXterm",
  "appImport.scanFailed": "Не удалось прочитать сеансы {source}: {reason}",
  "appImport.sessionsOf": "Сеансы {app}",
  "appImport.nothingIn": "В {app} нечего импортировать.",
  "appImport.inFolder": "в {folder}",
  "appImport.keyEncrypted": "защищён парольной фразой",
  "appImport.keyNeedsConversion": "требует преобразования",
  "appImport.keyUnreadable": "нечитаем",
  "appImport.copyKeysDesc":
    "Каждый файл ключа считывается в хранилище ключей и шифруется " +
    "хранилищем ОС. Без этого импортированные хосты будут использовать ваш SSH-агент.",
  "appImport.chooseNextsshTitle": "Выберите файл резервной копии NextSSH",
  "appImport.copyNextsshKeysDesc":
    "Закрытые ключи из резервной копии сохраняются в хранилище ключей и шифруются " +
    "хранилищем ОС. Без этого хосты с паролем используют этот пароль; остальные — ваш SSH-агент.",
  "appImport.nextsshFileKind": "Резервная копия NextSSH",
  "appImport.nextsshHint": "Выбрать файл резервной копии",
  "appImport.report": "Импортировано хостов: {hosts}",

  /* ---- Settings navigation ---- */
  "settings.nav.aria": "Категории настроек",
  "settings.nav.general": "Общие",
  "settings.nav.appearance": "Оформление",
  "settings.nav.terminal": "Терминал",
  "settings.nav.monitoring": "Мониторинг",
  "settings.nav.logging": "Журналирование",
  "settings.nav.security": "Безопасность",
  "settings.nav.account": "Синхронизация WebDAV",
  "settings.nav.backup": "Копии / импорт",
  "settings.nav.about": "О программе",

  /* ---- Settings: General ---- */
  "settings.general.title": "Общие",
  "settings.general.desc": "Как приложение ведёт себя при запуске.",
  "settings.general.language": "Язык",
  "settings.general.languageDesc":
    "Язык, на котором показывается текст самого приложения. Вывод " +
    "терминала и всё, что печатают ваши серверы, остаётся ровно таким, каким приходит.",
  "settings.general.languageChanged": "Язык изменён на {language}",
  "settings.general.startup": "Запускать при входе",
  "settings.general.startupDesc":
    "Открывать NoxSSH автоматически при входе в этот компьютер",
  "settings.general.startupOn":
    "NoxSSH будет открываться при входе в систему",
  "settings.general.startupOff":
    "NoxSSH больше не будет открываться при входе в систему",
  "settings.general.startupFailed": "Не удалось изменить эту настройку",
  "settings.general.startupUnknown":
    "Не удалось узнать, запускается ли приложение вместе с системой",
  "settings.general.restore": "Восстанавливать сеансы",
  "settings.general.restoreDesc":
    "Снова открывать вкладки, которые были открыты при закрытии " +
    "приложения, и подключаться к их хостам",

  /* ---- Settings: Appearance ---- */
  "settings.appearance.title": "Оформление",
  "settings.appearance.desc": "Как выглядит само приложение.",
  "settings.appearance.theme": "Тема",
  "settings.appearance.themeDesc":
    "Выберите тему интерфейса, которая вам больше нравится",
  "settings.appearance.themeCustomDesc":
    "Приложение использует вашу собственную палитру. " +
    "Выберите ниже палитру за основу или задайте каждый цвет сами.",
  "settings.appearance.theme.light": "Светлая",
  "settings.appearance.theme.dark": "Тёмная",
  "settings.appearance.theme.system": "Как в системе",
  "settings.appearance.theme.custom": "Своя",
  "settings.appearance.themeToast.light": "светлую",
  "settings.appearance.themeToast.dark": "тёмную",
  "settings.appearance.themeToast.system": "системную",
  "settings.appearance.themeToast.custom": "свою",
  "settings.appearance.themeChanged": "Тема изменена на {theme}",
  "settings.appearance.appColors": "Цвета приложения",
  "settings.appearance.appColorsDesc":
    "Палитра, которую можно взять за основу. Из неё выводится " +
    "каждая поверхность приложения.",
  "settings.appearance.appColorsChanged":
    "Цвета приложения изменены на {palette}",
  "settings.appearance.yours": "Ваши",
  "settings.appearance.customColors": "Свои цвета",
  "settings.appearance.customColorsDesc":
    "Задайте цвета окна, панелей, элементов управления и " + "текста сами",
  "settings.appearance.editColors": "Изменить цвета",
  "settings.appearance.colorsApplied": "Цвета приложения применены",
  "settings.appearance.showLogo": "Показывать логотип",
  "settings.appearance.showLogoDesc":
    "Значок в заголовке окна. Если выключить, это место " +
    "достанется полосе вкладок.",
  "settings.appearance.showLogoAria": "Показывать логотип в заголовке окна",
  "settings.appearance.logoShown": "Логотип показан",
  "settings.appearance.logoHidden": "Логотип скрыт",
  "settings.appearance.customLogo": "Свой логотип",
  "settings.appearance.customLogoSet":
    "Ваше изображение вместо логотипа NoxSSH.",
  "settings.appearance.customLogoDesc":
    "Используйте своё изображение вместо логотипа NoxSSH. " +
    "PNG, JPG, GIF, WebP, SVG, BMP или ICO, до 512 КБ.",
  "settings.appearance.choosing": "Выбор…",
  "settings.appearance.chooseImage": "Выбрать изображение",
  "settings.appearance.logoUnreadable": "Не удалось прочитать это изображение",
  "settings.appearance.logoSet": "Логотип заменён на {name}",
  "settings.appearance.logoCleared": "Возврат к логотипу NoxSSH",
  "settings.appearance.position": "Положение",
  "settings.appearance.positionDesc":
    "С какого края заголовка стоит значок: рядом с кнопкой " +
    "меню или со стороны кнопок окна.",
  "settings.appearance.positionAria": "Положение логотипа",
  "settings.appearance.logoMovedLeft": "Логотип перемещён влево",
  "settings.appearance.logoMovedRight": "Логотип перемещён вправо",

  /* ---- Settings: Terminal ---- */
  "settings.terminal.title": "Терминал",
  "settings.terminal.desc":
    "Как выглядит оболочка внутри сеанса и что от него сохраняется.",
  "settings.terminal.font": "Шрифт",
  "settings.terminal.fontAria": "Шрифт терминала",
  "settings.terminal.fontDesc":
    "В списке только те начертания, которые действительно есть на " +
    "этой машине. JetBrains Mono поставляется вместе с приложением.",
  "settings.terminal.fontMissing":
    "Этот шрифт больше не установлен на этой машине, поэтому " +
    "терминал вернулся к JetBrains Mono.",
  "settings.terminal.fontBundled": "в комплекте",
  "settings.terminal.fontNotInstalled": "не установлен",
  "settings.terminal.size": "Размер",
  "settings.terminal.sizeAria": "Размер шрифта",
  "settings.terminal.sizeDesc":
    "Применяется ко всем открытым сеансам. Каждый из них " +
    "перестраивается и сообщает удалённой стороне новый размер окна.",
  "settings.terminal.weight": "Насыщенность",
  "settings.terminal.weightAria": "Насыщенность шрифта",
  "settings.terminal.weightDesc":
    "Полужирный сохраняет контраст: он рисуется на 300 тяжелее " +
    "того, что задано здесь.",
  "settings.terminal.lineHeight": "Высота строки",
  "settings.terminal.lineHeightAria": "Высота строки",
  "settings.terminal.lineHeightDesc":
    "Множитель от размера шрифта. Более высокие строки стоят " +
    "строк экрана, и удалённой стороне об этом сообщается.",
  "settings.terminal.letterSpacing": "Межбуквенный интервал",
  "settings.terminal.letterSpacingAria": "Межбуквенный интервал",
  "settings.terminal.letterSpacingDesc":
    "Добавляется к каждой ячейке. Отрицательное значение " +
    "поджимает шрифт, который для терминала набирается слишком свободно.",
  "settings.terminal.ligatures": "Лигатуры",
  "settings.terminal.ligaturesDesc":
    "Рисует пары вроде -> и != одним знаком. Отключает отрисовку " +
    "через GPU, которая их не умеет, поэтому очень нагруженный сеанс может прокручиваться " +
    "менее плавно.",
  "settings.terminal.ligaturesNone":
    "У шрифта {font} нет лигатур, поэтому эта настройка ничего " +
    "не изменит. Они есть у JetBrains Mono, Cascadia Code и Fira Code.",
  "settings.terminal.thisFont": "Этот шрифт",
  "settings.terminal.cursor": "Курсор",
  "settings.terminal.cursorAria": "Вид курсора",
  "settings.terminal.cursorDesc":
    "Как выглядит курсор там, где оболочка ждёт ввода.",
  "settings.terminal.cursor.bar": "Вертикальная черта",
  "settings.terminal.cursor.block": "Блок",
  "settings.terminal.cursor.underline": "Подчёркивание",
  "settings.terminal.blink": "Мигание курсора",
  "settings.terminal.scrollback": "Буфер прокрутки",
  "settings.terminal.scrollbackAria": "Строк в буфере прокрутки",
  "settings.terminal.scrollbackDesc":
    "Сколько строк хранится выше верхнего края окна, для " +
    "каждого сеанса. Поиск по буферу просматривает их все, и каждая строка занимает память в " +
    "этом окне, а не на сервере.",
  "settings.terminal.smoothScroll": "Плавная прокрутка",
  "settings.terminal.smoothScrollAria": "Длительность плавной прокрутки",
  "settings.terminal.smoothScrollDesc":
    "Сколько времени требуется, чтобы прокрутка колёсиком " +
    "мыши или жестом на трекпаде остановилась. Выключите, чтобы она сразу следовала за движением.",
  "settings.terminal.smoothScrollMs": "{value} мс",
  "settings.terminal.links": "Открытие ссылок",
  "settings.terminal.linksDesc":
    "Напечатанный в сеансе URL можно нажать, и он откроется в " +
    "браузере. Требовать при этом {modifier} принято в редакторах: так щелчок, нацеленный на " +
    "текст под ссылкой, не выбросит браузер на экран посреди работы.",
  "settings.terminal.link.click": "Щелчок",
  "settings.terminal.link.modifier": "{modifier} + щелчок",
  "settings.terminal.localShell": "Оболочка по умолчанию",
  "settings.terminal.localShellDesc": "Используется новыми локальными терминалами. Оставьте пустым, чтобы следовать системе, или укажите полный путь либо имя команды.",
  "settings.terminal.localShellReset": "Как в системе",
  "settings.terminal.reset": "Вернуть значения по умолчанию",
  "settings.terminal.resetAlready":
    "Всё, что выше, уже имеет значение по умолчанию.",
  "settings.terminal.resetDesc":
    "Сбрасывает шрифт, интервалы, курсор, буфер прокрутки, плавную " +
    "прокрутку и способ открытия ссылок. Цветовую схему не трогает.",
  "settings.terminal.resetDone": "Набор терминала сброшен",
  "settings.terminal.colors": "Цвета терминала",
  "settings.terminal.colorsDesc":
    "Выберите цветовую схему для терминала или соберите свою",
  "settings.terminal.custom": "Своя",
  "settings.terminal.customTheme": "Своя тема",
  "settings.terminal.customThemeDesc":
    "Задайте свои фон, текст, курсор и цвета ANSI",
  "settings.terminal.themeChanged": "Тема терминала изменена на {theme}",
  "settings.terminal.customApplied": "Своя тема терминала применена",

  /* ---- Settings: Monitoring ---- */
  "settings.monitoring.title": "Мониторинг",
  "settings.monitoring.desc":
    "Проверяйте, доступны ли хосты, пока приложение открыто, и " +
    "получайте уведомление, когда какой-то из них перестаёт отвечать. Нужны два " +
    "переключателя: эта страница включает саму возможность, а каждый нужный хост включается " +
    "в своём собственном редакторе.",
  "settings.monitoring.unreadable":
    "Не удалось прочитать настройки мониторинга из приложения. " +
    "Перезапустите NoxSSH и откройте эту страницу снова.",
  "settings.monitoring.saveFailed": "Не удалось сохранить эту настройку",
  "settings.monitoring.checkFailed": "Не удалось проверить хосты",
  "settings.monitoring.master": "Следить за недоступностью хостов",
  "settings.monitoring.masterDesc":
    "Главный переключатель. Хосты проверяются по одному, а не все " +
    "сразу, поэтому сам по себе он ничего не проверяет: каждый нужный хост включается в " +
    "своём редакторе, в разделе «Мониторинг».",
  "settings.monitoring.interval": "Как часто",
  "settings.monitoring.intervalDesc":
    "Каждый отслеживаемый хост проверяется с этим интервалом. " +
    "Проверка это одно соединение, которое закрывается сразу после открытия, поэтому она " +
    "дёшева даже при длинном списке.",
  "settings.monitoring.timeout": "Сколько ждать",
  "settings.monitoring.timeoutDesc":
    "Хост, не принявший соединение за это время, проверку не " +
    "прошёл. Для машины по ту сторону VPN значение стоит увеличить.",
  "settings.monitoring.failures": "Прежде чем считать недоступным",
  "settings.monitoring.failuresDesc":
    "Сколько проверок подряд должно не пройти. По Wi-Fi " +
    "оставьте два и больше: один потерянный пакет это не упавший сервер, а сообщения об этом " +
    "раз в минуту как раз и приводят к тому, что уведомления перестают читать.",
  "settings.monitoring.notify": "Уведомлять, когда хост становится недоступен",
  "settings.monitoring.notifyDesc":
    "Одно уведомление на рабочем столе в момент, когда хост " +
    "перестаёт отвечать. Выключите, чтобы состояния остались на карточках хостов и на " +
    "колокольчике, но не отвлекали.",
  "settings.monitoring.notifyBack": "И когда он вернётся",
  "settings.monitoring.notifyBackDesc":
    "Второе уведомление, когда недоступный хост снова " +
    "начинает отвечать, с указанием, сколько он отсутствовал.",
  "settings.monitoring.list": "За чем ведётся наблюдение",
  "settings.monitoring.checkNow": "Проверить сейчас",
  "settings.monitoring.checking": "Проверка…",
  "settings.monitoring.noneWatched":
    "Наблюдение включается для каждого хоста отдельно, в " + "редакторе хоста.",
  "settings.monitoring.watched_one": "{count} хост.",
  "settings.monitoring.watched_few": "{count} хоста.",
  "settings.monitoring.watched_many": "{count} хостов.",
  "settings.monitoring.watched_other": "{count} хоста.",
  "settings.monitoring.watchedButOff_one":
    "Настроен {count} хост, но пока переключатель выше " +
    "выключен, его никто не проверяет.",
  "settings.monitoring.watchedButOff_few":
    "Настроено {count} хоста, но пока переключатель выше " +
    "выключен, их никто не проверяет.",
  "settings.monitoring.watchedButOff_many":
    "Настроено {count} хостов, но пока переключатель выше " +
    "выключен, их никто не проверяет.",
  "settings.monitoring.watchedButOff_other":
    "Настроено {count} хоста, но пока переключатель выше " +
    "выключен, их никто не проверяет.",
  "settings.monitoring.watchedWithOffline_one":
    "{count} хост, не отвечает: {offline}.",
  "settings.monitoring.watchedWithOffline_few":
    "{count} хоста, не отвечает: {offline}.",
  "settings.monitoring.watchedWithOffline_many":
    "{count} хостов, не отвечает: {offline}.",
  "settings.monitoring.watchedWithOffline_other":
    "{count} хоста, не отвечает: {offline}.",
  "settings.monitoring.emptyList":
    "Пока ни за одним хостом не ведётся наблюдение.",
  "settings.monitoring.emptyListHow":
    "Откройте хост на странице «Хосты», найдите «Мониторинг» в " +
    "разделе «Дополнительно» и включите «Наблюдать за этим хостом».",
  "settings.monitoring.noNetwork":
    "У этой машины нет сетевого подключения, поэтому ничего не " +
    "проверяется и ни один хост не отмечен как недоступный.",
  "settings.monitoring.allFailed":
    "Все хосты не прошли последнюю проверку одновременно, а это " +
    "обычно означает проблему на этой машине, а не на всех них. Те результаты отброшены, и " +
    "ничего сообщено не было.",
  "settings.monitoring.lastChecked": "Последняя проверка: {when}.",

  /* ---- Settings: Logging ---- */
  "settings.logging.title": "Журналирование",
  "settings.logging.desc":
    "Записывайте в файл то, что показал каждый сеанс, и решайте, какие " +
    "сеансы записываются и как долго хранятся файлы.",
  "settings.logging.saveFailed": "Не удалось сохранить эту настройку",
  "settings.logging.folderFailed": "Не удалось использовать эту папку",
  "settings.logging.folderChanged":
    "Журналы сеансов теперь будут сохраняться туда",
  "settings.logging.openFailed": "Не удалось открыть эту папку",
  "settings.logging.revealFailed": "Не удалось найти этот журнал",
  "settings.logging.recordAll": "Записывать каждый сеанс",
  "settings.logging.recordAllDesc":
    "Записывает в файл то, что печатает сервер, для каждого " +
    "сеанса с момента его открытия. Отдельный сеанс всегда можно записать из его собственного " +
    "заголовка, не включая эту настройку.",
  "settings.logging.whichSessions": "Какие сеансы",
  "settings.logging.whichSessionsDesc":
    "Какие виды сеансов записывает переключатель выше. Запись " +
    "отдельного сеанса из его заголовка этот список не учитывает.",
  "settings.logging.format": "Что записывать",
  "settings.logging.formatDesc":
    "«Читаемо» убирает коды цвета и курсора, именно это и делает " +
    "журнал пригодным для grep. «Дословно» сохраняет каждый байт, чтобы позже проиграть его " +
    "через терминал.",
  "settings.logging.formatPlain": "Читаемо",
  "settings.logging.formatRaw": "Дословно",
  "settings.logging.timestamps": "Помечать каждую строку временем",
  "settings.logging.timestampsDesc":
    "Ставит перед каждой строкой местное время её появления.",
  "settings.logging.timestampsUnavailable":
    "Недоступно для дословных журналов: метка времени " +
    "посреди управляющей последовательности испортила бы её.",
  "settings.logging.retention": "Сколько их хранить",
  "settings.logging.retentionDesc":
    "Более старые записи удаляются при запуске и по мере открытия " +
    "сеансов. Ту, которая ещё пишется, не трогают никогда, сколько бы ей ни было времени.",
  "settings.logging.forever": "Бессрочно",
  "settings.logging.days_one": "{count} день",
  "settings.logging.days_few": "{count} дня",
  "settings.logging.days_many": "{count} дней",
  "settings.logging.days_other": "{count} дня",
  "settings.logging.cap": "Ограничить размер папки",
  "settings.logging.capDesc":
    "Как только папка превысит этот размер, сначала удаляются самые " +
    "старые записи, пока всё снова не поместится.",
  "settings.logging.noCap": "Без ограничения",
  "settings.logging.folder": "Куда они попадают",
  "settings.logging.folderDesc":
    "В журналах остаётся всё, что было на экране, а для сеанса, в " +
    "котором запускали менеджер паролей или печатали токен, это не менее чувствительно, чем " +
    "сами учётные данные. Держите их там же, где держали бы их.",
  "settings.logging.openFolder": "Открыть папку",
  "settings.logging.defaultFolder": "Вернуться к папке по умолчанию",
  "settings.logging.showInFolder": "Показать в папке",

  /* ---- Settings: Security ---- */
  "settings.security.title": "Безопасность",
  "settings.security.desc":
    "Кто может открыть это приложение и каким серверам оно доверяет.",

  "settings.lock.title": "Пароль на открытие",
  "settings.lock.badgeOn": "вкл",
  "settings.lock.descOn":
    "Запрашивается каждый раз при открытии приложения. Сохранённые пароли, " +
    "ключи и парольные фразы зашифрованы им, поэтому без него файл хранилища прочитать нельзя.",
  "settings.lock.descOff":
    "Требовать пароль для открытия приложения и шифровать им сохранённые " +
    "пароли, ключи и парольные фразы.",
  "settings.lock.warnOn":
    "Восстановить его невозможно. Если вы забудете этот пароль, сохранённые " +
    "учётные данные прочитать уже не удастся.",
  "settings.lock.warnOff":
    "Без него учётные данные защищены только хранилищем ОС, то есть их " +
    "сможет прочитать любой, кто вошёл в систему под вашей учётной записью.",
  "settings.lock.lockNow": "Заблокировать сейчас",
  "settings.lock.setPassword": "Задать пароль",
  "settings.lock.changePassword": "Изменить пароль",
  "settings.lock.removePassword": "Удалить пароль",
  "settings.lock.currentPassword": "Текущий пароль",
  "settings.lock.password": "Пароль",
  "settings.lock.newPassword": "Новый пароль",
  "settings.lock.confirmPassword": "Подтвердите пароль",
  "settings.lock.mismatch": "Пароли не совпадают",
  "settings.lock.failed": "Не получилось",
  "settings.lock.passwordSet": "Пароль на открытие задан",
  "settings.lock.passwordChanged": "Пароль изменён",
  "settings.lock.passwordRemoved": "Пароль на открытие удалён",
  "settings.lock.acknowledge": "Я понимаю, что этот пароль нельзя восстановить",
  "settings.lock.acknowledgeDesc":
    "Сохранённые пароли, ключи и парольные фразы зашифрованы им. " +
    "Забудете его, и прочитать их не сможет ни это приложение, ни что-либо ещё.",
  "settings.lock.confirmTitle": "Заблокировать приложение сейчас?",
  "settings.lock.confirmMessage":
    "Все открытые сеансы будут отключены, а чтобы вернуться, " +
    "понадобится пароль.",
  "settings.lock.confirmAction": "Заблокировать",

  "settings.knownHosts.title": "Известные хосты",
  "settings.knownHosts.desc":
    "Ключи серверов, которым вы доверились. Забудьте ключ, чтобы про " +
    "него спросили снова; это нужно, если сервер действительно пересоздавали.",
  "settings.knownHosts.unknownType": "неизвестно",
  "settings.knownHosts.copy": "Скопировать отпечаток",
  "settings.knownHosts.copied": "Отпечаток скопирован",
  "settings.knownHosts.forget": "Забыть",
  "settings.knownHosts.forgetKey": "Забыть этот ключ",
  "settings.knownHosts.keyCount_one": "{count} ключ",
  "settings.knownHosts.keyCount_few": "{count} ключа",
  "settings.knownHosts.keyCount_many": "{count} ключей",
  "settings.knownHosts.keyCount_other": "{count} ключа",
  "settings.knownHosts.empty": "Пока нет доверенных ключей хостов",
  "settings.knownHosts.emptyNote":
    "При первом подключении к серверу его ключ будет записан здесь.",
  "settings.knownHosts.confirmTitle": "Забыть этот ключ хоста?",
  "settings.knownHosts.confirmMessage":
    "При следующем подключении {host} будет считаться новым " +
    "хостом, и вас снова попросят подтвердить его ключ.",
  "settings.knownHosts.forgotHost": "{host} забыт",
  "settings.knownHosts.forgotKey": "Ключ {type} для {host} забыт",

  /* ---- Settings: WebDAV sync ---- */
  "settings.account.syncOn": "Синхронизация WebDAV включена",
  "settings.account.syncOff": "Синхронизация WebDAV выключена",
  "settings.account.backedUp": "Загружено в WebDAV",
  "settings.account.saveNow": "Загрузить сейчас",
  "settings.account.saving": "Загрузка…",
  "settings.account.savedAgo": "Загружено {when}",
  "settings.account.notSavedYet": "Ещё не загружено",
  "settings.account.justNow": "только что",
  "settings.account.minutesAgo": "{count} мин назад",
  "settings.account.hoursAgo": "{count} ч назад",
  "settings.account.daysAgo": "{count} дн назад",
  "settings.account.proxyCount_one": "{count} прокси",
  "settings.account.proxyCount_few": "{count} прокси",
  "settings.account.proxyCount_many": "{count} прокси",
  "settings.account.proxyCount_other": "{count} прокси",
  "settings.account.title": "Синхронизация WebDAV",
  "settings.account.webdavUrl": "Адрес WebDAV",
  "settings.account.webdavUrlHint":
    "Достаточно адреса сервера, например https://dav.jianguoyun.com/dav/. Каталог NoxSSH/ добавляется автоматически.",
  "settings.account.username": "Имя пользователя",
  "settings.account.webdavPassword": "Пароль WebDAV",
  "settings.account.webdavPasswordHint":
    "Пароль HTTP Basic для вашего WebDAV-сервера (хранится безопасно).",
  "settings.account.syncPassphrase": "Фраза синхронизации",
  "settings.account.syncPassphraseHint":
    "Шифрует данные синхронизации перед загрузкой. Она понадобится на других устройствах для восстановления.",
  "settings.account.saveUrlUser": "Сохранить адрес и имя",
  "settings.account.saveSecrets": "Сохранить пароли",
  "settings.account.test": "Проверить соединение",
  "settings.account.testing": "Проверка…",
  "settings.account.testOk": "Соединение успешно",
  "settings.account.enableSync": "Включить синхронизацию WebDAV",
  "settings.account.enableSyncDesc":
    "При включении локальные изменения загружаются примерно через 8 секунд. Сервер проверяется каждые 5 минут, а также при разблокировке или пробуждении. Если на сервере более новая копия, она сначала объединяется, затем отправляется.",
  "settings.account.saveNowHint":
    "Сразу загрузить текущие данные этого компьютера, не дожидаясь автоматической отправки.",
  "settings.account.restoreNowHint":
    "Сразу скачать копию с сервера и заменить данные на этом компьютере, не дожидаясь следующей проверки.",
  "settings.account.configSaved": "Настройки сохранены",
  "settings.account.secretsSaved": "Учётные данные обновлены",
  "settings.account.restoreNow": "Скачать сейчас",
  "settings.account.restoring": "Скачивание…",
  "settings.account.restored": "Скачано из WebDAV",
  "settings.account.notRestoredYet": "Ещё не скачивалось",
  "settings.account.restoredAgo": "Скачано {when}",
  "settings.account.webdavPrivacyNote":
    "Данные шифруются на этом устройстве фразой синхронизации до отправки. Пароль WebDAV нужен только для входа.",
  "settings.account.backupSection": "Исторические копии",
  "settings.account.backupEnabled": "Включить исторические копии",
  "settings.account.backupEnabledDesc":
    "По расписанию создавать на сервере отдельные зашифрованные файлы с меткой времени, отдельно от текущих данных синхронизации.",
  "settings.account.backupFrequency": "Частота копий",
  "settings.account.backupFrequencyManual": "Только вручную",
  "settings.account.backupFrequencyHourly": "Каждый час",
  "settings.account.backupFrequencyDaily": "Ежедневно",
  "settings.account.backupFrequencyWeekly": "Еженедельно",
  "settings.account.maxBackups": "Хранить не более",
  "settings.account.maxBackupsSuffix": "",
  "settings.account.backupNow": "Создать копию",
  "settings.account.backingUp": "Создание копии…",
  "settings.account.backupsTitle": "Доступные версии",
  "settings.account.noBackups": "Исторических копий пока нет",
  "settings.account.restoreVersion": "Восстановить эту версию",
  "settings.account.restoringVersion": "Восстановление…",
  "settings.account.backupCreated": "Копия создана",
  "settings.account.backupRestored": "Восстановлено из исторической копии",
  "settings.account.deletingVersion": "Удаление…",
  "settings.account.backupDeleted": "Копия удалена",
  "settings.account.resetLocalTitle": "Сбросить это устройство",
  "settings.account.resetLocalDesc":
    "Удаляет хосты, ключи, сниппеты, прокси, известные хосты и локальную конфигурацию WebDAV. Данные синхронизации и исторические копии уже на сервере не затрагиваются.",
  "settings.account.resetLocal": "Очистить локальные данные",
  "settings.account.resettingLocal": "Очистка…",
  "settings.account.resetLocalConfirmTitle": "Очистить локальные данные?",
  "settings.account.resetLocalConfirmMessage":
    "Хосты, ключи, сниппеты, прокси, известные хосты, а также URL, учётная запись и парольная фраза WebDAV на этом компьютере будут удалены. Файлы на сервере не изменятся.",
  "settings.account.resetLocalConfirm": "Очистить это устройство",
  "settings.account.localResetDone": "Локальные данные очищены",
  "settings.account.lastBackup": "Последняя копия",
  "settings.account.backupOnNow": "Исторические копии включены",
  "settings.account.backupOffNow": "Исторические копии выключены",
  "settings.account.revision": "Ревизия",

  /* ---- Settings: Backup ---- */
  "settings.backup.title": "Копии / импорт",
  "settings.backup.desc":
    "Перенесите готовую конфигурацию сюда или заберите копию с собой.",
  "settings.backup.exportTitle": "Создать резервную копию",
  "settings.backup.exportDesc":
    "Записывает каждый хост, папку, ключ SSH, сниппет, проброс порта " +
    "и доверенный ключ хоста в один зашифрованный файл, защищённый парольной фразой, которую " +
    "вы задаёте здесь.",
  "settings.backup.exportNote":
    "Эта парольная фраза не связана с паролем на открытие, поэтому " +
    "файл откроется и на машине, которая эту никогда не видела.",
  "settings.backup.create": "Создать копию",
  "settings.backup.passphrase": "Парольная фраза копии",
  "settings.backup.confirmPassphrase": "Подтвердите парольную фразу",
  "settings.backup.tooShort": "Используйте не менее {count} символов",
  "settings.backup.mismatch": "Парольные фразы не совпадают",
  "settings.backup.acknowledge":
    "Я понимаю, что этот файл содержит мои сохранённые учётные данные",
  "settings.backup.acknowledgeDesc":
    "Любой, у кого есть и файл, и эта парольная фраза, сможет " +
    "прочитать в нём каждый сохранённый пароль, закрытый ключ и парольную фразу. Держите его " +
    "там же, где держали бы сами учётные данные.",
  "settings.backup.chooseLocation": "Выбрать расположение…",
  "settings.backup.exportFailed": "Не удалось записать резервную копию",
  "settings.backup.exported": "Копия сохранена: {hosts}, {keys}, {snippets}, {bookmarks}",
  "settings.backup.restoreTitle": "Восстановить из копии",
  "settings.backup.restoreDesc":
    "Читает файл .cbbackup и добавляет то, что в нём есть. Вы " +
    "увидите его содержимое до того, как что-либо изменится.",
  "settings.backup.restoreNote":
    "То, что здесь уже есть, по умолчанию не трогается, поэтому " +
    "восстанавливать дважды безопасно.",
  "settings.backup.chooseFile": "Выбрать файл…",
  "settings.backup.openTitle": "Открыть зашифрованную копию",
  "settings.backup.fileKind": "Копия NoxSSH",
  "settings.backup.pickerFailed": "Не удалось открыть выбор файла",
  "settings.backup.file": "Файл",
  "settings.backup.open": "Открыть копию",
  "settings.backup.opening": "Открытие…",
  "settings.backup.openFailed": "Не удалось открыть эту копию",
  "settings.backup.from": "Копия от {when}",
  "settings.backup.unknownDate": "неизвестной даты",
  "settings.backup.appVersion": "приложение {version}",
  "settings.backup.emptyFile": "Эта копия пуста.",
  "settings.backup.folders": "Папки",
  "settings.backup.keys": "Ключи SSH",
  "settings.backup.newCount": "новых: {count}",
  "settings.backup.existingReplaced": "уже здесь: {count}, будут заменены",
  "settings.backup.existingSkipped": "уже здесь: {count}, будут пропущены",
  "settings.backup.trustedKeys": "Доверенные ключи",
  "settings.backup.hostWord_one": "хост",
  "settings.backup.hostWord_few": "хоста",
  "settings.backup.hostWord_many": "хостов",
  "settings.backup.hostWord_other": "хоста",
  "settings.backup.overwrite": "Заменять записи, которые уже здесь есть",
  "settings.backup.overwriteDesc":
    "Сопоставление идёт по id записи, а не по имени. Оставьте " +
    "выключенным, чтобы добавить только недостающее; включите, чтобы привести эту машину в " +
    "соответствие с копией, отбросив локальные правки этих записей.",
  "settings.backup.overwriteWarning":
    "Локальные изменения в соответствующих записях будут потеряны.",
  "settings.backup.restore": "Восстановить",
  "settings.backup.restoring": "Восстановление…",
  "settings.backup.restoreFailed": "Восстановление не завершилось",
  "settings.backup.restored_one": "Восстановлен {count} новый элемент",
  "settings.backup.restored_few": "Восстановлено {count} новых элемента",
  "settings.backup.restored_many": "Восстановлено {count} новых элементов",
  "settings.backup.restored_other": "Восстановлено {count} новых элемента",
  "settings.backup.restoredAndReplaced_one":
    "Восстановлен {count} новый элемент, заменено " + "{replaced}",
  "settings.backup.restoredAndReplaced_few":
    "Восстановлено {count} новых элемента, заменено " + "{replaced}",
  "settings.backup.restoredAndReplaced_many":
    "Восстановлено {count} новых элементов, заменено " + "{replaced}",
  "settings.backup.restoredAndReplaced_other":
    "Восстановлено {count} новых элемента, заменено " + "{replaced}",
  "settings.backup.duplicateKeys_one":
    "{count} хост теперь доверяет более чем одному ключу " +
    "одного типа. Загляните в «Безопасность», раздел «Известные хосты».",
  "settings.backup.duplicateKeys_few":
    "{count} хоста теперь доверяют более чем одному ключу " +
    "одного типа. Загляните в «Безопасность», раздел «Известные хосты».",
  "settings.backup.duplicateKeys_many":
    "{count} хостов теперь доверяют более чем одному ключу " +
    "одного типа. Загляните в «Безопасность», раздел «Известные хосты».",
  "settings.backup.duplicateKeys_other":
    "{count} хоста теперь доверяют более чем одному ключу " +
    "одного типа. Загляните в «Безопасность», раздел «Известные хосты».",

  /* ---- Settings: About ---- */
  "settings.about.title": "О программе",
  "settings.about.version": "Версия {version}",
  "settings.about.updates": "Обновления",
  "settings.about.checking": "Проверка обновлений…",
  "settings.about.checkingShort": "Проверка…",
  "settings.about.checkNow": "Проверить обновления",
  "settings.about.disabled":
    "Для этой установки проверка обновлений отключена.",
  "settings.about.ready":
    "Версия {version} готова к установке. Перезапустите, чтобы завершить.",
  "settings.about.downloading": "Загрузка обновления…",
  "settings.about.downloadingVersion": "Загрузка версии {version}…",
  "settings.about.available": "Доступна версия {version}.",
  "settings.about.availableToDownload":
    "Версия {version} доступна для загрузки.",
  "settings.about.upToDate":
    "Установлена последняя версия. Последняя проверка: {when}.",
  "settings.about.neverChecked": "Проверок ещё не было.",
  "settings.about.restartToUpdate": "Перезапустить и обновить",
  "settings.about.download": "Загрузить {version}",
  "settings.about.noChecksLeft": "Проверки на этот час исчерпаны.",
  "settings.about.noChecksUntil": "Проверки на этот час исчерпаны, до {when}.",
  "settings.about.checksLeft_one":
    "Осталась {count} проверка из {limit} в этот час.",
  "settings.about.checksLeft_few":
    "Осталось {count} проверки из {limit} в этот час.",
  "settings.about.checksLeft_many":
    "Осталось {count} проверок из {limit} в этот час.",
  "settings.about.checksLeft_other":
    "Осталось {count} проверки из {limit} в этот час.",
  "settings.about.noteInstall":
    "Обновления загружаются в фоне и устанавливаются при выходе. " +
    "Проверка запрашивает у GitHub последний выпуск и не отправляет ничего о вас или вашей " +
    "машине.",
  "settings.about.noteNotify":
    "Обновления не устанавливаются автоматически. Загрузка открывается " +
    "в вашем браузере, где система может её проверить. Проверка запрашивает у GitHub " +
    "последний выпуск и не отправляет ничего о вас или вашей машине.",

  /* ---- More shared words ---- */
  "common.add": "Добавить",
  "common.copy": "Копировать",
  "common.delete": "Удалить",
  "common.deleteNamed": "Удалить {name}",
  "common.edit": "Изменить",
  "common.rename": "Переименовать",

  /* ---- Hosts ---- */
  "hosts.rootLabel": "Все хосты",
  "hosts.unnamed": "Хост без имени",
  "hosts.noPort": "Нет порта",
  "hosts.connected": "Подключено",
  "hosts.viaProxy": "через прокси",
  "hosts.lastConnected": "{when}",
  "hosts.tunnelCount_one": "{count} туннель",
  "hosts.tunnelCount_few": "{count} туннеля",
  "hosts.tunnelCount_many": "{count} туннелей",
  "hosts.tunnelCount_other": "{count} туннеля",
  "hosts.itemCount_one": "{count} элемент",
  "hosts.itemCount_few": "{count} элемента",
  "hosts.itemCount_many": "{count} элементов",
  "hosts.itemCount_other": "{count} элемента",
  "hosts.selectedCount": "Выбрано: {count}",
  "hosts.folderEmpty": "Пусто",
  "hosts.folderActions": "Действия с папкой",
  "hosts.syncedBadge": "Синхронизировано",
  "hosts.syncedAccount": "Импортировано из прежней облачной синхронизации",
  "hosts.syncedProject":
    "Проект импортирован из прежней облачной синхронизации. Его имя и место сохранены",
  "hosts.upOneLevel": "На уровень выше",
  "hosts.dragHint":
    "Перетащите карточку на папку, чтобы убрать её туда · Растяните рамку, чтобы " +
    "выбрать несколько",
  "hosts.dragHintFiltered":
    "Растяните рамку по карточкам, чтобы выбрать несколько",

  "hosts.open": "Открыть",
  "hosts.editHost": "Изменить хост",
  "hosts.connectVia": "Подключиться по {protocol}",
  "hosts.openIpmi": "Открыть IPMI",
  "hosts.notSetUp": "не настроено",
  "hosts.moveToFolder": "Переместить в папку…",
  "hosts.keepsContents": "содержимое останется",
  "hosts.move": "Переместить",
  "hosts.tag": "Метка",
  "hosts.tags": "Метки…",
  "hosts.moveMany": "Переместить {what}…",
  "hosts.groupIntoFolder": "Собрать в папку…",
  "hosts.clearSelection": "Снять выделение",

  "hosts.deleteHostTitle": "Удалить этот хост?",
  "hosts.deleteHostMessage":
    "«{name}» и сохранённые для него учётные данные будут удалены. Уже " +
    "открытые сеансы останутся подключёнными.",
  "hosts.deleteHost": "Удалить хост",
  "hosts.deleteFolderTitle": "Удалить эту папку?",
  "hosts.deleteFolderMessage":
    "«{name}» будет удалена. Всё, что внутри, поднимется на уровень " +
    "выше, а не удалится.",
  "hosts.deleteFolder": "Удалить папку",
  "hosts.deleted": "«{name}» удалён",
  "hosts.deleteManyTitle": "Удалить {what}?",
  "hosts.deleteMany": "Удалить {what}",
  "hosts.deletedMany": "Удалено: {what}",
  "hosts.deleteManyHostsNote":
    "Хосты удаляются вместе с сохранёнными учётными данными, а уже " +
    "открытые сеансы остаются подключёнными.",
  "hosts.deleteManyFoldersNote":
    "Папки удаляются, но всё, что внутри, поднимается на уровень " +
    "выше, а не удаляется.",
  "hosts.deleteFailed": "Не удалось удалить: {reason}",

  "hosts.moved": "Перемещено: {what}",
  "hosts.movedSome":
    "Перемещено {count} из {of}; остальное туда попасть не смогло",
  "hosts.movedTo": "{what} перемещено в {where}",
  "hosts.movedSomeTo": "Перемещено {count} из {of} в {where}",
  "hosts.movedInto": "{what} перемещено в «{name}»",
  "hosts.nothingToMove": "Перемещать нечего: всё уже там",
  "hosts.folderInsideItself": "Папку нельзя переместить внутрь неё самой.",
  "hosts.moveTitle": "Переместить элементов: {count}",
  "hosts.moveSubtitle": "Выберите папку, в которую они пойдут.",
  "hosts.findFolder": "Найти папку…",
  "hosts.noFolderMatches": "Нет папок по запросу «{query}».",
  "hosts.alreadyHere": "уже здесь",
  "hosts.insideSelection": "внутри выделения",

  "hosts.editFolder": "Изменить папку",
  "hosts.saveFolder": "Сохранить папку",
  "hosts.createFolder": "Создать папку",
  "hosts.creating": "Создание…",
  "hosts.folderName": "Название папки",
  "hosts.folderNamePlaceholder": "например, Серверы AWS",
  "hosts.folderSubtitle":
    "Папки группируют хосты. Удаление папки сохраняет всё, что было внутри.",
  "hosts.folderCreateFailed": "Не удалось создать эту папку",
  "hosts.folderCreateFailedWhy": "Не удалось создать эту папку: {reason}",
  "hosts.groupTitle": "Новая папка из выделенного",
  "hosts.groupSubtitle": "{what} будет перемещено в неё, внутри {parent}.",

  "hosts.sort": "Сортировка",
  "hosts.sortLabel": "Сортировка: {sort}",
  "hosts.sortNameAsc": "Имя А-Я",
  "hosts.sortNameDesc": "Имя Я-А",
  "hosts.sortRecent": "Недавно использованные",
  "hosts.sortManual": "Вручную",
  "hosts.filterByTag": "Фильтр по метке",
  "hosts.filteredByTags_one": "фильтр по {count} метке",
  "hosts.filteredByTags_few": "фильтр по {count} меткам",
  "hosts.filteredByTags_many": "фильтр по {count} меткам",
  "hosts.filteredByTags_other": "фильтр по {count} меткам",
  "hosts.filterBy": "Фильтровать по «{tag}»",
  "hosts.stopFilteringBy": "Не фильтровать по «{tag}»",
  "hosts.searchTags": "Поиск по меткам",
  "hosts.searchTagsPlaceholder": "Поиск среди {count} меток…",
  "hosts.noTagMatches": "Нет меток по запросу «{query}»",
  "hosts.tagMode.all": "все",
  "hosts.tagMode.any": "любая",
  "hosts.tagModeAllHint": "Хосты со всеми выбранными метками",
  "hosts.tagModeAnyHint": "Хосты хотя бы с одной выбранной меткой",

  "hosts.tagTitle": "Метки для хостов",
  "hosts.tagSubtitle":
    "Выбрано: {what}. Метки в промежуточном состоянии стоят у части из них и " +
    "останутся такими, пока вы их не тронете.",
  "hosts.applying": "Применение…",
  "hosts.newTag": "Новая метка",
  "hosts.newTagPlaceholder": "Новая метка…",
  "hosts.noTagsYet": "Меток пока нет. Введите одну выше, чтобы начать.",
  "hosts.tagWillAdd": "будет добавлена",
  "hosts.tagWillRemove": "будет убрана",
  "hosts.tagOnAll": "у всех",
  "hosts.tagOnSome": "у {on} из {total}",

  /* ---- Protocols ---- */
  "protocol.serial": "Последовательный порт",
  "protocol.local": "Локальный",
  "protocol.desktop": "Рабочий стол",  "protocol.ssh.summary": "Шифрованная оболочка и всё, что на ней построено",
  "protocol.ssh.detail":
    "Файлы, проброс портов и удалённый рабочий стол это каналы одного " +
    "соединения SSH, поэтому они предлагаются только здесь.",
  "protocol.telnet.summary": "Обычный сокет к устройству без SSH",
  "protocol.telnet.detail":
    "Отправляет всё, включая пароли, в открытом виде. Для консольного " +
    "сервера, PDU или коммутатора, на котором никогда не было демона SSH.",
  "protocol.serial.summary": "Консольный кабель на этой машине",
  "protocol.serial.detail":
    "Сети нет вовсе. Настройки должны точно совпадать с устройством: " +
    "неверная скорость печатает мусор, а не сообщает об ошибке.",
  "protocol.desktop.summary": "RDP или VNC, без оболочки за ними",
  "protocol.desktop.detail":
    "Открывается сразу в удалённом рабочем столе и никогда не набирает " +
    "SSH. Для машины с Windows, на которой обычно нет сервера SSH.",
  "protocol.ipmi.summary": "Сервисный процессор, и ничего за ним",
  "protocol.ipmi.detail":
    "Открывает собственный веб-интерфейс BMC и никогда не обращается к " +
    "самой машине. Для платы iDRAC, iLO или Supermicro перед хостом, к которому у этого " +
    "приложения нет сеанса.",

  /* ---- Serial ---- */
  "serial.port": "Последовательный порт",
  "serial.selectPort": "Выберите порт…",
  "serial.rescan": "Искать порты снова",
  "serial.noPorts":
    "Последовательные порты не найдены. Подключите переходник и повторите поиск.",
  "serial.portMissing":
    "{path} сейчас не подключён. Он сохранён на хосте и снова заработает, " +
    "когда кабель вернётся на место.",
  "serial.baudRate": "Скорость",
  "serial.dataBits": "Биты данных",
  "serial.stopBits": "Стоп-биты",
  "serial.parity": "Чётность",
  "serial.parityNone": "Нет",
  "serial.parityEven": "Чётная",
  "serial.parityOdd": "Нечётная",
  "serial.parityMark": "Mark",
  "serial.paritySpace": "Space",
  "serial.flowControl": "Управление потоком",
  "serial.flowNone": "Нет",
  "serial.flowHardware": "Аппаратное (RTS/CTS)",
  "serial.flowSoftware": "Программное (XON/XOFF)",
  "serial.enterSends": "Enter отправляет",
  "serial.enterSendsHint":
    "Ни один протокол на это не отвечает. Устройство с неверным значением " +
    "выглядит мёртвым: приглашение просто не возвращается.",
  "serial.newlineCrHint": "Сетевое оборудование, большинство консолей",
  "serial.newlineLfHint": "Linux getty",
  "serial.newlineCrLfHint": "Некоторые встраиваемые мониторы",
  "serial.localEcho": "Показывать то, что я набираю",
  "serial.localEchoHint":
    "Включите для устройства, которое не возвращает эхо. Без этого панель " +
    "остаётся пустой, пока вы печатаете, и это выглядит как мёртвый порт, а не как тихий.",
  "serial.dtr": "Поднимать DTR при открытии",
  "serial.dtrHint":
    "По умолчанию включено, чего и ждёт большинство устройств. Выключите для " +
    "платы, у которой DTR заведён на сброс, иначе она будет перезагружаться при каждом " +
    "открытии порта.",
  "serial.rts": "Поднимать RTS при открытии",
  "serial.rtsHint":
    "По умолчанию включено. У некоторых переходников RTS заведён на сброс или " +
    "загрузку.",
  "serial.rtsIgnored":
    "Игнорируется при включённом аппаратном управлении потоком: тогда RTS " +
    "принадлежит драйверу.",
  "serial.noWindowSize":
    "Последовательная линия не передаёт ни размер окна, ни тип терминала, " +
    "поэтому устройство считает его 80×24, каким бы большим ни была панель.",

  /* ---- Port forwarding ---- */
  "tunnel.heading": "Проброс портов",
  "tunnel.headingNote":
    "Туннели работают поверх соединения этого сеанса и останавливаются при " +
    "его закрытии.",
  "tunnel.local": "Локальный",
  "tunnel.remote": "Удалённый",
  "tunnel.dynamic": "Динамический",
  "tunnel.local.summary": "Достать удалённую службу с этой машины",
  "tunnel.local.detail":
    "Открывает порт здесь. Всё, что к нему подключается, выходит на сервере, " +
    "который затем набирает адрес назначения.",
  "tunnel.remote.summary": "Открыть локальную службу на сервере",
  "tunnel.remote.detail":
    "Открывает порт на сервере. Принятые им соединения набираются с этой " +
    "машины.",
  "tunnel.dynamic.summary": "Прокси SOCKS5 через сервер",
  "tunnel.dynamic.detail":
    "Открывает прокси SOCKS5 здесь. Каждое соединение само называет своё " +
    "назначение, которое набирает сервер.",
  "tunnel.newTitle": "Новый проброс порта",
  "tunnel.editTitle": "Изменить проброс порта",
  "tunnel.add": "Добавить проброс",
  "tunnel.added": "Проброс добавлен",
  "tunnel.updated": "Проброс обновлён",
  "tunnel.removed": "Проброс удалён",
  "tunnel.removeTitle": "Удалить этот проброс порта?",
  "tunnel.removeMessage": "{tunnel} будет остановлен и удалён с {host}.",
  "tunnel.label": "Подпись",
  "tunnel.labelHint": "Необязательно, показывается вместо адресов",
  "tunnel.labelPlaceholder": "например, Боевая база данных",
  "tunnel.listenAddress": "Адрес прослушивания",
  "tunnel.listenPort": "Порт прослушивания",
  "tunnel.bindAddress": "Адрес привязки на сервере",
  "tunnel.bindAddressHint":
    "Для всего, кроме loopback, нужен «GatewayPorts yes»",
  "tunnel.remotePort": "Удалённый порт",
  "tunnel.autoPort": "0 = автоматически",
  "tunnel.destHost": "Хост назначения",
  "tunnel.destHostLocalHint": "Разрешается с этой машины",
  "tunnel.destHostRemoteHint":
    "Разрешается с сервера, поэтому его внутренние имена работают",
  "tunnel.destPort": "Порт назначения",
  "tunnel.autoStart": "Запускать вместе с подключением",
  "tunnel.autoStartHint":
    "Поднимается всякий раз, когда этот хост подключается, в том числе " +
    "после переподключения.",
  "tunnel.autoBadge": "авто",
  "tunnel.exposedWarning":
    "Любой, кто дотянется до этой машины по сети, сможет пользоваться этим " +
    "пробросом. Используйте 127.0.0.1, если не собираетесь делиться им намеренно.",
  "tunnel.badRemotePort": "Удалённый порт должен быть от 0 до 65535",
  "tunnel.badListenPort": "Порт прослушивания должен быть от 1 до 65535",
  "tunnel.destHostRequired": "Нужно указать хост назначения",
  "tunnel.badDestPort": "Порт назначения должен быть от 1 до 65535",
  "tunnel.anywhere": "куда угодно",
  "tunnel.serverWord": "сервер",
  "tunnel.usageLocal": "Подключайтесь к {where}",
  "tunnel.usageRemote": "На сервере: {where}",
  "tunnel.usageDynamic": "Прокси SOCKS5 на {where}",
  "tunnel.stateActive": "Активен",
  "tunnel.stateStarting": "Запускается…",
  "tunnel.stateStopped": "Остановлен",
  "tunnel.stateFailed": "Сбой",
  "tunnel.start": "Запустить",
  "tunnel.stop": "Остановить",
  "tunnel.startAll": "Запустить все",
  "tunnel.stopAll": "Остановить все",
  "tunnel.connections": "соед.",
  "tunnel.copyAddress": "Скопировать адрес",
  "tunnel.addressCopied": "Адрес скопирован",
  "tunnel.lastError": "последняя ошибка: {error}",
  "tunnel.sessionDown":
    "Сеанс не подключён. Пробросы запустятся снова при переподключении.",
  "tunnel.empty": "Пробросов портов пока нет",
  "tunnel.emptyNote":
    "Пробросьте порт, чтобы достать базу данных или внутреннюю панель через " +
    "этот сервер, либо откройте прокси SOCKS, чтобы ходить в сеть из него.",
  "tunnel.editorEmpty":
    "Пробросьте порт, чтобы достать базу данных или внутреннюю службу через " +
    "этот хост, либо откройте прокси SOCKS, чтобы ходить в сеть из него.",

  /* ---------------------------------------------------------------- *
   * Connection overlay (host key, extra auth, retry)
   * ---------------------------------------------------------------- */
  "session.additionalAuth": "Дополнительная проверка",
  "session.closePane": "Закрыть панель",
  "session.connectingTo": "Подключение к {title}",
  "session.continue": "Продолжить",
  "session.copied": "Скопировано",
  "session.copyFingerprint": "Скопировать отпечаток",
  "session.couldNotConnect": "Не удалось подключиться",
  "session.disconnect": "Отключить",
  "session.hostKeyChanged": "Ключ хоста изменился",
  "session.hostKeyChangedDesc":
    "Ключ, который предъявил этот сервер, не совпадает с тем, которому вы доверяли для " +
    "этого адреса.",
  "session.hostKeyChangedWarn":
    "Так выглядит и переустановленный или переключенный сервер, и атака посредника. Не " +
    "продолжайте, пока не знаете, что из этого происходит.",
  "session.hostKeyUnknown": "Неизвестный ключ хоста",
  "session.hostKeyUnknownDesc":
    "Этот сервер ещё не встречался. Сверьте отпечаток с тем, который получили с самого " +
    "сервера, а не по этому соединению.",
  "session.replaceStoredKey": "Заменить сохранённый ключ",
  "session.response": "Ответ",
  "session.retryAttempt": "(попытка {attempt} из {max})",
  "session.retryIn": "Повтор через {seconds} с",
  "session.retryNow": "Повторить сейчас",
  "session.statusConnected": "Подключено",
  "session.statusConnecting": "Подключение…",
  "session.statusDisconnected": "Отключено",
  "session.statusFailed": "Отключено, не удалось переподключиться",
  "session.statusFailedShort": "Не удалось переподключиться",
  "session.statusReconnecting": "Переподключение…",
  "session.statusRetrying":
    "Переподключение через {seconds} с (попытка {attempt} из {max})",
  "session.statusRetryingShort": "Повтор через {seconds} с",
  "session.trustAndConnect": "Доверить и подключить",
  "session.tryAgain": "Попробовать снова",
  "session.unknownKeyType": "неизвестно",

  /* ---- Shared words ---- */
  "common.andMore": "…и ещё {count}",
  "common.confirm": "Подтвердить",

  /* ---------------------------------------------------------------- *
   * SFTP file browser, transfers, and remote editing
   * ---------------------------------------------------------------- */
  "sftp.nav.back": "Назад",
  "sftp.nav.forward": "Вперёд",
  "sftp.nav.up": "На уровень выше",
  "sftp.nav.home": "Домашний каталог",
  "sftp.nav.refresh": "Обновить",
  "sftp.nav.typePath": "Нажмите, чтобы ввести путь",
  "sftp.filter.clear": "Очистить фильтр",
  "sftp.filter.showHidden": "Показать скрытые файлы",
  "sftp.filter.hideHidden": "Скрыть скрытые файлы",
  "sftp.action.open": "Открыть",
  "sftp.action.newFolder": "Новая папка",
  "sftp.action.newFile": "Новый файл",
  "sftp.action.uploadFiles": "Загрузить файлы",
  "sftp.action.uploadFolder": "Загрузить папку",
  "sftp.action.uploadFilesEllipsis": "Загрузить файлы…",
  "sftp.action.uploadFolderEllipsis": "Загрузить папку…",
  "sftp.action.download": "Скачать",
  "sftp.action.downloadTo": "Скачать в…",
  "sftp.action.downloadSelected": "Скачать выбранное",
  "sftp.action.deleteSelected": "Удалить выбранное",
  "sftp.action.stopEditing": "Завершить редактирование",
  "sftp.action.editLocally": "Редактировать локально",
  "sftp.action.cut": "Вырезать",
  "sftp.action.paste": "Вставить",
  "sftp.action.pasteCount": "Вставить ({count})",
  "sftp.action.duplicate": "Создать копию",
  "sftp.action.extractHere": "Распаковать сюда",
  "sftp.action.compress": "Сжать",
  "sftp.action.permissions": "Права…",
  "sftp.action.copyPath": "Копировать путь",
  "sftp.action.properties": "Свойства",
  "sftp.action.deleteCount_one": "Удалить {count} элемент",
  "sftp.action.deleteCount_few": "Удалить {count} элемента",
  "sftp.action.deleteCount_many": "Удалить {count} элементов",
  "sftp.action.deleteCount_other": "Удалить {count} элемента",
  "sftp.dialog.downloadTo": "Скачать в…",
  "sftp.dialog.uploadFiles": "Выберите файлы для загрузки",
  "sftp.dialog.uploadFolder": "Выберите папку для загрузки",
  "sftp.input.newFolderName": "Имя новой папки",
  "sftp.input.newFileName": "Имя нового файла",
  "sftp.column.name": "Имя",
  "sftp.column.size": "Размер",
  "sftp.column.modified": "Изменено",
  "sftp.column.permissions": "Права",
  "sftp.empty.folder": "Папка пуста",
  "sftp.empty.dropHint": "Перетащите файлы сюда для загрузки",
  "sftp.status.itemCount_one": "{count} элемент",
  "sftp.status.itemCount_few": "{count} элемента",
  "sftp.status.itemCount_many": "{count} элементов",
  "sftp.status.itemCount_other": "{count} элемента",
  "sftp.status.itemCountFiltered_one": "Показан {count} элемент из {total}",
  "sftp.status.itemCountFiltered_few": "Показано {count} элемента из {total}",
  "sftp.status.itemCountFiltered_many": "Показано {count} элементов из {total}",
  "sftp.status.itemCountFiltered_other": "Показано {count} элемента из {total}",
  "sftp.status.selectedCount_one": "Выбран {count} элемент",
  "sftp.status.selectedCount_few": "Выбрано {count} элемента",
  "sftp.status.selectedCount_many": "Выбрано {count} элементов",
  "sftp.status.selectedCount_other": "Выбрано {count} элемента",
  "sftp.status.selectedCountWithSize_one": "Выбран {count} элемент ({size})",
  "sftp.status.selectedCountWithSize_few": "Выбрано {count} элемента ({size})",
  "sftp.status.selectedCountWithSize_many": "Выбрано {count} элементов ({size})",
  "sftp.status.selectedCountWithSize_other": "Выбрано {count} элемента ({size})",
  "sftp.status.editorCount_one": "В редакторе открыт {count} файл",
  "sftp.status.editorCount_few": "В редакторе открыто {count} файла",
  "sftp.status.editorCount_many": "В редакторе открыто {count} файлов",
  "sftp.status.editorCount_other": "В редакторе открыто {count} файла",
  "sftp.status.freeOfTotal": "Свободно {free} из {total}",
  "sftp.status.freeSpaceHint": "Свободное место в этой файловой системе",
  "sftp.status.dropToUpload": "Перетащите файлы для загрузки",
  "sftp.init.unavailable": "SFTP недоступен",
  "sftp.init.openFailed": "Не удалось открыть SFTP",
  "sftp.init.readFailed": "Не удалось прочитать удалённый каталог",
  "sftp.error.enterPath": "Введите путь",
  "sftp.error.openPath": "Не удалось открыть {path}",
  "sftp.error.noSuchDirectory": "Нет такого каталога",
  "sftp.error.brokenSymlink": "Нерабочая символическая ссылка: {name}",
  "sftp.error.operationFailed": "Не удалось выполнить операцию",
  "sftp.error.invalidName": "Имя не может содержать «/»",
  "sftp.error.openFile": "Не удалось открыть файл",
  "sftp.error.pasteInsideItself": "Нельзя вставить папку внутрь самой себя",
  "sftp.error.sameFolder": "Исходная и целевая папки совпадают",
  "sftp.error.dropLocalOnly":
    "Сюда можно перетаскивать только файлы с этого компьютера",
  "sftp.error.compressionFailed": "Не удалось сжать",
  "sftp.error.archiveExists": "Архив с именем {name} уже существует",
  "sftp.error.extractExists": "Файл с именем {name} уже существует",
  "sftp.toast.compressing": "Сжатие {name}…",
  "sftp.toast.copying": "Копирование {name}…",
  "sftp.toast.deleting": "Удаление {name}…",
  "sftp.toast.deletingMany": "Удаление {count} элементов…",
  "sftp.toast.duplicated": "Создана копия {name}",
  "sftp.progress.copying": "Копирование {name}… {done}/{total} ({percent}%)",
  "sftp.progress.deleting": "Удаление {name}… {done}/{total} ({percent}%)",
  "sftp.toast.extracting": "Распаковка {name}…",
  "sftp.error.extractionFailed": "Не удалось распаковать",
  "sftp.toast.downloading": "Скачивание {name}…",
  "sftp.toast.renamed": "Переименовано в {name}",
  "sftp.toast.created": "Создано: {name}",
  "sftp.toast.deletedOne": "Удалено: {name}",
  "sftp.toast.deletedCount_one": "Удалён {count} элемент",
  "sftp.toast.deletedCount_few": "Удалено {count} элемента",
  "sftp.toast.deletedCount_many": "Удалено {count} элементов",
  "sftp.toast.deletedCount_other": "Удалено {count} элемента",
  "sftp.toast.compressedOne": "Сжатие {name} в {extension} завершено",
  "sftp.toast.compressedCount_one": "Сжат {count} элемент в {extension}",
  "sftp.toast.compressedCount_few": "Сжато {count} элемента в {extension}",
  "sftp.toast.compressedCount_many": "Сжато {count} элементов в {extension}",
  "sftp.toast.compressedCount_other": "Сжато {count} элемента в {extension}",
  "sftp.toast.extracted": "Распаковано: {name}",
  "sftp.toast.permissionsUpdated": "Права для {name} обновлены",
  "sftp.toast.editOpened": "Открыто в редакторе: {name}. Автоматическая загрузка при сохранении",
  "sftp.toast.editStopped": "Редактирование {name} завершено",
  "sftp.toast.copyReady_one": "К копированию готов {count} элемент",
  "sftp.toast.copyReady_few": "К копированию готовы {count} элемента",
  "sftp.toast.copyReady_many": "К копированию готовы {count} элементов",
  "sftp.toast.copyReady_other": "К копированию готово {count} элемента",
  "sftp.toast.moveReady_one": "К перемещению готов {count} элемент",
  "sftp.toast.moveReady_few": "К перемещению готовы {count} элемента",
  "sftp.toast.moveReady_many": "К перемещению готовы {count} элементов",
  "sftp.toast.moveReady_other": "К перемещению готово {count} элемента",
  "sftp.toast.copiedCount_one": "Скопирован {count} элемент",
  "sftp.toast.copiedCount_few": "Скопировано {count} элемента",
  "sftp.toast.copiedCount_many": "Скопировано {count} элементов",
  "sftp.toast.copiedCount_other": "Скопировано {count} элемента",
  "sftp.toast.movedCount_one": "Перемещён {count} элемент",
  "sftp.toast.movedCount_few": "Перемещено {count} элемента",
  "sftp.toast.movedCount_many": "Перемещено {count} элементов",
  "sftp.toast.movedCount_other": "Перемещено {count} элемента",
  "sftp.toast.pathCopied": "Путь скопирован",
  "sftp.remoteEdit.saved": "Сохранено: {name}",
  "sftp.remoteEdit.error": "Не удалось сохранить {name}: {error}",
  "sftp.remoteEdit.openHint": "Открыть в редакторе (автоматическая загрузка при сохранении)",
  "sftp.delete.titleOne": "Удалить элемент?",
  "sftp.delete.titleCount_one": "Удалить {count} элемент?",
  "sftp.delete.titleCount_few": "Удалить {count} элемента?",
  "sftp.delete.titleCount_many": "Удалить {count} элементов?",
  "sftp.delete.titleCount_other": "Удалить {count} элемента?",
  "sftp.delete.messageFile": "Удалить «{name}»? Это действие необратимо.",
  "sftp.delete.messageDirectory":
    "Удалить папку «{name}» и всё её содержимое? Это действие необратимо.",
  "sftp.delete.messageMany_one":
    "Удалить {count} выбранный элемент? Это действие необратимо.",
  "sftp.delete.messageMany_few":
    "Удалить {count} выбранных элемента? Это действие необратимо.",
  "sftp.delete.messageMany_many":
    "Удалить {count} выбранных элементов? Это действие необратимо.",
  "sftp.delete.messageMany_other":
    "Удалить {count} выбранного элемента? Это действие необратимо.",
  "sftp.delete.messageManyWithFolders_one":
    "Удалить {count} выбранный элемент, включая всё содержимое выбранных папок? Это действие необратимо.",
  "sftp.delete.messageManyWithFolders_few":
    "Удалить {count} выбранных элемента, включая всё содержимое выбранных папок? Это действие необратимо.",
  "sftp.delete.messageManyWithFolders_many":
    "Удалить {count} выбранных элементов, включая всё содержимое выбранных папок? Это действие необратимо.",
  "sftp.delete.messageManyWithFolders_other":
    "Удалить {count} выбранного элемента, включая всё содержимое выбранных папок? Это действие необратимо.",
  "sftp.transfer.title": "Передачи",
  "sftp.transfer.queued": "В очереди",
  "sftp.transfer.scanning": "Сканирование…",
  "sftp.transfer.done": "Завершено",
  "sftp.transfer.failed": "Сбой",
  "sftp.transfer.canceled": "Отменено",
  "sftp.transfer.timeLeft": "Осталось {eta}",
  "sftp.transfer.fileProgress_one": "{done} из {total} файла",
  "sftp.transfer.fileProgress_few": "{done} из {total} файлов",
  "sftp.transfer.fileProgress_many": "{done} из {total} файлов",
  "sftp.transfer.fileProgress_other": "{done} из {total} файла",
  "sftp.transfer.skipped_one": "Пропущен {count} элемент",
  "sftp.transfer.skipped_few": "Пропущено {count} элемента",
  "sftp.transfer.skipped_many": "Пропущено {count} элементов",
  "sftp.transfer.skipped_other": "Пропущено {count} элемента",
  "sftp.transfer.activeCount_one": "{count} активная передача",
  "sftp.transfer.activeCount_few": "{count} активные передачи",
  "sftp.transfer.activeCount_many": "{count} активных передач",
  "sftp.transfer.activeCount_other": "{count} активной передачи",
  "sftp.transfer.failedSummary_one": "Не выполнена {count} передача",
  "sftp.transfer.failedSummary_few": "Не выполнены {count} передачи",
  "sftp.transfer.failedSummary_many": "Не выполнено {count} передач",
  "sftp.transfer.failedSummary_other": "Не выполнено {count} передачи",
  "sftp.transfer.finishedSummary_one": "Завершена {count} передача",
  "sftp.transfer.finishedSummary_few": "Завершены {count} передачи",
  "sftp.transfer.finishedSummary_many": "Завершено {count} передач",
  "sftp.transfer.finishedSummary_other": "Завершено {count} передачи",
  "sftp.transfer.cancelAll": "Отменить все",
  "sftp.transfer.retry": "Повторить",
  "sftp.transfer.collapse": "Свернуть",
  "sftp.transfer.expand": "Развернуть",
  "sftp.transfer.clearFinished": "Очистить завершённые",
  "sftp.transfer.moment": "совсем немного",
  "sftp.conflict.title": "Файл уже существует",
  "sftp.conflict.cancelTransfer": "Отменить передачу",
  "sftp.conflict.skip": "Пропустить",
  "sftp.conflict.resume": "Возобновить",
  "sftp.conflict.keepBoth": "Сохранить оба",
  "sftp.conflict.overwrite": "Перезаписать",
  "sftp.conflict.incoming": "Новый файл",
  "sftp.conflict.existing": "Существующий файл",
  "sftp.conflict.resumeHint":
    "Существующий файл меньше. Возобновление добавит недостающие {size}, не начиная передачу заново.",
  "sftp.conflict.applyToRest": "Применить к остальным конфликтам",
  "sftp.permissions.title": "Права",
  "sftp.permissions.owner": "Владелец",
  "sftp.permissions.group": "Группа",
  "sftp.permissions.others": "Остальные",
  "sftp.permissions.read": "Чтение",
  "sftp.permissions.write": "Запись",
  "sftp.permissions.execute": "Выполнение",
  "sftp.permissions.octal": "Восьмеричный",
  "sftp.permissions.recursive": "Применить ко всему содержимому",
  "sftp.permissions.checkboxAria": "{className}: {permission}",
  "sftp.properties.kind.symlinkDirectory": "Символическая ссылка (каталог)",
  "sftp.properties.kind.symlink": "Символическая ссылка",
  "sftp.properties.kind.directory": "Каталог",
  "sftp.properties.kind.file": "Файл",
  "sftp.properties.path": "Путь",
  "sftp.properties.size": "Размер",
  "sftp.properties.permissions": "Права",
  "sftp.properties.owner": "Владелец",
  "sftp.properties.modified": "Изменено",
  "sftp.properties.accessed": "Дата доступа",
  "sftp.properties.linkTarget": "Цель ссылки",
  "sftp.properties.unknown": "неизвестно",
  "sftp.properties.unresolved": "не определено",
  "sftp.properties.broken": "нерабочая",
  "sftp.properties.byteCount_one": "{formatted} байт",
  "sftp.properties.byteCount_few": "{formatted} байта",
  "sftp.properties.byteCount_many": "{formatted} байтов",
  "sftp.properties.byteCount_other": "{formatted} байта",
  "sftp.view.browse": "Просмотр и передача файлов",
  "sftp.view.connectToBrowse": "Подключитесь для просмотра файлов",

  /* ---------------------------------------------------------------- *
   * Панель закладок путей
   * ---------------------------------------------------------------- */
  "bookmarks.panel.new": "Новая закладка",
  "bookmarks.actions.menu": "Действия с закладкой",
  "bookmarks.actions.duplicate": "Дублировать",
  "bookmarks.actions.copyPath": "Копировать путь",
  "bookmarks.copySuffix": "копия",
  "bookmarks.dialog.scopeSpecific": "Выбранные хосты",
  "bookmarks.dialog.noHostWarning": "Без выбранного хоста эта закладка нигде не появится.",
  "bookmarks.toast.added": "Закладка добавлена",
  "bookmarks.toast.updated": "Закладка обновлена",
  "bookmarks.toast.duplicated": "Создана копия «{name}»",
  "bookmarks.toast.copied": "Путь скопирован",
  "bookmarks.confirm.deleteTitle": "Удалить эту закладку?",
  "bookmarks.confirm.deleteMessage": "«{name}» будет удалена из библиотеки.",
  "bookmarks.confirm.deleteLabel": "Удалить закладку",
  "bookmarks.palette.moveHint": "↑↓ выбор · ⏎ cd",

  /* ---------------------------------------------------------------- *
   * Панель инструментов терминала и средства сеанса
   * ---------------------------------------------------------------- */
  "common.search": "Поиск…",
  "common.clearSearch": "Очистить поиск",
  "terminal.view": "Вид терминала",
  "terminal.viewShell": "Сеанс оболочки",
  "terminal.viewTunnels": "Туннели",
  "terminal.viewPortForwarding": "Проброс портов",
  "terminal.viewDesktop": "Рабочий стол",
  "terminal.viewWindowsDesktop": "Удалённый рабочий стол Windows",
  "terminal.viewRemoteDesktop": "Удалённый рабочий стол",
  "terminal.viewDesktopNeedsSsh": "Подключитесь по SSH, чтобы открыть рабочий стол",
  "terminal.viewBmcTitle": "Веб-интерфейс сервисного процессора",
  "terminal.sessionOrdinal": "Сеанс {ordinal} на этом хосте",
  "terminal.reconnect": "Переподключиться",
  "terminal.moreActions": "Другие действия",
  "terminal.splitRight": "Разделить вправо",
  "terminal.splitDown": "Разделить вниз",
  "terminal.splitRightWith": "Разделить вправо с…",
  "terminal.splitDownWith": "Разделить вниз с…",
  "terminal.splitPane": "Разделить область",
  "terminal.fullscreen": "Полный экран",
  "terminal.exitFullscreen": "Выйти из полноэкранного режима",
  "terminal.zoomPane": "Развернуть область",
  "terminal.restorePane": "Восстановить область",
  "terminal.broadcast.off": "Выкл. (только эта область)",
  "terminal.broadcast.tab": "Все сеансы в этой вкладке",
  "terminal.broadcast.window": "Все сеансы в окне",
  "terminal.broadcast.oneSession": "Отправлять ввод в один сеанс",
  "terminal.broadcast.sending_one": "Ввод отправляется в {count} сеанс",
  "terminal.broadcast.sending_few": "Ввод отправляется в {count} сеанса",
  "terminal.broadcast.sending_many": "Ввод отправляется в {count} сеансов",
  "terminal.broadcast.sending_other": "Ввод отправляется в {count} сеанса",
  "terminal.record.record": "Записать этот сеанс в файл",
  "terminal.record.recordTo": "Запись в {file}",
  "terminal.record.start": "Начать запись",
  "terminal.record.stop": "Остановить запись",
  "terminal.record.stopped": "Запись остановлена",
  "terminal.record.failed": "Не удалось начать запись",
  "terminal.snippets": "Сниппеты",
  "terminal.snippetsConnect": "Подключитесь, чтобы выполнить сниппет",
  "terminal.find": "Поиск в терминале",
  "terminal.screenshot": "Снимок терминала",
  "terminal.screenshotFailed": "Не удалось сделать снимок",
  "terminal.linkFailed": "Не удалось открыть ссылку",
  "terminal.search.matchCase": "Учитывать регистр",
  "terminal.search.wholeWord": "Совпадение по слову",
  "terminal.search.regex": "Использовать регулярное выражение",
  "terminal.search.previous": "Предыдущее совпадение",
  "terminal.search.next": "Следующее совпадение",
  "terminal.search.close": "Закрыть",
  "terminal.search.badPattern": "неверный шаблон",
  "terminal.search.noResults": "нет результатов",
  "terminal.selection.actions": "Действия с выделением",
  "terminal.selection.copy": "Копировать",
  "terminal.selection.addSnippet": "Добавить в сниппеты",

  /* ---------------------------------------------------------------- *
   * Палитра сниппетов
   * ---------------------------------------------------------------- */
  "snippets.palette.searchHost": "Сниппеты для {host}",
  "snippets.palette.runPlaceholder": "Выполнить сниппет",
  "snippets.palette.back": "Назад к списку",
  "snippets.palette.emptyValueOne": "{name} пусто и останется как есть.",
  "snippets.palette.emptyValues": "{count} значений пусты и останутся как есть.",
  "snippets.palette.escBack": "Esc — назад",
  "snippets.palette.insert": "Вставить",
  "snippets.palette.insertAndRun": "Вставить и выполнить",
  "snippets.palette.noMatchesNote": "На этом хосте нет подходящих сниппетов.",
  "snippets.palette.brokenStep":
    "У «{name}» есть шаг, чей сниппет удалён. Исправьте его в панели сниппетов.",
  "snippets.palette.moveHint": "↑↓ выбор · ⏎ вставка",
  "snippets.palette.range": "{shown} / {total}",
  "snippets.palette.runs": "выполн.",
  "snippets.palette.runsTooltip": "Выполняется сразу после вставки",
  "snippets.palette.broken": "не работает",
  "snippets.palette.steps_one": "{count} шаг",
  "snippets.palette.steps_few": "{count} шага",
  "snippets.palette.steps_many": "{count} шагов",
  "snippets.palette.steps_other": "{count} шага",
  "snippets.palette.stepsChain": "Останавливается на первой ошибке",
  "snippets.palette.stepsSequence": "Выполняет шаги по очереди",
  "snippets.palette.stepsBroken": "Шаг ссылается на несуществующий сниппет",
};
