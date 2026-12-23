/**
 * English, and the fallback every other locale falls back to.
 *
 * Keys are flat and dotted so one can be grepped for across the app. Keys
 * ending `_one` / `_few` / `_many` / `_other` are plural forms, chosen by
 * Intl.PluralRules from the `count` passed to `t`; a key with a `count` but no
 * suffixed variants is used as-is, which is right whenever the sentence does
 * not inflect.
 *
 * When adding a string: add it here first, then to the other locales. A key
 * missing from a translation falls back to this file rather than showing the
 * raw key, so a partly translated locale is still a working app.
 */
export default {
  /* ---------------------------------------------------------------- *
   * Words the whole app shares
   * ---------------------------------------------------------------- */
  "common.allFiles": "All files",
  "common.andMore": "…and {count} more",
  "common.apply": "Apply",
  "common.cancel": "Cancel",
  "common.change": "Change",
  "common.changeEllipsis": "Change…",
  "common.clear": "Clear",
  "common.close": "Close",
  "common.confirm": "Confirm",
  "common.filter": "Filter",
  "common.filtered": "Filtered.",
  "common.keepCurrentColors": "Nothing (keep current colors)",
  "common.left": "Left",
  "common.loading": "Loading…",
  "common.noFilterMatches": "Nothing matches those filters.",
  "common.noMatches": "Nothing matches “{query}”",
  "common.noMatchesTitle": "No matches",
  "common.off": "Off",
  "common.remove": "Remove",
  "common.reset": "Reset",
  "common.right": "Right",
  "common.save": "Save",
  "common.saveAndApply": "Save & Apply",
  "common.startFrom": "Start from",
  "common.working": "Working…",

  /* ---------------------------------------------------------------- *
   * Sidebar
   * ---------------------------------------------------------------- */
  "nav.hosts": "Hosts",
  "nav.keychain": "Keychain",
  "nav.proxies": "Proxies",
  "nav.snippets": "Snippets",
  "nav.bookmarks": "Path bookmarks",
  "nav.logs": "Logs",
  "nav.settings": "Settings",

  /* ---------------------------------------------------------------- *
   * Hosts
   * ---------------------------------------------------------------- */
  "hosts.count_one": "{count} host",
  "hosts.count_other": "{count} hosts",
  "hosts.folderCount_one": "{count} folder",
  "hosts.folderCount_other": "{count} folders",
  "hosts.empty": "No hosts yet",
  "hosts.emptyNote": "Add a server to get started.",
  "hosts.emptyFolder": "Nothing here yet",
  "hosts.layout": "Card layout",
  "hosts.newFolder": "New folder",
  "hosts.newHost": "New Host",
  "hosts.search": "Search hosts",
  "hosts.viewGrid": "Grid",
  "hosts.viewList": "List",

  /* ---------------------------------------------------------------- *
   * Host editor (New/Edit host)
   * ---------------------------------------------------------------- */
  "hosts.editor.titleNew": "New host",
  "hosts.editor.titleEdit": "Edit host",
  "hosts.editor.subtitle":
    "Where to connect, how to authenticate, and what to do once you are in.",
  "hosts.editor.thisHostIs": "This host is",
  "hosts.kind.ssh": "SSH",
  "hosts.kind.telnet": "Telnet",
  "hosts.kind.serial": "Serial",
  "hosts.kind.desktop": "Desktop",
  "hosts.kind.ipmi": "IPMI",
  "hosts.editor.telnetWarning":
    "Telnet is unencrypted. Everything sent over it, including whatever you type at a login prompt, is readable by anything on the path. Use it for devices that offer nothing better.",
  "hosts.editor.hostname": "Hostname / IP",
  "hosts.editor.hostnameDesktopHint":
    "Where the desktop is. Used unless the Desktop section below names a different address.",
  "hosts.editor.desktopAddressHint": "Where the desktop is.",
  "hosts.editor.hostnameIpmiHint":
    "Where the service processor is. Used unless the IPMI section below names a different address.",
  "hosts.editor.port": "Port",
  "hosts.editor.username": "Username",
  "hosts.editor.authMethod": "Authentication method",
  "hosts.editor.auth.password": "Password",
  "hosts.editor.auth.passwordHint": "Send a stored password",
  "hosts.editor.auth.keychain": "Keychain",
  "hosts.editor.auth.keychainHint": "Use a key from the app keychain",
  "hosts.editor.auth.key": "Key",
  "hosts.editor.auth.keyHint": "Paste a private key for this host only",
  "hosts.editor.auth.agent": "Agent",
  "hosts.editor.auth.agentHint": "Use keys held by your SSH agent",
  "hosts.editor.sshKey": "SSH key",
  "hosts.editor.noKeysInKeychain":
    "No SSH keys found. Add keys in the Keychain page first.",
  "hosts.editor.selectKey": "Select a key…",
  "hosts.editor.password": "Password",
  "hosts.editor.passwordPlaceholderStored": "Stored, leave blank to keep",
  "hosts.editor.passwordPlaceholder": "••••••••",
  "hosts.editor.showPassword": "Show password",
  "hosts.editor.hidePassword": "Hide password",
  "hosts.editor.storedPasswordHint": "A password is stored for this host.",
  "hosts.editor.privateKey": "Private key",
  "hosts.editor.privateKeyPlaceholderStored": "Stored, leave blank to keep",
  "hosts.editor.privateKeyPlaceholder": "-----BEGIN OPENSSH PRIVATE KEY-----…",
  "hosts.editor.storedPrivateKeyHint": "A private key is stored for this host.",
  "hosts.editor.keyPassphrase": "Key passphrase",
  "hosts.editor.keyPassphrasePlaceholder":
    "Leave empty if the key has no passphrase",
  "hosts.editor.chooseKeyFile": "Choose key file…",
  "hosts.editor.optional": "Optional",
  "hosts.editor.disclosure.nameAndTags": "Name and tags",
  "hosts.editor.displayName": "Display name",
  "hosts.editor.displayNameHint":
    "Left blank, this host is listed as the hostname / IP.",
  "hosts.editor.displayNamePlaceholder": "e.g. Production Server",
  "hosts.editor.tags": "Tags",
  "hosts.editor.tagsHint":
    "Cuts across folders: a host sits in one folder and carries as many tags as you like.",
  "hosts.editor.disclosure.connectThrough": "Connect through",
  "hosts.editor.connectDirectly": "Connect directly",
  "hosts.editor.jumpHintWith":
    "Dialled first; this host is then reached over a channel on it. The session inside stays encrypted end to end, so the relay carries bytes it cannot read.",
  "hosts.editor.jumpHintWithout":
    "For a host with no route from this machine, name the bastion that does have one.",
  "hosts.editor.disclosure.proxies": "Proxies",
  "hosts.editor.proxyHintWith":
    "The socket is opened through the proxy, which is asked to reach the address above. Everything the session carries travels inside it: files, port forwards and a directly dialled desktop alike.",
  "hosts.editor.proxyHintWithout":
    "For a network only reachable through a SOCKS or HTTP proxy. Saved proxies are managed on the Proxies page.",
  "hosts.editor.noProxiesSaved":
    "No proxies saved. Add one on the Proxies page first.",
  "hosts.editor.dialStraightOut": "Dial straight out",
  "hosts.editor.proxyJumpNote":
    "Reached through {jump}, the only connection out of this machine is the one to {jump}, so its own proxy setting is what opens it. The proxy chosen here is used when this host is dialled without the relay.",
  "hosts.editor.disclosure.runOnConnect": "Run on connect",
  "hosts.editor.initHintSsh":
    "Sent to the shell as soon as it opens, and again after a reconnect. One command per line.",
  "hosts.editor.initHintOther":
    "Sent the moment the session opens, with nothing waited for. There is no prompt detection here, so on a device that asks for a login this is typed at the login prompt.",
  "hosts.editor.initPlaceholderSsh": "cd /srv/app && tmux attach",
  "hosts.editor.initPlaceholderOther": "terminal length 0",
  "hosts.editor.disclosure.monitoring": "Monitoring",
  "hosts.editor.watchThisHost": "Watch this host",
  "hosts.editor.watchDesc":
    "While the app is open, check on a timer that something is still answering here. A host that stops raises a notification once, and its card is marked until it comes back.",
  "hosts.editor.checkPort": "Check port",
  "hosts.editor.checkPortHint":
    "Set it to watch something else on the same machine, a web server or a database, rather than the login this host is reached by.",
  "hosts.editor.checkPortHintDefault":
    "Left blank, this host is checked on the port it connects on.",
  "hosts.editor.checkPortHintDefaultOn":
    "Left blank, this host is checked on port {port}, the one it connects on.",
  "hosts.editor.monitorSummary": "Watched",
  "hosts.editor.monitorSummaryWithPort": "Watched on port {port}",
  "hosts.editor.advancedSummary": "Legacy algorithms allowed",
  "hosts.editor.desktopRdp": "RDP",
  "hosts.editor.desktopVnc": "VNC",
  "hosts.editor.bmcSameHost": "Same as the host",
  "hosts.editor.aJumpHost": "a jump host",
  "hosts.editor.monitoringOffForApp":
    "Monitoring is off for the app, so this host will be set up and not yet checked.",
  "hosts.editor.turnItOn": "Turn it on",
  "hosts.editor.disclosure.portForwarding": "Port forwarding",
  "hosts.editor.disclosure.remoteDesktop": "Remote desktop",
  "hosts.editor.disclosure.ipmi": "IPMI",
  "hosts.editor.disclosure.advanced": "Advanced",
  "hosts.editor.allowLegacy": "Allow legacy algorithms",
  "hosts.editor.allowLegacyDesc":
    "Enables SHA-1, CBC and 3DES for old servers. Weakens the connection, so leave off unless the handshake fails.",
  "hosts.editor.cancel": "Cancel",
  "hosts.editor.save": "Save host",
  "hosts.editor.create": "Create host",

  /* ---------------------------------------------------------------- *
   * Keychain
   * ---------------------------------------------------------------- */
  "keychain.count_one": "{count} key",
  "keychain.count_other": "{count} keys",
  "keychain.empty": "No keys yet",
  "keychain.emptyNote": "Generate or import one to get started.",
  "keychain.helloAdd": "Add a Windows Hello key, held in this PC’s TPM",
  "keychain.helloWaiting": "Waiting for Windows Hello…",
  "keychain.import": "Import an existing key, from a file or pasted",
  "keychain.newKey": "New Key",
  "keychain.search": "Search keys",
  "keychain.editor.titleHello": "Windows Hello key",
  "keychain.editor.titleEdit": "Edit SSH key",
  "keychain.editor.titleGenerate": "Generate SSH key",
  "keychain.editor.titleImport": "Import SSH key",
  "keychain.editor.subtitleHello":
    "The private key is in this PC’s TPM. Nothing here can read it, including this app.",
  "keychain.editor.subtitle":
    "Keys live in the app keychain and never leave the main process.",
  "keychain.editor.save": "Save key",
  "keychain.editor.name": "Key name",
  "keychain.editor.namePlaceholder": "e.g. My GitHub Key",
  "keychain.editor.helloHeld": "Held by Windows Hello",
  "keychain.editor.helloBody":
    "The private key lives in this PC’s TPM and cannot be exported, copied or backed up, not by this app and not by you. Every connection asks for Windows Hello.",
  "keychain.editor.helloWarn":
    "It only works from this machine. Reinstalling elsewhere, or resetting Windows Hello, loses it for good. Keep another key on your servers so that does not lock you out.",
  "keychain.editor.publicKey": "Public key",
  "keychain.editor.publicKeyOptional": "Public key (optional)",
  "keychain.editor.publicKeyHelloHint":
    "Put this line in ~/.ssh/authorized_keys on the servers you want to reach.",
  "keychain.editor.publicKeyImportHint":
    "Paste it to record the fingerprint and the algorithm.",
  "keychain.editor.publicKeyCopied": "Public key copied",
  "keychain.editor.copy": "Copy",
  "keychain.editor.fingerprint": "Fingerprint",
  "keychain.editor.keyType": "Key type",
  "keychain.editor.typeEd25519": "Modern, fast, secure (recommended)",
  "keychain.editor.typeEcdsa": "Elliptic Curve DSA",
  "keychain.editor.typeRsa": "Traditional RSA key",
  "keychain.editor.curveSize": "Elliptic curve size (bits)",
  "keychain.editor.keySize": "Key size (bits)",
  "keychain.editor.keySizeHint":
    "Optional. Left alone, ssh-keygen picks its own default.",
  "keychain.editor.comment": "Comment",
  "keychain.editor.commentHint": "Optional. Written into the key itself.",
  "keychain.editor.commentPlaceholder": "e.g. user@example.com",
  "keychain.editor.passphrase": "Passphrase",
  "keychain.editor.passphraseGenerateHint":
    "Optional. The generated key is encrypted with this.",
  "keychain.editor.passphraseGeneratePlaceholder":
    "Leave empty for no passphrase",
  "keychain.editor.generating": "Generating…",
  "keychain.editor.generate": "Generate key pair",
  "keychain.editor.importFromFile": "Import from a file",
  "keychain.editor.importFromFileHint":
    "Pick a key such as id_ed25519. A .pub or -cert.pub sitting beside it comes too, and the key is read without passing through this window.",
  "keychain.editor.choosing": "Choosing…",
  "keychain.editor.chooseFile": "Choose file",
  "keychain.editor.chooseAnother": "Choose another file",
  "keychain.editor.pasteInstead": "Paste instead",
  "keychain.editor.privateKey": "Private key",
  "keychain.editor.privateKeyFromFile": "Private key read from {file}",
  "keychain.editor.privateKeyGenerated": "Private key generated",
  "keychain.editor.privateKeyHeld":
    "It is held by the app and will be encrypted with the OS keystore when you save.",
  "keychain.editor.privateKeyStoredPlaceholder":
    "Stored, leave blank to keep the existing key",
  "keychain.editor.hidePrivate": "Hide private key",
  "keychain.editor.showPrivate": "Show private key",
  "keychain.editor.hidePassphrase": "Hide passphrase",
  "keychain.editor.showPassphrase": "Show passphrase",
  "keychain.editor.certificate": "Certificate (optional)",
  "keychain.editor.certHintEmpty":
    "Signed by a CA and presented instead of the bare key. Paste a *-cert.pub.",
  "keychain.editor.certNeverExpires": "never expires",
  "keychain.editor.certExpired": "EXPIRED {date}",
  "keychain.editor.certValidUntil": "valid until {date}",
  "keychain.editor.certLogsInAs": "logs in as {names}",
  "keychain.editor.certAnyUser": "valid for any username",
  "keychain.editor.certSummary": "{who} · {expiry} · CA {ca}",
  "keychain.editor.passphraseFileEncrypted":
    "{file} is encrypted. Without its passphrase the key cannot connect.",
  "keychain.editor.passphraseStoredHint":
    "A passphrase is stored for this key. Leave blank to keep it.",
  "keychain.editor.passphraseImportHint":
    "Only if the private key above is encrypted.",
  "keychain.editor.passphraseStoredPlaceholder": "Stored, leave blank to keep",
  "keychain.editor.passphraseNonePlaceholder":
    "Leave empty if the key has none",
  "keychain.editor.dangerZone": "Danger zone",
  "keychain.editor.dangerZoneDesc":
    "Once you delete this key, there is no going back. Please be certain.",
  "keychain.editor.delete": "Delete this key",

  /* ---------------------------------------------------------------- *
   * Proxies
   * ---------------------------------------------------------------- */
  "proxies.empty": "No proxies yet",
  "proxies.emptyNote":
    "Add a SOCKS or HTTP proxy and any host can be dialled through it: " +
    "terminal sessions, SFTP, port forwards and remote desktops alike.",
  "proxies.newProxy": "New Proxy",
  "proxies.search": "Search proxies",
  "proxies.editor.titleNew": "New proxy",
  "proxies.editor.titleEdit": "Edit proxy",
  "proxies.editor.subtitle":
    "A server to dial through. Hosts point at it, whatever they speak once they are connected.",
  "proxies.editor.check": "Check it answers",
  "proxies.editor.checking": "Checking…",
  "proxies.editor.create": "Create proxy",
  "proxies.editor.save": "Save proxy",
  "proxies.editor.speaks": "This proxy speaks",
  "proxies.editor.address": "Proxy address",
  "proxies.editor.port": "Port",
  "proxies.editor.name": "Name",
  "proxies.editor.nameHint":
    "Optional. Left blank, this proxy is listed as its address.",
  "proxies.editor.namePlaceholder": "e.g. Office bastion proxy",
  "proxies.editor.username": "Username",
  "proxies.editor.usernamePlaceholder": "Leave blank if it needs none",
  "proxies.editor.password": "Password",
  "proxies.editor.passwordStored": "Stored, leave blank to keep",
  "proxies.editor.passwordStoredHint": "A password is stored for this proxy.",
  "proxies.editor.showPassword": "Show password",
  "proxies.editor.hidePassword": "Hide password",
  "proxies.editor.ident": "Ident",
  "proxies.editor.identHint":
    "Sent in the clear as the SOCKS4 user id. Most proxies ignore it; leave it blank unless yours is checking it.",
  "proxies.editor.identPlaceholder": "Usually nothing",
  "proxies.editor.opening": "Opening a connection to the proxy…",
  "proxies.editor.optional": "Optional",
  "proxies.editor.reachedThrough": "Reached through",
  "proxies.editor.viaHintWith":
    "Dialled first; this proxy is then reached through it. Each one only ever knows about the next, so the far end sees the last proxy in the route.",
  "proxies.editor.viaHintWithout":
    "For a proxy that is not reachable from this machine directly, name the proxy that can see it.",
  "proxies.editor.dialFromHere": "Dial it from this machine",
  "proxies.editor.advanced": "Advanced",
  "proxies.editor.remoteDns": "Let the proxy resolve hostnames",
  "proxies.editor.remoteDnsSocks4":
    "Sends the name rather than an address, which is what SOCKS4a added. Turn it off only for a proxy too old to accept one.",
  "proxies.editor.remoteDnsDesc":
    "Keeps DNS off this machine, so nothing here learns which host you are reaching, and split networks resolve on the side that can. Turn it off for a proxy that refuses hostnames.",
  "proxies.editor.timeout": "Give up after",
  "proxies.editor.timeoutHint":
    "How long the proxy has to accept the connection and answer. The session itself is never cut off by this.",
  "proxies.editor.seconds": "seconds",

  /* ---------------------------------------------------------------- *
   * Snippets
   * ---------------------------------------------------------------- */
  "snippets.count_one": "{count} snippet",
  "snippets.count_other": "{count} snippets",
  "snippets.empty": "No snippets yet",
  "snippets.emptyNote": "Save the commands you retype on every box.",
  "snippets.newPackage": "New package",
  "snippets.newSnippet": "New Snippet",

  /* ---- Path bookmarks ---- */
  "bookmarks.toolbarTitle": "Path bookmarks",
  "bookmarks.count_other": "{count} path bookmarks",
  "bookmarks.dialog.titleNew": "New path bookmark",
  "bookmarks.dialog.titleEdit": "Edit path bookmark",
  "bookmarks.dialog.subtitle": "A remote path the file browser jumps to and a terminal session cd's into.",
  "bookmarks.dialog.path": "Path",
  "bookmarks.dialog.pathHint": "Absolute path on the remote host.",
  "bookmarks.dialog.name": "Name",
  "bookmarks.dialog.nameHint": "Shown in the menus. The path's tail is used without one.",
  "bookmarks.dialog.namePlaceholder": "Optional",
  "bookmarks.dialog.scope": "Available on",
  "bookmarks.dialog.scopeAll": "All hosts",
  "bookmarks.dialog.scopeHost": "This host only",
  "bookmarks.dialog.add": "Add bookmark",
  "bookmarks.error.required": "Path is required",
  "bookmarks.menu.heading": "Path bookmarks",
  "bookmarks.menu.empty": "No bookmarks yet. Bookmark the current path or add one.",
  "bookmarks.menu.bookmarkCurrent": "Bookmark current path",
  "bookmarks.menu.new": "Add bookmark…",
  "bookmarks.menu.delete": "Delete bookmark",
  "bookmarks.toast.saved": "Bookmarked “{name}”",
  "bookmarks.toast.removed": "Removed bookmark “{name}”",
  "bookmarks.palette.title": "Path bookmarks",
  "bookmarks.palette.connectHint": "Connect to jump to a path",
  "bookmarks.palette.search": "Search bookmarks",
  "bookmarks.palette.searchHost": "Bookmarks for {host}",
  "bookmarks.palette.bookmarkCurrentShort": "Current",
  "bookmarks.palette.scoped": "scoped",
  "bookmarks.palette.emptyTitle": "No path bookmarks yet",
  "bookmarks.palette.emptyNote": "Save the paths you keep cd-ing into; they show here and in the file browser.",
  "bookmarks.palette.noMatchesNote": "No bookmark on this host matches what you typed.",
  "snippets.nothingShown": "Nothing shown",
  "snippets.search": "Search snippets",
  "snippets.showing": "Showing: {kind}",
  "snippets.kind.all": "Everything",
  "snippets.kind.command": "Commands only",
  "snippets.kind.package": "Packages only",
  "snippets.editor.titleNew": "New snippet",
  "snippets.editor.titleEdit": "Edit snippet",
  "snippets.editor.titleNewPackage": "New package",
  "snippets.editor.titleEditPackage": "Edit package",
  "snippets.editor.subtitle":
    "A command you keep around, sent into a session from the palette.",
  "snippets.editor.subtitlePackage":
    "A series of commands, sent into a session in order.",
  "snippets.editor.add": "Add snippet",
  "snippets.editor.addPackage": "Add package",
  "snippets.editor.kind": "Kind",
  "snippets.editor.kindCommand": "Command",
  "snippets.editor.kindPackage": "Package",
  "snippets.editor.kindCommandHint":
    "One piece of text, dropped at the prompt.",
  "snippets.editor.kindPackageHint":
    "Steps run in the order you set. A step can be written here or taken from the library.",
  "snippets.editor.name": "Name",
  "snippets.editor.namePlaceholder": "e.g. Tail nginx errors",
  "snippets.editor.namePlaceholderPackage": "e.g. Deploy and restart",
  "snippets.editor.command": "Command",
  "snippets.editor.commandHint":
    "Wrap anything you want to be asked for in double braces, e.g. {{service}}.",
  "snippets.editor.willAskFor": "Will ask for",
  "snippets.editor.description": "Description",
  "snippets.editor.descriptionHint": "Optional. Searched alongside the name.",
  "snippets.editor.descriptionPlaceholder":
    "What it does, or when to reach for it",
  "snippets.editor.tags": "Tags",
  "snippets.editor.tagsHint": "Comma separated.",
  "snippets.editor.availableOn": "Available on",
  "snippets.editor.allHosts": "All hosts",
  "snippets.editor.specificHosts": "Specific hosts",
  "snippets.editor.noHostWarning":
    "With no host selected this snippet will not appear anywhere.",
  "snippets.editor.runImmediately": "Run as soon as it is inserted",
  "snippets.editor.runImmediatelyCommand":
    "Presses Enter for you. Leave off to drop the command at the prompt so it can be read before it runs.",
  "snippets.editor.runImmediatelyPackage":
    "Presses Enter for you, which starts the whole series. Leave off to drop the steps at the prompt so they can be read before anything runs.",

  "folders.editor.titleNew": "New folder",
  "folders.editor.titleEdit": "Edit folder",
  "folders.editor.subtitle":
    "Folders group hosts. Deleting one keeps whatever was inside it.",
  "folders.editor.create": "Create folder",
  "folders.editor.save": "Save folder",
  "folders.editor.name": "Folder name",
  "folders.editor.namePlaceholder": "e.g. AWS Servers",

  /* ---------------------------------------------------------------- *
   * Logs
   * ---------------------------------------------------------------- */
  "logs.blurbStart":
    "Every connection made and every record changed on this machine, newest " +
    "first. Recorded against the signed-in OS account",
  "logs.blurbEnd":
    ", and tagged on the row only when it was somebody else. Passwords and key " +
    "material are never recorded.",
  "logs.categoryConnection": "Connections",
  "logs.categoryData": "Changes",
  "logs.categoryFiles": "Files",
  "logs.categorySecurity": "Security",
  "logs.empty": "Nothing recorded yet",
  "logs.emptyNote": "Connections and changes appear here as you make them.",
  "logs.export": "Export as JSON",
  "logs.filterAll": "All",
  "logs.filterAria": "Filter the activity log",
  "logs.noMatches": "Nothing matches those filters",
  "logs.noMatchesNote": "Try another category, or clear the filter box.",
  "logs.problemsOnly": "Problems only",
  "logs.reading": "Reading the log…",
  "logs.refresh": "Refresh",

  /* ---------------------------------------------------------------- *
   * New session tab
   * ---------------------------------------------------------------- */
  "newTab.title": "New Session",
  "newTab.subtitle":
    "Pick a host, or type an address to connect straight to it.",
  "newTab.searchPlaceholder": "Search hosts, or type an address…",
  "newTab.recent": "Recent",
  "newTab.allHosts": "All hosts",
  "newTab.notSaved": "Not saved",
  "newTab.notSavedNote": "Not saved. It asks for the login as it connects.",
  "newTab.connectTo": "Connect to",
  "newTab.localTerminal": "Local terminal",
  "newTab.hintNavigate": "navigate",
  "newTab.hintConnect": "connect",
  "newTab.hintClose": "close tab",

  /* ---------------------------------------------------------------- *
   * Local terminal
   * ---------------------------------------------------------------- */
  "local.title": "Local Terminal",

  /* ---------------------------------------------------------------- *
   * Title bar and the tab strip
   * ---------------------------------------------------------------- */
  "titleBar.reload": "Reload",
  "titleBar.devTools": "Developer Tools",
  "titleBar.minimize": "Minimize",
  "titleBar.maximize": "Maximize",
  "titleBar.exit": "Exit",
  "titleBar.rename": "Rename…",
  "titleBar.renameAria": "Rename {name}",
  "titleBar.renameGroup": "Rename group…",
  "titleBar.renameGroupAria": "Rename group {name}",
  "titleBar.useHostName": "Use the host name again",
  "titleBar.colour": "Colour",
  "titleBar.removeFromGroup": "Remove from group",
  "titleBar.newGroup": "New group from this tab",
  "titleBar.moveToGroup": "Move to “{group}”",
  "titleBar.duplicate": "Duplicate",
  "titleBar.reconnect": "Reconnect",
  "titleBar.reconnectAll": "Reconnect all",
  "titleBar.disconnect": "Disconnect",
  "titleBar.disconnectAll": "Disconnect all",
  "titleBar.closeTab": "Close tab",
  "titleBar.closeOthers": "Close others",
  "titleBar.closeRight": "Close to the right",
  "titleBar.ungroup": "Ungroup",
  "titleBar.closeGroupTabs_one": "Close the tab",
  "titleBar.closeGroupTabs_other": "Close all {count} tabs",

  /* ---------------------------------------------------------------- *
   * Reachability monitoring, shared by the settings page and host cards
   * ---------------------------------------------------------------- */
  "monitor.every30s": "30s",
  "monitor.every1min": "1 min",
  "monitor.every5min": "5 min",
  "monitor.every15min": "15 min",
  "monitor.wait5s": "5s",
  "monitor.wait10s": "10s",
  "monitor.wait20s": "20s",
  "monitor.wait30s": "30s",
  "monitor.onceFailed": "Once",
  "monitor.twiceFailed": "Twice",
  "monitor.thriceFailed": "3 times",
  "monitor.stateOnline": "Answering",
  "monitor.stateOffline": "Not answering",
  "monitor.stateProblem": "Cannot check",
  "monitor.stateUnknown": "Not checked yet",
  "monitor.unsupportedSerial":
    "A serial console has no network address to check.",
  "monitor.unsupportedJump":
    "This host is reached through a jump host, so there is no route to " +
    "it from this machine to check. Watch the jump host instead.",
  "monitor.justNow": "just now",
  "monitor.minutesAgo": "{count} min ago",
  "monitor.hoursAgo": "{count} h ago",
  "monitor.daysAgo": "{count} d ago",
  "monitor.notAnswering": "not answering",
  "monitor.describeOffline": "{reason}, since {when}",
  "monitor.describeOnline": "answered, checked {when}",
  "monitor.describeOnlineLatency": "answered in {latency} ms, checked {when}",
  "monitor.describeUnknown": "not checked yet",

  /* ---------------------------------------------------------------- *
   * The app palette editor
   * ---------------------------------------------------------------- */
  "appColors.subtitle":
    "The six surfaces the app is built from. Pick the window colour and the " +
    "rest follows, or set every step yourself.",
  "appColors.surfaces": "Surfaces",
  "appColors.derive": "Build from one colour",
  "appColors.deriveHint":
    "Rewrites all six steps, keeping the app’s spacing between them",
  "appColors.base": "Window",
  "appColors.baseHint": "What the whole shell sits on",
  "appColors.raised": "Panels",
  "appColors.raisedHint": "Cards, dialogs, the sidebar",
  "appColors.control": "Controls",
  "appColors.controlHint": "Buttons, inputs and their borders",
  "appColors.hover": "Hover",
  "appColors.hoverHint": "A control under the pointer",
  "appColors.active": "Pressed",
  "appColors.activeHint": "A control being used, and rules",
  "appColors.muted": "Muted text",
  "appColors.mutedHint": "Secondary labels and placeholders",

  /* ---------------------------------------------------------------- *
   * The terminal palette editor
   * ---------------------------------------------------------------- */
  "termColors.title": "Custom Terminal Theme",
  "termColors.subtitle":
    "Pick every color yourself, or start from a built-in theme and change " +
    "what you want.",
  "termColors.groupBase": "Base",
  "termColors.groupAnsi": "ANSI Colors",
  "termColors.background": "Background",
  "termColors.foreground": "Text",
  "termColors.cursor": "Cursor",
  "termColors.selection": "Selection",
  "termColors.black": "Black",
  "termColors.red": "Red",
  "termColors.green": "Green",
  "termColors.yellow": "Yellow",
  "termColors.blue": "Blue",
  "termColors.magenta": "Magenta",
  "termColors.cyan": "Cyan",
  "termColors.white": "White",

  /* ---------------------------------------------------------------- *
   * Importing from OpenSSH
   * ---------------------------------------------------------------- */
  "import.title": "From OpenSSH",
  "import.desc":
    "Read ~/.ssh/config and ~/.ssh/known_hosts and bring the hosts, their port " +
    "forwards and their trusted keys in here.",
  "import.nothingFound": "Nothing found in {dir}. You can still pick a file.",
  "import.scan": "Scan ~/.ssh",
  "import.scanning": "Scanning…",
  "import.scanFailed": "Could not read the SSH config: {reason}",
  "import.chooseConfigTitle": "Choose an SSH config file",
  "import.trustedKeys": "Trusted host keys",
  "import.statusPresent": "already added",
  "import.statusConflict": "differs from stored key",
  "import.selectedOf": "{selected} of {count} selected",
  "import.keyNote": "key {name}",
  "import.keyNoteState": "key {name} ({state})",
  "import.included": "+{count} included",
  "import.nothingToImport": "Nothing to import from these files.",
  "import.copyKeys": "Copy the private keys these hosts reference",
  "import.copyKeysDesc":
    "Each IdentityFile is read into the keychain and encrypted with the OS " +
    "keystore. Without this, imported hosts are set to use your SSH agent instead.",
  "import.importing": "Importing…",
  "import.importSelected": "Import {count} selected",
  "import.nothingSelected": "Nothing selected",
  "import.imported": "Imported {what}",
  "import.nothingNew": "Nothing new to import",
  "import.failed": "Import failed: {reason}",
  "import.hostKeyCount_one": "{count} host key",
  "import.hostKeyCount_other": "{count} host keys",
  "import.report": "Imported {hosts} hosts, {keys} keys, {hostKeys} host keys.",
  "import.reportSkipped": "{count} already present.",
  "import.reportRelayed": "{count} set to connect through a jump host.",
  "import.skipHashed": "{count} hashed",
  "import.skipPatterns": "{count} wildcard",
  "import.skipMarkers": "{count} certificate/revoked",
  "import.skipMalformed": "{count} unreadable",
  "import.skipped": "{what} skipped",

  /* ---------------------------------------------------------------- *
   * Importing from other terminals
   * ---------------------------------------------------------------- */
  "appImport.title": "From other apps",
  "appImport.desc":
    "Hosts, port forwards, folders and serial or desktop settings come across. " +
    "Passwords stay behind; each app keeps those encrypted with its own scheme.",
  "appImport.checking": "Checking…",
  "appImport.notFound": "Not found",
  "appImport.sessionCount_one": "{count} saved session",
  "appImport.sessionCount_other": "{count} saved sessions",
  "appImport.import": "Import",
  "appImport.chooseFile": "Choose a MobaXterm file…",
  "appImport.choosePortable": "Portable install? Choose a MobaXterm file…",
  "appImport.chooseFileHint":
    "A portable MobaXterm.ini, or a .mxtsessions export",
  "appImport.chooseFileTitle": "Choose a MobaXterm.ini or .mxtsessions file",
  "appImport.fileKind": "MobaXterm sessions",
  "appImport.scanFailed": "Could not read the {source} sessions: {reason}",
  "appImport.sessionsOf": "{app} sessions",
  "appImport.nothingIn": "Nothing importable in {app}.",
  "appImport.inFolder": "in {folder}",
  "appImport.keyEncrypted": "passphrase-protected",
  "appImport.keyNeedsConversion": "needs conversion",
  "appImport.keyUnreadable": "unreadable",
  "appImport.copyKeysDesc":
    "Each key file is read into the keychain and encrypted with the OS " +
    "keystore. Without this, imported hosts are set to use your SSH agent instead.",
  "appImport.chooseNextsshTitle": "Choose a NextSSH backup file",
  "appImport.copyNextsshKeysDesc":
    "Private keys in the backup are stored in the keychain and encrypted with the OS " +
    "keystore. Without this, hosts with a password use that password; the rest use your SSH agent.",
  "appImport.nextsshFileKind": "NextSSH backup",
  "appImport.nextsshHint": "Choose a backup file",
  "appImport.report": "Imported {hosts} hosts",

  /* ---------------------------------------------------------------- *
   * Settings: the category list
   * ---------------------------------------------------------------- */
  "settings.nav.aria": "Settings categories",
  "settings.nav.general": "General",
  "settings.nav.appearance": "Appearance",
  "settings.nav.terminal": "Terminal",
  "settings.nav.monitoring": "Monitoring",
  "settings.nav.logging": "Logging",
  "settings.nav.security": "Security",
  "settings.nav.account": "WebDAV Sync",
  "settings.nav.backup": "Backup / Import",
  "settings.nav.about": "About",

  /* ---------------------------------------------------------------- *
   * Settings: General
   * ---------------------------------------------------------------- */
  "settings.general.title": "General",
  "settings.general.desc": "How the app behaves when it starts.",
  "settings.general.language": "Language",
  "settings.general.languageDesc":
    "The language the app’s own text is shown in. Terminal output " +
    "and anything your servers print is left exactly as it arrives.",
  "settings.general.languageChanged": "Language changed to {language}",
  "settings.general.startup": "Start at login",
  "settings.general.startupDesc":
    "Open NoxSSH automatically when you sign in to this computer",
  "settings.general.startupOn": "NoxSSH will open when you sign in",
  "settings.general.startupOff":
    "NoxSSH will no longer open when you sign in",
  "settings.general.startupFailed": "That could not be changed",
  "settings.general.startupUnknown":
    "Could not read whether the app starts at boot",
  "settings.general.restore": "Restore sessions",
  "settings.general.restoreDesc":
    "Reopen the tabs that were open when the app closed and " +
    "reconnect to their hosts",

  /* ---------------------------------------------------------------- *
   * Settings: Appearance
   * ---------------------------------------------------------------- */
  "settings.appearance.title": "Appearance",
  "settings.appearance.desc": "How the app itself looks.",
  "settings.appearance.theme": "Theme",
  "settings.appearance.themeDesc": "Select your preferred interface theme",
  "settings.appearance.themeCustomDesc":
    "The app is using your own palette. Pick one to start " +
    "from below, or set every color yourself.",
  "settings.appearance.theme.light": "Light",
  "settings.appearance.theme.dark": "Dark",
  "settings.appearance.theme.system": "System",
  "settings.appearance.theme.custom": "Custom",
  "settings.appearance.themeToast.light": "Light Mode",
  "settings.appearance.themeToast.dark": "Dark Mode",
  "settings.appearance.themeToast.system": "System",
  "settings.appearance.themeToast.custom": "Custom",
  "settings.appearance.themeChanged": "Theme changed to {theme}",
  "settings.appearance.appColors": "App Colors",
  "settings.appearance.appColorsDesc":
    "A palette to start from. Every surface in the app is " + "drawn from it.",
  "settings.appearance.appColorsChanged": "App colors changed to {palette}",
  "settings.appearance.yours": "Yours",
  "settings.appearance.customColors": "Custom Colors",
  "settings.appearance.customColorsDesc":
    "Set the window, panel, control and text colors yourself",
  "settings.appearance.editColors": "Edit colors",
  "settings.appearance.colorsApplied": "App colors applied",
  "settings.appearance.showLogo": "Show the logo",
  "settings.appearance.showLogoDesc":
    "The mark in the title bar. Turning it off gives the tab " +
    "strip the space instead.",
  "settings.appearance.showLogoAria": "Show the logo in the title bar",
  "settings.appearance.logoShown": "Logo shown",
  "settings.appearance.logoHidden": "Logo hidden",
  "settings.appearance.customLogo": "Custom logo",
  "settings.appearance.customLogoSet":
    "Your own image, in place of the NoxSSH logo.",
  "settings.appearance.customLogoDesc":
    "Use your own image instead of the NoxSSH logo. PNG, " +
    "JPG, GIF, WebP, SVG, BMP or ICO, up to 512 KB.",
  "settings.appearance.choosing": "Choosing…",
  "settings.appearance.chooseImage": "Choose image",
  "settings.appearance.logoUnreadable": "That image could not be read",
  "settings.appearance.logoSet": "Logo set to {name}",
  "settings.appearance.logoCleared": "Back to the NoxSSH logo",
  "settings.appearance.position": "Position",
  "settings.appearance.positionDesc":
    "Which end of the title bar the mark sits at: beside the " +
    "menu button, or over by the window buttons.",
  "settings.appearance.positionAria": "Logo position",
  "settings.appearance.logoMovedLeft": "Logo moved left",
  "settings.appearance.logoMovedRight": "Logo moved right",

  /* ---------------------------------------------------------------- *
   * Settings: Terminal
   * ---------------------------------------------------------------- */
  "settings.terminal.title": "Terminal",
  "settings.terminal.desc":
    "How the shell looks inside a session, and what is kept of it.",
  "settings.terminal.font": "Font",
  "settings.terminal.fontAria": "Terminal font",
  "settings.terminal.fontDesc":
    "Only faces this machine actually has are listed. JetBrains Mono " +
    "ships with the app.",
  "settings.terminal.fontMissing":
    "This font is no longer installed on this machine, so the " +
    "terminal has fallen back to JetBrains Mono.",
  "settings.terminal.fontBundled": "bundled",
  "settings.terminal.fontNotInstalled": "not installed",
  "settings.terminal.size": "Size",
  "settings.terminal.sizeAria": "Font size",
  "settings.terminal.sizeDesc":
    "Applies to every open session. Each one refits and tells the " +
    "remote its new window size.",
  "settings.terminal.weight": "Weight",
  "settings.terminal.weightAria": "Font weight",
  "settings.terminal.weightDesc":
    "Bold keeps its contrast: it is drawn 300 heavier than whatever " +
    "is set here.",
  "settings.terminal.lineHeight": "Line height",
  "settings.terminal.lineHeightAria": "Line height",
  "settings.terminal.lineHeightDesc":
    "A multiple of the font size. Taller lines cost rows, which " +
    "the remote is told about.",
  "settings.terminal.letterSpacing": "Letter spacing",
  "settings.terminal.letterSpacingAria": "Letter spacing",
  "settings.terminal.letterSpacingDesc":
    "Added to every cell. Negative tightens a face that sets " +
    "too loose for a terminal.",
  "settings.terminal.ligatures": "Ligatures",
  "settings.terminal.ligaturesDesc":
    "Draws pairs like -> and != as one glyph. Turns off GPU " +
    "rendering, which cannot draw them, so a very busy session may scroll less smoothly.",
  "settings.terminal.ligaturesNone":
    "{font} has no ligatures, so this will not change anything. " +
    "JetBrains Mono, Cascadia Code and Fira Code have them.",
  "settings.terminal.thisFont": "This font",
  "settings.terminal.cursor": "Cursor",
  "settings.terminal.cursorAria": "Cursor style",
  "settings.terminal.cursorDesc":
    "What the caret looks like where the shell is waiting.",
  "settings.terminal.cursor.bar": "Bar",
  "settings.terminal.cursor.block": "Block",
  "settings.terminal.cursor.underline": "Underline",
  "settings.terminal.blink": "Blink the cursor",
  "settings.terminal.scrollback": "Scrollback",
  "settings.terminal.scrollbackAria": "Scrollback lines",
  "settings.terminal.scrollbackDesc":
    "Lines kept above the top of the window, per session. " +
    "Find-in-scrollback searches all of them, and every line costs memory in this window " +
    "rather than on the server.",
  "settings.terminal.smoothScroll": "Smooth scrolling",
  "settings.terminal.smoothScrollAria": "Smooth scroll duration",
  "settings.terminal.smoothScrollDesc":
    "How long wheel and trackpad movements take to settle. " +
    "Turn it off to follow input immediately.",
  "settings.terminal.smoothScrollMs": "{value} ms",
  "settings.terminal.links": "Opening links",
  "settings.terminal.linksDesc":
    "A URL printed in the session is clickable and opens in your " +
    "browser. Asking for {modifier} as well is what editors do: it stops a click meant for " +
    "the text under a URL from throwing a browser at the screen mid-session.",
  "settings.terminal.link.click": "Click",
  "settings.terminal.link.modifier": "{modifier} + click",
  "settings.terminal.localShell": "Default shell",
  "settings.terminal.localShellDesc": "Used by local terminals you open from now on. Leave it empty to follow the system, or give a full path or a command name.",
  "settings.terminal.localShellReset": "Use system default",
  "settings.terminal.reset": "Back to the defaults",
  "settings.terminal.resetAlready":
    "Everything above is already at its default.",
  "settings.terminal.resetDesc":
    "Resets the font, spacing, cursor, scrollback, scrolling and " +
    "link clicking. Leaves the colour scheme alone.",
  "settings.terminal.resetDone": "Terminal type reset",
  "settings.terminal.colors": "Terminal Colors",
  "settings.terminal.colorsDesc":
    "Choose a color scheme for your terminal, or build your own",
  "settings.terminal.custom": "Custom",
  "settings.terminal.customTheme": "Custom Theme",
  "settings.terminal.customThemeDesc":
    "Set your own background, text, cursor and ANSI colors",
  "settings.terminal.themeChanged": "Terminal theme changed to {theme}",
  "settings.terminal.customApplied": "Custom terminal theme applied",

  /* ---------------------------------------------------------------- *
   * Settings: Monitoring
   * ---------------------------------------------------------------- */
  "settings.monitoring.title": "Monitoring",
  "settings.monitoring.desc":
    "Check that hosts are still reachable while the app is open, and " +
    "get a notification when one stops answering. It takes two switches: this page turns the " +
    "feature on, and each host you want watched is switched on in its own editor.",
  "settings.monitoring.unreadable":
    "Monitoring could not be read from the app. Restart NoxSSH " +
    "and open this page again.",
  "settings.monitoring.saveFailed": "Could not save that setting",
  "settings.monitoring.checkFailed": "Could not check the hosts",
  "settings.monitoring.master": "Watch hosts for outages",
  "settings.monitoring.masterDesc":
    "The master switch. Hosts are watched one at a time rather " +
    "than all at once, so this on its own checks nothing: each host you want watched is " +
    "switched on in its own editor, under Monitoring.",
  "settings.monitoring.interval": "How often",
  "settings.monitoring.intervalDesc":
    "Every watched host is checked on this interval. A check is " +
    "a single connection that is closed the moment it opens, so this is cheap even on a long " +
    "host list.",
  "settings.monitoring.timeout": "How long to wait",
  "settings.monitoring.timeoutDesc":
    "A host that has not accepted the connection within this has " +
    "failed the check. Worth raising for something on the far side of a VPN.",
  "settings.monitoring.failures": "Before calling it offline",
  "settings.monitoring.failuresDesc":
    "How many checks in a row have to fail. On wifi, leave this " +
    "at two or more: a single dropped packet is not a server going down, and being told that " +
    "it is, once a minute, is how a notification stops being read.",
  "settings.monitoring.notify": "Notify me when a host goes offline",
  "settings.monitoring.notifyDesc":
    "A desktop notification, once, when a host crosses from " +
    "answering to not. Turn this off to keep the states on the host cards and the bell " +
    "without being interrupted by them.",
  "settings.monitoring.notifyBack": "And when it comes back",
  "settings.monitoring.notifyBackDesc":
    "A second notification when a host that was down starts " +
    "answering again, saying how long it was gone for.",
  "settings.monitoring.list": "What is being watched",
  "settings.monitoring.checkNow": "Check now",
  "settings.monitoring.checking": "Checking…",
  "settings.monitoring.noneWatched":
    "Watching is switched on per host, in the host editor.",
  "settings.monitoring.watched_one": "{count} host.",
  "settings.monitoring.watched_other": "{count} hosts.",
  "settings.monitoring.watchedButOff_one":
    "{count} host set up, and nothing checking it while " +
    "the switch above is off.",
  "settings.monitoring.watchedButOff_other":
    "{count} hosts set up, and nothing checking them " +
    "while the switch above is off.",
  "settings.monitoring.watchedWithOffline_one":
    "{count} host, {offline} not answering.",
  "settings.monitoring.watchedWithOffline_other":
    "{count} hosts, {offline} not answering.",
  "settings.monitoring.emptyList": "No hosts are being watched yet.",
  "settings.monitoring.emptyListHow":
    "Open a host from the Hosts page, find Monitoring under " +
    "Optional, and switch on “Watch this host”.",
  "settings.monitoring.noNetwork":
    "This machine has no network connection, so nothing is being " +
    "checked and nothing has been reported offline.",
  "settings.monitoring.allFailed":
    "Every host failed the last check at the same moment, which is " +
    "usually this machine rather than all of them. Those results were discarded and nothing " +
    "was reported.",
  "settings.monitoring.lastChecked": "Last checked {when}.",

  /* ---------------------------------------------------------------- *
   * Settings: Logging
   * ---------------------------------------------------------------- */
  "settings.logging.title": "Logging",
  "settings.logging.desc":
    "Write what each session showed to a file, and decide which sessions " +
    "are recorded and how long the files are kept.",
  "settings.logging.saveFailed": "Could not save that setting",
  "settings.logging.folderFailed": "Could not use that folder",
  "settings.logging.folderChanged": "Session logs will go there from now on",
  "settings.logging.openFailed": "Could not open that folder",
  "settings.logging.revealFailed": "Could not find that log",
  "settings.logging.recordAll": "Record every session",
  "settings.logging.recordAllDesc":
    "Write what the server prints to a file, for every session as " +
    "it opens. A single session can always be recorded on its own from its header, without " +
    "turning this on.",
  "settings.logging.whichSessions": "Which sessions",
  "settings.logging.whichSessionsDesc":
    "What kinds of session the switch above records. " +
    "Recording one session from its own header ignores this list.",
  "settings.logging.format": "What to write",
  "settings.logging.formatDesc":
    "Readable strips the colour and cursor codes, which is what " +
    "makes a log greppable. Verbatim keeps every byte, for replaying it through a terminal " +
    "later.",
  "settings.logging.formatPlain": "Readable",
  "settings.logging.formatRaw": "Verbatim",
  "settings.logging.timestamps": "Stamp each line with the time",
  "settings.logging.timestampsDesc":
    "Prefixes every line with the local time it arrived.",
  "settings.logging.timestampsUnavailable":
    "Not available for verbatim logs: a timestamp in the " +
    "middle of an escape sequence would corrupt it.",
  "settings.logging.retention": "How long to keep them",
  "settings.logging.retentionDesc":
    "Older transcripts are deleted, at launch and as sessions " +
    "open. One still being written is never touched, whatever its age.",
  "settings.logging.forever": "Forever",
  "settings.logging.days_one": "{count} day",
  "settings.logging.days_other": "{count} days",
  "settings.logging.cap": "Cap the folder size",
  "settings.logging.capDesc":
    "Once the folder grows past this, the oldest transcripts are " +
    "deleted first until it fits again.",
  "settings.logging.noCap": "No cap",
  "settings.logging.folder": "Where they go",
  "settings.logging.folderDesc":
    "Logs hold whatever was on screen, which for a session that ran " +
    "a password manager or printed a token is as sensitive as the credentials themselves. " +
    "Keep them somewhere you would keep those.",
  "settings.logging.openFolder": "Open the folder",
  "settings.logging.defaultFolder": "Back to the default folder",
  "settings.logging.showInFolder": "Show in folder",

  /* ---------------------------------------------------------------- *
   * Settings: Security
   * ---------------------------------------------------------------- */
  "settings.security.title": "Security",
  "settings.security.desc":
    "Who can open this app, and which servers it trusts.",

  "settings.lock.title": "Opening password",
  "settings.lock.badgeOn": "on",
  "settings.lock.descOn":
    "Asked for every time the app opens. Your saved passwords, keys and " +
    "passphrases are encrypted with it, so the stored file is unreadable without it.",
  "settings.lock.descOff":
    "Require a password to open the app, and encrypt your saved passwords, " +
    "keys and passphrases with it.",
  "settings.lock.warnOn":
    "There is no recovery. If you forget this password the saved " +
    "credentials cannot be read back.",
  "settings.lock.warnOff":
    "Without it, credentials are protected only by the OS keystore, which " +
    "means anyone signed in as you can read them.",
  "settings.lock.lockNow": "Lock now",
  "settings.lock.setPassword": "Set password",
  "settings.lock.changePassword": "Change password",
  "settings.lock.removePassword": "Remove password",
  "settings.lock.currentPassword": "Current password",
  "settings.lock.password": "Password",
  "settings.lock.newPassword": "New password",
  "settings.lock.confirmPassword": "Confirm password",
  "settings.lock.mismatch": "The two passwords do not match",
  "settings.lock.failed": "That did not work",
  "settings.lock.passwordSet": "Opening password set",
  "settings.lock.passwordChanged": "Password changed",
  "settings.lock.passwordRemoved": "Opening password removed",
  "settings.lock.acknowledge": "I understand this password cannot be recovered",
  "settings.lock.acknowledgeDesc":
    "Your saved passwords, keys and passphrases are encrypted with " +
    "it. Forget it and they cannot be read back, by this app or anything else.",
  "settings.lock.confirmTitle": "Lock the app now?",
  "settings.lock.confirmMessage":
    "Every open session will be disconnected, and the password will " +
    "be needed to get back in.",
  "settings.lock.confirmAction": "Lock",

  "settings.knownHosts.title": "Known hosts",
  "settings.knownHosts.desc":
    "Server keys you have trusted. Forget one to be asked about it " +
    "again, which you need if a server was legitimately rebuilt.",
  "settings.knownHosts.unknownType": "unknown",
  "settings.knownHosts.copy": "Copy fingerprint",
  "settings.knownHosts.copied": "Fingerprint copied",
  "settings.knownHosts.forget": "Forget",
  "settings.knownHosts.forgetKey": "Forget this key",
  "settings.knownHosts.keyCount_one": "{count} key",
  "settings.knownHosts.keyCount_other": "{count} keys",
  "settings.knownHosts.empty": "No host keys trusted yet",
  "settings.knownHosts.emptyNote":
    "The first time you connect to a server, its key will be " +
    "recorded here.",
  "settings.knownHosts.confirmTitle": "Forget this host key?",
  "settings.knownHosts.confirmMessage":
    "{host} will be treated as a new host the next time you " +
    "connect, and you will be asked to confirm its key again.",
  "settings.knownHosts.forgotHost": "Forgot {host}",
  "settings.knownHosts.forgotKey": "Forgot the {type} key for {host}",

  /* ---------------------------------------------------------------- *
   * Settings: Account
   * ---------------------------------------------------------------- */
  "settings.account.title": "WebDAV Sync",
  "settings.account.webdavUrl": "WebDAV URL",
  "settings.account.webdavUrlHint":
    "Enter only the server address, e.g. https://dav.jianguoyun.com/dav/. NoxSSH/ is appended automatically as the backup path.",
  "settings.account.username": "Username",
  "settings.account.webdavPassword": "WebDAV Password",
  "settings.account.webdavPasswordHint":
    "HTTP Basic Auth password for your WebDAV server (stored securely).",
  "settings.account.syncPassphrase": "Sync Passphrase",
  "settings.account.syncPassphraseHint":
    "Used to encrypt your sync data before uploading. You will need this passphrase on any other device to restore.",
  "settings.account.saveUrlUser": "Save URL & Username",
  "settings.account.saveSecrets": "Save Passwords",
  "settings.account.test": "Test connection",
  "settings.account.testing": "Testing...",
  "settings.account.testOk": "Connection successful",
  "settings.account.enableSync": "Enable WebDAV sync",
  "settings.account.enableSyncDesc":
    "When on, local changes upload after about 8 seconds. The server is checked every 5 minutes, and again when you unlock or wake the computer. If the server copy is ahead, it is merged in before uploading.",
  "settings.account.saveNowHint":
    "Upload this computer’s current data now, without waiting for the automatic upload.",
  "settings.account.restoreNowHint":
    "Download the server copy now and replace the data on this computer, without waiting for the next automatic check.",
  "settings.account.syncOn": "WebDAV sync enabled",
  "settings.account.syncOff": "WebDAV sync disabled",
  "settings.account.configSaved": "Settings saved",
  "settings.account.secretsSaved": "Credentials updated",
  "settings.account.backedUp": "Uploaded to WebDAV",
  "settings.account.saveNow": "Upload now",
  "settings.account.saving": "Uploading…",
  "settings.account.savedAgo": "Uploaded {when}",
  "settings.account.notSavedYet": "Not uploaded yet",
  "settings.account.restoreNow": "Download now",
  "settings.account.restoring": "Downloading…",
  "settings.account.restored": "Downloaded from WebDAV",
  "settings.account.notRestoredYet": "Not downloaded yet",
  "settings.account.restoredAgo": "Downloaded {when}",
  "settings.account.webdavPrivacyNote":
    "Your data is encrypted on this device with the sync passphrase before it leaves. The WebDAV password is only used for authentication.",
  "settings.account.backupSection": "Historical backups",
  "settings.account.backupEnabled": "Enable historical backups",
  "settings.account.backupEnabledDesc":
    "Create timestamped encrypted backup files on the server on a schedule, separate from the current sync data.",
  "settings.account.backupFrequency": "Backup frequency",
  "settings.account.backupFrequencyManual": "Manual only",
  "settings.account.backupFrequencyHourly": "Hourly",
  "settings.account.backupFrequencyDaily": "Daily",
  "settings.account.backupFrequencyWeekly": "Weekly",
  "settings.account.maxBackups": "Keep at most",
  "settings.account.maxBackupsSuffix": "",
  "settings.account.backupNow": "Backup now",
  "settings.account.backingUp": "Backing up…",
  "settings.account.backupsTitle": "Available versions",
  "settings.account.noBackups": "No historical backups yet",
  "settings.account.restoreVersion": "Restore this version",
  "settings.account.restoringVersion": "Restoring…",
  "settings.account.backupCreated": "Backup created",
  "settings.account.backupRestored": "Restored from historical backup",
  "settings.account.lastBackup": "Last backup",
  "settings.account.backupOnNow": "Historical backups enabled",
  "settings.account.backupOffNow": "Historical backups disabled",
  "settings.account.revision": "Revision",
  "settings.account.justNow": "just now",
  "settings.account.minutesAgo": "{count}m ago",
  "settings.account.hoursAgo": "{count}h ago",
  "settings.account.daysAgo": "{count}d ago",
  "settings.account.proxyCount_one": "{count} proxy",
  "settings.account.proxyCount_other": "{count} proxies",
  "settings.account.deletingVersion": "Deleting…",
  "settings.account.backupDeleted": "Backup deleted",
  "settings.account.resetLocalTitle": "Reset this device",
  "settings.account.resetLocalDesc":
    "Removes hosts, keys, snippets, proxies, known hosts and the WebDAV sync setup on this computer. Sync data and historical backups already on the server are left alone.",
  "settings.account.resetLocal": "Clear local data",
  "settings.account.resettingLocal": "Clearing…",
  "settings.account.resetLocalConfirmTitle": "Clear local data?",
  "settings.account.resetLocalConfirmMessage":
    "Hosts, keys, snippets, proxies, known hosts and the WebDAV URL, account and passphrase on this computer will be deleted. Files already on the server are left alone.",
  "settings.account.resetLocalConfirm": "Clear this device",
  "settings.account.localResetDone": "Local data cleared",

  /* ---------------------------------------------------------------- *
   * Settings: Backup
   * ---------------------------------------------------------------- */
  "settings.backup.title": "Backup / Import",
  "settings.backup.desc": "Bring an existing setup in, or take a copy out.",
  "settings.backup.exportTitle": "Export a backup",
  "settings.backup.exportDesc":
    "Writes every host, folder, SSH key, snippet, port forward and " +
    "trusted host key to a single encrypted file, protected by a passphrase you choose here.",
  "settings.backup.exportNote":
    "The passphrase is independent of your opening password, so the " +
    "file opens on a machine that has never seen this one.",
  "settings.backup.create": "Create backup",
  "settings.backup.passphrase": "Backup passphrase",
  "settings.backup.confirmPassphrase": "Confirm passphrase",
  "settings.backup.tooShort": "Use at least {count} characters",
  "settings.backup.mismatch": "The two passphrases do not match",
  "settings.backup.acknowledge":
    "I understand this file contains my saved credentials",
  "settings.backup.acknowledgeDesc":
    "Anyone who has both the file and this passphrase can read " +
    "every stored password, private key and passphrase in it. Keep it somewhere you would " +
    "keep the credentials themselves.",
  "settings.backup.chooseLocation": "Choose location…",
  "settings.backup.exportFailed": "The backup could not be written",
  "settings.backup.exported": "Backup saved: {hosts}, {keys}, {snippets}, {bookmarks}",
  "settings.backup.restoreTitle": "Restore a backup",
  "settings.backup.restoreDesc":
    "Reads a .cbbackup file and adds what it holds. You are shown " +
    "what is in it before anything changes.",
  "settings.backup.restoreNote":
    "Anything already here is left alone by default, so restoring " +
    "twice is safe.",
  "settings.backup.chooseFile": "Choose file…",
  "settings.backup.openTitle": "Open encrypted backup",
  "settings.backup.fileKind": "NoxSSH backup",
  "settings.backup.pickerFailed": "Could not open the file picker",
  "settings.backup.file": "File",
  "settings.backup.open": "Open backup",
  "settings.backup.opening": "Opening…",
  "settings.backup.openFailed": "That backup could not be opened",
  "settings.backup.from": "Backup from {when}",
  "settings.backup.unknownDate": "an unknown date",
  "settings.backup.appVersion": "app {version}",
  "settings.backup.emptyFile": "This backup is empty.",
  "settings.backup.folders": "Folders",
  "settings.backup.keys": "SSH keys",
  "settings.backup.newCount": "{count} new",
  "settings.backup.existingReplaced": "{count} already here, will be replaced",
  "settings.backup.existingSkipped": "{count} already here, will be skipped",
  "settings.backup.trustedKeys": "Trusted keys",
  "settings.backup.hostWord_one": "host",
  "settings.backup.hostWord_other": "hosts",
  "settings.backup.overwrite": "Replace items that are already here",
  "settings.backup.overwriteDesc":
    "Matches on the record’s id, not its name. Leave this off to " +
    "add only what is missing; turn it on to make this machine match the backup, discarding " +
    "local edits to those records.",
  "settings.backup.overwriteWarning":
    "Local changes to the matching records will be lost.",
  "settings.backup.restore": "Restore",
  "settings.backup.restoring": "Restoring…",
  "settings.backup.restoreFailed": "The restore did not finish",
  "settings.backup.restored_one": "Restored {count} new item",
  "settings.backup.restored_other": "Restored {count} new items",
  "settings.backup.restoredAndReplaced_one":
    "Restored {count} new item, replaced {replaced}",
  "settings.backup.restoredAndReplaced_other":
    "Restored {count} new items, replaced {replaced}",
  "settings.backup.duplicateKeys_one":
    "{count} host now trusts more than one key of the same " +
    "type. Check Security, then Known hosts.",
  "settings.backup.duplicateKeys_other":
    "{count} hosts now trust more than one key of the same " +
    "type. Check Security, then Known hosts.",

  /* ---------------------------------------------------------------- *
   * Settings: About
   * ---------------------------------------------------------------- */
  "settings.about.title": "About",
  "settings.about.version": "Version {version}",
  "settings.about.updates": "Updates",
  "settings.about.checking": "Checking for updates…",
  "settings.about.checkingShort": "Checking…",
  "settings.about.checkNow": "Check for updates",
  "settings.about.disabled": "Update checks are turned off for this install.",
  "settings.about.ready":
    "Version {version} is ready to install. Restart to finish.",
  "settings.about.downloading": "Downloading the update…",
  "settings.about.downloadingVersion": "Downloading version {version}…",
  "settings.about.available": "Version {version} is available.",
  "settings.about.availableToDownload":
    "Version {version} is available to download.",
  "settings.about.upToDate": "Up to date. Last checked {when}.",
  "settings.about.neverChecked": "Not checked yet.",
  "settings.about.restartToUpdate": "Restart to update",
  "settings.about.download": "Download {version}",
  "settings.about.noChecksLeft": "No checks left this hour.",
  "settings.about.noChecksUntil": "No checks left this hour, until {when}.",
  "settings.about.checksLeft_one": "{count} of {limit} check left this hour.",
  "settings.about.checksLeft_other":
    "{count} of {limit} checks left this hour.",
  "settings.about.noteInstall":
    "Updates download in the background and install when you quit. " +
    "Checking asks GitHub for the latest release and sends nothing about you or your machine.",
  "settings.about.noteNotify":
    "Updates are not installed automatically. The download opens in " +
    "your browser, where your system can check it. Checking asks GitHub for the latest " +
    "release and sends nothing about you or your machine.",

  /* ---------------------------------------------------------------- *
   * More shared words
   * ---------------------------------------------------------------- */
  "common.add": "Add",
  "common.copy": "Copy",
  "common.delete": "Delete",
  "common.deleteNamed": "Delete {name}",
  "common.edit": "Edit",
  "common.rename": "Rename",

  /* ---------------------------------------------------------------- *
   * Hosts: cards, menus, folders and the selection
   * ---------------------------------------------------------------- */
  "hosts.rootLabel": "All hosts",
  "hosts.unnamed": "Unnamed host",
  "hosts.noPort": "No port",
  "hosts.connected": "Connected",
  "hosts.viaProxy": "via proxy",
  "hosts.lastConnected": "{when}",
  "hosts.tunnelCount_one": "{count} tunnel",
  "hosts.tunnelCount_other": "{count} tunnels",
  "hosts.itemCount_one": "{count} item",
  "hosts.itemCount_other": "{count} items",
  "hosts.selectedCount": "{count} selected",
  "hosts.folderEmpty": "Empty",
  "hosts.folderActions": "Folder actions",
  "hosts.syncedBadge": "Synced",
  "hosts.syncedAccount": "Imported from legacy cloud sync",
  "hosts.syncedProject":
    "A project imported from legacy cloud sync. Its name and location are preserved",
  "hosts.upOneLevel": "Up one level",
  "hosts.dragHint":
    "Drag a card onto a folder to file it · Drag a box to pick out several",
  "hosts.dragHintFiltered": "Drag a box across the cards to pick out several",

  "hosts.open": "Open",
  "hosts.editHost": "Edit host",
  "hosts.connectVia": "Connect via {protocol}",
  "hosts.openIpmi": "Open the IPMI",
  "hosts.notSetUp": "not set up",
  "hosts.moveToFolder": "Move to folder…",
  "hosts.keepsContents": "keeps contents",
  "hosts.move": "Move",
  "hosts.tag": "Tag",
  "hosts.tags": "Tags…",
  "hosts.moveMany": "Move {what}…",
  "hosts.groupIntoFolder": "Group into a folder…",
  "hosts.clearSelection": "Clear selection",

  "hosts.deleteHostTitle": "Delete this host?",
  "hosts.deleteHostMessage":
    "“{name}” and its stored credentials will be removed. Any session " +
    "already open stays connected.",
  "hosts.deleteHost": "Delete host",
  "hosts.deleteFolderTitle": "Delete this folder?",
  "hosts.deleteFolderMessage":
    "“{name}” will be removed. Everything inside it moves up a level " +
    "rather than being deleted.",
  "hosts.deleteFolder": "Delete folder",
  "hosts.deleted": "Deleted “{name}”",
  "hosts.deleteManyTitle": "Delete {what}?",
  "hosts.deleteMany": "Delete {what}",
  "hosts.deletedMany": "Deleted {what}",
  "hosts.deleteManyHostsNote":
    "Hosts are removed along with their stored credentials, and any " +
    "session already open stays connected.",
  "hosts.deleteManyFoldersNote":
    "Folders are removed, but everything inside them moves up a " +
    "level rather than being deleted.",
  "hosts.deleteFailed": "Could not delete that: {reason}",

  "hosts.moved": "Moved {what}",
  "hosts.movedSome": "Moved {count} of {of}; the rest could not go there",
  "hosts.movedTo": "Moved {what} to {where}",
  "hosts.movedSomeTo": "Moved {count} of {of} to {where}",
  "hosts.movedInto": "Moved {what} into “{name}”",
  "hosts.nothingToMove": "Nothing to move: all of it is already there",
  "hosts.folderInsideItself": "A folder cannot be moved inside itself.",
  "hosts.moveTitle": "Move {count} items",
  "hosts.moveSubtitle": "Pick the folder they should go into.",
  "hosts.findFolder": "Find a folder…",
  "hosts.noFolderMatches": "No folder matches “{query}”.",
  "hosts.alreadyHere": "already here",
  "hosts.insideSelection": "inside the selection",

  "hosts.editFolder": "Edit folder",
  "hosts.saveFolder": "Save folder",
  "hosts.createFolder": "Create folder",
  "hosts.creating": "Creating…",
  "hosts.folderName": "Folder name",
  "hosts.folderNamePlaceholder": "e.g. AWS Servers",
  "hosts.folderSubtitle":
    "Folders group hosts. Deleting one keeps whatever was inside it.",
  "hosts.folderCreateFailed": "Could not create that folder",
  "hosts.folderCreateFailedWhy": "Could not create that folder: {reason}",
  "hosts.groupTitle": "New folder from selection",
  "hosts.groupSubtitle": "{what} will be moved into it, inside {parent}.",

  "hosts.sort": "Sort",
  "hosts.sortLabel": "Sort: {sort}",
  "hosts.sortNameAsc": "Name A-Z",
  "hosts.sortNameDesc": "Name Z-A",
  "hosts.sortRecent": "Recently used",
  "hosts.sortManual": "Manual",
  "hosts.filterByTag": "Filter by tag",
  "hosts.filteredByTags_one": "filtered by {count} tag",
  "hosts.filteredByTags_other": "filtered by {count} tags",
  "hosts.filterBy": "Filter by “{tag}”",
  "hosts.stopFilteringBy": "Stop filtering by “{tag}”",
  "hosts.searchTags": "Search tags",
  "hosts.searchTagsPlaceholder": "Search {count} tags…",
  "hosts.noTagMatches": "No tag matches “{query}”",
  "hosts.tagMode.all": "all",
  "hosts.tagMode.any": "any",
  "hosts.tagModeAllHint": "Hosts carrying every picked tag",
  "hosts.tagModeAnyHint": "Hosts carrying at least one picked tag",

  "hosts.tagTitle": "Tag hosts",
  "hosts.tagSubtitle":
    "{what} selected. Part-ticked tags are on some of them, and stay that way " +
    "unless you touch them.",
  "hosts.applying": "Applying…",
  "hosts.newTag": "New tag",
  "hosts.newTagPlaceholder": "New tag…",
  "hosts.noTagsYet": "No tags yet. Type one above to start.",
  "hosts.tagWillAdd": "will be added",
  "hosts.tagWillRemove": "will be removed",
  "hosts.tagOnAll": "on all",
  "hosts.tagOnSome": "on {on} of {total}",

  /* ---------------------------------------------------------------- *
   * What a host connects with
   * ---------------------------------------------------------------- */
  "protocol.serial": "Serial",
  "protocol.local": "Local",
  "protocol.desktop": "Desktop",  "protocol.ssh.summary": "Encrypted shell, and everything built on it",
  "protocol.ssh.detail":
    "Files, port forwarding and a remote desktop are all channels on an SSH " +
    "connection, so they are only offered here.",
  "protocol.telnet.summary": "A plain socket to a device with no SSH",
  "protocol.telnet.detail":
    "Sends everything, passwords included, in the clear. For a console " +
    "server, a PDU or a switch that has never had an SSH daemon.",
  "protocol.serial.summary": "A console cable on this machine",
  "protocol.serial.detail":
    "No network at all. The settings have to match the device exactly: a " +
    "wrong baud rate prints garbage rather than reporting an error.",
  "protocol.desktop.summary": "RDP or VNC, with no shell behind it",
  "protocol.desktop.detail":
    "Opens straight into the remote desktop and never dials SSH. For a " +
    "Windows box, which usually has no SSH server on it.",
  "protocol.ipmi.summary": "A service processor, and nothing behind it",
  "protocol.ipmi.detail":
    "Opens straight into the BMC’s own web interface and never dials the " +
    "machine. For an iDRAC, iLO or Supermicro board in front of a host this app has no " +
    "session on.",

  /* ---------------------------------------------------------------- *
   * The serial console's settings
   * ---------------------------------------------------------------- */
  "serial.port": "Serial port",
  "serial.selectPort": "Select a port…",
  "serial.rescan": "Scan for ports again",
  "serial.noPorts":
    "No serial ports found. Plug the adapter in and scan again.",
  "serial.portMissing":
    "{path} is not connected right now. It is kept on the host, and will " +
    "work again when the cable is back.",
  "serial.baudRate": "Baud rate",
  "serial.dataBits": "Data bits",
  "serial.stopBits": "Stop bits",
  "serial.parity": "Parity",
  "serial.parityNone": "None",
  "serial.parityEven": "Even",
  "serial.parityOdd": "Odd",
  "serial.parityMark": "Mark",
  "serial.paritySpace": "Space",
  "serial.flowControl": "Flow control",
  "serial.flowNone": "None",
  "serial.flowHardware": "Hardware (RTS/CTS)",
  "serial.flowSoftware": "Software (XON/XOFF)",
  "serial.enterSends": "Enter sends",
  "serial.enterSendsHint":
    "No protocol answers this. A device given the wrong one looks dead: " +
    "the prompt simply never comes back.",
  "serial.newlineCrHint": "Network gear, most consoles",
  "serial.newlineLfHint": "A Linux getty",
  "serial.newlineCrLfHint": "Some embedded monitors",
  "serial.localEcho": "Echo what I type",
  "serial.localEchoHint":
    "Turn on for a device that does not echo back. Without it the pane " +
    "stays blank while you type, which reads as a dead port rather than a quiet one.",
  "serial.dtr": "Assert DTR on open",
  "serial.dtrHint":
    "On by default, which is what most devices expect. Turn it off for a board " +
    "wired to reset on DTR, which would otherwise reboot every time this port is opened.",
  "serial.rts": "Assert RTS on open",
  "serial.rtsHint":
    "On by default. Some adapters wire RTS to a reset or boot pin.",
  "serial.rtsIgnored":
    "Ignored while hardware flow control is on: RTS belongs to the driver then.",
  "serial.noWindowSize":
    "A serial line carries no window size and no terminal type, so the " +
    "device assumes 80×24 however large the pane is.",

  /* ---------------------------------------------------------------- *
   * Port forwarding
   * ---------------------------------------------------------------- */
  "tunnel.heading": "Port forwarding",
  "tunnel.headingNote":
    "Tunnels run over this session’s connection and stop when it closes.",
  "tunnel.local": "Local",
  "tunnel.remote": "Remote",
  "tunnel.dynamic": "Dynamic",
  "tunnel.local.summary": "Reach a remote service from this machine",
  "tunnel.local.detail":
    "Opens a port here. Anything that connects to it comes out on the " +
    "server, which then dials the destination.",
  "tunnel.remote.summary": "Expose a local service on the server",
  "tunnel.remote.detail":
    "Opens a port on the server. Connections it accepts are dialled from " +
    "this machine.",
  "tunnel.dynamic.summary": "A SOCKS5 proxy through the server",
  "tunnel.dynamic.detail":
    "Opens a SOCKS5 proxy here. Each connection names its own " +
    "destination, which the server dials.",
  "tunnel.newTitle": "New port forward",
  "tunnel.editTitle": "Edit port forward",
  "tunnel.add": "Add forward",
  "tunnel.added": "Forward added",
  "tunnel.updated": "Forward updated",
  "tunnel.removed": "Forward removed",
  "tunnel.removeTitle": "Remove this port forward?",
  "tunnel.removeMessage": "{tunnel} will be stopped and removed from {host}.",
  "tunnel.label": "Label",
  "tunnel.labelHint": "Optional, shown instead of the addresses",
  "tunnel.labelPlaceholder": "e.g. Production database",
  "tunnel.listenAddress": "Listen address",
  "tunnel.listenPort": "Listen port",
  "tunnel.bindAddress": "Bind address on the server",
  "tunnel.bindAddressHint":
    'Needs "GatewayPorts yes" for anything but loopback',
  "tunnel.remotePort": "Remote port",
  "tunnel.autoPort": "0 = auto",
  "tunnel.destHost": "Destination host",
  "tunnel.destHostLocalHint": "Resolved from this machine",
  "tunnel.destHostRemoteHint":
    "Resolved from the server, so its private names work",
  "tunnel.destPort": "Destination port",
  "tunnel.autoStart": "Start with the connection",
  "tunnel.autoStartHint":
    "Brought up whenever this host connects, including after a reconnect.",
  "tunnel.autoBadge": "auto",
  "tunnel.exposedWarning":
    "Anyone who can reach this machine on the network will be able to use " +
    "this forward. Use 127.0.0.1 unless you mean to share it.",
  "tunnel.badRemotePort": "Remote port must be between 0 and 65535",
  "tunnel.badListenPort": "Listen port must be between 1 and 65535",
  "tunnel.destHostRequired": "Destination host is required",
  "tunnel.badDestPort": "Destination port must be between 1 and 65535",
  "tunnel.anywhere": "anywhere",
  "tunnel.serverWord": "server",
  "tunnel.usageLocal": "Connect to {where}",
  "tunnel.usageRemote": "On the server: {where}",
  "tunnel.usageDynamic": "SOCKS5 proxy at {where}",
  "tunnel.stateActive": "Active",
  "tunnel.stateStarting": "Starting…",
  "tunnel.stateStopped": "Stopped",
  "tunnel.stateFailed": "Failed",
  "tunnel.start": "Start",
  "tunnel.stop": "Stop",
  "tunnel.startAll": "Start all",
  "tunnel.stopAll": "Stop all",
  "tunnel.connections": "conn",
  "tunnel.copyAddress": "Copy address",
  "tunnel.addressCopied": "Address copied",
  "tunnel.lastError": "last error: {error}",
  "tunnel.sessionDown":
    "The session is not connected. Forwards will start again when it " +
    "reconnects.",
  "tunnel.empty": "No port forwards yet",
  "tunnel.emptyNote":
    "Forward a port to reach a database or an internal dashboard through this " +
    "server, or open a SOCKS proxy to browse from it.",
  "tunnel.editorEmpty":
    "Forward a port to reach a database or internal service through this " +
    "host, or open a SOCKS proxy to browse from it.",

  /* ---------------------------------------------------------------- *
   * Connection overlay (host key, extra auth, retry)
   * ---------------------------------------------------------------- */
  "session.additionalAuth": "Additional authentication",
  "session.closePane": "Close pane",
  "session.connectingTo": "Connecting to {title}",
  "session.continue": "Continue",
  "session.copied": "Copied",
  "session.copyFingerprint": "Copy fingerprint",
  "session.couldNotConnect": "Could not connect",
  "session.disconnect": "Disconnect",
  "session.hostKeyChanged": "Host key has changed",
  "session.hostKeyChangedDesc":
    "The key this server presented is not the one you trusted for this " +
    "address.",
  "session.hostKeyChangedWarn":
    "A server that was rebuilt or rekeyed looks exactly like this. So does a " +
    "connection someone else is sitting in the middle of. Do not continue unless you know which one it is.",
  "session.hostKeyUnknown": "Unknown host key",
  "session.hostKeyUnknownDesc":
    "This server has not been seen before. Check its fingerprint against one you got " +
    "from the server itself, not over this connection.",
  "session.replaceStoredKey": "Replace stored key",
  "session.response": "Response",
  "session.retryAttempt": "(attempt {attempt} of {max})",
  "session.retryIn": "Trying again in {seconds}s",
  "session.retryNow": "Retry now",
  "session.statusConnected": "Connected",
  "session.statusConnecting": "Connecting…",
  "session.statusDisconnected": "Disconnected",
  "session.statusFailed": "Disconnected, could not reconnect",
  "session.statusFailedShort": "Could not reconnect",
  "session.statusReconnecting": "Reconnecting…",
  "session.statusRetrying":
    "Reconnecting in {seconds}s (attempt {attempt} of {max})",
  "session.statusRetryingShort": "Retrying in {seconds}s",
  "session.trustAndConnect": "Trust and connect",
  "session.tryAgain": "Try again",
  "session.unknownKeyType": "unknown",

  /* ---------------------------------------------------------------- *
   * SFTP file browser, transfers, and remote editing
   * ---------------------------------------------------------------- */
  "sftp.nav.back": "Back",
  "sftp.nav.forward": "Forward",
  "sftp.nav.up": "Up one level",
  "sftp.nav.home": "Home directory",
  "sftp.nav.refresh": "Refresh",
  "sftp.nav.typePath": "Click to type a path",
  "sftp.filter.clear": "Clear filter",
  "sftp.filter.showHidden": "Show dotfiles",
  "sftp.filter.hideHidden": "Hide dotfiles",
  "sftp.action.open": "Open",
  "sftp.action.newFolder": "New folder",
  "sftp.action.newFile": "New file",
  "sftp.action.uploadFiles": "Upload files",
  "sftp.action.uploadFolder": "Upload folder",
  "sftp.action.uploadFilesEllipsis": "Upload files…",
  "sftp.action.uploadFolderEllipsis": "Upload folder…",
  "sftp.action.download": "Download",
  "sftp.action.downloadTo": "Download to…",
  "sftp.action.downloadSelected": "Download selected",
  "sftp.action.deleteSelected": "Delete selected",
  "sftp.action.stopEditing": "Stop editing",
  "sftp.action.editLocally": "Edit locally",
  "sftp.action.cut": "Cut",
  "sftp.action.paste": "Paste",
  "sftp.action.pasteCount": "Paste ({count})",
  "sftp.action.duplicate": "Duplicate",
  "sftp.action.extractHere": "Extract here",
  "sftp.action.compress": "Compress",
  "sftp.action.permissions": "Permissions…",
  "sftp.action.copyPath": "Copy path",
  "sftp.action.properties": "Properties",
  "sftp.action.deleteCount_one": "Delete {count} item",
  "sftp.action.deleteCount_other": "Delete {count} items",
  "sftp.dialog.downloadTo": "Download to…",
  "sftp.dialog.uploadFiles": "Select files to upload",
  "sftp.dialog.uploadFolder": "Select a folder to upload",
  "sftp.input.newFolderName": "New folder name",
  "sftp.input.newFileName": "New file name",
  "sftp.column.name": "Name",
  "sftp.column.size": "Size",
  "sftp.column.modified": "Modified",
  "sftp.column.permissions": "Permissions",
  "sftp.empty.folder": "This folder is empty",
  "sftp.empty.dropHint": "Drop files here to upload",
  "sftp.status.itemCount_one": "{count} item",
  "sftp.status.itemCount_other": "{count} items",
  "sftp.status.itemCountFiltered_one": "Showing {count} item out of {total}",
  "sftp.status.itemCountFiltered_other": "Showing {count} items out of {total}",
  "sftp.status.selectedCount_one": "{count} item selected",
  "sftp.status.selectedCount_other": "{count} items selected",
  "sftp.status.selectedCountWithSize_one": "{count} item selected ({size})",
  "sftp.status.selectedCountWithSize_other": "{count} items selected ({size})",
  "sftp.status.editorCount_one": "{count} file open in editor",
  "sftp.status.editorCount_other": "{count} files open in editor",
  "sftp.status.freeOfTotal": "{free} free of {total}",
  "sftp.status.freeSpaceHint": "Free space on this filesystem",
  "sftp.status.dropToUpload": "Drop files to upload",
  "sftp.init.unavailable": "SFTP is unavailable",
  "sftp.init.openFailed": "Could not open SFTP",
  "sftp.init.readFailed": "Could not read the remote directory",
  "sftp.error.enterPath": "Enter a path",
  "sftp.error.openPath": "Could not open {path}",
  "sftp.error.noSuchDirectory": "No such directory",
  "sftp.error.brokenSymlink": "Broken symbolic link: {name}",
  "sftp.error.operationFailed": "Operation failed",
  "sftp.error.invalidName": "A name cannot contain \"/\"",
  "sftp.error.openFile": "Could not open file",
  "sftp.error.pasteInsideItself": "A folder cannot be pasted inside itself",
  "sftp.error.sameFolder": "Source and destination are the same folder",
  "sftp.error.dropLocalOnly": "Only files from your computer can be dropped here",
  "sftp.error.compressionFailed": "Compression failed",
  "sftp.error.archiveExists": "An archive named {name} already exists",
  "sftp.error.extractExists": "A file named {name} already exists",
  "sftp.toast.compressing": "Compressing {name}…",
  "sftp.toast.copying": "Copying {name}…",
  "sftp.toast.deleting": "Deleting {name}…",
  "sftp.toast.deletingMany": "Deleting {count} items…",
  "sftp.toast.duplicated": "Duplicated as {name}",
  "sftp.progress.copying": "Copying {name}… {done}/{total} ({percent}%)",
  "sftp.progress.deleting": "Deleting {name}… {done}/{total} ({percent}%)",
  "sftp.toast.extracting": "Extracting {name}…",
  "sftp.error.extractionFailed": "Extraction failed",
  "sftp.toast.downloading": "Downloading {name}…",
  "sftp.toast.renamed": "Renamed to {name}",
  "sftp.toast.created": "Created {name}",
  "sftp.toast.deletedOne": "Deleted {name}",
  "sftp.toast.deletedCount_one": "Deleted {count} item",
  "sftp.toast.deletedCount_other": "Deleted {count} items",
  "sftp.toast.compressedOne": "Compressed {name} as {extension}",
  "sftp.toast.compressedCount_one": "Compressed {count} item as {extension}",
  "sftp.toast.compressedCount_other": "Compressed {count} items as {extension}",
  "sftp.toast.extracted": "Extracted {name}",
  "sftp.toast.permissionsUpdated": "Updated permissions for {name}",
  "sftp.toast.editOpened": "Opened {name} in editor; saving uploads it automatically",
  "sftp.toast.editStopped": "Stopped editing {name}",
  "sftp.toast.copyReady_one": "{count} item ready to copy",
  "sftp.toast.copyReady_other": "{count} items ready to copy",
  "sftp.toast.moveReady_one": "{count} item ready to move",
  "sftp.toast.moveReady_other": "{count} items ready to move",
  "sftp.toast.copiedCount_one": "Copied {count} item",
  "sftp.toast.copiedCount_other": "Copied {count} items",
  "sftp.toast.movedCount_one": "Moved {count} item",
  "sftp.toast.movedCount_other": "Moved {count} items",
  "sftp.toast.pathCopied": "Path copied",
  "sftp.remoteEdit.saved": "Saved {name}",
  "sftp.remoteEdit.error": "Could not save {name}: {error}",
  "sftp.remoteEdit.openHint": "Open in editor (auto-upload on save)",
  "sftp.delete.titleOne": "Delete item?",
  "sftp.delete.titleCount_one": "Delete {count} item?",
  "sftp.delete.titleCount_other": "Delete {count} items?",
  "sftp.delete.messageFile": "Delete “{name}”? This cannot be undone.",
  "sftp.delete.messageDirectory":
    "Delete “{name}” and all of its contents? This cannot be undone.",
  "sftp.delete.messageMany_one": "Delete {count} selected item? This cannot be undone.",
  "sftp.delete.messageMany_other":
    "Delete {count} selected items? This cannot be undone.",
  "sftp.delete.messageManyWithFolders_one":
    "Delete {count} selected item, including all contents of any selected folders? This cannot be undone.",
  "sftp.delete.messageManyWithFolders_other":
    "Delete {count} selected items, including all contents of any selected folders? This cannot be undone.",
  "sftp.transfer.title": "Transfers",
  "sftp.transfer.queued": "Queued",
  "sftp.transfer.scanning": "Scanning…",
  "sftp.transfer.done": "Completed",
  "sftp.transfer.failed": "Failed",
  "sftp.transfer.canceled": "Canceled",
  "sftp.transfer.timeLeft": "{eta} left",
  "sftp.transfer.fileProgress_one": "{done} of {total} file",
  "sftp.transfer.fileProgress_other": "{done} of {total} files",
  "sftp.transfer.skipped_one": "{count} item skipped",
  "sftp.transfer.skipped_other": "{count} items skipped",
  "sftp.transfer.activeCount_one": "{count} active transfer",
  "sftp.transfer.activeCount_other": "{count} active transfers",
  "sftp.transfer.failedSummary_one": "{count} transfer failed",
  "sftp.transfer.failedSummary_other": "{count} transfers failed",
  "sftp.transfer.finishedSummary_one": "{count} transfer completed",
  "sftp.transfer.finishedSummary_other": "{count} transfers completed",
  "sftp.transfer.cancelAll": "Cancel all",
  "sftp.transfer.retry": "Retry",
  "sftp.transfer.collapse": "Collapse",
  "sftp.transfer.expand": "Expand",
  "sftp.transfer.clearFinished": "Clear finished",
  "sftp.transfer.moment": "a moment",
  "sftp.conflict.title": "File already exists",
  "sftp.conflict.cancelTransfer": "Cancel transfer",
  "sftp.conflict.skip": "Skip",
  "sftp.conflict.resume": "Resume",
  "sftp.conflict.keepBoth": "Keep both",
  "sftp.conflict.overwrite": "Overwrite",
  "sftp.conflict.incoming": "Incoming",
  "sftp.conflict.existing": "Existing",
  "sftp.conflict.resumeHint":
    "The existing file is smaller. Resume will append the missing {size} instead of starting over.",
  "sftp.conflict.applyToRest": "Apply to remaining conflicts",
  "sftp.permissions.title": "Permissions",
  "sftp.permissions.owner": "Owner",
  "sftp.permissions.group": "Group",
  "sftp.permissions.others": "Others",
  "sftp.permissions.read": "Read",
  "sftp.permissions.write": "Write",
  "sftp.permissions.execute": "Execute",
  "sftp.permissions.octal": "Octal",
  "sftp.permissions.recursive": "Apply to all contents",
  "sftp.permissions.checkboxAria": "{className}: {permission}",
  "sftp.properties.kind.symlinkDirectory": "Symbolic link (directory)",
  "sftp.properties.kind.symlink": "Symbolic link",
  "sftp.properties.kind.directory": "Directory",
  "sftp.properties.kind.file": "File",
  "sftp.properties.path": "Path",
  "sftp.properties.size": "Size",
  "sftp.properties.permissions": "Permissions",
  "sftp.properties.owner": "Owner",
  "sftp.properties.modified": "Modified",
  "sftp.properties.accessed": "Accessed",
  "sftp.properties.linkTarget": "Link target",
  "sftp.properties.unknown": "unknown",
  "sftp.properties.unresolved": "unresolved",
  "sftp.properties.broken": "broken",
  "sftp.properties.byteCount_one": "{formatted} byte",
  "sftp.properties.byteCount_other": "{formatted} bytes",
  "sftp.view.browse": "Browse and transfer files",
  "sftp.view.connectToBrowse": "Connect to browse files",

  /* ---------------------------------------------------------------- *
   * Path bookmark panel
   * ---------------------------------------------------------------- */
  "bookmarks.panel.new": "New bookmark",
  "bookmarks.actions.menu": "Bookmark actions",
  "bookmarks.actions.duplicate": "Duplicate",
  "bookmarks.actions.copyPath": "Copy path",
  "bookmarks.copySuffix": "copy",
  "bookmarks.dialog.scopeSpecific": "Specific hosts",
  "bookmarks.dialog.noHostWarning":
    "With no host selected this bookmark will not appear anywhere.",
  "bookmarks.toast.added": "Bookmark added",
  "bookmarks.toast.updated": "Bookmark updated",
  "bookmarks.toast.duplicated": "Duplicated “{name}”",
  "bookmarks.toast.copied": "Path copied",
  "bookmarks.confirm.deleteTitle": "Delete this bookmark?",
  "bookmarks.confirm.deleteMessage": "“{name}” will be removed from the library.",
  "bookmarks.confirm.deleteLabel": "Delete bookmark",
  "bookmarks.palette.moveHint": "↑↓ move · ⏎ cd",

  /* ---------------------------------------------------------------- *
   * Terminal toolbar and in-session tools
   * ---------------------------------------------------------------- */
  "common.search": "Search…",
  "common.clearSearch": "Clear search",
  "terminal.view": "Terminal view",
  "terminal.viewShell": "Shell session",
  "terminal.viewTunnels": "Tunnels",
  "terminal.viewPortForwarding": "Port forwarding",
  "terminal.viewDesktop": "Desktop",
  "terminal.viewWindowsDesktop": "Windows remote desktop",
  "terminal.viewRemoteDesktop": "Remote desktop",
  "terminal.viewDesktopNeedsSsh": "Connect over SSH to reach the desktop",
  "terminal.viewBmcTitle": "The service processor’s web interface",
  "terminal.sessionOrdinal": "Session {ordinal} on this host",
  "terminal.reconnect": "Reconnect",
  "terminal.moreActions": "More actions",
  "terminal.splitRight": "Split right",
  "terminal.splitDown": "Split down",
  "terminal.splitRightWith": "Split right with…",
  "terminal.splitDownWith": "Split down with…",
  "terminal.splitPane": "Split pane",
  "terminal.fullscreen": "Fullscreen",
  "terminal.exitFullscreen": "Exit fullscreen",
  "terminal.zoomPane": "Zoom pane",
  "terminal.restorePane": "Restore pane",
  "terminal.broadcast.off": "Off (this pane only)",
  "terminal.broadcast.tab": "Every session in this tab",
  "terminal.broadcast.window": "Every session in the window",
  "terminal.broadcast.oneSession": "Send typing to one session",
  "terminal.broadcast.sending_one": "Sending typing to {count} session",
  "terminal.broadcast.sending_other": "Sending typing to {count} sessions",
  "terminal.record.record": "Record this session to a file",
  "terminal.record.recordTo": "Recording to {file}",
  "terminal.record.start": "Start recording",
  "terminal.record.stop": "Stop recording",
  "terminal.record.stopped": "Recording stopped",
  "terminal.record.failed": "Could not start recording",
  "terminal.snippets": "Snippets",
  "terminal.snippetsConnect": "Connect to run a snippet",
  "terminal.find": "Find in terminal",
  "terminal.screenshot": "Screenshot terminal",
  "terminal.screenshotFailed": "Screenshot failed",
  "terminal.linkFailed": "Could not open that link",
  "terminal.search.matchCase": "Match case",
  "terminal.search.wholeWord": "Match whole word",
  "terminal.search.regex": "Use regular expression",
  "terminal.search.previous": "Previous match",
  "terminal.search.next": "Next match",
  "terminal.search.close": "Close",
  "terminal.search.badPattern": "bad pattern",
  "terminal.search.noResults": "no results",
  "terminal.selection.actions": "Selection actions",
  "terminal.selection.copy": "Copy",
  "terminal.selection.addSnippet": "Add to snippets",

  /* ---------------------------------------------------------------- *
   * Snippet palette
   * ---------------------------------------------------------------- */
  "snippets.palette.searchHost": "Snippet for {host}",
  "snippets.palette.runPlaceholder": "Run a snippet",
  "snippets.palette.back": "Back to the list",
  "snippets.palette.emptyValueOne": "{name} is empty and will be left as written.",
  "snippets.palette.emptyValues": "{count} values are empty and will be left as written.",
  "snippets.palette.escBack": "Esc to go back",
  "snippets.palette.insert": "Insert",
  "snippets.palette.insertAndRun": "Insert and run",
  "snippets.palette.noMatchesNote": "No snippet on this host matches what you typed.",
  "snippets.palette.brokenStep":
    "“{name}” has a step whose snippet was deleted. Fix it in the Snippets panel.",
  "snippets.palette.moveHint": "↑↓ move · ⏎ insert",
  "snippets.palette.range": "{shown} / {total}",
  "snippets.palette.runs": "runs",
  "snippets.palette.runsTooltip": "Runs as soon as it is inserted",
  "snippets.palette.broken": "broken",
  "snippets.palette.steps_one": "{count} step",
  "snippets.palette.steps_other": "{count} steps",
  "snippets.palette.stepsChain": "Stops at the first failure",
  "snippets.palette.stepsSequence": "Runs steps one after another",
  "snippets.palette.stepsBroken": "A step points at a snippet that no longer exists",
};
