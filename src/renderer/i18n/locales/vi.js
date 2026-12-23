/**
 * Tiếng Việt (Vietnamese).
 *
 * Vietnamese has one plural form, so every counted string is stored as `_other`
 * alone. Anything missing here falls back to en.js.
 */
export default {
  /* ---- Shared words ---- */
  "common.allFiles": "Tất cả tệp",
  "common.apply": "Áp dụng",
  "common.cancel": "Huỷ",
  "common.change": "Đổi",
  "common.changeEllipsis": "Đổi…",
  "common.clear": "Xoá bộ lọc",
  "common.close": "Đóng",
  "common.filter": "Lọc",
  "common.filtered": "Đã lọc.",
  "common.keepCurrentColors": "Không dùng mẫu nào (giữ màu hiện tại)",
  "common.left": "Trái",
  "common.loading": "Đang tải…",
  "common.noFilterMatches": "Không có gì khớp với các bộ lọc đó.",
  "common.noMatches": "Không có gì khớp với “{query}”",
  "common.noMatchesTitle": "Không có kết quả",
  "common.off": "Tắt",
  "common.remove": "Gỡ bỏ",
  "common.reset": "Đặt lại",
  "common.right": "Phải",
  "common.save": "Lưu",
  "common.saveAndApply": "Lưu và áp dụng",
  "common.startFrom": "Bắt đầu từ",
  "common.working": "Đang xử lý…",

  /* ---- Sidebar ---- */
  "nav.hosts": "Máy chủ",
  "nav.keychain": "Kho khoá",
  "nav.proxies": "Proxy",
  "nav.snippets": "Đoạn lệnh",
  "nav.bookmarks": "Đánh dấu đường dẫn",
  "nav.logs": "Nhật ký",
  "nav.settings": "Cài đặt",

  /* ---- Hosts ---- */
  "hosts.count_one": "{count} máy chủ",
  "hosts.count_other": "{count} máy chủ",
  "hosts.folderCount_one": "{count} thư mục",
  "hosts.folderCount_other": "{count} thư mục",
  "hosts.empty": "Chưa có máy chủ nào",
  "hosts.emptyNote": "Thêm một máy chủ để bắt đầu.",
  "hosts.emptyFolder": "Ở đây chưa có gì",
  "hosts.layout": "Bố cục thẻ",
  "hosts.newFolder": "Thư mục mới",
  "hosts.newHost": "Máy chủ mới",
  "hosts.search": "Tìm máy chủ",
  "hosts.viewGrid": "Lưới",
  "hosts.viewList": "Danh sách",

  "hosts.editor.titleNew": "Máy chủ mới",
  "hosts.editor.titleEdit": "Sửa máy chủ",
  "hosts.editor.subtitle":
    "Kết nối tới đâu, xác thực thế nào, và làm gì sau khi vào.",
  "hosts.editor.thisHostIs": "Máy chủ này là",
  "hosts.kind.ssh": "SSH",
  "hosts.kind.telnet": "Telnet",
  "hosts.kind.serial": "Cổng nối tiếp",
  "hosts.kind.desktop": "Máy tính để bàn",
  "hosts.kind.ipmi": "IPMI",
  "hosts.editor.telnetWarning":
    "Telnet không mã hoá. Mọi thứ gửi qua đó, kể cả những gì bạn gõ ở lời nhắc đăng nhập, đều có thể bị đọc trên đường đi. Chỉ dùng cho thiết bị không có lựa chọn tốt hơn.",
  "hosts.editor.hostname": "Tên máy / IP",
  "hosts.editor.hostnameDesktopHint":
    "Máy tính để bàn ở đâu. Được dùng trừ khi mục Máy tính để bàn bên dưới chỉ một địa chỉ khác.",
  "hosts.editor.desktopAddressHint": "Máy tính để bàn ở đâu.",
  "hosts.editor.hostnameIpmiHint":
    "Bộ xử lý dịch vụ ở đâu. Được dùng trừ khi mục IPMI bên dưới chỉ một địa chỉ khác.",
  "hosts.editor.port": "Cổng",
  "hosts.editor.username": "Tên người dùng",
  "hosts.editor.authMethod": "Phương thức xác thực",
  "hosts.editor.auth.password": "Mật khẩu",
  "hosts.editor.auth.passwordHint": "Gửi mật khẩu đã lưu",
  "hosts.editor.auth.keychain": "Chuỗi khoá",
  "hosts.editor.auth.keychainHint": "Dùng khoá trong chuỗi khoá của ứng dụng",
  "hosts.editor.auth.key": "Khoá",
  "hosts.editor.auth.keyHint": "Dán khoá riêng chỉ cho máy chủ này",
  "hosts.editor.auth.agent": "Agent",
  "hosts.editor.auth.agentHint": "Dùng các khoá do SSH agent giữ",
  "hosts.editor.sshKey": "Khoá SSH",
  "hosts.editor.noKeysInKeychain":
    "Chưa có khoá SSH. Hãy thêm trên trang Chuỗi khoá trước.",
  "hosts.editor.selectKey": "Chọn một khoá…",
  "hosts.editor.password": "Mật khẩu",
  "hosts.editor.passwordPlaceholderStored": "Đã lưu, để trống để giữ nguyên",
  "hosts.editor.passwordPlaceholder": "••••••••",
  "hosts.editor.showPassword": "Hiện mật khẩu",
  "hosts.editor.hidePassword": "Ẩn mật khẩu",
  "hosts.editor.storedPasswordHint": "Máy chủ này đã lưu một mật khẩu.",
  "hosts.editor.privateKey": "Khoá riêng",
  "hosts.editor.privateKeyPlaceholderStored": "Đã lưu, để trống để giữ nguyên",
  "hosts.editor.privateKeyPlaceholder": "-----BEGIN OPENSSH PRIVATE KEY-----…",
  "hosts.editor.storedPrivateKeyHint": "Máy chủ này đã lưu một khoá riêng.",
  "hosts.editor.keyPassphrase": "Cụm mật khẩu khoá",
  "hosts.editor.keyPassphrasePlaceholder":
    "Để trống nếu khoá không có cụm mật khẩu",
  "hosts.editor.chooseKeyFile": "Chọn tệp khoá…",
  "hosts.editor.optional": "Tuỳ chọn",
  "hosts.editor.disclosure.nameAndTags": "Tên và thẻ",
  "hosts.editor.displayName": "Tên hiển thị",
  "hosts.editor.displayNameHint":
    "Để trống thì máy chủ này được liệt kê là tên máy chủ / IP.",
  "hosts.editor.displayNamePlaceholder": "vd. Máy chủ sản xuất",
  "hosts.editor.tags": "Thẻ",
  "hosts.editor.tagsHint":
    "Thẻ xuyên thư mục: một máy chủ nằm trong một thư mục và có thể mang bao nhiêu thẻ cũng được.",
  "hosts.editor.disclosure.connectThrough": "Kết nối qua",
  "hosts.editor.connectDirectly": "Kết nối trực tiếp",
  "hosts.editor.jumpHintWith":
    "Gọi máy này trước; máy đích sau đó đi qua một kênh trên nó. Phiên bên trong vẫn mã hoá đầu cuối, nên relay chỉ chuyển byte mà không đọc được.",
  "hosts.editor.jumpHintWithout":
    "Với máy chủ mà máy này không có đường tới, hãy chỉ máy chủ nhảy có đường đó.",
  "hosts.editor.disclosure.proxies": "Proxy",
  "hosts.editor.proxyHintWith":
    "Socket được mở qua proxy, và proxy được yêu cầu tới địa chỉ ở trên. Mọi thứ phiên mang theo đều đi bên trong: tệp, chuyển tiếp cổng và máy tính để bàn gọi trực tiếp.",
  "hosts.editor.proxyHintWithout":
    "Cho mạng chỉ tới được qua proxy SOCKS hoặc HTTP. Proxy đã lưu được quản lý trên trang Proxy.",
  "hosts.editor.noProxiesSaved":
    "Chưa lưu proxy nào. Hãy thêm trên trang Proxy trước.",
  "hosts.editor.dialStraightOut": "Gọi thẳng ra ngoài",
  "hosts.editor.proxyJumpNote":
    "Đi qua {jump}; kết nối duy nhất ra khỏi máy này là tới {jump}, nên chính cài đặt proxy của nó mở đường. Proxy chọn ở đây dùng khi máy chủ này được gọi không qua relay.",
  "hosts.editor.disclosure.runOnConnect": "Chạy khi kết nối",
  "hosts.editor.initHintSsh":
    "Gửi vào shell ngay khi mở, và gửi lại sau khi kết nối lại. Mỗi dòng một lệnh.",
  "hosts.editor.initHintOther":
    "Gửi ngay khi phiên mở, không chờ gì. Không có nhận diện lời nhắc, nên trên thiết bị hỏi đăng nhập thì nội dung này sẽ được gõ vào lời nhắc đăng nhập.",
  "hosts.editor.initPlaceholderSsh": "cd /srv/app && tmux attach",
  "hosts.editor.initPlaceholderOther": "terminal length 0",
  "hosts.editor.disclosure.monitoring": "Giám sát",
  "hosts.editor.watchThisHost": "Theo dõi máy chủ này",
  "hosts.editor.watchDesc":
    "Khi ứng dụng đang mở, định kỳ kiểm tra xem chỗ này còn trả lời không. Máy chủ ngừng phản hồi sẽ báo một lần, và thẻ bị đánh dấu cho tới khi nó trở lại.",
  "hosts.editor.checkPort": "Cổng kiểm tra",
  "hosts.editor.checkPortHint":
    "Đặt để theo dõi thứ khác trên cùng máy, máy chủ web hoặc cơ sở dữ liệu, thay vì cổng đăng nhập của máy chủ này.",
  "hosts.editor.checkPortHintDefault":
    "Để trống thì máy chủ này được kiểm trên cổng nó kết nối.",
  "hosts.editor.checkPortHintDefaultOn":
    "Để trống thì máy chủ này được kiểm trên cổng {port}, cổng nó kết nối.",
  "hosts.editor.monitorSummary": "Đang theo dõi",
  "hosts.editor.monitorSummaryWithPort": "Theo dõi trên cổng {port}",
  "hosts.editor.advancedSummary": "Cho phép thuật toán cũ",
  "hosts.editor.desktopRdp": "RDP",
  "hosts.editor.desktopVnc": "VNC",
  "hosts.editor.bmcSameHost": "Giống máy chủ",
  "hosts.editor.aJumpHost": "một máy chủ nhảy",
  "hosts.editor.monitoringOffForApp":
    "Giám sát đang tắt cho ứng dụng, nên máy chủ này sẽ được thiết lập nhưng chưa được kiểm.",
  "hosts.editor.turnItOn": "Bật lên",
  "hosts.editor.disclosure.portForwarding": "Chuyển tiếp cổng",
  "hosts.editor.disclosure.remoteDesktop": "Máy tính từ xa",
  "hosts.editor.disclosure.ipmi": "IPMI",
  "hosts.editor.disclosure.advanced": "Nâng cao",
  "hosts.editor.allowLegacy": "Cho phép thuật toán cũ",
  "hosts.editor.allowLegacyDesc":
    "Bật SHA-1, CBC và 3DES cho máy chủ cũ. Làm yếu kết nối, hãy để tắt trừ khi bắt tay thất bại.",
  "hosts.editor.cancel": "Huỷ",
  "hosts.editor.save": "Lưu máy chủ",
  "hosts.editor.create": "Tạo máy chủ",

  /* ---- Keychain ---- */
  "keychain.count_one": "{count} khoá",
  "keychain.count_other": "{count} khoá",
  "keychain.empty": "Chưa có khoá nào",
  "keychain.emptyNote": "Tạo mới hoặc nhập một khoá để bắt đầu.",
  "keychain.helloAdd": "Thêm khoá Windows Hello, lưu trong TPM của máy này",
  "keychain.helloWaiting": "Đang chờ Windows Hello…",
  "keychain.import": "Nhập khoá có sẵn, từ tệp hoặc dán vào",
  "keychain.newKey": "Khoá mới",
  "keychain.search": "Tìm khoá",
  "keychain.editor.titleHello": "Khoá Windows Hello",
  "keychain.editor.titleEdit": "Sửa khoá SSH",
  "keychain.editor.titleGenerate": "Tạo khoá SSH",
  "keychain.editor.titleImport": "Nhập khoá SSH",
  "keychain.editor.subtitleHello":
    "Khoá riêng nằm trong TPM của máy này. Không gì ở đây đọc được nó, kể cả ứng dụng này.",
  "keychain.editor.subtitle":
    "Khoá nằm trong chuỗi khoá của ứng dụng và không rời tiến trình chính.",
  "keychain.editor.save": "Lưu khoá",
  "keychain.editor.name": "Tên khoá",
  "keychain.editor.namePlaceholder": "vd. Khoá GitHub của tôi",
  "keychain.editor.helloHeld": "Do Windows Hello giữ",
  "keychain.editor.helloBody":
    "Khoá riêng sống trong TPM của máy này và không thể xuất, sao chép hay sao lưu, ứng dụng này và bạn đều không làm được. Mỗi lần kết nối đều hỏi Windows Hello.",
  "keychain.editor.helloWarn":
    "Chỉ dùng được từ máy này. Cài lại nơi khác hoặc đặt lại Windows Hello sẽ mất vĩnh viễn. Hãy giữ thêm một khoá khác trên máy chủ để không bị khoá ngoài.",
  "keychain.editor.publicKey": "Khoá công khai",
  "keychain.editor.publicKeyOptional": "Khoá công khai (tuỳ chọn)",
  "keychain.editor.publicKeyHelloHint":
    "Đặt dòng này vào ~/.ssh/authorized_keys trên các máy chủ bạn muốn tới.",
  "keychain.editor.publicKeyImportHint":
    "Dán vào để ghi lại vân tay và thuật toán.",
  "keychain.editor.publicKeyCopied": "Đã sao chép khoá công khai",
  "keychain.editor.copy": "Sao chép",
  "keychain.editor.fingerprint": "Vân tay",
  "keychain.editor.keyType": "Loại khoá",
  "keychain.editor.typeEd25519": "Hiện đại, nhanh, an toàn (khuyến nghị)",
  "keychain.editor.typeEcdsa": "DSA đường cong elliptic",
  "keychain.editor.typeRsa": "Khoá RSA truyền thống",
  "keychain.editor.curveSize": "Kích thước đường cong elliptic (bit)",
  "keychain.editor.keySize": "Kích thước khoá (bit)",
  "keychain.editor.keySizeHint":
    "Tuỳ chọn. Không chọn thì ssh-keygen dùng mặc định của nó.",
  "keychain.editor.comment": "Ghi chú",
  "keychain.editor.commentHint": "Tuỳ chọn. Được ghi vào chính khoá.",
  "keychain.editor.commentPlaceholder": "vd. user@example.com",
  "keychain.editor.passphrase": "Cụm mật khẩu",
  "keychain.editor.passphraseGenerateHint":
    "Tuỳ chọn. Khoá tạo ra được mã hoá bằng cái này.",
  "keychain.editor.passphraseGeneratePlaceholder":
    "Để trống nếu không dùng cụm mật khẩu",
  "keychain.editor.generating": "Đang tạo…",
  "keychain.editor.generate": "Tạo cặp khoá",
  "keychain.editor.importFromFile": "Nhập từ tệp",
  "keychain.editor.importFromFileHint":
    "Chọn một khoá như id_ed25519. Tệp .pub hoặc -cert.pub bên cạnh cũng được đọc, và khoá không đi qua cửa sổ này.",
  "keychain.editor.choosing": "Đang chọn…",
  "keychain.editor.chooseFile": "Chọn tệp",
  "keychain.editor.chooseAnother": "Chọn tệp khác",
  "keychain.editor.pasteInstead": "Dán thay thế",
  "keychain.editor.privateKey": "Khoá riêng",
  "keychain.editor.privateKeyFromFile": "Đã đọc khoá riêng từ {file}",
  "keychain.editor.privateKeyGenerated": "Đã tạo khoá riêng",
  "keychain.editor.privateKeyHeld":
    "Ứng dụng giữ nó và sẽ mã hoá bằng khoá hệ thống khi bạn lưu.",
  "keychain.editor.privateKeyStoredPlaceholder":
    "Đã lưu, để trống để giữ nguyên",
  "keychain.editor.hidePrivate": "Ẩn khoá riêng",
  "keychain.editor.showPrivate": "Hiện khoá riêng",
  "keychain.editor.hidePassphrase": "Ẩn cụm mật khẩu",
  "keychain.editor.showPassphrase": "Hiện cụm mật khẩu",
  "keychain.editor.certificate": "Chứng chỉ (tuỳ chọn)",
  "keychain.editor.certHintEmpty":
    "Do CA ký và được trình thay cho khoá trần. Hãy dán *-cert.pub.",
  "keychain.editor.certNeverExpires": "không hết hạn",
  "keychain.editor.certExpired": "ĐÃ HẾT HẠN {date}",
  "keychain.editor.certValidUntil": "có hiệu lực đến {date}",
  "keychain.editor.certLogsInAs": "đăng nhập với tư cách {names}",
  "keychain.editor.certAnyUser": "hợp lệ với mọi tên người dùng",
  "keychain.editor.certSummary": "{who} · {expiry} · CA {ca}",
  "keychain.editor.passphraseFileEncrypted":
    "{file} đã được mã hoá. Không có cụm mật khẩu thì khoá không kết nối được.",
  "keychain.editor.passphraseStoredHint":
    "Khoá này đã lưu cụm mật khẩu. Để trống để giữ nguyên.",
  "keychain.editor.passphraseImportHint":
    "Chỉ khi khoá riêng ở trên đã được mã hoá.",
  "keychain.editor.passphraseStoredPlaceholder":
    "Đã lưu, để trống để giữ nguyên",
  "keychain.editor.passphraseNonePlaceholder": "Để trống nếu khoá không có",
  "keychain.editor.dangerZone": "Vùng nguy hiểm",
  "keychain.editor.dangerZoneDesc":
    "Xoá khoá này rồi thì không hoàn tác được. Hãy chắc chắn.",
  "keychain.editor.delete": "Xoá khoá này",

  /* ---- Proxies ---- */
  "proxies.empty": "Chưa có proxy nào",
  "proxies.emptyNote":
    "Thêm một proxy SOCKS hoặc HTTP và mọi máy chủ đều có thể kết nối qua nó: " +
    "phiên terminal, SFTP, chuyển tiếp cổng và cả máy tính từ xa.",
  "proxies.newProxy": "Proxy mới",
  "proxies.search": "Tìm proxy",
  "proxies.editor.titleNew": "Proxy mới",
  "proxies.editor.titleEdit": "Sửa proxy",
  "proxies.editor.subtitle":
    "Máy chủ để quay số xuyên qua. Máy chủ trỏ tới nó, bất kể chúng nói giao thức gì sau khi đã kết nối.",
  "proxies.editor.check": "Kiểm tra xem có trả lời không",
  "proxies.editor.checking": "Đang kiểm tra…",
  "proxies.editor.create": "Tạo proxy",
  "proxies.editor.save": "Lưu proxy",
  "proxies.editor.speaks": "Proxy này dùng",
  "proxies.editor.address": "Địa chỉ proxy",
  "proxies.editor.port": "Cổng",
  "proxies.editor.name": "Tên",
  "proxies.editor.nameHint":
    "Tuỳ chọn. Để trống thì proxy được liệt kê theo địa chỉ.",
  "proxies.editor.namePlaceholder": "vd. Proxy nhảy văn phòng",
  "proxies.editor.username": "Tên người dùng",
  "proxies.editor.usernamePlaceholder": "Để trống nếu không cần",
  "proxies.editor.password": "Mật khẩu",
  "proxies.editor.passwordStored": "Đã lưu, để trống để giữ nguyên",
  "proxies.editor.passwordStoredHint": "Proxy này đã lưu một mật khẩu.",
  "proxies.editor.showPassword": "Hiện mật khẩu",
  "proxies.editor.hidePassword": "Ẩn mật khẩu",
  "proxies.editor.ident": "Ident",
  "proxies.editor.identHint":
    "Gửi dạng rõ như id người dùng SOCKS4. Hầu hết proxy bỏ qua; hãy để trống trừ khi proxy của bạn kiểm tra nó.",
  "proxies.editor.identPlaceholder": "Thường để trống",
  "proxies.editor.opening": "Đang mở kết nối tới proxy…",
  "proxies.editor.optional": "Tuỳ chọn",
  "proxies.editor.reachedThrough": "Đi tới qua",
  "proxies.editor.viaHintWith":
    "Gọi cái đó trước; proxy này sau đó đi qua nó. Mỗi cái chỉ biết cái tiếp theo, nên đầu kia thấy proxy cuối trên đường đi.",
  "proxies.editor.viaHintWithout":
    "Với proxy mà máy này không tới trực tiếp được, hãy chỉ proxy nhìn thấy nó.",
  "proxies.editor.dialFromHere": "Gọi từ máy này",
  "proxies.editor.advanced": "Nâng cao",
  "proxies.editor.remoteDns": "Để proxy phân giải tên máy",
  "proxies.editor.remoteDnsSocks4":
    "Gửi tên chứ không phải địa chỉ, đó là điều SOCKS4a thêm vào. Chỉ tắt với proxy quá cũ không nhận tên.",
  "proxies.editor.remoteDnsDesc":
    "Giữ DNS khỏi máy này, nên chỗ này không biết bạn tới máy nào, và mạng tách sẽ phân giải ở phía làm được. Tắt nếu proxy từ chối tên máy.",
  "proxies.editor.timeout": "Bỏ cuộc sau",
  "proxies.editor.timeoutHint":
    "Proxy có bao lâu để chấp nhận kết nối và trả lời. Bản thân phiên không bị cắt vì điều này.",
  "proxies.editor.seconds": "giây",

  /* ---- Snippets ---- */
  "snippets.count_one": "{count} đoạn lệnh",
  "snippets.count_other": "{count} đoạn lệnh",
  "snippets.empty": "Chưa có đoạn lệnh nào",
  "snippets.emptyNote":
    "Lưu lại những lệnh bạn phải gõ đi gõ lại trên mọi máy.",
  "snippets.newPackage": "Gói mới",
  "snippets.newSnippet": "Đoạn lệnh mới",

  /* ---- Path bookmarks ---- */
  "bookmarks.toolbarTitle": "Đánh dấu đường dẫn",
  "bookmarks.count_other": "{count} dấu đường dẫn",
  "bookmarks.dialog.titleNew": "Đánh dấu đường dẫn mới",
  "bookmarks.dialog.titleEdit": "Sửa dấu đường dẫn",
  "bookmarks.dialog.subtitle": "Đường dẫn từ xa mà trình duyệt tệp nhảy tới bằng một cú nhấp và phiên terminal cd tới.",
  "bookmarks.dialog.path": "Đường dẫn",
  "bookmarks.dialog.pathHint": "Đường dẫn tuyệt đối trên máy chủ từ xa.",
  "bookmarks.dialog.name": "Tên",
  "bookmarks.dialog.nameHint": "Hiển thị trong menu. Nếu bỏ trống sẽ dùng phần cuối của đường dẫn.",
  "bookmarks.dialog.namePlaceholder": "Tùy chọn",
  "bookmarks.dialog.scope": "Khả dụng trên",
  "bookmarks.dialog.scopeAll": "Mọi máy chủ",
  "bookmarks.dialog.scopeHost": "Chỉ máy chủ này",
  "bookmarks.dialog.add": "Thêm dấu",
  "bookmarks.error.required": "Cần nhập đường dẫn",
  "bookmarks.menu.heading": "Đánh dấu đường dẫn",
  "bookmarks.menu.empty": "Chưa có dấu nào. Lưu đường dẫn hiện tại hoặc thêm dấu mới.",
  "bookmarks.menu.bookmarkCurrent": "Đánh dấu đường dẫn hiện tại",
  "bookmarks.menu.new": "Thêm dấu…",
  "bookmarks.menu.delete": "Xóa dấu",
  "bookmarks.toast.saved": "Đã đánh dấu “{name}”",
  "bookmarks.toast.removed": "Đã xóa dấu “{name}”",
  "bookmarks.palette.title": "Đánh dấu đường dẫn",
  "bookmarks.palette.connectHint": "Kết nối để nhảy tới đường dẫn",
  "bookmarks.palette.search": "Tìm dấu",
  "bookmarks.palette.searchHost": "Dấu của {host}",
  "bookmarks.palette.bookmarkCurrentShort": "Hiện tại",
  "bookmarks.palette.scoped": "giới hạn máy chủ",
  "bookmarks.palette.emptyTitle": "Chưa có dấu đường dẫn nào",
  "bookmarks.palette.emptyNote": "Lưu các đường dẫn hay dùng; chúng xuất hiện ở đây và trong trình duyệt tệp.",
  "bookmarks.palette.noMatchesNote": "Không có dấu nào trên máy chủ này khớp với bạn đã nhập.",
  "snippets.nothingShown": "Không hiển thị gì",
  "snippets.search": "Tìm đoạn lệnh",
  "snippets.showing": "Đang hiển thị: {kind}",
  "snippets.kind.all": "Tất cả",
  "snippets.kind.command": "Chỉ lệnh",
  "snippets.kind.package": "Chỉ gói",
  "snippets.editor.titleNew": "Đoạn lệnh mới",
  "snippets.editor.titleEdit": "Sửa đoạn lệnh",
  "snippets.editor.titleNewPackage": "Gói mới",
  "snippets.editor.titleEditPackage": "Sửa gói",
  "snippets.editor.subtitle":
    "Một lệnh bạn giữ lại và gửi vào phiên từ bảng chọn.",
  "snippets.editor.subtitlePackage":
    "Một chuỗi lệnh, gửi vào phiên theo thứ tự.",
  "snippets.editor.add": "Thêm đoạn lệnh",
  "snippets.editor.addPackage": "Thêm gói",
  "snippets.editor.kind": "Loại",
  "snippets.editor.kindCommand": "Lệnh",
  "snippets.editor.kindPackage": "Gói",
  "snippets.editor.kindCommandHint": "Một đoạn văn bản, thả vào lời nhắc.",
  "snippets.editor.kindPackageHint":
    "Các bước chạy theo thứ tự bạn đặt. Một bước có thể viết ở đây hoặc lấy từ thư viện.",
  "snippets.editor.name": "Tên",
  "snippets.editor.namePlaceholder": "vd. Theo dõi lỗi nginx",
  "snippets.editor.namePlaceholderPackage": "vd. Triển khai và khởi động lại",
  "snippets.editor.command": "Lệnh",
  "snippets.editor.commandHint":
    "Bọc những gì bạn muốn được hỏi trong ngoặc kép, vd. {{service}}.",
  "snippets.editor.willAskFor": "Sẽ hỏi",
  "snippets.editor.description": "Mô tả",
  "snippets.editor.descriptionHint": "Tuỳ chọn. Được tìm cùng với tên.",
  "snippets.editor.descriptionPlaceholder": "Nó làm gì, hoặc khi nào dùng",
  "snippets.editor.tags": "Thẻ",
  "snippets.editor.tagsHint": "Phân tách bằng dấu phẩy.",
  "snippets.editor.availableOn": "Có trên",
  "snippets.editor.allHosts": "Mọi máy chủ",
  "snippets.editor.specificHosts": "Máy chủ cụ thể",
  "snippets.editor.noHostWarning":
    "Không chọn máy chủ thì đoạn lệnh này sẽ không xuất hiện ở đâu.",
  "snippets.editor.runImmediately": "Chạy ngay khi chèn",
  "snippets.editor.runImmediatelyCommand":
    "Nhấn Enter giúp bạn. Tắt để thả lệnh vào lời nhắc và đọc trước khi chạy.",
  "snippets.editor.runImmediatelyPackage":
    "Nhấn Enter giúp bạn và bắt đầu cả chuỗi. Tắt để thả các bước vào lời nhắc rồi đọc trước khi chạy.",
  "folders.editor.titleNew": "Thư mục mới",
  "folders.editor.titleEdit": "Sửa thư mục",
  "folders.editor.subtitle":
    "Thư mục nhóm các máy chủ. Xoá thư mục vẫn giữ những gì bên trong.",
  "folders.editor.create": "Tạo thư mục",
  "folders.editor.save": "Lưu thư mục",
  "folders.editor.name": "Tên thư mục",
  "folders.editor.namePlaceholder": "vd. Máy chủ AWS",

  /* ---- Logs ---- */
  "logs.blurbStart":
    "Mọi kết nối đã tạo và mọi bản ghi đã thay đổi trên máy này, mới nhất " +
    "trước. Được ghi kèm tài khoản hệ điều hành đang đăng nhập",
  "logs.blurbEnd":
    ", và chỉ đánh dấu trên dòng khi đó là người khác. Mật khẩu và nội dung khoá " +
    "không bao giờ được ghi lại.",
  "logs.categoryConnection": "Kết nối",
  "logs.categoryData": "Thay đổi",
  "logs.categoryFiles": "Tệp",
  "logs.categorySecurity": "Bảo mật",
  "logs.empty": "Chưa ghi nhận gì",
  "logs.emptyNote":
    "Kết nối và thay đổi sẽ xuất hiện ở đây khi bạn thực hiện chúng.",
  "logs.export": "Xuất ra JSON",
  "logs.filterAll": "Tất cả",
  "logs.filterAria": "Lọc nhật ký hoạt động",
  "logs.noMatches": "Không có gì khớp với các bộ lọc đó",
  "logs.noMatchesNote": "Thử một danh mục khác, hoặc xoá nội dung ô lọc.",
  "logs.problemsOnly": "Chỉ sự cố",
  "logs.reading": "Đang đọc nhật ký…",
  "logs.refresh": "Làm mới",

  /* ---- New session tab ---- */
  "newTab.title": "Phiên mới",
  "newTab.subtitle":
    "Chọn một máy chủ, hoặc gõ địa chỉ để kết nối thẳng tới nó.",
  "newTab.searchPlaceholder": "Tìm máy chủ, hoặc gõ một địa chỉ…",
  "newTab.recent": "Gần đây",
  "newTab.allHosts": "Tất cả máy chủ",
  "newTab.notSaved": "Chưa lưu",
  "newTab.notSavedNote":
    "Chưa lưu. Thông tin đăng nhập sẽ được hỏi khi kết nối.",
  "newTab.connectTo": "Kết nối tới",
  "newTab.localTerminal": "Terminal cục bộ",
  "newTab.hintNavigate": "di chuyển",
  "newTab.hintConnect": "kết nối",
  "newTab.hintClose": "đóng thẻ",

  /* ---- Local terminal ---- */
  "local.title": "Terminal cục bộ",

  /* ---- Title bar ---- */
  "titleBar.reload": "Tải lại",
  "titleBar.devTools": "Công cụ nhà phát triển",
  "titleBar.minimize": "Thu nhỏ",
  "titleBar.maximize": "Phóng to",
  "titleBar.exit": "Thoát",
  "titleBar.rename": "Đổi tên…",
  "titleBar.renameAria": "Đổi tên {name}",
  "titleBar.renameGroup": "Đổi tên nhóm…",
  "titleBar.renameGroupAria": "Đổi tên nhóm {name}",
  "titleBar.useHostName": "Dùng lại tên máy chủ",
  "titleBar.colour": "Màu",
  "titleBar.removeFromGroup": "Bỏ khỏi nhóm",
  "titleBar.newGroup": "Tạo nhóm mới từ thẻ này",
  "titleBar.moveToGroup": "Chuyển sang “{group}”",
  "titleBar.duplicate": "Nhân bản",
  "titleBar.reconnect": "Kết nối lại",
  "titleBar.reconnectAll": "Kết nối lại tất cả",
  "titleBar.disconnect": "Ngắt kết nối",
  "titleBar.disconnectAll": "Ngắt kết nối tất cả",
  "titleBar.closeTab": "Đóng thẻ",
  "titleBar.closeOthers": "Đóng các thẻ khác",
  "titleBar.closeRight": "Đóng các thẻ bên phải",
  "titleBar.ungroup": "Bỏ nhóm",
  "titleBar.closeGroupTabs_one": "Đóng cả {count} thẻ",
  "titleBar.closeGroupTabs_other": "Đóng cả {count} thẻ",

  /* ---- Monitoring vocabulary ---- */
  "monitor.every30s": "30 giây",
  "monitor.every1min": "1 phút",
  "monitor.every5min": "5 phút",
  "monitor.every15min": "15 phút",
  "monitor.wait5s": "5 giây",
  "monitor.wait10s": "10 giây",
  "monitor.wait20s": "20 giây",
  "monitor.wait30s": "30 giây",
  "monitor.onceFailed": "1 lần",
  "monitor.twiceFailed": "2 lần",
  "monitor.thriceFailed": "3 lần",
  "monitor.stateOnline": "Có phản hồi",
  "monitor.stateOffline": "Không phản hồi",
  "monitor.stateProblem": "Không kiểm tra được",
  "monitor.stateUnknown": "Chưa kiểm tra",
  "monitor.unsupportedSerial":
    "Cổng serial không có địa chỉ mạng nào để kiểm tra.",
  "monitor.unsupportedJump":
    "Máy chủ này được truy cập qua một máy trung gian, nên từ máy này " +
    "không có đường nào để kiểm tra. Hãy theo dõi máy trung gian đó thay vì máy này.",
  "monitor.justNow": "vừa xong",
  "monitor.minutesAgo": "{count} phút trước",
  "monitor.hoursAgo": "{count} giờ trước",
  "monitor.daysAgo": "{count} ngày trước",
  "monitor.notAnswering": "không phản hồi",
  "monitor.describeOffline": "{reason}, kể từ {when}",
  "monitor.describeOnline": "đã phản hồi, kiểm tra {when}",
  "monitor.describeOnlineLatency":
    "đã phản hồi trong {latency} ms, kiểm tra {when}",
  "monitor.describeUnknown": "chưa kiểm tra",

  /* ---- App palette editor ---- */
  "appColors.subtitle":
    "Sáu bề mặt tạo nên toàn bộ ứng dụng. Chọn màu cửa sổ rồi phần còn lại " +
    "sẽ theo sau, hoặc tự đặt từng bậc.",
  "appColors.surfaces": "Bề mặt",
  "appColors.derive": "Dựng từ một màu",
  "appColors.deriveHint":
    "Viết lại cả sáu bậc, vẫn giữ khoảng cách vốn có giữa chúng",
  "appColors.base": "Cửa sổ",
  "appColors.baseHint": "Nền của toàn bộ giao diện",
  "appColors.raised": "Bảng",
  "appColors.raisedHint": "Thẻ, hộp thoại, thanh bên",
  "appColors.control": "Điều khiển",
  "appColors.controlHint": "Nút, ô nhập và viền của chúng",
  "appColors.hover": "Khi rê chuột",
  "appColors.hoverHint": "Một điều khiển đang nằm dưới con trỏ",
  "appColors.active": "Khi nhấn",
  "appColors.activeHint": "Một điều khiển đang được dùng, và các đường kẻ",
  "appColors.muted": "Chữ phụ",
  "appColors.mutedHint": "Nhãn phụ và chữ gợi ý trong ô nhập",

  /* ---- Terminal palette editor ---- */
  "termColors.title": "Chủ đề terminal tuỳ chỉnh",
  "termColors.subtitle":
    "Tự chọn từng màu, hoặc bắt đầu từ một chủ đề có sẵn rồi sửa những gì " +
    "bạn muốn.",
  "termColors.groupBase": "Cơ bản",
  "termColors.groupAnsi": "Màu ANSI",
  "termColors.background": "Nền",
  "termColors.foreground": "Chữ",
  "termColors.cursor": "Con trỏ",
  "termColors.selection": "Vùng chọn",
  "termColors.black": "Đen",
  "termColors.red": "Đỏ",
  "termColors.green": "Lục",
  "termColors.yellow": "Vàng",
  "termColors.blue": "Lam",
  "termColors.magenta": "Đỏ tươi",
  "termColors.cyan": "Lục lam",
  "termColors.white": "Trắng",

  /* ---- OpenSSH import ---- */
  "import.title": "Từ OpenSSH",
  "import.desc":
    "Đọc ~/.ssh/config và ~/.ssh/known_hosts rồi đưa các máy chủ, các cổng chuyển " +
    "tiếp và các khoá đã tin cậy của chúng vào đây.",
  "import.nothingFound":
    "Không tìm thấy gì trong {dir}. Bạn vẫn có thể tự chọn một tệp.",
  "import.scan": "Quét ~/.ssh",
  "import.scanning": "Đang quét…",
  "import.scanFailed": "Không đọc được cấu hình SSH: {reason}",
  "import.chooseConfigTitle": "Chọn một tệp cấu hình SSH",
  "import.trustedKeys": "Khoá máy chủ đã tin cậy",
  "import.statusPresent": "đã thêm rồi",
  "import.statusConflict": "khác với khoá đã lưu",
  "import.selectedOf": "Đã chọn {selected} trong {count}",
  "import.keyNote": "khoá {name}",
  "import.keyNoteState": "khoá {name} ({state})",
  "import.included": "thêm {count} tệp được include",
  "import.nothingToImport": "Không có gì để nhập từ các tệp này.",
  "import.copyKeys":
    "Sao chép cả các khoá riêng tư mà những máy chủ này tham chiếu",
  "import.copyKeysDesc":
    "Mỗi IdentityFile được đọc vào kho khoá và mã hoá bằng kho khoá của hệ " +
    "điều hành. Không bật thì các máy chủ nhập vào sẽ dùng SSH agent của bạn.",
  "import.importing": "Đang nhập…",
  "import.importSelected": "Nhập {count} mục đã chọn",
  "import.nothingSelected": "Chưa chọn gì",
  "import.imported": "Đã nhập {what}",
  "import.nothingNew": "Không có gì mới để nhập",
  "import.failed": "Nhập thất bại: {reason}",
  "import.hostKeyCount_one": "{count} khoá máy chủ",
  "import.hostKeyCount_other": "{count} khoá máy chủ",
  "import.report":
    "Đã nhập {hosts} máy chủ, {keys} khoá, {hostKeys} khoá máy chủ.",
  "import.reportSkipped": "{count} mục đã có sẵn.",
  "import.reportRelayed": "{count} mục được đặt kết nối qua máy trung gian.",
  "import.skipHashed": "{count} mục đã băm",
  "import.skipPatterns": "{count} mục có ký tự đại diện",
  "import.skipMarkers": "{count} mục là chứng chỉ hoặc đã thu hồi",
  "import.skipMalformed": "{count} mục không đọc được",
  "import.skipped": "đã bỏ qua {what}",

  /* ---- Import from other apps ---- */
  "appImport.title": "Từ ứng dụng khác",
  "appImport.desc":
    "Máy chủ, cổng chuyển tiếp, thư mục và các thiết lập serial hoặc máy tính từ " +
    "xa đều được chuyển sang. Mật khẩu thì không; mỗi ứng dụng mã hoá chúng theo cách riêng.",
  "appImport.checking": "Đang kiểm tra…",
  "appImport.notFound": "Không tìm thấy",
  "appImport.sessionCount_one": "{count} phiên đã lưu",
  "appImport.sessionCount_other": "{count} phiên đã lưu",
  "appImport.import": "Nhập",
  "appImport.chooseFile": "Chọn một tệp MobaXterm…",
  "appImport.choosePortable": "Bản portable? Chọn một tệp MobaXterm…",
  "appImport.chooseFileHint":
    "Một tệp MobaXterm.ini bản portable, hoặc một bản xuất .mxtsessions",
  "appImport.chooseFileTitle": "Chọn tệp MobaXterm.ini hoặc .mxtsessions",
  "appImport.fileKind": "Phiên MobaXterm",
  "appImport.scanFailed": "Không đọc được các phiên của {source}: {reason}",
  "appImport.sessionsOf": "Phiên của {app}",
  "appImport.nothingIn": "Không có gì để nhập trong {app}.",
  "appImport.inFolder": "trong {folder}",
  "appImport.keyEncrypted": "có mật khẩu bảo vệ",
  "appImport.keyNeedsConversion": "cần chuyển đổi",
  "appImport.keyUnreadable": "không đọc được",
  "appImport.copyKeysDesc":
    "Mỗi tệp khoá được đọc vào kho khoá và mã hoá bằng kho khoá của hệ " +
    "điều hành. Không bật thì các máy chủ nhập vào sẽ dùng SSH agent của bạn.",
  "appImport.chooseNextsshTitle": "Chọn tệp sao lưu NextSSH",
  "appImport.copyNextsshKeysDesc":
    "Khoá riêng trong bản sao lưu được lưu vào kho khoá và mã hoá bằng kho khoá hệ " +
    "thống. Không bật thì máy chủ có mật khẩu dùng mật khẩu đó; còn lại dùng SSH agent của bạn.",
  "appImport.nextsshFileKind": "Sao lưu NextSSH",
  "appImport.nextsshHint": "Chọn tệp sao lưu",
  "appImport.report": "Đã nhập {hosts} máy chủ",

  /* ---- Settings navigation ---- */
  "settings.nav.aria": "Danh mục cài đặt",
  "settings.nav.general": "Chung",
  "settings.nav.appearance": "Giao diện",
  "settings.nav.terminal": "Terminal",
  "settings.nav.monitoring": "Theo dõi",
  "settings.nav.logging": "Ghi nhật ký",
  "settings.nav.security": "Bảo mật",
  "settings.nav.account": "Đồng bộ WebDAV",
  "settings.nav.backup": "Sao lưu / Nhập",
  "settings.nav.about": "Giới thiệu",

  /* ---- Settings: General ---- */
  "settings.general.title": "Chung",
  "settings.general.desc": "Ứng dụng hoạt động thế nào khi khởi động.",
  "settings.general.language": "Ngôn ngữ",
  "settings.general.languageDesc":
    "Ngôn ngữ hiển thị cho phần chữ của chính ứng dụng. Kết quả " +
    "từ terminal và mọi thứ máy chủ của bạn in ra đều được giữ nguyên.",
  "settings.general.languageChanged": "Đã đổi ngôn ngữ sang {language}",
  "settings.general.startup": "Khởi động cùng máy",
  "settings.general.startupDesc":
    "Tự mở NoxSSH khi bạn đăng nhập vào máy tính này",
  "settings.general.startupOn": "NoxSSH sẽ mở khi bạn đăng nhập",
  "settings.general.startupOff": "NoxSSH sẽ không còn mở khi bạn đăng nhập",
  "settings.general.startupFailed": "Không thể thay đổi mục này",
  "settings.general.startupUnknown":
    "Không đọc được liệu ứng dụng có khởi động cùng máy hay không",
  "settings.general.restore": "Khôi phục phiên",
  "settings.general.restoreDesc":
    "Mở lại các thẻ đang mở lúc đóng ứng dụng và kết nối lại tới " +
    "các máy chủ của chúng",

  /* ---- Settings: Appearance ---- */
  "settings.appearance.title": "Giao diện",
  "settings.appearance.desc": "Diện mạo của chính ứng dụng.",
  "settings.appearance.theme": "Chủ đề",
  "settings.appearance.themeDesc": "Chọn chủ đề giao diện bạn thích",
  "settings.appearance.themeCustomDesc":
    "Ứng dụng đang dùng bảng màu riêng của bạn. Chọn một " +
    "mẫu bên dưới để bắt đầu, hoặc tự đặt từng màu.",
  "settings.appearance.theme.light": "Sáng",
  "settings.appearance.theme.dark": "Tối",
  "settings.appearance.theme.system": "Theo hệ thống",
  "settings.appearance.theme.custom": "Tuỳ chỉnh",
  "settings.appearance.themeToast.light": "Chế độ sáng",
  "settings.appearance.themeToast.dark": "Chế độ tối",
  "settings.appearance.themeToast.system": "Theo hệ thống",
  "settings.appearance.themeToast.custom": "Tuỳ chỉnh",
  "settings.appearance.themeChanged": "Đã đổi chủ đề sang {theme}",
  "settings.appearance.appColors": "Màu ứng dụng",
  "settings.appearance.appColorsDesc":
    "Một bảng màu để bắt đầu. Mọi bề mặt trong ứng dụng đều " +
    "được dựng từ nó.",
  "settings.appearance.appColorsChanged": "Đã đổi màu ứng dụng sang {palette}",
  "settings.appearance.yours": "Của bạn",
  "settings.appearance.customColors": "Màu tuỳ chỉnh",
  "settings.appearance.customColorsDesc":
    "Tự đặt màu cho cửa sổ, bảng, điều khiển và chữ",
  "settings.appearance.editColors": "Sửa màu",
  "settings.appearance.colorsApplied": "Đã áp dụng màu ứng dụng",
  "settings.appearance.showLogo": "Hiện logo",
  "settings.appearance.showLogoDesc":
    "Biểu tượng trên thanh tiêu đề. Tắt đi thì chỗ đó dành cho " + "dải thẻ.",
  "settings.appearance.showLogoAria": "Hiện logo trên thanh tiêu đề",
  "settings.appearance.logoShown": "Đã hiện logo",
  "settings.appearance.logoHidden": "Đã ẩn logo",
  "settings.appearance.customLogo": "Logo tuỳ chỉnh",
  "settings.appearance.customLogoSet":
    "Ảnh của riêng bạn, thay cho biểu tượng NoxSSH.",
  "settings.appearance.customLogoDesc":
    "Dùng ảnh của riêng bạn thay cho biểu tượng NoxSSH. " +
    "PNG, JPG, GIF, WebP, SVG, BMP hoặc ICO, tối đa 512 KB.",
  "settings.appearance.choosing": "Đang chọn…",
  "settings.appearance.chooseImage": "Chọn ảnh",
  "settings.appearance.logoUnreadable": "Không đọc được ảnh đó",
  "settings.appearance.logoSet": "Đã đặt logo thành {name}",
  "settings.appearance.logoCleared": "Đã quay lại biểu tượng NoxSSH",
  "settings.appearance.position": "Vị trí",
  "settings.appearance.positionDesc":
    "Biểu tượng nằm ở đầu nào của thanh tiêu đề: cạnh nút menu, " +
    "hay phía các nút cửa sổ.",
  "settings.appearance.positionAria": "Vị trí logo",
  "settings.appearance.logoMovedLeft": "Đã chuyển logo sang trái",
  "settings.appearance.logoMovedRight": "Đã chuyển logo sang phải",

  /* ---- Settings: Terminal ---- */
  "settings.terminal.title": "Terminal",
  "settings.terminal.desc":
    "Shell trông thế nào bên trong một phiên, và những gì được giữ lại.",
  "settings.terminal.font": "Phông chữ",
  "settings.terminal.fontAria": "Phông chữ terminal",
  "settings.terminal.fontDesc":
    "Chỉ liệt kê những phông máy này thực sự có. JetBrains Mono đi " +
    "kèm với ứng dụng.",
  "settings.terminal.fontMissing":
    "Phông này không còn được cài trên máy, nên terminal đã quay " +
    "về JetBrains Mono.",
  "settings.terminal.fontBundled": "đi kèm",
  "settings.terminal.fontNotInstalled": "chưa cài",
  "settings.terminal.size": "Cỡ chữ",
  "settings.terminal.sizeAria": "Cỡ chữ",
  "settings.terminal.sizeDesc":
    "Áp dụng cho mọi phiên đang mở. Mỗi phiên sẽ dàn lại và báo kích " +
    "thước cửa sổ mới cho máy ở xa.",
  "settings.terminal.weight": "Độ đậm",
  "settings.terminal.weightAria": "Độ đậm chữ",
  "settings.terminal.weightDesc":
    "Chữ đậm vẫn giữ được độ tương phản: nó luôn nặng hơn giá trị " +
    "đặt ở đây 300 đơn vị.",
  "settings.terminal.lineHeight": "Chiều cao dòng",
  "settings.terminal.lineHeightAria": "Chiều cao dòng",
  "settings.terminal.lineHeightDesc":
    "Tính theo bội số của cỡ chữ. Dòng cao hơn thì số dòng ít " +
    "đi, và điều đó được báo cho máy ở xa.",
  "settings.terminal.letterSpacing": "Giãn chữ",
  "settings.terminal.letterSpacingAria": "Giãn chữ",
  "settings.terminal.letterSpacingDesc":
    "Cộng thêm vào mỗi ô ký tự. Giá trị âm sẽ siết lại một " +
    "phông quá thưa so với terminal.",
  "settings.terminal.ligatures": "Chữ ghép",
  "settings.terminal.ligaturesDesc":
    "Vẽ các cặp như -> và != thành một ký tự. Việc này tắt kết " +
    "xuất bằng GPU, vốn không vẽ được chúng, nên một phiên rất bận có thể cuộn kém mượt hơn.",
  "settings.terminal.ligaturesNone":
    "{font} không có chữ ghép, nên tuỳ chọn này sẽ không thay " +
    "đổi gì. JetBrains Mono, Cascadia Code và Fira Code thì có.",
  "settings.terminal.thisFont": "Phông này",
  "settings.terminal.cursor": "Con trỏ",
  "settings.terminal.cursorAria": "Kiểu con trỏ",
  "settings.terminal.cursorDesc": "Con trỏ trông thế nào ở chỗ shell đang chờ.",
  "settings.terminal.cursor.bar": "Vạch đứng",
  "settings.terminal.cursor.block": "Khối",
  "settings.terminal.cursor.underline": "Gạch chân",
  "settings.terminal.blink": "Nháy con trỏ",
  "settings.terminal.scrollback": "Bộ đệm cuộn",
  "settings.terminal.scrollbackAria": "Số dòng trong bộ đệm cuộn",
  "settings.terminal.scrollbackDesc":
    "Số dòng giữ lại phía trên đỉnh cửa sổ, cho mỗi phiên. Tìm " +
    "trong bộ đệm cuộn sẽ tìm hết chỗ đó, và mỗi dòng tốn bộ nhớ của cửa sổ này chứ không " +
    "phải của máy chủ.",
  "settings.terminal.smoothScroll": "Cuộn mượt",
  "settings.terminal.smoothScrollAria": "Thời lượng cuộn mượt",
  "settings.terminal.smoothScrollDesc":
    "Thời gian để chuyển động cuộn bằng con lăn chuột hoặc " +
    "bàn di chuột dừng hẳn. Tắt để cuộn theo thao tác ngay lập tức.",
  "settings.terminal.smoothScrollMs": "{value} ms",
  "settings.terminal.links": "Mở liên kết",
  "settings.terminal.linksDesc":
    "Một URL in ra trong phiên có thể bấm được và sẽ mở trong trình " +
    "duyệt. Yêu cầu giữ thêm {modifier} là cách các trình soạn thảo vẫn làm: nó ngăn một cú " +
    "bấm vốn nhắm vào chữ nằm dưới URL bật trình duyệt lên giữa phiên làm việc.",
  "settings.terminal.link.click": "Bấm",
  "settings.terminal.link.modifier": "{modifier} + bấm",
  "settings.terminal.localShell": "Shell mặc định",
  "settings.terminal.localShellDesc": "Dùng cho các terminal cục bộ mở từ bây giờ. Để trống để theo hệ thống, hoặc nhập đường dẫn đầy đủ hay tên lệnh.",
  "settings.terminal.localShellReset": "Theo hệ thống",
  "settings.terminal.reset": "Trở về mặc định",
  "settings.terminal.resetAlready":
    "Mọi mục ở trên đều đang ở giá trị mặc định.",
  "settings.terminal.resetDesc":
    "Đặt lại phông, khoảng cách, con trỏ, bộ đệm cuộn, độ mượt khi " +
    "cuộn và cách bấm liên kết. Bảng màu được giữ nguyên.",
  "settings.terminal.resetDone": "Đã đặt lại kiểu chữ của terminal",
  "settings.terminal.colors": "Màu terminal",
  "settings.terminal.colorsDesc":
    "Chọn một bảng màu cho terminal, hoặc tự dựng riêng",
  "settings.terminal.custom": "Tuỳ chỉnh",
  "settings.terminal.customTheme": "Chủ đề tuỳ chỉnh",
  "settings.terminal.customThemeDesc":
    "Tự đặt màu nền, chữ, con trỏ và các màu ANSI",
  "settings.terminal.themeChanged": "Đã đổi chủ đề terminal sang {theme}",
  "settings.terminal.customApplied": "Đã áp dụng chủ đề terminal tuỳ chỉnh",

  /* ---- Settings: Monitoring ---- */
  "settings.monitoring.title": "Theo dõi",
  "settings.monitoring.desc":
    "Kiểm tra xem các máy chủ còn liên lạc được không trong lúc ứng " +
    "dụng đang mở, và nhận thông báo khi một máy ngừng phản hồi. Cần hai công tắc: trang này " +
    "bật tính năng, còn từng máy chủ bạn muốn theo dõi thì bật trong trình sửa của chính nó.",
  "settings.monitoring.unreadable":
    "Không đọc được phần theo dõi từ ứng dụng. Hãy khởi động lại " +
    "NoxSSH rồi mở lại trang này.",
  "settings.monitoring.saveFailed": "Không lưu được thiết lập đó",
  "settings.monitoring.checkFailed": "Không kiểm tra được các máy chủ",
  "settings.monitoring.master": "Theo dõi máy chủ để phát hiện gián đoạn",
  "settings.monitoring.masterDesc":
    "Công tắc chính. Máy chủ được theo dõi từng máy một chứ không " +
    "phải tất cả cùng lúc, nên riêng công tắc này không kiểm tra gì cả: từng máy chủ bạn muốn " +
    "theo dõi phải được bật trong trình sửa của nó, ở mục Theo dõi.",
  "settings.monitoring.interval": "Bao lâu một lần",
  "settings.monitoring.intervalDesc":
    "Mỗi máy chủ được theo dõi sẽ được kiểm tra theo khoảng " +
    "thời gian này. Một lần kiểm tra chỉ là một kết nối được đóng ngay khi vừa mở, nên nó rất " +
    "nhẹ kể cả khi danh sách máy chủ dài.",
  "settings.monitoring.timeout": "Chờ bao lâu",
  "settings.monitoring.timeoutDesc":
    "Máy chủ không chấp nhận kết nối trong khoảng này coi như " +
    "trượt lần kiểm tra. Nên tăng lên với máy nằm ở đầu bên kia của VPN.",
  "settings.monitoring.failures": "Trước khi coi là mất kết nối",
  "settings.monitoring.failuresDesc":
    "Cần bao nhiêu lần kiểm tra trượt liên tiếp. Khi dùng wifi, " +
    "hãy để từ hai lần trở lên: mất một gói tin không có nghĩa là máy chủ sập, và bị báo như " +
    "thế mỗi phút một lần chính là cách một thông báo mất giá trị.",
  "settings.monitoring.notify": "Báo cho tôi khi một máy chủ mất kết nối",
  "settings.monitoring.notifyDesc":
    "Một thông báo trên màn hình, đúng một lần, khi máy chủ " +
    "chuyển từ có phản hồi sang không. Tắt đi thì trạng thái vẫn còn trên thẻ máy chủ và ở " +
    "chuông, chỉ là không làm phiền bạn nữa.",
  "settings.monitoring.notifyBack": "Và khi nó trở lại",
  "settings.monitoring.notifyBackDesc":
    "Một thông báo thứ hai khi máy chủ vốn đang mất kết nối " +
    "bắt đầu phản hồi trở lại, kèm theo thời gian nó đã vắng mặt.",
  "settings.monitoring.list": "Đang theo dõi những gì",
  "settings.monitoring.checkNow": "Kiểm tra ngay",
  "settings.monitoring.checking": "Đang kiểm tra…",
  "settings.monitoring.noneWatched":
    "Việc theo dõi được bật cho từng máy chủ, trong trình sửa " + "máy chủ.",
  "settings.monitoring.watched_one": "{count} máy chủ.",
  "settings.monitoring.watched_other": "{count} máy chủ.",
  "settings.monitoring.watchedButOff_one":
    "Đã thiết lập {count} máy chủ, nhưng không có gì " +
    "kiểm tra chúng khi công tắc ở trên đang tắt.",
  "settings.monitoring.watchedButOff_other":
    "Đã thiết lập {count} máy chủ, nhưng không có gì " +
    "kiểm tra chúng khi công tắc ở trên đang tắt.",
  "settings.monitoring.watchedWithOffline_one":
    "{count} máy chủ, {offline} máy không phản hồi.",
  "settings.monitoring.watchedWithOffline_other":
    "{count} máy chủ, {offline} máy không phản hồi.",
  "settings.monitoring.emptyList": "Chưa có máy chủ nào đang được theo dõi.",
  "settings.monitoring.emptyListHow":
    "Mở một máy chủ từ trang Máy chủ, tìm mục Theo dõi trong " +
    "phần Tuỳ chọn, rồi bật “Theo dõi máy chủ này”.",
  "settings.monitoring.noNetwork":
    "Máy này không có kết nối mạng, nên không có gì được kiểm tra " +
    "và cũng không có máy chủ nào bị báo là mất kết nối.",
  "settings.monitoring.allFailed":
    "Mọi máy chủ đều trượt lần kiểm tra vừa rồi cùng một lúc, và " +
    "điều đó thường là do chính máy này chứ không phải tất cả chúng. Những kết quả đó đã bị " +
    "bỏ đi và không có gì được báo cáo.",
  "settings.monitoring.lastChecked": "Kiểm tra lần cuối {when}.",

  /* ---- Settings: Logging ---- */
  "settings.logging.title": "Ghi nhật ký",
  "settings.logging.desc":
    "Ghi những gì mỗi phiên hiển thị ra một tệp, và quyết định phiên nào " +
    "được ghi cùng thời gian giữ tệp.",
  "settings.logging.saveFailed": "Không lưu được thiết lập đó",
  "settings.logging.folderFailed": "Không dùng được thư mục đó",
  "settings.logging.folderChanged": "Từ giờ nhật ký phiên sẽ được lưu ở đó",
  "settings.logging.openFailed": "Không mở được thư mục đó",
  "settings.logging.revealFailed": "Không tìm thấy nhật ký đó",
  "settings.logging.recordAll": "Ghi mọi phiên",
  "settings.logging.recordAllDesc":
    "Ghi những gì máy chủ in ra vào một tệp, cho mọi phiên ngay " +
    "khi nó mở. Một phiên đơn lẻ luôn có thể được ghi riêng từ thanh tiêu đề của nó mà không " +
    "cần bật mục này.",
  "settings.logging.whichSessions": "Những phiên nào",
  "settings.logging.whichSessionsDesc":
    "Công tắc ở trên ghi những loại phiên nào. Việc ghi một " +
    "phiên từ thanh tiêu đề của chính nó thì bỏ qua danh sách này.",
  "settings.logging.format": "Ghi cái gì",
  "settings.logging.formatDesc":
    "“Dễ đọc” loại bỏ các mã màu và mã con trỏ, đó là thứ khiến một " +
    "tệp nhật ký grep được. “Nguyên bản” giữ từng byte, để sau này phát lại qua terminal.",
  "settings.logging.formatPlain": "Dễ đọc",
  "settings.logging.formatRaw": "Nguyên bản",
  "settings.logging.timestamps": "Đóng dấu thời gian cho từng dòng",
  "settings.logging.timestampsDesc":
    "Thêm thời gian cục bộ lúc dòng đó đến vào đầu mỗi dòng.",
  "settings.logging.timestampsUnavailable":
    "Không dùng được với nhật ký nguyên bản: một dấu thời " +
    "gian nằm giữa chuỗi escape sẽ làm hỏng nó.",
  "settings.logging.retention": "Giữ trong bao lâu",
  "settings.logging.retentionDesc":
    "Các bản ghi cũ hơn sẽ bị xoá, khi khởi động và khi các phiên " +
    "mở ra. Bản đang được ghi thì không bao giờ bị đụng tới, dù nó cũ đến đâu.",
  "settings.logging.forever": "Mãi mãi",
  "settings.logging.days_one": "{count} ngày",
  "settings.logging.days_other": "{count} ngày",
  "settings.logging.cap": "Giới hạn dung lượng thư mục",
  "settings.logging.capDesc":
    "Khi thư mục vượt quá mức này, các bản ghi cũ nhất sẽ bị xoá trước " +
    "cho tới khi vừa trở lại.",
  "settings.logging.noCap": "Không giới hạn",
  "settings.logging.folder": "Lưu ở đâu",
  "settings.logging.folderDesc":
    "Nhật ký chứa mọi thứ đã hiện trên màn hình; với một phiên có " +
    "chạy trình quản lý mật khẩu hay in ra token thì nó nhạy cảm không kém chính các thông " +
    "tin đăng nhập. Hãy để chúng ở nơi bạn vẫn cất những thứ đó.",
  "settings.logging.openFolder": "Mở thư mục",
  "settings.logging.defaultFolder": "Trở lại thư mục mặc định",
  "settings.logging.showInFolder": "Hiện trong thư mục",

  /* ---- Settings: Security ---- */
  "settings.security.title": "Bảo mật",
  "settings.security.desc":
    "Ai được mở ứng dụng này, và nó tin cậy những máy chủ nào.",

  "settings.lock.title": "Mật khẩu mở ứng dụng",
  "settings.lock.badgeOn": "bật",
  "settings.lock.descOn":
    "Được hỏi mỗi lần ứng dụng mở ra. Mật khẩu, khoá và cụm mật khẩu bạn đã " +
    "lưu đều được mã hoá bằng nó, nên tệp lưu trữ không đọc được nếu thiếu nó.",
  "settings.lock.descOff":
    "Yêu cầu mật khẩu để mở ứng dụng, và dùng nó mã hoá các mật khẩu, khoá " +
    "và cụm mật khẩu bạn đã lưu.",
  "settings.lock.warnOn":
    "Không có cách nào khôi phục. Nếu bạn quên mật khẩu này thì các thông " +
    "tin đăng nhập đã lưu không đọc lại được nữa.",
  "settings.lock.warnOff":
    "Không có nó, thông tin đăng nhập chỉ được kho khoá của hệ điều hành " +
    "bảo vệ, nghĩa là bất kỳ ai đăng nhập với danh nghĩa bạn đều đọc được.",
  "settings.lock.lockNow": "Khoá ngay",
  "settings.lock.setPassword": "Đặt mật khẩu",
  "settings.lock.changePassword": "Đổi mật khẩu",
  "settings.lock.removePassword": "Gỡ mật khẩu",
  "settings.lock.currentPassword": "Mật khẩu hiện tại",
  "settings.lock.password": "Mật khẩu",
  "settings.lock.newPassword": "Mật khẩu mới",
  "settings.lock.confirmPassword": "Xác nhận mật khẩu",
  "settings.lock.mismatch": "Hai mật khẩu không khớp nhau",
  "settings.lock.failed": "Thao tác không thành công",
  "settings.lock.passwordSet": "Đã đặt mật khẩu mở ứng dụng",
  "settings.lock.passwordChanged": "Đã đổi mật khẩu",
  "settings.lock.passwordRemoved": "Đã gỡ mật khẩu mở ứng dụng",
  "settings.lock.acknowledge": "Tôi hiểu rằng mật khẩu này không thể khôi phục",
  "settings.lock.acknowledgeDesc":
    "Mật khẩu, khoá và cụm mật khẩu bạn đã lưu đều được mã hoá " +
    "bằng nó. Quên nó thì không gì đọc lại được chúng, kể cả ứng dụng này.",
  "settings.lock.confirmTitle": "Khoá ứng dụng ngay bây giờ?",
  "settings.lock.confirmMessage":
    "Mọi phiên đang mở sẽ bị ngắt kết nối, và bạn sẽ cần mật khẩu " +
    "để vào lại.",
  "settings.lock.confirmAction": "Khoá",

  "settings.knownHosts.title": "Máy chủ đã biết",
  "settings.knownHosts.desc":
    "Các khoá máy chủ bạn đã tin cậy. Quên một khoá để được hỏi lại về " +
    "nó, điều bạn cần khi một máy chủ thực sự được dựng lại.",
  "settings.knownHosts.unknownType": "không rõ",
  "settings.knownHosts.copy": "Sao chép vân tay",
  "settings.knownHosts.copied": "Đã sao chép vân tay",
  "settings.knownHosts.forget": "Quên",
  "settings.knownHosts.forgetKey": "Quên khoá này",
  "settings.knownHosts.keyCount_one": "{count} khoá",
  "settings.knownHosts.keyCount_other": "{count} khoá",
  "settings.knownHosts.empty": "Chưa tin cậy khoá máy chủ nào",
  "settings.knownHosts.emptyNote":
    "Lần đầu bạn kết nối tới một máy chủ, khoá của nó sẽ được ghi " +
    "lại ở đây.",
  "settings.knownHosts.confirmTitle": "Quên khoá máy chủ này?",
  "settings.knownHosts.confirmMessage":
    "Lần kết nối tới, {host} sẽ được coi là một máy chủ mới, " +
    "và bạn sẽ được hỏi để xác nhận lại khoá của nó.",
  "settings.knownHosts.forgotHost": "Đã quên {host}",
  "settings.knownHosts.forgotKey": "Đã quên khoá {type} của {host}",

  /* ---- Settings: WebDAV sync ---- */
  "settings.account.syncOn": "Đã bật đồng bộ WebDAV",
  "settings.account.syncOff": "Đã tắt đồng bộ WebDAV",
  "settings.account.backedUp": "Đã tải lên WebDAV",
  "settings.account.saveNow": "Tải lên ngay",
  "settings.account.saving": "Đang tải lên…",
  "settings.account.savedAgo": "Đã tải lên {when}",
  "settings.account.notSavedYet": "Chưa tải lên",
  "settings.account.justNow": "vừa xong",
  "settings.account.minutesAgo": "{count} phút trước",
  "settings.account.hoursAgo": "{count} giờ trước",
  "settings.account.daysAgo": "{count} ngày trước",
  "settings.account.proxyCount_other": "{count} proxy",
  "settings.account.title": "Đồng bộ WebDAV",
  "settings.account.webdavUrl": "Địa chỉ WebDAV",
  "settings.account.webdavUrlHint":
    "Chỉ cần địa chỉ máy chủ, vd. https://dav.jianguoyun.com/dav/. Thư mục NoxSSH/ sẽ được thêm tự động.",
  "settings.account.username": "Tên người dùng",
  "settings.account.webdavPassword": "Mật khẩu WebDAV",
  "settings.account.webdavPasswordHint":
    "Mật khẩu HTTP Basic của máy chủ WebDAV (được lưu an toàn).",
  "settings.account.syncPassphrase": "Cụm mật khẩu đồng bộ",
  "settings.account.syncPassphraseHint":
    "Mã hoá bản sao trước khi tải lên. Bạn sẽ cần nó trên thiết bị khác để khôi phục.",
  "settings.account.saveUrlUser": "Lưu địa chỉ và tên",
  "settings.account.saveSecrets": "Lưu mật khẩu",
  "settings.account.test": "Kiểm tra kết nối",
  "settings.account.testing": "Đang kiểm tra…",
  "settings.account.testOk": "Kết nối thành công",
  "settings.account.enableSync": "Bật đồng bộ WebDAV",
  "settings.account.enableSyncDesc":
    "Khi bật, thay đổi trên máy này được tải lên sau khoảng 8 giây. Máy chủ được kiểm tra mỗi 5 phút, và khi bạn mở khoá hoặc đánh thức máy. Nếu bản trên máy chủ mới hơn, sẽ được gộp vào trước khi tải lên.",
  "settings.account.saveNowHint":
    "Tải lên ngay dữ liệu hiện tại của máy này, không cần chờ lần tự động.",
  "settings.account.restoreNowHint":
    "Tải xuống ngay bản trên máy chủ và thay dữ liệu trên máy này, không cần chờ lần kiểm tra tiếp theo.",
  "settings.account.configSaved": "Đã lưu cài đặt",
  "settings.account.secretsSaved": "Đã cập nhật thông tin đăng nhập",
  "settings.account.restoreNow": "Tải xuống ngay",
  "settings.account.restoring": "Đang tải xuống…",
  "settings.account.restored": "Đã tải xuống từ WebDAV",
  "settings.account.notRestoredYet": "Chưa tải xuống",
  "settings.account.restoredAgo": "Đã tải xuống {when}",
  "settings.account.webdavPrivacyNote":
    "Dữ liệu được mã hoá trên thiết bị này bằng cụm mật khẩu đồng bộ trước khi rời máy. Mật khẩu WebDAV chỉ dùng để xác thực.",
  "settings.account.backupSection": "Bản sao lịch sử",
  "settings.account.backupEnabled": "Bật sao lưu lịch sử",
  "settings.account.backupEnabledDesc":
    "Theo lịch tạo các tệp mã hoá có dấu thời gian trên máy chủ, tách khỏi dữ liệu đồng bộ hiện tại.",
  "settings.account.backupFrequency": "Tần suất sao lưu",
  "settings.account.backupFrequencyManual": "Chỉ thủ công",
  "settings.account.backupFrequencyHourly": "Mỗi giờ",
  "settings.account.backupFrequencyDaily": "Hàng ngày",
  "settings.account.backupFrequencyWeekly": "Hàng tuần",
  "settings.account.maxBackups": "Giữ tối đa",
  "settings.account.maxBackupsSuffix": "",
  "settings.account.backupNow": "Sao lưu ngay",
  "settings.account.backingUp": "Đang sao lưu…",
  "settings.account.backupsTitle": "Phiên bản có sẵn",
  "settings.account.noBackups": "Chưa có bản sao lịch sử",
  "settings.account.restoreVersion": "Khôi phục phiên bản này",
  "settings.account.restoringVersion": "Đang khôi phục…",
  "settings.account.backupCreated": "Đã tạo bản sao",
  "settings.account.backupRestored": "Đã khôi phục từ bản sao lịch sử",
  "settings.account.deletingVersion": "Đang xoá…",
  "settings.account.backupDeleted": "Đã xoá bản sao",
  "settings.account.resetLocalTitle": "Đặt lại thiết bị này",
  "settings.account.resetLocalDesc":
    "Xoá máy chủ, khoá, đoạn lệnh, proxy, máy chủ đã tin cậy và cấu hình đồng bộ WebDAV trên máy này. Dữ liệu đồng bộ và bản sao lịch sử đã có trên máy chủ được giữ nguyên.",
  "settings.account.resetLocal": "Xoá dữ liệu cục bộ",
  "settings.account.resettingLocal": "Đang xoá…",
  "settings.account.resetLocalConfirmTitle": "Xoá dữ liệu cục bộ?",
  "settings.account.resetLocalConfirmMessage":
    "Máy chủ, khoá, đoạn lệnh, proxy, máy chủ đã tin cậy cùng URL, tài khoản và cụm mật khẩu WebDAV trên máy này sẽ bị xoá. Các tệp đã có trên máy chủ không đổi.",
  "settings.account.resetLocalConfirm": "Xoá thiết bị này",
  "settings.account.localResetDone": "Đã xoá dữ liệu cục bộ",
  "settings.account.lastBackup": "Lần sao lưu trước",
  "settings.account.backupOnNow": "Đã bật sao lưu lịch sử",
  "settings.account.backupOffNow": "Đã tắt sao lưu lịch sử",
  "settings.account.revision": "Phiên bản",

  /* ---- Settings: Backup ---- */
  "settings.backup.title": "Sao lưu / Nhập",
  "settings.backup.desc":
    "Đưa một thiết lập sẵn có vào, hoặc lấy một bản sao ra.",
  "settings.backup.exportTitle": "Xuất một bản sao lưu",
  "settings.backup.exportDesc":
    "Ghi mọi máy chủ, thư mục, khoá SSH, đoạn lệnh, cổng chuyển tiếp " +
    "và khoá máy chủ đã tin cậy vào một tệp mã hoá duy nhất, được bảo vệ bằng cụm mật khẩu " +
    "bạn chọn ở đây.",
  "settings.backup.exportNote":
    "Cụm mật khẩu này độc lập với mật khẩu mở ứng dụng, nên tệp vẫn " +
    "mở được trên một máy chưa từng thấy máy này.",
  "settings.backup.create": "Tạo bản sao lưu",
  "settings.backup.passphrase": "Cụm mật khẩu sao lưu",
  "settings.backup.confirmPassphrase": "Xác nhận cụm mật khẩu",
  "settings.backup.tooShort": "Dùng ít nhất {count} ký tự",
  "settings.backup.mismatch": "Hai cụm mật khẩu không khớp nhau",
  "settings.backup.acknowledge":
    "Tôi hiểu tệp này chứa các thông tin đăng nhập đã lưu của tôi",
  "settings.backup.acknowledgeDesc":
    "Bất kỳ ai có cả tệp lẫn cụm mật khẩu này đều đọc được mọi " +
    "mật khẩu, khoá riêng tư và cụm mật khẩu lưu trong đó. Hãy để nó ở nơi bạn vẫn cất chính " +
    "các thông tin đăng nhập.",
  "settings.backup.chooseLocation": "Chọn nơi lưu…",
  "settings.backup.exportFailed": "Không ghi được bản sao lưu",
  "settings.backup.exported": "Đã lưu bản sao lưu: {hosts}, {keys}, {snippets}, {bookmarks}",
  "settings.backup.restoreTitle": "Khôi phục một bản sao lưu",
  "settings.backup.restoreDesc":
    "Đọc một tệp .cbbackup và thêm những gì nó chứa. Bạn được xem " +
    "trong đó có gì trước khi bất cứ thứ gì thay đổi.",
  "settings.backup.restoreNote":
    "Mặc định, những gì đã có ở đây được để nguyên, nên khôi phục " +
    "hai lần vẫn an toàn.",
  "settings.backup.chooseFile": "Chọn tệp…",
  "settings.backup.openTitle": "Mở bản sao lưu đã mã hoá",
  "settings.backup.fileKind": "Bản sao lưu NoxSSH",
  "settings.backup.pickerFailed": "Không mở được hộp thoại chọn tệp",
  "settings.backup.file": "Tệp",
  "settings.backup.open": "Mở bản sao lưu",
  "settings.backup.opening": "Đang mở…",
  "settings.backup.openFailed": "Không mở được bản sao lưu đó",
  "settings.backup.from": "Bản sao lưu ngày {when}",
  "settings.backup.unknownDate": "một ngày không rõ",
  "settings.backup.appVersion": "ứng dụng {version}",
  "settings.backup.emptyFile": "Bản sao lưu này trống.",
  "settings.backup.folders": "Thư mục",
  "settings.backup.keys": "Khoá SSH",
  "settings.backup.newCount": "{count} mục mới",
  "settings.backup.existingReplaced": "{count} mục đã có ở đây, sẽ bị thay thế",
  "settings.backup.existingSkipped": "{count} mục đã có ở đây, sẽ bị bỏ qua",
  "settings.backup.trustedKeys": "Khoá đã tin cậy",
  "settings.backup.hostWord_one": "máy chủ",
  "settings.backup.hostWord_other": "máy chủ",
  "settings.backup.overwrite": "Thay thế những mục đã có ở đây",
  "settings.backup.overwriteDesc":
    "Đối chiếu theo id của bản ghi chứ không theo tên. Để tắt thì " +
    "chỉ thêm những gì còn thiếu; bật lên thì làm cho máy này khớp với bản sao lưu, và bỏ đi " +
    "các sửa đổi cục bộ trên những bản ghi đó.",
  "settings.backup.overwriteWarning":
    "Các thay đổi cục bộ trên những bản ghi tương ứng sẽ mất.",
  "settings.backup.restore": "Khôi phục",
  "settings.backup.restoring": "Đang khôi phục…",
  "settings.backup.restoreFailed": "Việc khôi phục chưa hoàn tất",
  "settings.backup.restored_one": "Đã khôi phục {count} mục mới",
  "settings.backup.restored_other": "Đã khôi phục {count} mục mới",
  "settings.backup.restoredAndReplaced_one":
    "Đã khôi phục {count} mục mới, thay thế {replaced} mục",
  "settings.backup.restoredAndReplaced_other":
    "Đã khôi phục {count} mục mới, thay thế {replaced} mục",
  "settings.backup.duplicateKeys_one":
    "Hiện có {count} máy chủ tin cậy nhiều hơn một khoá cùng " +
    "loại. Hãy xem Bảo mật, rồi tới Máy chủ đã biết.",
  "settings.backup.duplicateKeys_other":
    "Hiện có {count} máy chủ tin cậy nhiều hơn một khoá cùng " +
    "loại. Hãy xem Bảo mật, rồi tới Máy chủ đã biết.",

  /* ---- Settings: About ---- */
  "settings.about.title": "Giới thiệu",
  "settings.about.version": "Phiên bản {version}",
  "settings.about.updates": "Cập nhật",
  "settings.about.checking": "Đang kiểm tra bản cập nhật…",
  "settings.about.checkingShort": "Đang kiểm tra…",
  "settings.about.checkNow": "Kiểm tra cập nhật",
  "settings.about.disabled": "Bản cài này đã tắt việc kiểm tra cập nhật.",
  "settings.about.ready":
    "Phiên bản {version} đã sẵn sàng để cài. Khởi động lại để hoàn tất.",
  "settings.about.downloading": "Đang tải bản cập nhật…",
  "settings.about.downloadingVersion": "Đang tải phiên bản {version}…",
  "settings.about.available": "Đã có phiên bản {version}.",
  "settings.about.availableToDownload": "Đã có phiên bản {version} để tải về.",
  "settings.about.upToDate": "Đã là bản mới nhất. Kiểm tra lần cuối {when}.",
  "settings.about.neverChecked": "Chưa kiểm tra.",
  "settings.about.restartToUpdate": "Khởi động lại để cập nhật",
  "settings.about.download": "Tải {version}",
  "settings.about.noChecksLeft": "Đã hết lượt kiểm tra trong giờ này.",
  "settings.about.noChecksUntil":
    "Đã hết lượt kiểm tra trong giờ này, cho tới {when}.",
  "settings.about.checksLeft_one":
    "Còn {count} trong {limit} lượt kiểm tra trong giờ này.",
  "settings.about.checksLeft_other":
    "Còn {count} trong {limit} lượt kiểm tra trong giờ này.",
  "settings.about.noteInstall":
    "Bản cập nhật được tải ngầm và cài khi bạn thoát ứng dụng. Việc " +
    "kiểm tra chỉ hỏi GitHub về bản phát hành mới nhất và không gửi bất cứ thông tin nào về " +
    "bạn hay máy của bạn.",
  "settings.about.noteNotify":
    "Bản cập nhật không được cài tự động. Phần tải về sẽ mở trong " +
    "trình duyệt của bạn, nơi hệ thống có thể kiểm tra nó. Việc kiểm tra chỉ hỏi GitHub về " +
    "bản phát hành mới nhất và không gửi bất cứ thông tin nào về bạn hay máy của bạn.",

  /* ---- More shared words ---- */
  "common.add": "Thêm",
  "common.copy": "Sao chép",
  "common.delete": "Xoá",
  "common.deleteNamed": "Xoá {name}",
  "common.edit": "Sửa",
  "common.rename": "Đổi tên",

  /* ---- Hosts ---- */
  "hosts.rootLabel": "Tất cả máy chủ",
  "hosts.unnamed": "Máy chủ chưa đặt tên",
  "hosts.noPort": "Không có cổng",
  "hosts.connected": "Đã kết nối",
  "hosts.viaProxy": "qua proxy",
  "hosts.lastConnected": "{when}",
  "hosts.tunnelCount_other": "{count} đường hầm",
  "hosts.itemCount_other": "{count} mục",
  "hosts.selectedCount": "Đã chọn {count}",
  "hosts.folderEmpty": "Trống",
  "hosts.folderActions": "Thao tác với thư mục",
  "hosts.syncedBadge": "Đã đồng bộ",
  "hosts.syncedAccount": "Đã nhập từ đồng bộ đám mây cũ",
  "hosts.syncedProject":
    "Dự án được nhập từ đồng bộ đám mây cũ. Tên và vị trí được giữ nguyên",
  "hosts.upOneLevel": "Lên một cấp",
  "hosts.dragHint":
    "Kéo một thẻ vào thư mục để xếp nó vào đó · Kéo một khung để chọn nhiều thẻ",
  "hosts.dragHintFiltered": "Kéo một khung ngang qua các thẻ để chọn nhiều thẻ",

  "hosts.open": "Mở",
  "hosts.editHost": "Sửa máy chủ",
  "hosts.connectVia": "Kết nối qua {protocol}",
  "hosts.openIpmi": "Mở IPMI",
  "hosts.notSetUp": "chưa thiết lập",
  "hosts.moveToFolder": "Chuyển vào thư mục…",
  "hosts.keepsContents": "giữ lại nội dung bên trong",
  "hosts.move": "Chuyển",
  "hosts.tag": "Gắn thẻ",
  "hosts.tags": "Thẻ…",
  "hosts.moveMany": "Chuyển {what}…",
  "hosts.groupIntoFolder": "Gộp vào một thư mục…",
  "hosts.clearSelection": "Bỏ chọn",

  "hosts.deleteHostTitle": "Xoá máy chủ này?",
  "hosts.deleteHostMessage":
    "“{name}” và các thông tin đăng nhập đã lưu của nó sẽ bị xoá. Phiên " +
    "nào đang mở thì vẫn giữ kết nối.",
  "hosts.deleteHost": "Xoá máy chủ",
  "hosts.deleteFolderTitle": "Xoá thư mục này?",
  "hosts.deleteFolderMessage":
    "“{name}” sẽ bị xoá. Mọi thứ bên trong sẽ chuyển lên một cấp chứ " +
    "không bị xoá theo.",
  "hosts.deleteFolder": "Xoá thư mục",
  "hosts.deleted": "Đã xoá “{name}”",
  "hosts.deleteManyTitle": "Xoá {what}?",
  "hosts.deleteMany": "Xoá {what}",
  "hosts.deletedMany": "Đã xoá {what}",
  "hosts.deleteManyHostsNote":
    "Các máy chủ bị xoá cùng với thông tin đăng nhập đã lưu, và phiên " +
    "nào đang mở thì vẫn giữ kết nối.",
  "hosts.deleteManyFoldersNote":
    "Các thư mục bị xoá, nhưng mọi thứ bên trong chuyển lên một cấp " +
    "chứ không bị xoá theo.",
  "hosts.deleteFailed": "Không xoá được: {reason}",

  "hosts.moved": "Đã chuyển {what}",
  "hosts.movedSome":
    "Đã chuyển {count} trong {of}; phần còn lại không vào được đó",
  "hosts.movedTo": "Đã chuyển {what} sang {where}",
  "hosts.movedSomeTo": "Đã chuyển {count} trong {of} sang {where}",
  "hosts.movedInto": "Đã chuyển {what} vào “{name}”",
  "hosts.nothingToMove": "Không có gì để chuyển: tất cả đã ở đó rồi",
  "hosts.folderInsideItself": "Không thể chuyển một thư mục vào chính nó.",
  "hosts.moveTitle": "Chuyển {count} mục",
  "hosts.moveSubtitle": "Chọn thư mục mà chúng sẽ vào.",
  "hosts.findFolder": "Tìm một thư mục…",
  "hosts.noFolderMatches": "Không có thư mục nào khớp với “{query}”.",
  "hosts.alreadyHere": "đã ở đây",
  "hosts.insideSelection": "nằm trong phần đã chọn",

  "hosts.editFolder": "Sửa thư mục",
  "hosts.saveFolder": "Lưu thư mục",
  "hosts.createFolder": "Tạo thư mục",
  "hosts.creating": "Đang tạo…",
  "hosts.folderName": "Tên thư mục",
  "hosts.folderNamePlaceholder": "ví dụ: Máy chủ AWS",
  "hosts.folderSubtitle":
    "Thư mục dùng để nhóm các máy chủ. Xoá thư mục vẫn giữ lại những gì " +
    "nằm trong đó.",
  "hosts.folderCreateFailed": "Không tạo được thư mục đó",
  "hosts.folderCreateFailedWhy": "Không tạo được thư mục đó: {reason}",
  "hosts.groupTitle": "Thư mục mới từ phần đã chọn",
  "hosts.groupSubtitle": "{what} sẽ được chuyển vào đó, bên trong {parent}.",

  "hosts.sort": "Sắp xếp",
  "hosts.sortLabel": "Sắp xếp: {sort}",
  "hosts.sortNameAsc": "Tên A-Z",
  "hosts.sortNameDesc": "Tên Z-A",
  "hosts.sortRecent": "Dùng gần đây",
  "hosts.sortManual": "Thủ công",
  "hosts.filterByTag": "Lọc theo thẻ",
  "hosts.filteredByTags_other": "đang lọc theo {count} thẻ",
  "hosts.filterBy": "Lọc theo “{tag}”",
  "hosts.stopFilteringBy": "Ngừng lọc theo “{tag}”",
  "hosts.searchTags": "Tìm thẻ",
  "hosts.searchTagsPlaceholder": "Tìm trong {count} thẻ…",
  "hosts.noTagMatches": "Không có thẻ nào khớp với “{query}”",
  "hosts.tagMode.all": "tất cả",
  "hosts.tagMode.any": "bất kỳ",
  "hosts.tagModeAllHint": "Máy chủ mang tất cả các thẻ đã chọn",
  "hosts.tagModeAnyHint": "Máy chủ mang ít nhất một thẻ đã chọn",

  "hosts.tagTitle": "Gắn thẻ cho máy chủ",
  "hosts.tagSubtitle":
    "Đã chọn {what}. Các thẻ đánh dấu một phần chỉ có trên một số máy, và giữ " +
    "nguyên như vậy trừ khi bạn chạm vào chúng.",
  "hosts.applying": "Đang áp dụng…",
  "hosts.newTag": "Thẻ mới",
  "hosts.newTagPlaceholder": "Thẻ mới…",
  "hosts.noTagsYet": "Chưa có thẻ nào. Gõ một thẻ ở trên để bắt đầu.",
  "hosts.tagWillAdd": "sẽ được thêm",
  "hosts.tagWillRemove": "sẽ bị gỡ",
  "hosts.tagOnAll": "trên tất cả",
  "hosts.tagOnSome": "trên {on} trong {total}",

  /* ---- Protocols ---- */
  "protocol.serial": "Serial",
  "protocol.local": "Cục bộ",
  "protocol.desktop": "Máy tính từ xa",  "protocol.ssh.summary": "Shell được mã hoá, và mọi thứ dựng trên nó",
  "protocol.ssh.detail":
    "Tệp, chuyển tiếp cổng và máy tính từ xa đều là các kênh trên một kết " +
    "nối SSH, nên chúng chỉ được cung cấp ở đây.",
  "protocol.telnet.summary": "Một socket thuần tới thiết bị không có SSH",
  "protocol.telnet.detail":
    "Gửi mọi thứ, kể cả mật khẩu, ở dạng rõ. Dành cho máy chủ console, " +
    "một PDU hoặc một switch chưa từng có SSH.",
  "protocol.serial.summary": "Một cáp console trên máy này",
  "protocol.serial.detail":
    "Hoàn toàn không qua mạng. Các thiết lập phải khớp chính xác với " +
    "thiết bị: sai tốc độ baud thì chỉ ra ký tự rác chứ không báo lỗi.",
  "protocol.desktop.summary": "RDP hoặc VNC, không có shell phía sau",
  "protocol.desktop.detail":
    "Mở thẳng vào màn hình từ xa và không bao giờ gọi SSH. Dành cho máy " +
    "Windows, vốn thường không có máy chủ SSH.",
  "protocol.ipmi.summary": "Một bộ xử lý dịch vụ, và không có gì phía sau",
  "protocol.ipmi.detail":
    "Mở thẳng vào giao diện web của chính BMC và không bao giờ gọi tới máy. " +
    "Dành cho một bo iDRAC, iLO hay Supermicro đứng trước một máy mà ứng dụng này không có " +
    "phiên nào.",

  /* ---- Serial ---- */
  "serial.port": "Cổng serial",
  "serial.selectPort": "Chọn một cổng…",
  "serial.rescan": "Quét lại các cổng",
  "serial.noPorts":
    "Không tìm thấy cổng serial nào. Cắm bộ chuyển đổi vào rồi quét lại.",
  "serial.portMissing":
    "{path} hiện không được kết nối. Nó vẫn được giữ trên máy chủ và sẽ hoạt " +
    "động trở lại khi cắm cáp vào.",
  "serial.baudRate": "Tốc độ baud",
  "serial.dataBits": "Bit dữ liệu",
  "serial.stopBits": "Bit dừng",
  "serial.parity": "Chẵn lẻ",
  "serial.parityNone": "Không",
  "serial.parityEven": "Chẵn",
  "serial.parityOdd": "Lẻ",
  "serial.parityMark": "Mark",
  "serial.paritySpace": "Space",
  "serial.flowControl": "Điều khiển luồng",
  "serial.flowNone": "Không",
  "serial.flowHardware": "Phần cứng (RTS/CTS)",
  "serial.flowSoftware": "Phần mềm (XON/XOFF)",
  "serial.enterSends": "Phím Enter gửi",
  "serial.enterSendsHint":
    "Không giao thức nào trả lời được câu này. Thiết bị nhận sai giá trị " +
    "trông như đã chết: dấu nhắc đơn giản là không quay lại.",
  "serial.newlineCrHint": "Thiết bị mạng, phần lớn console",
  "serial.newlineLfHint": "Một getty của Linux",
  "serial.newlineCrLfHint": "Một số bộ giám sát nhúng",
  "serial.localEcho": "Hiện lại những gì tôi gõ",
  "serial.localEchoHint":
    "Bật cho thiết bị không tự hiện lại. Không có nó thì khung vẫn trống " +
    "khi bạn gõ, và điều đó trông như một cổng chết chứ không phải một cổng im lặng.",
  "serial.dtr": "Bật DTR khi mở",
  "serial.dtrHint":
    "Mặc định bật, đúng như phần lớn thiết bị mong đợi. Hãy tắt với bo mạch được " +
    "nối để reset theo DTR, nếu không nó sẽ khởi động lại mỗi lần cổng này được mở.",
  "serial.rts": "Bật RTS khi mở",
  "serial.rtsHint":
    "Mặc định bật. Một số bộ chuyển đổi nối RTS vào chân reset hoặc boot.",
  "serial.rtsIgnored":
    "Bị bỏ qua khi điều khiển luồng phần cứng đang bật: khi đó RTS thuộc về " +
    "trình điều khiển.",
  "serial.noWindowSize":
    "Đường serial không mang kích thước cửa sổ hay loại terminal, nên thiết " +
    "bị luôn coi là 80×24 dù khung có lớn đến đâu.",

  /* ---- Port forwarding ---- */
  "tunnel.heading": "Chuyển tiếp cổng",
  "tunnel.headingNote":
    "Đường hầm chạy trên kết nối của phiên này và dừng khi phiên đóng.",
  "tunnel.local": "Cục bộ",
  "tunnel.remote": "Từ xa",
  "tunnel.dynamic": "Động",
  "tunnel.local.summary": "Tiếp cận một dịch vụ ở xa từ máy này",
  "tunnel.local.detail":
    "Mở một cổng ở đây. Mọi thứ kết nối tới nó sẽ đi ra ở máy chủ, rồi máy " +
    "chủ gọi tới đích.",
  "tunnel.remote.summary": "Đưa một dịch vụ cục bộ ra máy chủ",
  "tunnel.remote.detail":
    "Mở một cổng trên máy chủ. Các kết nối nó nhận sẽ được gọi từ máy này.",
  "tunnel.dynamic.summary": "Một proxy SOCKS5 qua máy chủ",
  "tunnel.dynamic.detail":
    "Mở một proxy SOCKS5 ở đây. Mỗi kết nối tự nêu đích của mình, và máy " +
    "chủ sẽ gọi tới đó.",
  "tunnel.newTitle": "Chuyển tiếp cổng mới",
  "tunnel.editTitle": "Sửa chuyển tiếp cổng",
  "tunnel.add": "Thêm chuyển tiếp",
  "tunnel.added": "Đã thêm chuyển tiếp",
  "tunnel.updated": "Đã cập nhật chuyển tiếp",
  "tunnel.removed": "Đã gỡ chuyển tiếp",
  "tunnel.removeTitle": "Gỡ chuyển tiếp cổng này?",
  "tunnel.removeMessage": "{tunnel} sẽ bị dừng và gỡ khỏi {host}.",
  "tunnel.label": "Nhãn",
  "tunnel.labelHint": "Tuỳ chọn, hiển thị thay cho các địa chỉ",
  "tunnel.labelPlaceholder": "ví dụ: Cơ sở dữ liệu sản xuất",
  "tunnel.listenAddress": "Địa chỉ lắng nghe",
  "tunnel.listenPort": "Cổng lắng nghe",
  "tunnel.bindAddress": "Địa chỉ gắn trên máy chủ",
  "tunnel.bindAddressHint": "Cần “GatewayPorts yes” cho mọi thứ ngoài loopback",
  "tunnel.remotePort": "Cổng từ xa",
  "tunnel.autoPort": "0 = tự động",
  "tunnel.destHost": "Máy chủ đích",
  "tunnel.destHostLocalHint": "Được phân giải từ máy này",
  "tunnel.destHostRemoteHint":
    "Được phân giải từ máy chủ, nên các tên nội bộ của nó vẫn dùng được",
  "tunnel.destPort": "Cổng đích",
  "tunnel.autoStart": "Khởi động cùng kết nối",
  "tunnel.autoStartHint":
    "Được bật lên mỗi khi máy chủ này kết nối, kể cả sau khi kết nối lại.",
  "tunnel.autoBadge": "tự động",
  "tunnel.exposedWarning":
    "Bất kỳ ai tiếp cận được máy này trên mạng đều sẽ dùng được chuyển " +
    "tiếp này. Hãy dùng 127.0.0.1 trừ khi bạn cố ý chia sẻ nó.",
  "tunnel.badRemotePort": "Cổng từ xa phải nằm trong khoảng 0 đến 65535",
  "tunnel.badListenPort": "Cổng lắng nghe phải nằm trong khoảng 1 đến 65535",
  "tunnel.destHostRequired": "Cần nhập máy chủ đích",
  "tunnel.badDestPort": "Cổng đích phải nằm trong khoảng 1 đến 65535",
  "tunnel.anywhere": "bất kỳ đâu",
  "tunnel.serverWord": "máy chủ",
  "tunnel.usageLocal": "Kết nối tới {where}",
  "tunnel.usageRemote": "Trên máy chủ: {where}",
  "tunnel.usageDynamic": "Proxy SOCKS5 tại {where}",
  "tunnel.stateActive": "Đang chạy",
  "tunnel.stateStarting": "Đang khởi động…",
  "tunnel.stateStopped": "Đã dừng",
  "tunnel.stateFailed": "Thất bại",
  "tunnel.start": "Chạy",
  "tunnel.stop": "Dừng",
  "tunnel.startAll": "Chạy tất cả",
  "tunnel.stopAll": "Dừng tất cả",
  "tunnel.connections": "kết nối",
  "tunnel.copyAddress": "Sao chép địa chỉ",
  "tunnel.addressCopied": "Đã sao chép địa chỉ",
  "tunnel.lastError": "lỗi gần nhất: {error}",
  "tunnel.sessionDown":
    "Phiên chưa kết nối. Các chuyển tiếp sẽ chạy lại khi phiên kết nối lại.",
  "tunnel.empty": "Chưa có chuyển tiếp cổng nào",
  "tunnel.emptyNote":
    "Chuyển tiếp một cổng để tiếp cận cơ sở dữ liệu hay một bảng điều khiển " +
    "nội bộ qua máy chủ này, hoặc mở một proxy SOCKS để duyệt web từ nó.",
  "tunnel.editorEmpty":
    "Chuyển tiếp một cổng để tiếp cận cơ sở dữ liệu hay dịch vụ nội bộ qua " +
    "máy chủ này, hoặc mở một proxy SOCKS để duyệt web từ nó.",

  /* ---------------------------------------------------------------- *
   * Connection overlay (host key, extra auth, retry)
   * ---------------------------------------------------------------- */
  "session.additionalAuth": "Xác thực bổ sung",
  "session.closePane": "Đóng ngăn",
  "session.connectingTo": "Đang kết nối tới {title}",
  "session.continue": "Tiếp tục",
  "session.copied": "Đã sao chép",
  "session.copyFingerprint": "Sao chép dấu vân tay",
  "session.couldNotConnect": "Không thể kết nối",
  "session.disconnect": "Ngắt kết nối",
  "session.hostKeyChanged": "Khóa máy chủ đã thay đổi",
  "session.hostKeyChangedDesc":
    "Khóa mà máy chủ này vừa đưa ra không khớp với khóa bạn đã tin tưởng cho địa chỉ " +
    "này.",
  "session.hostKeyChangedWarn":
    "Máy chủ vừa cài lại hoặc vừa đổi khóa trông đúng như thế này. Kẻ đứng giữa cũng " +
    "vậy. Đừng tiếp tục nếu chưa biết đang là trường hợp nào.",
  "session.hostKeyUnknown": "Khóa máy chủ chưa biết",
  "session.hostKeyUnknownDesc":
    "Máy chủ này chưa từng được thấy. Hãy đối chiếu dấu vân tay với một bản bạn lấy " +
    "trực tiếp từ máy chủ, không phải qua kết nối này.",
  "session.replaceStoredKey": "Thay khóa đã lưu",
  "session.response": "Phản hồi",
  "session.retryAttempt": "(lần {attempt} / {max})",
  "session.retryIn": "Thử lại sau {seconds}s",
  "session.retryNow": "Thử ngay",
  "session.statusConnected": "Đã kết nối",
  "session.statusConnecting": "Đang kết nối…",
  "session.statusDisconnected": "Đã ngắt kết nối",
  "session.statusFailed": "Đã ngắt, không thể kết nối lại",
  "session.statusFailedShort": "Không thể kết nối lại",
  "session.statusReconnecting": "Đang kết nối lại…",
  "session.statusRetrying":
    "Kết nối lại sau {seconds}s (lần {attempt} / {max})",
  "session.statusRetryingShort": "Thử lại sau {seconds}s",
  "session.trustAndConnect": "Tin tưởng và kết nối",
  "session.tryAgain": "Thử lại",
  "session.unknownKeyType": "không rõ",

  "common.andMore": "…và {count} mục nữa",
  "common.confirm": "Xác nhận",

  /* ---------------------------------------------------------------- *
   * SFTP file browser, transfers, and remote editing
   * ---------------------------------------------------------------- */
  "sftp.nav.back": "Quay lại",
  "sftp.nav.forward": "Đi tới",
  "sftp.nav.up": "Lên một cấp",
  "sftp.nav.home": "Thư mục chính",
  "sftp.nav.refresh": "Làm mới",
  "sftp.nav.typePath": "Nhấp để nhập đường dẫn",
  "sftp.filter.clear": "Xoá bộ lọc",
  "sftp.filter.showHidden": "Hiện tệp ẩn",
  "sftp.filter.hideHidden": "Ẩn tệp ẩn",
  "sftp.action.open": "Mở",
  "sftp.action.newFolder": "Thư mục mới",
  "sftp.action.newFile": "Tệp mới",
  "sftp.action.uploadFiles": "Tải tệp lên",
  "sftp.action.uploadFolder": "Tải thư mục lên",
  "sftp.action.uploadFilesEllipsis": "Tải tệp lên…",
  "sftp.action.uploadFolderEllipsis": "Tải thư mục lên…",
  "sftp.action.download": "Tải xuống",
  "sftp.action.downloadTo": "Chọn nơi tải xuống…",
  "sftp.action.downloadSelected": "Tải xuống mục đã chọn",
  "sftp.action.deleteSelected": "Xoá mục đã chọn",
  "sftp.action.stopEditing": "Ngừng chỉnh sửa",
  "sftp.action.editLocally": "Chỉnh sửa cục bộ",
  "sftp.action.cut": "Cắt",
  "sftp.action.paste": "Dán",
  "sftp.action.pasteCount": "Dán ({count})",
  "sftp.action.duplicate": "Nhân bản",
  "sftp.action.extractHere": "Giải nén tại đây",
  "sftp.action.compress": "Nén",
  "sftp.action.permissions": "Quyền…",
  "sftp.action.copyPath": "Sao chép đường dẫn",
  "sftp.action.properties": "Thuộc tính",
  "sftp.action.deleteCount_other": "Xoá {count} mục",
  "sftp.dialog.downloadTo": "Chọn nơi tải xuống",
  "sftp.dialog.uploadFiles": "Chọn tệp để tải lên",
  "sftp.dialog.uploadFolder": "Chọn thư mục để tải lên",
  "sftp.input.newFolderName": "Tên thư mục mới",
  "sftp.input.newFileName": "Tên tệp mới",
  "sftp.column.name": "Tên",
  "sftp.column.size": "Kích thước",
  "sftp.column.modified": "Sửa đổi",
  "sftp.column.permissions": "Quyền",
  "sftp.empty.folder": "Thư mục này trống",
  "sftp.empty.dropHint": "Thả tệp vào đây để tải lên",
  "sftp.status.itemCount_other": "{count} mục",
  "sftp.status.itemCountFiltered_other": "Hiển thị {count} / {total} mục",
  "sftp.status.selectedCount_other": "Đã chọn {count} mục",
  "sftp.status.selectedCountWithSize_other": "Đã chọn {count} mục ({size})",
  "sftp.status.editorCount_other": "Đã mở {count} tệp trong trình chỉnh sửa",
  "sftp.status.freeOfTotal": "{free} trống trong {total}",
  "sftp.status.freeSpaceHint": "Dung lượng trống trên hệ thống tệp này",
  "sftp.status.dropToUpload": "Thả tệp để tải lên",
  "sftp.init.unavailable": "SFTP không khả dụng",
  "sftp.init.openFailed": "Không thể mở SFTP",
  "sftp.init.readFailed": "Không thể đọc thư mục từ xa",
  "sftp.error.enterPath": "Nhập đường dẫn",
  "sftp.error.openPath": "Không thể mở {path}",
  "sftp.error.noSuchDirectory": "Thư mục không tồn tại",
  "sftp.error.brokenSymlink": "Liên kết tượng trưng bị hỏng: {name}",
  "sftp.error.operationFailed": "Thao tác thất bại",
  "sftp.error.invalidName": "Tên không được chứa \"/\"",
  "sftp.error.openFile": "Không thể mở tệp",
  "sftp.error.pasteInsideItself": "Không thể dán thư mục vào chính nó",
  "sftp.error.sameFolder": "Thư mục nguồn và đích giống nhau",
  "sftp.error.dropLocalOnly": "Chỉ có thể thả tệp từ máy này vào đây",
  "sftp.error.compressionFailed": "Nén thất bại",
  "sftp.error.archiveExists": "Đã có tệp lưu trữ tên {name}",
  "sftp.error.extractExists": "Đã có tệp tên {name}",
  "sftp.toast.compressing": "Đang nén {name}…",
  "sftp.toast.copying": "Đang sao chép {name}…",
  "sftp.toast.deleting": "Đang xóa {name}…",
  "sftp.toast.deletingMany": "Đang xóa {count} mục…",
  "sftp.toast.duplicated": "Đã tạo bản sao {name}",
  "sftp.progress.copying": "Đang sao chép {name}… {done}/{total} ({percent}%)",
  "sftp.progress.deleting": "Đang xóa {name}… {done}/{total} ({percent}%)",
  "sftp.toast.extracting": "Đang giải nén {name}…",
  "sftp.error.extractionFailed": "Giải nén thất bại",
  "sftp.toast.downloading": "Đang tải xuống {name}…",
  "sftp.toast.renamed": "Đã đổi tên thành {name}",
  "sftp.toast.created": "Đã tạo {name}",
  "sftp.toast.deletedOne": "Đã xoá {name}",
  "sftp.toast.deletedCount_other": "Đã xoá {count} mục",
  "sftp.toast.compressedOne": "Đã nén {name} thành {extension}",
  "sftp.toast.compressedCount_other": "Đã nén {count} mục thành {extension}",
  "sftp.toast.extracted": "Đã giải nén {name}",
  "sftp.toast.permissionsUpdated": "Đã cập nhật quyền cho {name}",
  "sftp.toast.editOpened": "Đã mở {name} trong trình chỉnh sửa; tệp sẽ tự động được tải lên khi lưu",
  "sftp.toast.editStopped": "Đã ngừng chỉnh sửa {name}",
  "sftp.toast.copyReady_other": "{count} mục sẵn sàng để sao chép",
  "sftp.toast.moveReady_other": "{count} mục sẵn sàng để di chuyển",
  "sftp.toast.copiedCount_other": "Đã sao chép {count} mục",
  "sftp.toast.movedCount_other": "Đã di chuyển {count} mục",
  "sftp.toast.pathCopied": "Đã sao chép đường dẫn",
  "sftp.remoteEdit.saved": "Đã lưu {name}",
  "sftp.remoteEdit.error": "Không thể lưu {name}: {error}",
  "sftp.remoteEdit.openHint": "Mở trong trình chỉnh sửa (tự động tải lên khi lưu)",
  "sftp.delete.titleOne": "Xoá mục này?",
  "sftp.delete.titleCount_other": "Xoá {count} mục?",
  "sftp.delete.messageFile": "Xoá “{name}”? Thao tác này không thể hoàn tác.",
  "sftp.delete.messageDirectory":
    "Xoá “{name}” và toàn bộ nội dung bên trong? Thao tác này không thể hoàn tác.",
  "sftp.delete.messageMany_other":
    "Xoá {count} mục đã chọn? Thao tác này không thể hoàn tác.",
  "sftp.delete.messageManyWithFolders_other":
    "Xoá {count} mục đã chọn, gồm toàn bộ nội dung của các thư mục đã chọn? Thao tác này không thể hoàn tác.",
  "sftp.transfer.title": "Truyền tải",
  "sftp.transfer.queued": "Đang chờ",
  "sftp.transfer.scanning": "Đang quét…",
  "sftp.transfer.done": "Hoàn tất",
  "sftp.transfer.failed": "Thất bại",
  "sftp.transfer.canceled": "Đã huỷ",
  "sftp.transfer.timeLeft": "Còn {eta}",
  "sftp.transfer.fileProgress_other": "{done} / {total} tệp",
  "sftp.transfer.skipped_other": "Đã bỏ qua {count} mục",
  "sftp.transfer.activeCount_other": "{count} lượt truyền đang chạy",
  "sftp.transfer.failedSummary_other": "{count} lượt truyền thất bại",
  "sftp.transfer.finishedSummary_other": "{count} lượt truyền hoàn tất",
  "sftp.transfer.cancelAll": "Huỷ tất cả",
  "sftp.transfer.retry": "Thử lại",
  "sftp.transfer.collapse": "Thu gọn",
  "sftp.transfer.expand": "Mở rộng",
  "sftp.transfer.clearFinished": "Xoá lượt đã xong",
  "sftp.transfer.moment": "một lát",
  "sftp.conflict.title": "Tệp đã tồn tại",
  "sftp.conflict.cancelTransfer": "Huỷ truyền tải",
  "sftp.conflict.skip": "Bỏ qua",
  "sftp.conflict.resume": "Tiếp tục",
  "sftp.conflict.keepBoth": "Giữ cả hai",
  "sftp.conflict.overwrite": "Ghi đè",
  "sftp.conflict.incoming": "Tệp mới",
  "sftp.conflict.existing": "Tệp hiện có",
  "sftp.conflict.resumeHint":
    "Tệp hiện có nhỏ hơn. Tiếp tục sẽ ghi thêm {size} còn thiếu thay vì bắt đầu lại.",
  "sftp.conflict.applyToRest": "Áp dụng cho các xung đột còn lại",
  "sftp.permissions.title": "Quyền",
  "sftp.permissions.owner": "Chủ sở hữu",
  "sftp.permissions.group": "Nhóm",
  "sftp.permissions.others": "Khác",
  "sftp.permissions.read": "Đọc",
  "sftp.permissions.write": "Ghi",
  "sftp.permissions.execute": "Thực thi",
  "sftp.permissions.octal": "Bát phân",
  "sftp.permissions.recursive": "Áp dụng cho toàn bộ nội dung",
  "sftp.permissions.checkboxAria": "{className}: {permission}",
  "sftp.properties.kind.symlinkDirectory": "Liên kết tượng trưng (thư mục)",
  "sftp.properties.kind.symlink": "Liên kết tượng trưng",
  "sftp.properties.kind.directory": "Thư mục",
  "sftp.properties.kind.file": "Tệp",
  "sftp.properties.path": "Đường dẫn",
  "sftp.properties.size": "Kích thước",
  "sftp.properties.permissions": "Quyền",
  "sftp.properties.owner": "Chủ sở hữu",
  "sftp.properties.modified": "Sửa đổi",
  "sftp.properties.accessed": "Truy cập",
  "sftp.properties.linkTarget": "Đích của liên kết",
  "sftp.properties.unknown": "không rõ",
  "sftp.properties.unresolved": "chưa phân giải",
  "sftp.properties.broken": "bị hỏng",
  "sftp.properties.byteCount_other": "{formatted} byte",
  "sftp.view.browse": "Duyệt và truyền tệp",
  "sftp.view.connectToBrowse": "Kết nối để duyệt tệp",

  /* ---------------------------------------------------------------- *
   * Bảng đánh dấu đường dẫn
   * ---------------------------------------------------------------- */
  "bookmarks.panel.new": "Thêm dấu mới",
  "bookmarks.actions.menu": "Thao tác dấu",
  "bookmarks.actions.duplicate": "Nhân bản",
  "bookmarks.actions.copyPath": "Sao chép đường dẫn",
  "bookmarks.copySuffix": "bản sao",
  "bookmarks.dialog.scopeSpecific": "Máy chủ cụ thể",
  "bookmarks.dialog.noHostWarning": "Không chọn máy chủ nào thì dấu này sẽ không xuất hiện ở đâu cả.",
  "bookmarks.toast.added": "Đã thêm dấu",
  "bookmarks.toast.updated": "Đã cập nhật dấu",
  "bookmarks.toast.duplicated": "Đã nhân bản “{name}”",
  "bookmarks.toast.copied": "Đã sao chép đường dẫn",
  "bookmarks.confirm.deleteTitle": "Xóa dấu này?",
  "bookmarks.confirm.deleteMessage": "“{name}” sẽ bị xóa khỏi thư viện.",
  "bookmarks.confirm.deleteLabel": "Xóa dấu",
  "bookmarks.palette.moveHint": "↑↓ di chuyển · ⏎ cd",

  /* ---------------------------------------------------------------- *
   * Thanh công cụ terminal và tiện ích phiên
   * ---------------------------------------------------------------- */
  "common.search": "Tìm kiếm…",
  "common.clearSearch": "Xóa tìm kiếm",
  "terminal.view": "Chế độ xem terminal",
  "terminal.viewShell": "Phiên shell",
  "terminal.viewTunnels": "Đường hầm",
  "terminal.viewPortForwarding": "Chuyển tiếp cổng",
  "terminal.viewDesktop": "Máy tính để bàn",
  "terminal.viewWindowsDesktop": "Máy tính để bàn từ xa Windows",
  "terminal.viewRemoteDesktop": "Máy tính để bàn từ xa",
  "terminal.viewDesktopNeedsSsh": "Kết nối qua SSH để truy cập máy tính để bàn",
  "terminal.viewBmcTitle": "Giao diện web của bộ xử lý dịch vụ",
  "terminal.sessionOrdinal": "Phiên {ordinal} trên máy chủ này",
  "terminal.reconnect": "Kết nối lại",
  "terminal.moreActions": "Thao tác khác",
  "terminal.splitRight": "Chia sang phải",
  "terminal.splitDown": "Chia xuống dưới",
  "terminal.splitRightWith": "Chia sang phải với…",
  "terminal.splitDownWith": "Chia xuống dưới với…",
  "terminal.splitPane": "Chia khung",
  "terminal.fullscreen": "Toàn màn hình",
  "terminal.exitFullscreen": "Thoát toàn màn hình",
  "terminal.zoomPane": "Phóng to khung",
  "terminal.restorePane": "Khôi phục khung",
  "terminal.broadcast.off": "Tắt (chỉ khung này)",
  "terminal.broadcast.tab": "Mọi phiên trong tab này",
  "terminal.broadcast.window": "Mọi phiên trong cửa sổ",
  "terminal.broadcast.oneSession": "Gửi gõ phím tới một phiên",
  "terminal.broadcast.sending_one": "Đang gửi gõ phím tới {count} phiên",
  "terminal.broadcast.sending_other": "Đang gửi gõ phím tới {count} phiên",
  "terminal.record.record": "Ghi phiên này vào tệp",
  "terminal.record.recordTo": "Đang ghi vào {file}",
  "terminal.record.start": "Bắt đầu ghi",
  "terminal.record.stop": "Dừng ghi",
  "terminal.record.stopped": "Đã dừng ghi",
  "terminal.record.failed": "Không thể bắt đầu ghi",
  "terminal.snippets": "Đoạn lệnh",
  "terminal.snippetsConnect": "Kết nối để chạy đoạn lệnh",
  "terminal.find": "Tìm trong terminal",
  "terminal.screenshot": "Chụp màn hình terminal",
  "terminal.screenshotFailed": "Chụp màn hình thất bại",
  "terminal.linkFailed": "Không thể mở liên kết đó",
  "terminal.search.matchCase": "Phân biệt hoa thường",
  "terminal.search.wholeWord": "Khớp toàn bộ từ",
  "terminal.search.regex": "Dùng biểu thức chính quy",
  "terminal.search.previous": "Kết quả trước",
  "terminal.search.next": "Kết quả tiếp theo",
  "terminal.search.close": "Đóng",
  "terminal.search.badPattern": "mẫu không hợp lệ",
  "terminal.search.noResults": "không có kết quả",
  "terminal.selection.actions": "Thao tác vùng chọn",
  "terminal.selection.copy": "Sao chép",
  "terminal.selection.addSnippet": "Thêm vào đoạn lệnh",

  /* ---------------------------------------------------------------- *
   * Bảng chọn đoạn lệnh
   * ---------------------------------------------------------------- */
  "snippets.palette.searchHost": "Đoạn lệnh cho {host}",
  "snippets.palette.runPlaceholder": "Chạy một đoạn lệnh",
  "snippets.palette.back": "Quay lại danh sách",
  "snippets.palette.emptyValueOne": "{name} đang trống và sẽ được giữ nguyên.",
  "snippets.palette.emptyValues": "{count} giá trị đang trống và sẽ được giữ nguyên.",
  "snippets.palette.escBack": "Esc để quay lại",
  "snippets.palette.insert": "Chèn",
  "snippets.palette.insertAndRun": "Chèn và chạy",
  "snippets.palette.noMatchesNote": "Không có đoạn lệnh nào trên máy chủ này khớp với bạn đã nhập.",
  "snippets.palette.brokenStep":
    "“{name}” có một bước trỏ tới đoạn lệnh đã bị xóa. Hãy sửa trong bảng Đoạn lệnh.",
  "snippets.palette.moveHint": "↑↓ di chuyển · ⏎ chèn",
  "snippets.palette.range": "{shown} / {total}",
  "snippets.palette.runs": "chạy",
  "snippets.palette.runsTooltip": "Chạy ngay khi được chèn",
  "snippets.palette.broken": "bị hỏng",
  "snippets.palette.steps_one": "{count} bước",
  "snippets.palette.steps_other": "{count} bước",
  "snippets.palette.stepsChain": "Dừng khi gặp lỗi đầu tiên",
  "snippets.palette.stepsSequence": "Chạy các bước lần lượt",
  "snippets.palette.stepsBroken": "Một bước trỏ tới đoạn lệnh không còn tồn tại",
};
